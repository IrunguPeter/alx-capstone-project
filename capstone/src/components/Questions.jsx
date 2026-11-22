import { useState } from 'react';
import {
  AlertCircle,
  Cpu,
  Gamepad2,
  HardDrive,
  MemoryStick,
  Layout,
  Box,
  Wind,
  Zap,
  FileDown,
  Loader2,
  Gem,
} from 'lucide-react';
import { exportToPDF } from '../utils/pdfExport';
import { composeBuild } from '../utils/curator';
import Checkout from './checkout';

const PRESETS = [
  { label: 'Starter', value: '800', preset: 'budget', goal: 'a careful entry build' },
  { label: 'Gaming', value: '1800', preset: 'gaming', goal: 'a high-refresh gaming rig' },
  { label: 'Studio', value: '3500', preset: 'workstation', goal: 'a rendering and editing workstation' },
  { label: 'Flagship', value: '5000', preset: 'extreme', goal: 'a no-compromise flagship build' },
];

const iconMap = {
  cpu: <Cpu size={18} />,
  gpu: <Gamepad2 size={18} />,
  storage: <HardDrive size={18} />,
  ram: <MemoryStick size={18} />,
  motherboard: <Layout size={18} />,
  case: <Box size={18} />,
  cooling: <Wind size={18} />,
  psu: <Zap size={18} />,
};

const Questions = () => {
  const [budget, setBudget] = useState('1800');
  const [preset, setPreset] = useState('gaming');
  const [exporting, setExporting] = useState(false);
  const [build, setBuild] = useState(null);
  const [error, setError] = useState(null);

  const handleExport = async () => {
    setExporting(true);
    await exportToPDF('checked-build-result', `Checked-Build-${build.total}.pdf`);
    setExporting(false);
  };

  const handleBuild = () => {
    const value = Number(budget);
    if (!value || value < 600) {
      setBuild(null);
      setError('A checked build starts at $600. Raise the budget and try again.');
      return;
    }
    setError(null);
    setBuild(composeBuild(preset, value));
  };

  return (
    <div className="fold-panel">
      <span className="fold-tab" aria-hidden="true">Budget fold</span>

      <h3 className="panel-title">Build from a budget</h3>
      <p className="panel-lede">One budget, one intent, one checked sheet.</p>

      <div className="preset-slots" role="group" aria-label="What is the build for?">
        {PRESETS.map((item) => (
          <button
            key={item.label}
            type="button"
            aria-pressed={preset === item.preset}
            className={`slot-button ${preset === item.preset ? 'is-active' : ''}`}
            onClick={() => {
              setBudget(item.value);
              setPreset(item.preset);
            }}
          >
            <span className="slot-mark" aria-hidden="true" />
            <span className="slot-copy">
              <span className="slot-label">{item.label}</span>
              <span className="slot-note">{item.goal}</span>
            </span>
            <span className="slot-budget">${item.value}</span>
          </button>
        ))}
      </div>

      <div className="guided-form">
        <label className="budget-field">
          <span className="budget-prefix">$</span>
          <input
            type="number"
            value={budget}
            onChange={(event) => setBudget(event.target.value)}
            className="budget-input"
            placeholder="Enter a budget"
            aria-label="Budget in USD"
          />
        </label>
        <button type="button" className="btn btn-primary" onClick={handleBuild}>
          <Gem size={17} aria-hidden="true" />
          Build this sheet
        </button>
      </div>

      {error && (
        <div className="notice" role="alert">
          <AlertCircle size={19} className="shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      {build && (
        <div className="result-wrap fold-open" key={`${build.total}-${preset}`}>
          <div id="checked-build-result" className="result-sheet">
            <div className="result-header">
              <span>Checked sheet</span>
              <span>{preset} plan</span>
            </div>

            <div>
              {build.items.map((item) => (
                <div className="result-row" key={item.category}>
                  <div className="result-icon">
                    {item.image ? (
                      <img src={item.image} alt="" loading="lazy" />
                    ) : (
                      iconMap[item.category] || <Cpu size={18} />
                    )}
                  </div>
                  <div>
                    <p className="result-label">{item.label}</p>
                    <p className="result-name">{item.name}</p>
                    <p className="result-reason">{item.rationale}</p>
                  </div>
                  <div>
                    <p className="result-price">${item.price}</p>
                    <a
                      className="result-vendor"
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {item.vendor}
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <div className="result-total">
              <div>
                <span className="result-total-label">Sheet total</span>
                <span className="result-total-label">Needs a {build.requiredPsu}W supply</span>
              </div>
              <span className="result-total-value">${build.total}</span>
            </div>

            {build.overBudget && (
              <div className="over-budget">
                Over budget by ${build.overBudgetBy} — every part is already at its lowest viable
                tier.
              </div>
            )}
          </div>

          <div className="action-row">
            <button
              type="button"
              className="btn btn-quiet"
              onClick={handleExport}
              disabled={exporting}
            >
              {exporting ? <Loader2 className="animate-spin" size={17} /> : <FileDown size={17} />}
              {exporting ? 'Preparing...' : 'Download the sheet (PDF)'}
            </button>
            <Checkout
              amount={build.total}
              label="Back this build"
              className="btn btn-sage"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Questions;
