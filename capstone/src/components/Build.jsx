import { useReducer, useEffect, useRef, useState, Fragment } from 'react';
import {
  Cpu,
  Monitor,
  Gamepad2,
  MemoryStick,
  HardDrive,
  Zap,
  CheckCircle2,
  ChevronLeft,
  Laptop,
  Layout,
  Box,
  Wind,
  FileDown,
  Loader2,
  AlertCircle,
  MousePointer2,
  Keyboard,
  Headphones,
  Tv,
} from 'lucide-react';
import hardwareData from '../data/hardware.json';
import { exportToPDF } from '../utils/pdfExport';
import { adaptHardware, createCompatibility } from '../utils/compatibility.js';
import Checkout from './checkout';

const manualRules = createCompatibility(adaptHardware(hardwareData));

const initialState = {
  currentStep: 0,
  selections: {
    os: null,
    hardware: null,
    cpu: null,
    motherboard: null,
    gpu: null,
    ram: null,
    storage: null,
    cooling: null,
    case: null,
    psu: null,
    charger: null,
    monitor: null,
    keyboard: null,
    mouse: null,
    headset: null,
  },
  totalPrice: 0,
  totalWattage: 0,
};

const STEPS = [
  { id: 1, name: 'OS', icon: Monitor },
  { id: 2, name: 'Base', icon: Laptop },
  { id: 4, name: 'CPU', icon: Cpu },
  { id: 10, name: 'Board', icon: Layout },
  { id: 5, name: 'GPU', icon: Gamepad2 },
  { id: 6, name: 'Memory', icon: MemoryStick },
  { id: 7, name: 'Drive', icon: HardDrive },
  { id: 11, name: 'Cooling', icon: Wind },
  { id: 12, name: 'Case', icon: Box },
  { id: 13, name: 'Power', icon: Zap },
  { id: 8, name: 'Adapter', icon: Zap },
  { id: 14, name: 'Display', icon: Tv },
  { id: 15, name: 'Keyboard', icon: Keyboard },
  { id: 16, name: 'Mouse', icon: MousePointer2 },
  { id: 17, name: 'Audio', icon: Headphones },
];

function reducer(state, action) {
  switch (action.type) {
    case 'SELECT_ITEM': {
      const { category, item } = action.payload;
      const newSelections = { ...state.selections, [category]: item };
      const newPrice = Object.values(newSelections)
        .reduce((acc, curr) => acc + (curr?.price || 0), 0);
      const newWattage = Object.values(newSelections)
        .reduce((acc, curr) => acc + (curr?.tdp || 0), 0);

      let nextStep = state.currentStep;
      const isMac = newSelections.os?.name.includes('Mac');

      if (category === 'os') {
        nextStep = item.name.includes('Mac') ? 2 : 4;
      } else if (category === 'hardware') {
        nextStep = 4;
      } else if (category === 'cpu') {
        nextStep = isMac ? 6 : 10;
      } else if (category === 'motherboard') {
        nextStep = 5;
      } else if (category === 'gpu') {
        nextStep = 6;
      } else if (category === 'ram') {
        nextStep = 7;
      } else if (category === 'storage') {
        const isMacBook = newSelections.hardware?.name.includes('MacBook');
        if (isMac) {
          nextStep = isMacBook ? 8 : 14;
        } else {
          nextStep = 11;
        }
      } else if (category === 'cooling') {
        nextStep = 12;
      } else if (category === 'case') {
        nextStep = 13;
      } else if (category === 'psu') {
        nextStep = 14;
      } else if (category === 'charger') {
        nextStep = 14;
      } else if (category === 'monitor') {
        nextStep = 15;
      } else if (category === 'keyboard') {
        nextStep = 16;
      } else if (category === 'mouse') {
        nextStep = 17;
      } else if (category === 'headset') {
        nextStep = 9;
      }

      return {
        ...state,
        selections: newSelections,
        totalPrice: newPrice,
        totalWattage: newWattage,
        currentStep: nextStep,
      };
    }
    case 'PREVIOUS_STEP': {
      let prevStep = state.currentStep - 1;
      const isMac = state.selections.os?.name.includes('Mac');

      if (state.currentStep === 2) prevStep = 1;
      else if (state.currentStep === 4) prevStep = isMac ? 2 : 1;
      else if (state.currentStep === 10) prevStep = 4;
      else if (state.currentStep === 5) prevStep = 10;
      else if (state.currentStep === 6) prevStep = isMac ? 4 : 5;
      else if (state.currentStep === 7) prevStep = 6;
      else if (state.currentStep === 11) prevStep = 7;
      else if (state.currentStep === 12) prevStep = 11;
      else if (state.currentStep === 13) prevStep = 12;
      else if (state.currentStep === 8) prevStep = 7;
      else if (state.currentStep === 14) {
        if (isMac) {
          prevStep = state.selections.charger ? 8 : 7;
        } else {
          prevStep = 13;
        }
      }
      else if (state.currentStep === 15) prevStep = 14;
      else if (state.currentStep === 16) prevStep = 15;
      else if (state.currentStep === 17) prevStep = 16;
      else if (state.currentStep === 9) prevStep = 17;

      return { ...state, currentStep: prevStep };
    }
    case 'SET_STEP':
      return { ...state, currentStep: action.payload };
    case 'RESET':
      return initialState;
    default:
      return state;
  }
}

function StepRail({ currentStep, isMac }) {
  const visibleSteps = STEPS.filter((step) => {
    if (isMac) {
      return [1, 2, 4, 6, 7, 8, 14, 15, 16, 17].includes(step.id);
    }
    return [1, 4, 10, 5, 6, 7, 11, 12, 13, 14, 15, 16, 17].includes(step.id);
  });

  return (
    <div className="step-rail" aria-hidden="true">
      {visibleSteps.map((step, index) => {
        const isCompleted = currentStep > step.id || (currentStep === 3 && step.id === 2);
        const isActive = currentStep === step.id || (currentStep === 3 && step.id === 4);

        return (
          <Fragment key={step.id}>
            {index > 0 && <span className="rail-link" />}
            <span
              className={`rail-step ${isActive ? 'is-active' : ''} ${
                isCompleted ? 'is-complete' : ''
              }`}
            >
              {step.name}
            </span>
          </Fragment>
        );
      })}
    </div>
  );
}

function StepPanel({ title, note, children }) {
  return (
    <section className="step-panel fold-open">
      <h2 className="step-title">{title}</h2>
      {note && <p className="step-note">{note}</p>}
      {children}
    </section>
  );
}

function PartTile({ item, onClick, subtext, FallbackIcon = Box }) {
  const name = item.name || item.size;

  return (
    <button type="button" className="part-tile" onClick={onClick} aria-label={`Choose ${name}`}>
      <span className="tile-visual">
        {item.image ? (
          <img src={item.image} alt="" loading="lazy" />
        ) : (
          <FallbackIcon size={30} strokeWidth={1.6} />
        )}
      </span>
      <span className="tile-body">
        <span className="tile-meta">{subtext}</span>
        <span className="tile-name">{name}</span>
        <span className="tile-foot">
          <span className="tile-price">${item.price}</span>
          <span className="tile-action">Choose →</span>
        </span>
      </span>
    </button>
  );
}

function SummaryRow({ label, value, vendor, url, image, price }) {
  return (
    <div className="summary-row">
      <span className="summary-label">{label}</span>
      <div>
        <div className="flex items-center gap-3">
          <span className="summary-thumb">
            {image ? (
              <img src={image} alt="" />
            ) : (
              <Box size={17} strokeWidth={1.6} />
            )}
          </span>
          <div>
            <p className="summary-name">{value}</p>
            {vendor && <p className="summary-vendor">From: {vendor}</p>}
          </div>
        </div>
      </div>
      <div>
        {price != null && <p className="summary-price">${price}</p>}
        {url && (
          <a
            className="summary-link"
            href={url}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open ↗
          </a>
        )}
      </div>
    </div>
  );
}

function Build() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const stepRef = useRef(null);
  const [exporting, setExporting] = useState(false);

  const { currentStep, selections, totalPrice, totalWattage } = state;
  const isMac = selections.os?.name?.includes('Mac');
  const validation = manualRules.validateBuild(selections);
  const problemCodes = new Set(validation.problems.map((problem) => problem.code));
  const requiredPsu = manualRules.requiredPsuWattage(totalWattage);
  const isPowerInsufficient = problemCodes.has('PSU_UNDERPOWERED');
  const powerSafetyMargin = selections.psu ? selections.psu.wattage - requiredPsu : null;

  const isGpuTooLong = problemCodes.has('GPU_CLEARANCE_EXCEEDED');
  const isCoolerTooTall = problemCodes.has('COOLER_HEIGHT_EXCEEDED');
  const isCompatible = validation.compatible;
  const hasProblem = isPowerInsufficient || isGpuTooLong || isCoolerTooTall;

  useEffect(() => {
    if (currentStep > 0) {
      stepRef.current?.focus();
      stepRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [currentStep]);

  const handleSelect = (category, item) => {
    dispatch({ type: 'SELECT_ITEM', payload: { category, item } });
  };

  const handleExport = async () => {
    setExporting(true);
    await exportToPDF('manual-build-summary', `Manual-Build-${totalPrice}.pdf`);
    setExporting(false);
  };

  return (
    <div
      className="fold-panel wizard-shell"
      role="region"
      aria-label="Manual build configurator"
    >
      <span className="fold-tab" aria-hidden="true">Hand-built sheet</span>

      {currentStep > 0 && currentStep !== 9 && <StepRail currentStep={currentStep} isMac={isMac} />}

      <div ref={stepRef} tabIndex="-1" className="outline-none">
        {currentStep === 0 && (
          <section className="step-panel intro-step fold-open" key="intro">
            <div className="intro-crank">
              <Cpu size={34} strokeWidth={1.6} />
            </div>
            <h2 className="step-title">Build it fold by fold</h2>
            <p className="step-note">
              Choose one part at a time. The next compatible fold opens when the current one is
              set.
            </p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => dispatch({ type: 'SET_STEP', payload: 1 })}
            >
              Open the first fold
            </button>
          </section>
        )}

        {currentStep === 1 && (
          <StepPanel
            key="os"
            title="Choose your platform"
            note="This first choice sets the path for the rest of the build."
          >
            <div className="tile-grid">
              {hardwareData.os.map((item) => (
                <PartTile
                  key={item.name}
                  item={item}
                  onClick={() => handleSelect('os', item)}
                  subtext="Platform OS"
                  FallbackIcon={Monitor}
                />
              ))}
            </div>
          </StepPanel>
        )}

        {currentStep === 2 && (
          <StepPanel
            key="model"
            title="Choose the base machine"
            note="Apple hardware appears here when macOS is chosen."
          >
            <div className="tile-scroll">
              {Object.entries(hardwareData.mac_hardware).map(([category, items]) => (
                <div className="group-block" key={category}>
                  <h3 className="group-title">{category}</h3>
                  <div className="tile-grid">
                    {items.map((item) => (
                      <PartTile
                        key={item.name}
                        item={item}
                        onClick={() => handleSelect('hardware', item)}
                        subtext={category}
                        FallbackIcon={Laptop}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </StepPanel>
        )}

        {(currentStep === 3 || currentStep === 4) && (
          <StepPanel
            key="cpu"
            title="Choose the processor"
            note={isMac ? 'Integrated system-on-chip options for this platform.' : 'Only parts that match this platform and memory type.'}
          >
            <div className="tile-scroll">
              <div className="tile-grid">
                {manualRules.catalog.cpu
                  .filter((item) => item.platform === (isMac ? 'mac' : 'pc'))
                  .map((item) => (
                    <PartTile
                      key={item.name}
                      item={item}
                      onClick={() => handleSelect('cpu', item)}
                      subtext={isMac ? 'System-on-chip' : `${item.socket} · ${item.ramType}`}
                      FallbackIcon={Cpu}
                    />
                  ))}
              </div>
            </div>
          </StepPanel>
        )}

        {currentStep === 10 && (
          <StepPanel
            key="board"
            title="Choose the board"
            note={`Only ${selections.cpu?.socket} boards appear here.`}
          >
            <div className="tile-scroll">
              <div className="tile-grid">
                {manualRules.candidatesFor('motherboard', selections).map((item) => (
                  <PartTile
                    key={item.name}
                    item={item}
                    onClick={() => handleSelect('motherboard', item)}
                    subtext={`${item.size} · ${item.ramType}`}
                    FallbackIcon={Layout}
                  />
                ))}
              </div>
            </div>
          </StepPanel>
        )}

        {currentStep === 5 && (
          <StepPanel
            key="gpu"
            title="Choose the graphics card"
            note="Only compatible cards appear here."
          >
            <div className="tile-scroll">
              <div className="tile-grid">
                {manualRules.candidatesFor('gpu', selections).map((item) => (
                  <PartTile
                    key={item.name}
                    item={item}
                    onClick={() => handleSelect('gpu', item)}
                    subtext={item.tdp ? `${item.tdp}W TDP` : 'Integrated'}
                    FallbackIcon={Gamepad2}
                  />
                ))}
              </div>
            </div>
          </StepPanel>
        )}

        {currentStep === 6 && (
          <StepPanel
            key="ram"
            title="Choose the memory"
            note={
              isMac
                ? 'Unified memory options for this platform.'
                : `Only ${selections.motherboard?.ramType || selections.cpu?.ramType} kits that fit the board appear here.`
            }
          >
            <div className="tile-grid">
              {manualRules.candidatesFor('ram', selections).map((item) => (
                <PartTile
                  key={item.size}
                  item={{ ...item, name: item.size }}
                  onClick={() => handleSelect('ram', item)}
                  subtext={item.ramType || 'Unified memory'}
                  FallbackIcon={MemoryStick}
                />
              ))}
            </div>
          </StepPanel>
        )}

        {currentStep === 7 && (
          <StepPanel key="storage" title="Choose storage" note="NVMe PCIe drives appear here.">
            <div className="tile-grid">
              {hardwareData.Storage.map((item) => (
                <PartTile
                  key={item.size}
                  item={{ ...item, name: item.size }}
                  onClick={() => handleSelect('storage', item)}
                  subtext="NVMe drive"
                  FallbackIcon={HardDrive}
                />
              ))}
            </div>
          </StepPanel>
        )}

        {currentStep === 11 && (
          <StepPanel key="cooling" title="Choose cooling" note="Only coolers that fit the socket and case height appear here.">
            <div className="tile-grid">
              {manualRules.candidatesFor('cooling', selections).map((item) => (
                <PartTile
                  key={item.name}
                  item={item}
                  onClick={() => handleSelect('cooling', item)}
                  subtext={`${item.type} cooler`}
                  FallbackIcon={Wind}
                />
              ))}
            </div>
          </StepPanel>
        )}

        {currentStep === 12 && (
          <StepPanel
            key="case"
            title="Choose the case"
            note={`Fits ${selections.motherboard?.size} boards and the parts already chosen.`}
          >
            <div className="tile-grid">
              {manualRules.candidatesFor('case', selections).map((item) => (
                <PartTile
                  key={item.name}
                  item={item}
                  onClick={() => handleSelect('case', item)}
                  subtext={item.size}
                  FallbackIcon={Box}
                />
              ))}
            </div>
          </StepPanel>
        )}

        {currentStep === 13 && (
          <StepPanel
            key="psu"
            title="Choose the power supply"
            note={`This build needs at least ${requiredPsu}W after the 1.35 safety factor.`}
          >
            <div className="tile-grid">
              {manualRules.candidatesFor('psu', selections).map((item) => (
                <PartTile
                  key={item.name}
                  item={item}
                  onClick={() => handleSelect('psu', item)}
                  subtext={`${item.wattage}W supply`}
                  FallbackIcon={Zap}
                />
              ))}
            </div>
          </StepPanel>
        )}

        {currentStep === 8 && (
          <StepPanel key="charger" title="Choose the adapter" note="Power adapters for this Mac.">
            <div className="tile-grid">
              {hardwareData.chargers.map((item) => (
                <PartTile
                  key={item.name}
                  item={item}
                  onClick={() => handleSelect('charger', item)}
                  subtext="Power adapter"
                  FallbackIcon={Zap}
                />
              ))}
            </div>
          </StepPanel>
        )}

        {currentStep === 14 && (
          <StepPanel key="display" title="Choose a display">
            <div className="flex justify-end mb-4">
              <button
                type="button"
                className="chip"
                onClick={() => handleSelect('monitor', null)}
              >
                Skip this fold
              </button>
            </div>
            <div className="tile-scroll">
              <div className="tile-grid">
                {hardwareData.Monitors.map((item) => (
                  <PartTile
                    key={item.name}
                    item={item}
                    onClick={() => handleSelect('monitor', item)}
                    subtext={`${item.resolution} · ${item.refreshRate}`}
                    FallbackIcon={Tv}
                  />
                ))}
              </div>
            </div>
          </StepPanel>
        )}

        {currentStep === 15 && (
          <StepPanel key="keys" title="Choose a keyboard">
            <div className="flex justify-end mb-4">
              <button
                type="button"
                className="chip"
                onClick={() => handleSelect('keyboard', null)}
              >
                Skip this fold
              </button>
            </div>
            <div className="tile-scroll">
              <div className="tile-grid">
                {hardwareData.Keyboards.map((item) => (
                  <PartTile
                    key={item.name}
                    item={item}
                    onClick={() => handleSelect('keyboard', item)}
                    subtext={`${item.formFactor} · ${item.switchType}`}
                    FallbackIcon={Keyboard}
                  />
                ))}
              </div>
            </div>
          </StepPanel>
        )}

        {currentStep === 16 && (
          <StepPanel key="mouse" title="Choose a mouse">
            <div className="flex justify-end mb-4">
              <button
                type="button"
                className="chip"
                onClick={() => handleSelect('mouse', null)}
              >
                Skip this fold
              </button>
            </div>
            <div className="tile-scroll">
              <div className="tile-grid">
                {hardwareData.Mice.map((item) => (
                  <PartTile
                    key={item.name}
                    item={item}
                    onClick={() => handleSelect('mouse', item)}
                    subtext={`${item.weight} · ${item.sensor}`}
                    FallbackIcon={MousePointer2}
                  />
                ))}
              </div>
            </div>
          </StepPanel>
        )}

        {currentStep === 17 && (
          <StepPanel key="audio" title="Choose audio">
            <div className="flex justify-end mb-4">
              <button
                type="button"
                className="chip"
                onClick={() => handleSelect('headset', null)}
              >
                Skip this fold
              </button>
            </div>
            <div className="tile-scroll">
              <div className="tile-grid">
                {hardwareData.Headsets.map((item) => (
                  <PartTile
                    key={item.name}
                    item={item}
                    onClick={() => handleSelect('headset', item)}
                    subtext={`${item.type} · ${item.wireless ? 'Wireless' : 'Wired'}`}
                    FallbackIcon={Headphones}
                  />
                ))}
              </div>
            </div>
          </StepPanel>
        )}

        {currentStep === 9 && (
          <section className="step-panel fold-open" key="summary" role="status">
            <div className="text-center">
              <div className="intro-crank">
                <CheckCircle2 size={34} strokeWidth={1.6} />
              </div>
              <h2 className="step-title">Build complete</h2>
              <p className="step-note">Every chosen part and every hard check, on one sheet.</p>
            </div>

            <div id="manual-build-summary" className="summary-sheet">
              <SummaryRow label="Platform OS" value={selections.os?.name} vendor={selections.os?.vendor} url={selections.os?.url} image={selections.os?.image} price={selections.os?.price} />
              {selections.hardware && (
                <SummaryRow label="Base machine" value={selections.hardware.name} vendor={selections.hardware.vendor} url={selections.hardware.url} image={selections.hardware.image} price={selections.hardware.price} />
              )}
              <SummaryRow label="Processor" value={selections.cpu?.name} vendor={selections.cpu?.vendor} url={selections.cpu?.url} image={selections.cpu?.image} price={selections.cpu?.price} />
              {selections.motherboard && (
                <SummaryRow label="Board" value={selections.motherboard.name} vendor={selections.motherboard.vendor} url={selections.motherboard.url} image={selections.motherboard.image} price={selections.motherboard.price} />
              )}
              {selections.gpu && (
                <SummaryRow label="Graphics card" value={selections.gpu.name} vendor={selections.gpu?.vendor} url={selections.gpu?.url} image={selections.gpu?.image} price={selections.gpu?.price} />
              )}
              <SummaryRow label="Memory" value={selections.ram?.size} vendor={selections.ram?.vendor} url={selections.ram?.url} image={selections.ram?.image} price={selections.ram?.price} />
              <SummaryRow label="Storage" value={selections.storage?.size} vendor={selections.storage?.vendor} url={selections.storage?.url} image={selections.storage?.image} price={selections.storage?.price} />
              {selections.cooling && (
                <SummaryRow label="Cooling" value={selections.cooling.name} vendor={selections.cooling.vendor} url={selections.cooling.url} image={selections.cooling.image} price={selections.cooling.price} />
              )}
              {selections.case && (
                <SummaryRow label="Case" value={selections.case.name} vendor={selections.case.vendor} url={selections.case.url} image={selections.case.image} price={selections.case.price} />
              )}
              {selections.psu && (
                <SummaryRow label="Power supply" value={selections.psu.name} vendor={selections.psu.vendor} url={selections.psu.url} image={selections.psu.image} price={selections.psu.price} />
              )}
              {selections.charger && (
                <SummaryRow label="Adapter" value={selections.charger.name} vendor={selections.charger.vendor} url={selections.charger.url} image={selections.charger.image} price={selections.charger.price} />
              )}
              {selections.monitor && (
                <SummaryRow label="Display" value={selections.monitor.name} vendor={selections.monitor.vendor} url={selections.monitor.url} image={selections.monitor.image} price={selections.monitor.price} />
              )}
              {selections.keyboard && (
                <SummaryRow label="Keyboard" value={selections.keyboard.name} vendor={selections.keyboard.vendor} url={selections.keyboard.url} image={selections.keyboard.image} price={selections.keyboard.price} />
              )}
              {selections.mouse && (
                <SummaryRow label="Mouse" value={selections.mouse.name} vendor={selections.mouse.vendor} url={selections.mouse.url} image={selections.mouse.image} price={selections.mouse.price} />
              )}
              {selections.headset && (
                <SummaryRow label="Audio" value={selections.headset.name} vendor={selections.headset.vendor} url={selections.headset.url} image={selections.headset.image} price={selections.headset.price} />
              )}

              {!isMac && (
                <div className="check-grid">
                  <div className="check-cell">
                    <span className="summary-label">Draw</span>
                    <p className="summary-name">{totalWattage}W</p>
                  </div>
                  {selections.psu && (
                    <div className={`check-cell ${isPowerInsufficient ? 'is-bad' : ''}`}>
                      <span className="summary-label">Headroom</span>
                      <p className="summary-name">{powerSafetyMargin}W</p>
                    </div>
                  )}
                  <div className={`check-cell ${hasProblem ? 'is-bad' : ''}`}>
                    <span className="summary-label">Fit check</span>
                    <p className="summary-name">{isCompatible ? 'Passes' : 'Needs a look'}</p>
                  </div>
                </div>
              )}

              {hasProblem && (
                <div className="notice" role="alert">
                  <AlertCircle size={19} className="shrink-0" aria-hidden="true" />
                  <div>
                    {isPowerInsufficient && <p className="m-0">Power draw is above the supply rating.</p>}
                    {isGpuTooLong && <p className="m-0">The graphics card is too long for this case.</p>}
                    {isCoolerTooTall && <p className="m-0">The cooler is too tall for this case.</p>}
                  </div>
                </div>
              )}

              <div className="summary-total">
                <div>
                  <span className="total-label">Build total</span>
                  <p className="total-value">${totalPrice}</p>
                </div>
                <div>
                  <p className={isCompatible ? 'status-good' : 'status-bad'}>
                    {isCompatible ? 'Checks pass' : 'Needs attention'}
                  </p>
                  <span className="total-label">Socket · fit · power</span>
                </div>
              </div>
            </div>

            <div className="action-row">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => dispatch({ type: 'RESET' })}
              >
                Start a new sheet
              </button>
              <button
                type="button"
                className="btn btn-quiet"
                onClick={handleExport}
                disabled={exporting}
              >
                {exporting ? <Loader2 className="animate-spin" size={17} /> : <FileDown size={17} />}
                {exporting ? 'Preparing...' : 'Print the sheet'}
              </button>
              <Checkout
                amount={totalPrice}
                label="Cover the build"
                className="btn btn-sage"
              />
            </div>
          </section>
        )}
      </div>

      {currentStep > 0 && currentStep !== 9 && (
        <div className="step-foot">
          <button
            type="button"
            className="return-btn"
            onClick={() => dispatch({ type: 'PREVIOUS_STEP' })}
          >
            <ChevronLeft size={15} aria-hidden="true" />
            Back one fold
          </button>
          <div className="text-right">
            <span className="total-label">Running total</span>
            <p className="total-value">${totalPrice}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Build;
