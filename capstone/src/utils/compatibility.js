// ---------------------------------------------------------------------------
// Compatibility rules.
// One module owns the normalized part shape, the catalog adapters and every
// hard rule. Both the guided builder and the manual configurator call it; soft scoring
// preferences stay with their callers.
// ---------------------------------------------------------------------------

const MAC_SOCKET = 'APPLE-SOC';
const UNIFIED_RAM = 'UNIFIED';
const PSU_FACTOR = 1.35;
const PSU_ROUND_TO = 50;

function normalizePart(category, raw, platform) {
  const normalizedPlatform = platform === 'mac' ? 'mac' : 'pc';
  const isMac = normalizedPlatform === 'mac';

  let socket = raw.socket;
  let ramType = raw.ramType;
  if (isMac && category === 'cpu') {
    socket = socket ?? MAC_SOCKET;
    ramType = ramType ?? UNIFIED_RAM;
  }
  if (isMac && category === 'ram') {
    ramType = ramType ?? UNIFIED_RAM;
  }

  return {
    ...raw,
    name: raw.name ?? raw.size ?? '',
    category,
    platform: normalizedPlatform,
    socket,
    ramType,
    tdp: raw.tdp ?? 0,
    size: raw.size,
    gpuClearance: raw.gpuClearance,
    cpuClearance: raw.cpuClearance,
    length: raw.length,
    height: raw.height,
    wattage: raw.wattage,
  };
}

// partsCatalog.js is already keyed by category and uses one schema.
export function adaptCatalog(catalog) {
  const adapted = {};
  for (const [category, parts] of Object.entries(catalog)) {
    adapted[category] = parts.map((part) => normalizePart(category, part, 'pc'));
  }
  return adapted;
}

// hardware.json has several shapes. The adapter gives them one shape; Mac
// records get synthetic socket/RAM values so the same hard rules apply.
export function adaptHardware(data) {
  const pc = (category, parts) => parts.map((part) => normalizePart(category, part, 'pc'));
  const mac = (category, parts) => parts.map((part) => normalizePart(category, part, 'mac'));

  return {
    os: data.os ?? [],
    hardware: data.mac_hardware ?? {},
    cpu: [
      ...mac('cpu', data.CPU?.['Apple Silicon'] ?? []),
      ...pc('cpu', [...(data.CPU?.Intel ?? []), ...(data.CPU?.AMD ?? [])]),
    ],
    motherboard: pc('motherboard', data.Motherboard ?? []),
    gpu: pc('gpu', [
      ...(data.GPU?.NVIDIA ?? []),
      ...(data.GPU?.AMD ?? []),
      ...(data.GPU?.Intel ?? []),
    ]),
    ram: [
      ...mac('ram', data.ram?.mac ?? []),
      ...pc('ram', data.ram?.pc ?? []),
    ],
    cooling: pc('cooling', data.Cooling ?? []),
    storage: pc('storage', data.Storage ?? []),
    case: pc('case', data.Case ?? []),
    psu: pc('psu', data.PSU ?? []),
    charger: pc('charger', data.chargers ?? []),
    monitor: pc('monitor', data.Monitors ?? []),
    keyboard: pc('keyboard', data.Keyboards ?? []),
    mouse: pc('mouse', data.Mice ?? []),
    headset: pc('headset', data.Headsets ?? []),
  };
}

export function createCompatibility(catalog) {
  function totalTdp(selections) {
    return Object.values(selections).reduce((sum, part) => sum + (part?.tdp || 0), 0);
  }

  function requiredPsuWattage(tdp) {
    return Math.ceil((tdp * PSU_FACTOR) / PSU_ROUND_TO) * PSU_ROUND_TO;
  }

  function candidateProblems(category, candidate, selections) {
    const problems = [];

    switch (category) {
      case 'motherboard': {
        const expected = selections.cpu?.socket;
        if (expected && candidate.socket !== expected) {
          problems.push({ code: 'SOCKET_MISMATCH', expected, actual: candidate.socket });
        }
        break;
      }
      case 'ram': {
        const expected = selections.motherboard?.ramType || selections.cpu?.ramType;
        if (expected && candidate.ramType !== expected) {
          problems.push({ code: 'RAM_TYPE_MISMATCH', expected, actual: candidate.ramType });
        }
        break;
      }
      case 'gpu': {
        const clearance = selections.case?.gpuClearance;
        if (clearance != null && candidate.length > clearance) {
          problems.push({ code: 'GPU_CLEARANCE_EXCEEDED', length: candidate.length, clearance });
        }
        break;
      }
      case 'cooling': {
        const clearance = selections.case?.cpuClearance;
        if (clearance != null && candidate.height > clearance) {
          problems.push({ code: 'COOLER_HEIGHT_EXCEEDED', height: candidate.height, clearance });
        }
        break;
      }
      case 'case': {
        if (selections.motherboard?.size === 'ATX' && candidate.size !== 'ATX') {
          problems.push({ code: 'CASE_SIZE_MISMATCH', expected: 'ATX', actual: candidate.size });
        }
        const gpuLength = selections.gpu?.length;
        if (gpuLength != null && candidate.gpuClearance < gpuLength) {
          problems.push({ code: 'GPU_CLEARANCE_EXCEEDED', length: gpuLength, clearance: candidate.gpuClearance });
        }
        const coolerHeight = selections.cooling?.height;
        if (coolerHeight != null && candidate.cpuClearance < coolerHeight) {
          problems.push({ code: 'COOLER_HEIGHT_EXCEEDED', height: coolerHeight, clearance: candidate.cpuClearance });
        }
        break;
      }
      case 'psu': {
        const required = requiredPsuWattage(totalTdp(selections));
        if (candidate.wattage < required) {
          problems.push({ code: 'PSU_UNDERPOWERED', wattage: candidate.wattage, required });
        }
        break;
      }
      default:
        break;
    }

    return problems;
  }

  function candidatesFor(category, selections) {
    return (catalog[category] ?? []).filter(
      (candidate) => candidateProblems(category, candidate, selections).length === 0,
    );
  }

  // Final-state validation uses one owner per rule so a clearance conflict is
  // reported once: the case owns fit, not the GPU or cooler candidate.
  function validateBuild(selections) {
    const problems = [];
    for (const category of ['motherboard', 'ram', 'case', 'psu']) {
      const part = selections[category];
      if (!part) continue;
      for (const problem of candidateProblems(category, part, selections)) {
        problems.push({ category, ...problem });
      }
    }
    return { compatible: problems.length === 0, problems };
  }

  return { catalog, candidatesFor, validateBuild, requiredPsuWattage, totalTdp };
}
