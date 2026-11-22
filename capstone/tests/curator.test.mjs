import { test } from 'node:test';
import assert from 'node:assert/strict';
import { composeBuild } from '../src/utils/curator.js';
import { CATALOG } from '../src/data/partsCatalog.js';
import { adaptCatalog, adaptHardware, createCompatibility } from '../src/utils/compatibility.js';
import hardwareData from '../src/data/hardware.json' with { type: 'json' };

const catalogRules = createCompatibility(adaptCatalog(CATALOG));
const hardwareRules = createCompatibility(adaptHardware(hardwareData));

function selectionsFromBuild(build) {
  return Object.fromEntries(build.items.map((item) => [item.category, item]));
}

test('determinism: same input produces the identical build', () => {
  const a = composeBuild('gaming', 1800);
  const b = composeBuild('gaming', 1800);
  assert.deepEqual(a, b);
});

test('gaming $1800 budget fits within a small tolerance', () => {
  const build = composeBuild('gaming', 1800);
  assert.ok(build.items.length === 8, 'should fill all 8 categories');
  assert.ok(build.total <= 1800 * 1.15, `total ${build.total} within tolerance`);
  assert.ok(build.total > 800, 'total is not trivially small');
});

test('motherboard socket always matches the CPU socket', () => {
  for (const preset of ['budget', 'gaming', 'workstation', 'extreme']) {
    for (const budget of [800, 1500, 2500, 5000]) {
      const build = composeBuild(preset, budget);
      const cpu = build.items.find((i) => i.category === 'cpu');
      const mb = build.items.find((i) => i.category === 'motherboard');
      assert.equal(mb.socket, cpu.socket, `${preset} $${budget}: ${mb.name} vs ${cpu.name}`);

      const result = catalogRules.validateBuild(selectionsFromBuild(build));
      assert.deepEqual(result.problems.filter((p) => p.code === 'SOCKET_MISMATCH'), []);
      assert.ok(result.compatible, `${preset} $${budget}: ${JSON.stringify(result.problems)}`);
    }
  }
});

test('power supply is always sufficient for the draw', () => {
  const build = composeBuild('workstation', 3500);
  const psu = build.items.find((i) => i.category === 'psu');
  assert.ok(psu.wattage >= build.requiredPsu, `psu ${psu.wattage}W >= required ${build.requiredPsu}W`);

  const result = catalogRules.validateBuild(selectionsFromBuild(build));
  assert.deepEqual(result.problems.filter((p) => p.code === 'PSU_UNDERPOWERED'), []);
});

test('case has clearance for the GPU and cooler', () => {
  for (const preset of ['budget', 'gaming', 'workstation', 'extreme']) {
    for (const budget of [800, 1800, 3500, 5000]) {
      const build = composeBuild(preset, budget);
      const gpu = build.items.find((i) => i.category === 'gpu');
      const cooler = build.items.find((i) => i.category === 'cooling');
      const chassis = build.items.find((i) => i.category === 'case');

      assert.ok(gpu.length <= chassis.gpuClearance, `${gpu.name}: ${gpu.length}mm in ${chassis.gpuClearance}mm`);
      assert.ok(cooler.height <= chassis.cpuClearance, `${cooler.name}: ${cooler.height}mm in ${chassis.cpuClearance}mm`);

      const result = catalogRules.validateBuild(selectionsFromBuild(build));
      assert.deepEqual(
        result.problems.filter((p) => p.code === 'GPU_CLEARANCE_EXCEEDED' || p.code === 'COOLER_HEIGHT_EXCEEDED'),
        [],
      );
    }
  }
});

test('workstation profile favors high-core CPUs and large RAM', () => {
  const build = composeBuild('workstation', 3500);
  const cpu = build.items.find((i) => i.category === 'cpu');
  const ram = build.items.find((i) => i.category === 'ram');
  assert.ok(cpu.name.includes('Ryzen 9') || cpu.name.includes('Core Ultra 9'), `cpu: ${cpu.name}`);
  assert.ok(Number(ram.name.match(/(\d+)GB/)?.[1]) >= 32, `ram: ${ram.name}`);
});

test('budget preset selects value-focused GPU', () => {
  const build = composeBuild('budget', 800);
  const gpu = build.items.find((i) => i.category === 'gpu');
  assert.ok(gpu.price < 500, `budget gpu under $500, got ${gpu.name} at $${gpu.price}`);
});

test('extreme preset flagships land without overshooting badly', () => {
  const build = composeBuild('extreme', 5000);
  assert.ok(build.overBudgetBy < 500, `extreme overshoots by ${build.overBudgetBy}`);
  const gpu = build.items.find((i) => i.category === 'gpu');
  assert.ok(gpu.price >= 1000, `extreme gpu is flagship: ${gpu.name}`);
});

test('hardware adapter synthesizes Mac compatibility values', () => {
  const cpu = hardwareRules.catalog.cpu.find((part) => part.platform === 'mac');
  const ram = hardwareRules.catalog.ram.find((part) => part.platform === 'mac');

  assert.equal(cpu.socket, 'APPLE-SOC');
  assert.equal(cpu.ramType, 'UNIFIED');
  assert.equal(ram.ramType, 'UNIFIED');

  const result = hardwareRules.validateBuild({ cpu, ram });
  assert.deepEqual(result, { compatible: true, problems: [] });
});

test('manual candidates satisfy the same hard rules', () => {
  const cpu = hardwareRules.catalog.cpu.find((part) => part.socket === 'AM5');
  const boards = hardwareRules.candidatesFor('motherboard', { cpu });
  assert.ok(boards.length > 0);
  assert.ok(boards.every((board) => board.socket === cpu.socket));
  assert.ok(!boards.some((board) => board.name.includes('Lian Li')));

  const gpu = hardwareRules.catalog.gpu.find((part) => part.length === 320);
  const cases = hardwareRules.candidatesFor('case', { gpu });
  assert.ok(cases.every((chassis) => chassis.gpuClearance >= gpu.length));

  const required = hardwareRules.requiredPsuWattage(cpu.tdp + gpu.tdp);
  const psus = hardwareRules.candidatesFor('psu', { cpu, gpu });
  assert.ok(psus.every((psu) => psu.wattage >= required));
});

test('validateBuild returns coded problems for an incompatible manual build', () => {
  const cpu = hardwareRules.catalog.cpu.find((part) => part.socket === 'AM5');
  const board = hardwareRules.catalog.motherboard.find((part) => part.socket === 'LGA1700');
  const result = hardwareRules.validateBuild({ cpu, motherboard: board });

  assert.equal(result.compatible, false);
  assert.ok(
    result.problems.some((problem) => problem.code === 'SOCKET_MISMATCH' && problem.category === 'motherboard'),
    JSON.stringify(result.problems),
  );
});
