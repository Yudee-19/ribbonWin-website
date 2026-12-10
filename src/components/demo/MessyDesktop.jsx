import { Fragment } from 'preact';
import { DemoLogic } from './logic.js';

// Generated from the Claude Design canvas (LiveDemo board), then kept by hand.
export default class MessyDesktop extends DemoLogic {
  // The messy desktop needs no timers or autoplay: it only reacts to clicks, drags and keys.
  // Its windows rise in once, the first time the desktop scrolls into view.
  // On phones the desktop is drawn at a laptop-like width and scaled down to fit, like a screenshot,
  // so the windows keep their proportions instead of squeezing into a 340px-wide box.
  fitPhone() {
    var el = this.mdEl, w = el ? el.clientWidth : 0;
    var s = (w && window.innerWidth <= 720) ? Math.min(1, w / this.PHONE_W) : 1;
    if (Math.abs(s - (this.state.mdScale || 1)) > 0.001) this.setState({ mdScale: s });
  }
  componentDidMount() {
    var self = this;
    this.PHONE_W = 640;
    this.fitPhone(); this.onFit = function () { self.fitPhone(); }; window.addEventListener('resize', this.onFit);
    if (this.reduced() || typeof IntersectionObserver === 'undefined') { this.setState({ mdIn: true }); return; }
    this.io = new IntersectionObserver(function (entries) {
      if (entries.some(function (e) { return e.isIntersecting; })) { self.setState({ mdIn: true }); self.io.disconnect(); }
    }, { threshold: 0.35 });
    var target = this.mdEl || (this.base && this.base.querySelector && this.base.querySelector('.rw-md-area')) || this.base;
    if (target) this.io.observe(target); else this.setState({ mdIn: true });
  }
  componentWillUnmount() { if (this.io) this.io.disconnect(); window.removeEventListener('resize', this.onFit); }

  render() {
    const v = this.renderVals();
    const ms = this.state.mdScale || 1;
    return (
      <>
<section class="rw-sec" id="how" aria-label="Try it on a messy desktop" style="background: linear-gradient(180deg, #1b1d45 0%, #2c2f63 18%, #5a4f8f 40%, #c9a3c4 72%, #f6f3f8 100%); padding: 110px clamp(20px, 5vw, 80px) 40px">
    <div style="max-width: 1200px; margin: 0 auto">
      <h2 style="margin: 0; font: 700 clamp(34px, 3.8vw, 56px)/1 'Familjen Grotesk', sans-serif; letter-spacing: -0.035em; color: #ffffff">From a messy desktop to one tidy strip</h2>
      <p style="margin: 16px 0 0; max-width: 560px; font-size: 17px; line-height: 1.6; color: #dcd8ee">This desktop is messy on purpose. Open the RibbonWin menu in the corner, turn tiling on, then try a layout.</p>

      <div class="rw-md" style="position: relative; margin-top: 36px; height: 560px; border-radius: 18px; overflow: hidden; box-shadow: 0 0 0 1px rgba(14,20,48,.08), 0 30px 60px -36px rgba(14,20,48,.5)">
        <img src="/images/photo-5.jpg" alt="" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover" />
        <div ref={v.mdRef} class="rw-md-area" tabIndex="0" role="group" aria-label="Demo desktop. Drag sideways to slide the strip, click a window to focus it, or use the left and right arrow keys." onKeyDown={v.mdKey} onPointerDown={v.mdDown} onWheel={v.mdWheel} style={`position: absolute; left: 0; right: 0; top: 0; bottom: 40px; touch-action: pan-y; cursor: ${v.mdCursor}; outline: none`}>
          <div class="rw-md-hint" style="position: absolute; z-index: 15; left: 14px; top: 14px; max-width: calc(100% - 28px); padding: 7px 12px; border-radius: 999px; background: rgba(14,20,48,0.62); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); color: #ffffff; font-size: 13px; pointer-events: none">{v.mdHint}</div>
          <div class="rw-md-stage" style={`position: absolute; left: 0; top: 0; width: ${100 / ms}%; height: ${100 / ms}%; transform: scale(${ms}); transform-origin: 0 0`}>
          {(v.mini).map((w, i) => (<Fragment key={i}>
            <div data-anim onClick={w.pick} style={`position: absolute; left: ${w.l}; top: ${w.t}; width: ${w.w}; height: ${w.h}; z-index: ${w.z}; opacity: ${w.op}; animation: ${w.ent}; transition: ${w.tr}; display: flex; flex-direction: column; border-radius: 8px; overflow: hidden; background: ${w.bg}; box-shadow: ${w.shadow}; user-select: none`}>
              <div style={`height: 26px; flex: none; display: flex; align-items: center; gap: 7px; padding-left: 10px; font-size: 11px; background: ${w.bar}; color: ${w.barText}`}>{(w.hasLogo) && (<Fragment><img src={w.logo} alt="" style="width: 13px; height: 13px; object-fit: contain" /></Fragment>)}{(w.noLogo) && (<Fragment><span style={`width: 11px; height: 11px; border-radius: 3px; background: ${w.icon}`}></span></Fragment>)}<span style="flex: 1; white-space: nowrap; overflow: hidden">{w.title}</span><span aria-hidden="true" style="padding-right: 10px; letter-spacing: 9px; font-size: 10px">–□✕</span></div>
              <div style="flex: 1; min-height: 0; position: relative; overflow: hidden">
                {(w.isBrowser) && (<Fragment><div style="padding: 10px 12px"><div style="height: 14px; border-radius: 7px; background: #f0f0f0; margin-bottom: 10px"></div><img src="/images/article-station.jpg" alt="" style="display: block; width: 100%; height: 120px; object-fit: cover; border-radius: 5px" /><div style="font: 700 14px/1.2 Georgia, serif; color: #1d1d1b; margin-top: 8px">Night trains across Europe</div><div style="font: 11px/1.5 Georgia, serif; color: #555555; margin-top: 4px">Fall asleep in Vienna and wake up in Venice.</div></div></Fragment>)}
                {(w.isCode) && (<Fragment><div style="padding: 10px 12px; font: 11px/1.6 'Cascadia Code', Consolas, monospace; color: #cccccc; white-space: pre"><div><span style="color: #569cd6">public int</span> <span style="color: #dcdcaa">ScrollFor</span>(<span style="color: #4ec9b0">Column</span> col)</div><div>{'{'}</div><div>    <span style="color: #c586c0">if</span> (left &lt; Scroll)</div><div>        <span style="color: #c586c0">return</span> left;</div><div>    <span style="color: #c586c0">return</span> Scroll;</div><div>{'}'}</div></div></Fragment>)}
                {(w.isMusic) && (<Fragment><div style="padding: 12px; display: flex; gap: 10px; align-items: flex-end"><img src="/images/album-monet.jpg" alt="" style="width: 70px; height: 70px; object-fit: cover; border-radius: 4px" /><div style="color: #ffffff"><div style="font-size: 10px; color: #b3b3b3">Album</div><div style="font-size: 16px; font-weight: 800">Slow Morning</div><div style="font-size: 10px; color: #b3b3b3">The Paper Lanterns</div></div></div><div style="margin: 4px 12px; height: 3px; border-radius: 2px; background: #4d4d4d"><div style="width: 40%; height: 100%; border-radius: 2px; background: #1ed760"></div></div></Fragment>)}
                {(w.isNotes) && (<Fragment><div style="padding: 10px 12px; font: 12px/1.6 Consolas, monospace; color: #1b1b1b; white-space: pre-wrap">{`Today
[x] Reply to Priya
[x] Book the sleeper
[ ] Review the header
[ ] Water the plants`}</div></Fragment>)}
                {(w.isMail) && (<Fragment><div style="font-size: 11px; color: #242424"><div style="display: flex; gap: 8px; padding: 8px 10px; background: #cfe4fa"><span style="width: 22px; height: 22px; flex: none; border-radius: 50%; background: #ca5010"></span><span><b style="display: block">Priya Nair</b>Slides for Thursday</span></div><div style="display: flex; gap: 8px; padding: 8px 10px"><span style="width: 22px; height: 22px; flex: none; border-radius: 50%; background: #038387"></span><span><b style="display: block">Tomás Ortega</b>Venue for the offsite</span></div><div style="display: flex; gap: 8px; padding: 8px 10px"><span style="width: 22px; height: 22px; flex: none; border-radius: 50%; background: #8764b8"></span><span><b style="display: block">Mei Chen</b>Photos from Saturday</span></div></div></Fragment>)}
              </div>
            </div>
          </Fragment>))}
          </div>
        </div>

        <div class="rw-tray" data-anim style={`opacity: ${v.mdOp}; animation: ${v.mdTrayAnim}; position: absolute; z-index: 20; right: 14px; bottom: 52px; width: 300px; max-width: calc(100% - 28px); padding: 16px; border-radius: 10px; background: rgba(243,243,243,0.94); backdrop-filter: blur(24px); -webkit-backdrop-filter: blur(24px); box-shadow: 0 0 0 1px rgba(0,0,0,.1), 0 24px 48px -20px rgba(0,0,0,.55); color: #1b1b1b`}>
          <div style="display: flex; align-items: center; gap: 10px">
            <svg width="20" height="18" viewBox="0 0 22 20" aria-hidden="true"><rect x="0" y="2" width="6" height="16" rx="2" fill={v.trayIcon} opacity=".6"></rect><rect x="8" y="0" width="8" height="20" rx="2" fill={v.trayIcon}></rect><rect x="18" y="2" width="4" height="16" rx="2" fill={v.trayIcon} opacity=".6"></rect></svg>
            <span style="flex: 1"><span style="display: block; font-size: 14px; font-weight: 600">RibbonWin</span><span style="display: block; font-size: 12px; color: #5c5c5c">{v.trayStatus}</span></span>
            <button type="button" role="switch" aria-checked={v.tileOnStr} aria-label="Tiling" onClick={v.toggleTile} style={`position: relative; width: 44px; height: 22px; flex: none; border-radius: 11px; border: 1px solid ${v.switchBorder}; background: ${v.switchBg}; cursor: pointer; padding: 0`}><span data-anim style={`position: absolute; top: 3px; left: ${v.knobLeft}; width: 14px; height: 14px; border-radius: 50%; background: ${v.knobBg}; transition: left 180ms cubic-bezier(.23,1,.32,1)`}></span></button>
          </div>
          <div style="margin-top: 14px; font-size: 12px; color: #5c5c5c">Layouts</div>
          <div style="margin-top: 8px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px">
            {(v.trayLayouts).map((b, i) => (<Fragment key={i}>
              <button type="button" onClick={b.pick} aria-pressed={b.pressed} style={`min-height: 44px; display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 6px 4px; border-radius: 6px; border: 1px solid ${b.border}; background: ${b.bg}; font: 11px 'Segoe UI', sans-serif; color: #1b1b1b; cursor: pointer`}>
                <span aria-hidden="true" style={`width: 34px; height: 20px; display: grid; gap: 2px; grid-template-columns: ${b.cols}; grid-template-rows: ${b.rows}`}>{(b.cells).map((c, i) => (<Fragment key={i}><span style="border-radius: 1.5px; background: #5c5c5c"></span></Fragment>))}</span>
                {b.name}
              </button>
            </Fragment>))}
          </div>
        </div>

        <div style="position: absolute; z-index: 21; left: 0; right: 0; bottom: 0; height: 40px; display: flex; align-items: center; justify-content: center; gap: 4px; background: rgba(32,34,52,0.72); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px)">
          <img src="/logos/windows.svg" alt="" style="width: 18px; height: 18px; margin-right: 6px" />
          {(v.mdDock).map((d, i) => (<Fragment key={i}>
            <button type="button" onClick={d.pick} aria-label={d.name} style={`position: relative; width: 36px; height: 36px; border: 0; border-radius: 5px; display: grid; place-items: center; cursor: pointer; background: ${d.bg}`}>
              {(d.hasLogo) && (<Fragment><img src={d.logo} alt="" style="width: 20px; height: 20px; object-fit: contain" /></Fragment>)}
              {(d.noLogo) && (<Fragment><svg width="20" height="20" viewBox="0 0 14 14" aria-hidden="true"><rect x="2" y="1" width="10" height="12" rx="1.5" fill="#ffffff" stroke="#0f6cbd" stroke-width="1.2"></rect><path d="M4 4.5h6M4 7h6M4 9.5h4" stroke="#0f6cbd" stroke-width="1"></path></svg></Fragment>)}
              <span style={`position: absolute; bottom: 1px; left: 50%; height: 3px; border-radius: 2px; transform: translateX(-50%); width: ${d.barW}; background: ${d.barBg}`}></span>
            </button>
          </Fragment>))}
          <span class="rw-hide-m" style="position: absolute; right: 14px; display: flex; align-items: center; gap: 8px; color: #ffffff; font-size: 11px"><svg width="16" height="14" viewBox="0 0 22 20" aria-hidden="true"><rect x="0" y="2" width="6" height="16" rx="2" fill={v.trayIcon2} opacity=".7"></rect><rect x="8" y="0" width="8" height="20" rx="2" fill={v.trayIcon2}></rect><rect x="18" y="2" width="4" height="16" rx="2" fill={v.trayIcon2} opacity=".7"></rect></svg>9:41</span>
        </div>
      </div>
    </div>
  </section>
      </>
    );
  }
}
