import Checkout from './checkout';
import { composeBuild } from '../utils/curator';

const EXAMPLE = composeBuild('gaming', 1800);

const findItem = (label) => EXAMPLE.items.find((item) => item.label === label);

const Hero = ({ onGuided, onManual }) => {
  const processor = findItem('Processor');
  const board = findItem('Motherboard');
  const power = findItem('Power Supply');

  return (
    <section className="hero paper-grain">
      <div className="page-width hero-grid">
        <div>
          <h1 className="hero-title">
            <span className="hero-line">One turn. One part.</span>
            <span className="hero-line hero-line-accent">One checked build.</span>
          </h1>

          <p className="hero-copy">
            Name a budget or choose the parts yourself. Each turn opens one more joint, while the
            socket, memory, clearance and power checks stay on the sheet.
          </p>

          <div className="hero-actions">
            <button type="button" className="btn btn-primary" onClick={onGuided}>
              Build from a budget
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 12h13m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button type="button" className="btn btn-quiet" onClick={onManual}>
              Choose parts by hand
            </button>
          </div>

          <div className="hero-rule">
            <span>Rules, not prompts</span>
            <span>The same inputs fold the same way</span>
          </div>

          <div className="support-fold" id="support">
            <span>Keep the press running</span>
            <Checkout label="Contribute" allowCustomAmount={true} className="donate-control" />
          </div>
        </div>

        <div className="figure-stage" aria-hidden="true">
          <div className="figure-topline">
            <span>Example: gaming · $1,800</span>
            <span>Sheet 01</span>
          </div>

          <div className="paper-fold fold-a">
            <p className="fold-label">Step 04 · Processor</p>
            <p className="fold-title">{processor?.name}</p>
            <p className="fold-price">${processor?.price} · {processor?.socket} socket</p>
          </div>

          <div className="paper-fold fold-b">
            <p className="fold-label">Step 10 · Board</p>
            <p className="fold-title">{board?.name}</p>
            <p className="fold-price">${board?.price} · {board?.ramType} memory</p>
          </div>

          <div className="paper-fold fold-c">
            <p className="fold-label">Check · Power</p>
            <p className="fold-title">{EXAMPLE.requiredPsu}W required</p>
            <p className="fold-price">{power?.name}</p>
          </div>

          <div className="crank-disk">
            <span className="crank-arm" style={{ '--turn': '28deg' }} />
          </div>

          <div className="figure-caption">
            <span>Turn to advance</span>
            <span>Inspect before you commit</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
