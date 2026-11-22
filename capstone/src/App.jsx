import { useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Questions from './components/Questions';
import Build from './components/Build';

function App() {
  const buildSectionRef = useRef(null);
  const manualBuildRef = useRef(null);

  const scrollToBuild = () => {
    buildSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToManualBuild = () => {
    manualBuildRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen">
      <Navbar onNewBuild={scrollToBuild} onManual={scrollToManualBuild} />

      <Hero onGuided={scrollToBuild} onManual={scrollToManualBuild} />

      <section ref={buildSectionRef} className="section">
        <div className="page-width">
          <div className="section-head">
            <h2 className="section-title">Begin with one turn.</h2>
            <p className="section-lede">
              Name a budget and an intent, or choose every part yourself. The checks live inside the
              mechanism, not on a badge at the end.
            </p>
          </div>

          <div className="guided-layout">
            <div>
              <div className="proof-list">
                {[
                  {
                    tag: 'Budget',
                    title: 'Every category gets its share',
                    body: 'A preset spreads the budget across all eight required parts.',
                  },
                  {
                    tag: 'Fit',
                    title: 'The joints really meet',
                    body: 'Socket, memory type, case clearance and power headroom are checked on every turn.',
                  },
                  {
                    tag: 'Source',
                    title: 'One parts catalogue',
                    body: 'Guided and hand-built sheets draw from the same catalogue, under the same rules.',
                  },
                ].map((item) => (
                  <div className="proof-row" key={item.tag}>
                    <span className="proof-tag">{item.tag}</span>
                    <div>
                      <h3 className="proof-title">{item.title}</h3>
                      <p className="proof-copy">{item.body}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="proof-note">
                <p className="proof-note-title">No mystery in the mechanism</p>
                <p>
                  The guided route uses rules and scoring, with no prompt and no random draw. The same budget
                  and intent always fold into the same build.
                </p>
              </div>
            </div>

            <Questions />
          </div>
        </div>
      </section>

      <section
        ref={manualBuildRef}
        id="manual-configurator"
        className="manual-section paper-grain"
      >
        <div className="page-width">
          <div className="manual-head">
            <h2 className="section-title">Choose every fold yourself.</h2>
            <p className="section-lede">
              The same checks stay on the sheet as you choose. One fold opens the next compatible
              part until the build is complete.
            </p>
          </div>
          <Build />
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-brand">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="12" cy="13" r="7" stroke="currentColor" strokeWidth="1.6" />
            <path d="M12 13V4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="12" cy="3.5" r="2.2" fill="currentColor" />
          </svg>
          PART<span>PICKER</span>
        </div>
        <p>Rules, not prompts · Checks you can read · One honest sheet</p>
      </footer>
    </div>
  );
}

export default App;
