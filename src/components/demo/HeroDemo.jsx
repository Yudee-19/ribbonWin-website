import { Fragment } from 'preact';
import { DemoLogic } from './logic.js';
import { STORE_URL } from '../../lib/site';

// Generated from the Claude Design canvas (LiveDemo board), then kept by hand.
export default class HeroDemo extends DemoLogic {
  render() {
    const v = this.renderVals();
    return (
      <>
<section ref={v.stageRef} class="rw-hero" tabIndex="0" onKeyDown={v.onKey} aria-label="RibbonWin demo on a Windows desktop. Use the left and right arrow keys to move between windows." style="position: relative; height: 100vh; height: 100svh; min-height: 560px; max-height: 1000px; overflow: hidden; background: #26305e; outline: none">

    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style="position: absolute; inset: 0; width: 100%; height: 100%">
      <defs>
        <linearGradient id="rwsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f2754"></stop><stop offset=".42" stop-color="#5a4f8f"></stop><stop offset=".68" stop-color="#c76a86"></stop><stop offset=".86" stop-color="#f6b38a"></stop><stop offset="1" stop-color="#ffd9a8"></stop></linearGradient>
        <radialGradient id="rwsun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff3d1"></stop><stop offset=".45" stop-color="#ffd58a"></stop><stop offset="1" stop-color="#ffd58a" stop-opacity="0"></stop></radialGradient>
        <linearGradient id="rwtrail" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#ffffff" stop-opacity="1"></stop><stop offset="1" stop-color="#ffffff" stop-opacity="0"></stop></linearGradient><filter id="rwsoft" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="14"></feGaussianBlur></filter>
        <linearGradient id="rwlake" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2a98a"></stop><stop offset="1" stop-color="#3b3a6e"></stop></linearGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#rwsky)"></rect>
      <g fill="#ffffff"><circle data-anim cx="683" cy="89" r="1" style="animation: rwtwinkle 5.1s ease-in-out 0.4s infinite"></circle><circle data-anim cx="1117" cy="60" r="0.9" style="animation: rwtwinkle 4.8s ease-in-out 5.5s infinite"></circle><circle data-anim cx="459" cy="31" r="0.7" style="animation: rwtwinkle 4.2s ease-in-out 0.4s infinite"></circle><circle data-anim cx="205" cy="294" r="1" style="animation: rwtwinkle 2.6s ease-in-out 3.4s infinite"></circle><circle data-anim cx="477" cy="310" r="0.7" style="animation: rwtwinkle 4.8s ease-in-out 2.4s infinite"></circle><circle data-anim cx="472" cy="35" r="1.1" style="animation: rwtwinkle 5.9s ease-in-out 1.7s infinite"></circle><circle data-anim cx="315" cy="288" r="0.7" style="animation: rwtwinkle 4.7s ease-in-out 3.4s infinite"></circle><circle data-anim cx="1416" cy="104" r="0.7" style="animation: rwtwinkle 4.8s ease-in-out 3.8s infinite"></circle><circle data-anim cx="782" cy="61" r="1.1" style="animation: rwtwinkle 5.3s ease-in-out 3.4s infinite"></circle><circle data-anim cx="1287" cy="117" r="1" style="animation: rwtwinkle 5.2s ease-in-out 2.6s infinite"></circle><circle data-anim cx="663" cy="250" r="1.1" style="animation: rwtwinkle 6.2s ease-in-out 2.2s infinite"></circle><circle data-anim cx="528" cy="104" r="1.3" style="animation: rwtwinkle 5.6s ease-in-out 0.5s infinite"></circle><circle data-anim cx="634" cy="280" r="1" style="animation: rwtwinkle 6.0s ease-in-out 4.4s infinite"></circle><circle data-anim cx="609" cy="323" r="0.7" style="animation: rwtwinkle 2.9s ease-in-out 2.5s infinite"></circle><circle data-anim cx="1570" cy="187" r="0.8" style="animation: rwtwinkle 6.2s ease-in-out 2.5s infinite"></circle><circle data-anim cx="1388" cy="51" r="1.6" style="animation: rwtwinkle 4.7s ease-in-out 4.7s infinite"></circle><circle data-anim cx="662" cy="186" r="1.3" style="animation: rwtwinkle 3.8s ease-in-out 3.0s infinite"></circle><circle data-anim cx="954" cy="47" r="1.6" style="animation: rwtwinkle 2.8s ease-in-out 1.6s infinite"></circle><circle data-anim cx="1447" cy="45" r="0.7" style="animation: rwtwinkle 5.4s ease-in-out 1.9s infinite"></circle><circle data-anim cx="1203" cy="240" r="0.9" style="animation: rwtwinkle 5.3s ease-in-out 5.3s infinite"></circle><circle data-anim cx="730" cy="23" r="1" style="animation: rwtwinkle 3.9s ease-in-out 3.7s infinite"></circle><circle data-anim cx="1031" cy="42" r="0.8" style="animation: rwtwinkle 5.5s ease-in-out 0.8s infinite"></circle><circle data-anim cx="527" cy="215" r="1" style="animation: rwtwinkle 6.2s ease-in-out 3.0s infinite"></circle><circle data-anim cx="360" cy="241" r="1" style="animation: rwtwinkle 4.7s ease-in-out 5.3s infinite"></circle><circle data-anim cx="901" cy="293" r="0.9" style="animation: rwtwinkle 5.3s ease-in-out 5.9s infinite"></circle><circle data-anim cx="1418" cy="206" r="0.8" style="animation: rwtwinkle 3.0s ease-in-out 1.1s infinite"></circle><circle data-anim cx="495" cy="131" r="0.7" style="animation: rwtwinkle 4.4s ease-in-out 3.5s infinite"></circle><circle data-anim cx="558" cy="156" r="0.7" style="animation: rwtwinkle 3.0s ease-in-out 3.2s infinite"></circle><circle data-anim cx="1268" cy="175" r="0.8" style="animation: rwtwinkle 5.2s ease-in-out 3.1s infinite"></circle><circle data-anim cx="1284" cy="39" r="1" style="animation: rwtwinkle 6.1s ease-in-out 4.7s infinite"></circle><circle data-anim cx="1413" cy="298" r="1" style="animation: rwtwinkle 4.0s ease-in-out 2.4s infinite"></circle><circle data-anim cx="1006" cy="217" r="0.7" style="animation: rwtwinkle 3.2s ease-in-out 5.9s infinite"></circle><circle data-anim cx="922" cy="95" r="0.7" style="animation: rwtwinkle 3.8s ease-in-out 0.3s infinite"></circle><circle data-anim cx="20" cy="302" r="0.8" style="animation: rwtwinkle 4.6s ease-in-out 5.7s infinite"></circle><circle data-anim cx="1276" cy="25" r="0.7" style="animation: rwtwinkle 6.0s ease-in-out 3.7s infinite"></circle><circle data-anim cx="324" cy="141" r="0.9" style="animation: rwtwinkle 4.9s ease-in-out 2.8s infinite"></circle><circle data-anim cx="256" cy="261" r="1" style="animation: rwtwinkle 4.4s ease-in-out 1.9s infinite"></circle><circle data-anim cx="315" cy="64" r="1.3" style="animation: rwtwinkle 3.8s ease-in-out 1.6s infinite"></circle><circle data-anim cx="1437" cy="94" r="1.1" style="animation: rwtwinkle 2.5s ease-in-out 5.7s infinite"></circle><circle data-anim cx="1101" cy="197" r="0.8" style="animation: rwtwinkle 5.2s ease-in-out 5.5s infinite"></circle><circle data-anim cx="1572" cy="282" r="0.9" style="animation: rwtwinkle 6.4s ease-in-out 5.2s infinite"></circle><circle data-anim cx="1445" cy="145" r="1.1" style="animation: rwtwinkle 3.9s ease-in-out 1.0s infinite"></circle><circle data-anim cx="476" cy="284" r="1.1" style="animation: rwtwinkle 5.6s ease-in-out 2.0s infinite"></circle><circle data-anim cx="476" cy="325" r="1.6" style="animation: rwtwinkle 5.6s ease-in-out 4.5s infinite"></circle><circle data-anim cx="419" cy="134" r="1.6" style="animation: rwtwinkle 4.0s ease-in-out 4.8s infinite"></circle><circle data-anim cx="429" cy="277" r="1" style="animation: rwtwinkle 3.9s ease-in-out 0.2s infinite"></circle><circle cx="310" cy="110" r="5" fill="#ffffff" opacity=".12"></circle><circle data-anim cx="310" cy="110" r="1.8" style="animation: rwtwinkle 3.8s ease-in-out infinite"></circle><circle cx="1180" cy="80" r="5" fill="#ffffff" opacity=".12"></circle><circle data-anim cx="1180" cy="80" r="1.8" style="animation: rwtwinkle 3.8s ease-in-out infinite"></circle><circle cx="760" cy="170" r="5" fill="#ffffff" opacity=".12"></circle><circle data-anim cx="760" cy="170" r="1.8" style="animation: rwtwinkle 3.8s ease-in-out infinite"></circle></g>
      <g data-anim style="animation: rwshoot 11s cubic-bezier(.3,.1,.3,1) 3s infinite; opacity: 0"><line x1="1320" y1="70" x2="1420" y2="26" stroke="url(#rwtrail)" stroke-width="2" stroke-linecap="round"></line></g>
      <g data-anim style="animation: rwshoot 17s cubic-bezier(.3,.1,.3,1) 10s infinite; opacity: 0"><line x1="760" y1="40" x2="840" y2="5" stroke="url(#rwtrail)" stroke-width="1.6" stroke-linecap="round"></line></g>
      <circle data-anim cx="1080" cy="610" r="230" fill="url(#rwsun)" style="transform-box: fill-box; transform-origin: center; animation: rwglow 7s ease-in-out infinite"></circle>
      <g filter="url(#rwsoft)"><g data-anim style="animation: rwdrift 140s linear infinite"><ellipse cx="140" cy="330" rx="180" ry="22" fill="#ffe7f0" opacity="0.16"></ellipse><ellipse cx="520" cy="290" rx="240" ry="26" fill="#ffe7f0" opacity="0.12"></ellipse><ellipse cx="900" cy="350" rx="200" ry="20" fill="#ffe7f0" opacity="0.14"></ellipse><ellipse cx="1290" cy="300" rx="260" ry="28" fill="#ffe7f0" opacity="0.12"></ellipse><ellipse cx="1500" cy="380" rx="160" ry="18" fill="#ffe7f0" opacity="0.15"></ellipse><ellipse cx="1740" cy="330" rx="180" ry="22" fill="#ffe7f0" opacity="0.16"></ellipse><ellipse cx="2120" cy="290" rx="240" ry="26" fill="#ffe7f0" opacity="0.12"></ellipse><ellipse cx="2500" cy="350" rx="200" ry="20" fill="#ffe7f0" opacity="0.14"></ellipse><ellipse cx="2890" cy="300" rx="260" ry="28" fill="#ffe7f0" opacity="0.12"></ellipse><ellipse cx="3100" cy="380" rx="160" ry="18" fill="#ffe7f0" opacity="0.15"></ellipse></g></g><circle cx="1080" cy="610" r="62" fill="#fff0c8"></circle>
      <path d="M0 560 C180 520 300 470 470 500 C640 530 720 450 900 470 C1080 490 1200 430 1360 455 C1480 474 1550 500 1600 490 V900 H0Z" fill="#8a5f9a" opacity=".75"></path>
      <path d="M0 610 C160 580 260 540 420 565 C600 593 700 540 860 560 C1040 582 1140 545 1300 560 C1440 573 1530 600 1600 590 V900 H0Z" fill="#5d4a86"></path>
      <rect y="640" width="1600" height="260" fill="url(#rwlake)"></rect>
      <g><rect data-anim x="1010" y="656" width="140" height="3" rx="1.5" fill="#fff4d6" style="transform-box: fill-box; transform-origin: center; animation: rwshimmer 3.0s ease-in-out 0.0s infinite"></rect><rect data-anim x="1030" y="672" width="100" height="3" rx="1.5" fill="#fff4d6" style="transform-box: fill-box; transform-origin: center; animation: rwshimmer 3.7s ease-in-out 0.4s infinite"></rect><rect data-anim x="1050" y="690" width="60" height="2" rx="1.5" fill="#fff4d6" style="transform-box: fill-box; transform-origin: center; animation: rwshimmer 4.4s ease-in-out 0.8s infinite"></rect><rect data-anim x="990" y="708" width="180" height="2" rx="1.5" fill="#fff4d6" style="transform-box: fill-box; transform-origin: center; animation: rwshimmer 5.1s ease-in-out 1.2s infinite"></rect><rect data-anim x="1045" y="724" width="90" height="2" rx="1.5" fill="#fff4d6" style="transform-box: fill-box; transform-origin: center; animation: rwshimmer 5.8s ease-in-out 1.6s infinite"></rect></g>
      <path d="M0 700 C200 660 330 690 520 670 C700 650 820 700 1000 690 C1200 680 1330 640 1600 668 V900 H0Z" fill="#2c2f63"></path>
      <path d="M0 790 C240 760 420 800 640 780 C900 757 1100 800 1340 776 C1460 764 1540 770 1600 772 V900 H0Z" fill="#1b1d45"></path>
    </svg>

    <header style="position: absolute; z-index: 6; left: 0; right: 0; top: 0; padding: 22px clamp(20px, 4vw, 56px); display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px; color: #ffffff">
      <a href="#" aria-label="RibbonWin home" style="display: flex; align-items: center; gap: 10px; font: 600 17px 'Familjen Grotesk', sans-serif; text-decoration: none; color: #ffffff">
        <svg width="22" height="20" viewBox="0 0 22 20" aria-hidden="true"><rect x="0" y="2" width="6" height="16" rx="2" fill="#ffffff" opacity=".6"></rect><rect x="8" y="0" width="8" height="20" rx="2" fill={v.accent}></rect><rect x="18" y="2" width="4" height="16" rx="2" fill="#ffffff" opacity=".6"></rect></svg>
        RibbonWin
      </a>
      <nav aria-label="Main" style="display: flex; gap: 26px; align-items: center; flex-wrap: wrap; font-size: 14px">
        <a href="#how" class="rw-hide-m" style="text-decoration: none; color: #ffffff">How it works</a>
        <a href="#features" class="rw-hide-m" style="text-decoration: none; color: #ffffff">Features</a>
        <a href="#faq" class="rw-hide-m" style="text-decoration: none; color: #ffffff">Questions</a>
        <a href={STORE_URL} style={`display: inline-flex; align-items: center; min-height: 44px; padding: 10px 16px; border-radius: 10px; background: ${v.accent}; color: #0e1430; font-weight: 600; text-decoration: none`}>Get it free</a>
      </nav>
    </header>

    <div class="rw-hero-copy" style="position: absolute; z-index: 5; left: clamp(20px, 4vw, 56px); top: clamp(92px, 11vh, 120px); max-width: min(1000px, 62vw); color: #ffffff">
      <h1 style="margin: 0; font: 700 clamp(36px, 4.8vw, 74px)/0.95 'Familjen Grotesk', sans-serif; letter-spacing: -0.035em; text-wrap: balance"><span class="rw-w" style="animation-delay: 120ms">Keep</span> <span class="rw-w" style="animation-delay: 190ms">every</span> <span class="rw-w" style="animation-delay: 260ms">window</span> <span class="rw-w" style="animation-delay: 330ms">full</span> <span class="rw-w" style="animation-delay: 400ms">size.</span> <span class="rw-w" style="animation-delay: 470ms">Scroll</span> <span class="rw-w" style="animation-delay: 540ms">between</span> <span class="rw-w" style="animation-delay: 610ms">them.</span></h1>
      <p class="rw-hide-m rw-rise" style="animation-delay: 720ms; margin: 16px 0 0; font-size: clamp(16px, 1.35vw, 19px); line-height: 1.5; max-width: 480px; color: #e8e8f2">RibbonWin lines up your apps side by side on one strip. A new window opens next to the one you're using, and the rest keep their size.</p>
      <div class="rw-rise" style="animation-delay: 880ms; display: flex; gap: 16px; align-items: center; margin-top: 26px; flex-wrap: wrap">
        <a href={STORE_URL} style={`display: inline-flex; align-items: center; gap: 10px; min-height: 48px; padding: 12px 20px; border-radius: 10px; background: ${v.accent}; color: #0e1430; font-weight: 600; font-size: 16px; text-decoration: none`}>
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><rect width="8" height="8" fill="#0e1430"></rect><rect x="10" width="8" height="8" fill="#0e1430"></rect><rect y="10" width="8" height="8" fill="#0e1430"></rect><rect x="10" y="10" width="8" height="8" fill="#0e1430"></rect></svg>
          <span style="display: flex; flex-direction: column"><span style="font-weight: 500; font-size: 11px; color: #3a3f5c">Get it from the</span>Microsoft Store</span>
        </a>
        <span style="font-size: 14px; color: #e0e0ec">Free for Windows 11</span>
      </div>
    </div>

    <div class="rw-cap-card" data-anim style={`animation: ${v.capAnim}; opacity: ${v.deskOp}; position: absolute; z-index: 5; right: clamp(20px, 4vw, 56px); bottom: ${v.capBottom}; width: min(380px, 40vw); min-width: 280px; color: #ffffff; background: rgba(16,18,42,0.62); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; overflow: hidden; box-shadow: 0 16px 40px -20px rgba(0,0,0,.6)`}>
      <div style="display: flex; gap: 12px; align-items: center; padding: 12px 12px 12px 14px">
        <div style="flex: 1; min-width: 0">
          <div aria-hidden="true" style="display: flex; gap: 4px; align-items: center; min-height: 24px">
            {(v.noKeys) && (<Fragment><span style="font-size: 12px; font-weight: 600; color: #c9cbe0">Live demo</span></Fragment>)}
            {(v.capKeys).map((k, i) => (<Fragment key={i}>
              {(k.touch) && (<Fragment>
                <span style="display: inline-flex; gap: 4px; align-items: center; font-size: 12px; font-weight: 600"><span style="width: 8px; height: 8px; border-radius: 50%; background: #ffffff"></span><span style="width: 8px; height: 8px; border-radius: 50%; background: #ffffff"></span><span style="width: 8px; height: 8px; border-radius: 50%; background: #ffffff"></span>&nbsp;Three fingers</span>
              </Fragment>)}
              {(k.key) && (<Fragment>
                <kbd style="font: 600 12px 'Segoe UI', sans-serif; line-height: 1; background: rgba(255,255,255,0.12); border: 1px solid rgba(255,255,255,0.28); border-bottom-width: 2px; border-radius: 5px; padding: 4px 7px">{k.label}</kbd>
              </Fragment>)}
            </Fragment>))}
          </div>
          <p aria-live="polite" style="margin: 6px 0 0; font-size: 14px; line-height: 1.4; min-height: 2.8em">{v.capText}</p>
        </div>
        <button type="button" onClick={v.togglePlay} aria-label={v.playLabel} aria-pressed={v.playPressed} style="width: 40px; height: 40px; flex: none; display: grid; place-items: center; border: 0; border-radius: 50%; background: rgba(255,255,255,0.14); cursor: pointer">
          {(v.playing) && (<Fragment><svg width="12" height="12" viewBox="0 0 10 10" aria-hidden="true"><rect x="1.5" y="1" width="2.4" height="8" rx=".5" fill="#ffffff"></rect><rect x="6.1" y="1" width="2.4" height="8" rx=".5" fill="#ffffff"></rect></svg></Fragment>)}
          {(v.stopped) && (<Fragment><svg width="12" height="12" viewBox="0 0 10 10" aria-hidden="true"><path d="M2.5 1l6.5 4-6.5 4z" fill="#ffffff"></path></svg></Fragment>)}
        </button>
      </div>
      <div aria-hidden="true" style="height: 3px; background: rgba(255,255,255,0.1)">
        {(v.progEven) && (<Fragment><div data-anim style={`height: 100%; background: ${v.accent}; transform-origin: left; animation: rwprog ${v.holdMs}ms linear forwards`}></div></Fragment>)}
        {(v.progOdd) && (<Fragment><div data-anim style={`height: 100%; background: ${v.accent}; transform-origin: left; animation: rwprog ${v.holdMs}ms linear forwards`}></div></Fragment>)}
      </div>
    </div>

    <div aria-hidden="true" data-anim style={`position: absolute; z-index: 6; bottom: 90px; left: 50%; display: flex; gap: 14px; pointer-events: none; opacity: ${v.fingers.op}; transform: translateX(${v.fingers.x}px); transition: ${v.fingers.tr}`}>
      <span style="width: 26px; height: 26px; border-radius: 50%; background: rgba(255,255,255,0.85)"></span><span style="width: 26px; height: 26px; border-radius: 50%; background: rgba(255,255,255,0.85)"></span><span style="width: 26px; height: 26px; border-radius: 50%; background: rgba(255,255,255,0.85)"></span>
    </div>

    <div style={`position: absolute; z-index: 3; left: 0; right: 0; bottom: 62px; height: ${v.deskH}; opacity: ${v.deskOp}`}>
      <div style={`position: absolute; left: 0; bottom: 0; width: ${v.spaceW}; height: 470px; transform: scale(${v.scale}); transform-origin: 0 100%`}>

        {/* ============ Outlook (new Outlook for Windows, light) ============ */}
        <article class="rw-win" data-anim onClick={v.win.Mail.pick} aria-label="Mail window" style={`position: absolute; left: 0; top: 0; display: flex; flex-direction: column; overflow: hidden; border-radius: 8px; background: #f5f5f5; transform: ${v.win.Mail.t}; width: ${v.win.Mail.w}; height: ${v.win.Mail.h}; z-index: ${v.win.Mail.z}; animation: ${v.win.Mail.anim}; opacity: ${v.win.Mail.op}; pointer-events: ${v.win.Mail.pe}; filter: ${v.win.Mail.filter}; box-shadow: ${v.win.Mail.shadow}; transition: ${v.tr}`}>
          <div style="height: 40px; flex: none; display: flex; align-items: center; gap: 10px; padding-left: 12px; background: #e9eef6; font-size: 12px; color: #242424">
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><rect x="1" y="3" width="14" height="10" rx="2" fill="#0f6cbd"></rect><path d="M2 4.5l6 4 6-4" stroke="#ffffff" stroke-width="1.3" fill="none"></path></svg>
            <span style="font-weight: 600">Outlook</span>
            <span style="flex: 1; display: flex; justify-content: center"><span class="rw-xs" style="display: flex; align-items: center; gap: 8px; width: 60%; max-width: 360px; height: 28px; padding: 0 10px; border-radius: 4px; background: #ffffff; color: #616161; box-shadow: inset 0 -1px 0 #d1d1d1"><svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><circle cx="5" cy="5" r="3.8" stroke="#0f6cbd" stroke-width="1.4" fill="none"></circle><path d="M8 8l3 3" stroke="#0f6cbd" stroke-width="1.4"></path></svg>Search</span></span>
            <span aria-hidden="true" style="display: flex; height: 100%"><span style="width: 46px; display: grid; place-items: center"><svg width="10" height="10"><path d="M0 5.5h10" stroke="#242424"></path></svg></span><span style="width: 46px; display: grid; place-items: center"><svg width="10" height="10"><rect x=".5" y=".5" width="9" height="9" rx="1.5" fill="none" stroke="#242424"></rect></svg></span><span style="width: 46px; display: grid; place-items: center"><svg width="10" height="10"><path d="M.5 .5l9 9M9.5 .5l-9 9" stroke="#242424"></path></svg></span></span>
          </div>
          <div style="height: 34px; flex: none; display: flex; align-items: center; gap: 18px; padding: 0 14px 0 60px; background: #f5f5f5; font-size: 13px; color: #424242">
            <span style="font-weight: 600; color: #242424; box-shadow: inset 0 -2px 0 #0f6cbd; padding: 8px 0">Home</span><span>View</span><span>Help</span>
          </div>
          <div style="flex: 1; min-height: 0; display: flex">
            <div class="rw-sm" style="width: 48px; flex: none; display: flex; flex-direction: column; align-items: center; gap: 18px; padding-top: 6px; background: #f5f5f5">
              <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><rect x="2" y="4" width="16" height="12" rx="2" fill="none" stroke="#0f6cbd" stroke-width="1.5"></rect><path d="M3 5.5l7 5 7-5" stroke="#0f6cbd" stroke-width="1.5" fill="none"></path></svg>
              <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><rect x="3" y="4" width="14" height="13" rx="2" fill="none" stroke="#616161" stroke-width="1.4"></rect><path d="M3 8h14M7 2.5v3M13 2.5v3" stroke="#616161" stroke-width="1.4"></path></svg>
              <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="7" r="3.2" fill="none" stroke="#616161" stroke-width="1.4"></circle><path d="M4 17c.8-3 3.2-4.5 6-4.5s5.2 1.5 6 4.5" fill="none" stroke="#616161" stroke-width="1.4"></path></svg>
              <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 10l3 3 7-7" fill="none" stroke="#616161" stroke-width="1.5"></path></svg>
            </div>
            <div style="flex: 1; min-width: 0; display: flex; margin: 0 6px 6px 0; border-radius: 6px; overflow: hidden; background: #ffffff; box-shadow: 0 0 2px rgba(0,0,0,.12)">
              <div style="width: 46%; min-width: 190px; display: flex; flex-direction: column; border-right: 1px solid #ebebeb">
                <div style="flex: none; padding: 10px 14px 0; display: flex; align-items: center; justify-content: space-between"><span style="font-size: 15px; font-weight: 600; color: #242424">Inbox</span><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 4h10M4 7h6M6 10h2" stroke="#616161" stroke-width="1.3"></path></svg></div>
                <div style="flex: none; display: flex; gap: 16px; padding: 6px 14px 0; font-size: 12.5px; color: #616161; border-bottom: 1px solid #ebebeb"><span style="padding-bottom: 6px; color: #242424; font-weight: 600; box-shadow: inset 0 -2px 0 #0f6cbd">Focused</span><span>Other</span></div>
                <div class="rw-scroll" style="flex: 1; min-height: 0">
                  {(v.mails).map((m, i) => (<Fragment key={i}>
                    <div onClick={m.pick} data-anim style={`display: flex; gap: 10px; padding: 10px 12px 10px 10px; border-bottom: 1px solid #f0f0f0; cursor: pointer; background: ${m.bg}; box-shadow: ${m.bar}; animation: ${m.anim}`}>
                      <span style={`width: 32px; height: 32px; flex: none; border-radius: 50%; display: grid; place-items: center; font-size: 12px; font-weight: 600; color: #ffffff; background: ${m.av}`}>{m.ini}</span>
                      <span style="flex: 1; min-width: 0; font-size: 12px; line-height: 1.35">
                        <span style="display: flex; justify-content: space-between; gap: 6px"><span style={`font-weight: ${m.weight}; color: #242424; white-space: nowrap; overflow: hidden; text-overflow: ellipsis`}>{m.f}</span><span style="flex: none; color: #616161; font-size: 11px">{m.time}</span></span>
                        <span style={`display: block; color: ${m.subColor}; font-weight: ${m.weight}; white-space: nowrap; overflow: hidden; text-overflow: ellipsis`}>{m.s}</span>
                        <span style="display: block; color: #616161; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{m.prev}</span>
                      </span>
                    </div>
                  </Fragment>))}
                </div>
              </div>
              <div class="rw-scroll" style="flex: 1; min-width: 0; padding: 16px 18px; font-size: 13px; line-height: 1.55; color: #242424">
                <div style="font-size: 17px; font-weight: 600; margin-bottom: 12px">{v.mailOpen.s}</div>
                <div style="display: flex; gap: 10px; align-items: center; margin-bottom: 14px">
                  <span style={`width: 36px; height: 36px; flex: none; border-radius: 50%; display: grid; place-items: center; font-size: 13px; font-weight: 600; color: #ffffff; background: ${v.mailOpen.av}`}>{v.mailOpen.ini}</span>
                  <span style="font-size: 12px; line-height: 1.35"><span style="display: block; font-weight: 600">{v.mailOpen.f}</span><span style="color: #616161">To: You · {v.mailOpen.time}</span></span>
                </div>
                <div>{v.mailOpen.b}</div>
                <div style="display: flex; gap: 8px; margin-top: 18px; flex-wrap: wrap">
                  <span style="padding: 5px 12px; border: 1px solid #d1d1d1; border-radius: 4px; font-size: 12px">Reply</span><span style="padding: 5px 12px; border: 1px solid #d1d1d1; border-radius: 4px; font-size: 12px">Forward</span>
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* ============ Edge-style browser (light) ============ */}
        <article class="rw-win" data-anim onClick={v.win.Browser.pick} aria-label="Browser window" style={`position: absolute; left: 0; top: 0; display: flex; flex-direction: column; overflow: hidden; border-radius: 8px; background: #ffffff; transform: ${v.win.Browser.t}; width: ${v.win.Browser.w}; height: ${v.win.Browser.h}; z-index: ${v.win.Browser.z}; animation: ${v.win.Browser.anim}; opacity: ${v.win.Browser.op}; pointer-events: ${v.win.Browser.pe}; filter: ${v.win.Browser.filter}; box-shadow: ${v.win.Browser.shadow}; transition: ${v.tr}`}>
          <div style="height: 40px; flex: none; display: flex; align-items: flex-end; gap: 2px; padding-left: 8px; background: #e5e5e5; font-size: 12px; color: #1b1b1b">
            <span style="display: flex; align-items: center; gap: 8px; width: 230px; max-width: 45%; height: 32px; padding: 0 10px; border-radius: 8px 8px 0 0; background: #ffffff"><span style="width: 14px; height: 14px; flex: none; border-radius: 3px; background: #2f6f5e; color: #ffffff; font: 700 9px/14px Georgia, serif; text-align: center">S</span><span style="flex: 1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">Night trains across Europe</span><svg width="8" height="8" aria-hidden="true"><path d="M.5 .5l7 7M7.5 .5l-7 7" stroke="#424242"></path></svg></span>
            <span class="rw-xs" style="display: flex; align-items: center; gap: 8px; width: 170px; height: 32px; padding: 0 10px; color: #424242"><span style="width: 14px; height: 14px; flex: none; border-radius: 3px; background: #c2410c"></span><span style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis">Weather – Vienna</span></span>
            <span style="height: 32px; width: 28px; display: grid; place-items: center; color: #424242; font-size: 16px">+</span>
            <span style="flex: 1"></span>
            <span aria-hidden="true" style="display: flex; height: 40px; align-self: flex-start"><span style="width: 46px; display: grid; place-items: center"><svg width="10" height="10"><path d="M0 5.5h10" stroke="#1b1b1b"></path></svg></span><span style="width: 46px; display: grid; place-items: center"><svg width="10" height="10"><rect x=".5" y=".5" width="9" height="9" rx="1.5" fill="none" stroke="#1b1b1b"></rect></svg></span><span style="width: 46px; display: grid; place-items: center"><svg width="10" height="10"><path d="M.5 .5l9 9M9.5 .5l-9 9" stroke="#1b1b1b"></path></svg></span></span>
          </div>
          <div style="height: 40px; flex: none; display: flex; align-items: center; gap: 12px; padding: 0 10px; background: #ffffff; border-bottom: 1px solid #e5e5e5; color: #424242">
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M12 7H2m4-4L2 7l4 4" fill="none" stroke="#424242" stroke-width="1.3"></path></svg>
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 7h10M8 3l4 4-4 4" fill="none" stroke="#b0b0b0" stroke-width="1.3"></path></svg>
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M11.5 7A4.5 4.5 0 1 1 10 3.6M11 1v3H8" fill="none" stroke="#424242" stroke-width="1.3"></path></svg>
            <span style="flex: 1; min-width: 0; height: 30px; display: flex; align-items: center; gap: 8px; padding: 0 12px; border-radius: 15px; background: #f0f0f0; font-size: 13px; white-space: nowrap; overflow: hidden"><svg width="11" height="12" viewBox="0 0 11 12" aria-hidden="true" style="flex: none"><rect x="1" y="5" width="9" height="6.5" rx="1.2" fill="#424242"></rect><path d="M3 5V3.5a2.5 2.5 0 0 1 5 0V5" stroke="#424242" stroke-width="1.3" fill="none"></path></svg><span style="color: #1b1b1b">slowtravel.example</span><span style="color: #707070">/night-trains</span></span>
            <svg class="rw-xs" width="15" height="15" viewBox="0 0 15 15" aria-hidden="true"><path d="M7.5 1.5l1.8 3.8 4.1.5-3 2.8.8 4.1-3.7-2-3.7 2 .8-4.1-3-2.8 4.1-.5z" fill="none" stroke="#424242" stroke-width="1.1"></path></svg>
            <span class="rw-xs" style="width: 22px; height: 22px; border-radius: 50%; background: #8764b8; color: #ffffff; font-size: 10px; font-weight: 600; display: grid; place-items: center">Y</span>
            <span style="letter-spacing: 1px; font-weight: 700">···</span>
          </div>
          <div class="rw-scroll" style="flex: 1; min-height: 0; background: #fbfaf6; color: #1d1d1b">
            <div style="display: flex; align-items: center; justify-content: space-between; padding: 12px 22px; border-bottom: 1px solid #e8e4da"><span style="font: italic 700 17px Georgia, serif; color: #2f6f5e">Slow Travel</span><span class="rw-xs" style="display: flex; gap: 16px; font-size: 12px; color: #4a4a46"><span>Routes</span><span>Guides</span><span>Newsletter</span></span></div>
            <div style="padding: 18px 22px 24px">
              <div style="font-size: 11px; font-weight: 600; color: #2f6f5e; margin-bottom: 6px">Rail · 8 min read</div>
              <div style="font: 700 24px/1.12 Georgia, serif; letter-spacing: -0.01em; max-width: 30ch">Night trains across Europe, one sleeper at a time</div>
              <div style="font-size: 12px; color: #6b6b66; margin: 8px 0 14px">By Lena Hartmann · 2 December 2026</div>
              <img src="/images/article-station.jpg" alt="A train station platform at dusk" style="display: block; width: 100%; height: 190px; border-radius: 6px; object-fit: cover" />
              <div style="font-size: 11px; color: #6b6b66; margin-top: 6px">The airport express platform at dusk.</div>
              <p style="margin: 14px 0 0; font: 14px/1.65 Georgia, serif; max-width: 62ch">Fall asleep in Vienna and wake up in Venice. We rode six overnight routes to find out which cabins are worth it and how to book the good bunks.</p>
              <div style="font: 700 16px Georgia, serif; margin: 18px 0 4px">Vienna to Venice</div>
              <p style="margin: 0; font: 14px/1.65 Georgia, serif; max-width: 62ch">Leaves at 21:27 and arrives just after 9. Book a couchette if you want company and a sleeper if you want quiet. The breakfast is small, so bring fruit.</p>
              <div style="font: 700 16px Georgia, serif; margin: 18px 0 4px">Berlin to Paris</div>
              <p style="margin: 0; font: 14px/1.65 Georgia, serif; max-width: 62ch">The newest route, with fresh cabins and working sockets in every berth. It sells out on Fridays, so book two weeks ahead.</p>
            </div>
          </div>
        </article>

        {/* ============ VS Code (Dark Modern) ============ */}
        <article class="rw-win" data-anim onClick={v.win.Code.pick} aria-label="Code editor window" style={`position: absolute; left: 0; top: 0; display: flex; flex-direction: column; overflow: hidden; border-radius: 8px; background: #1f1f1f; transform: ${v.win.Code.t}; width: ${v.win.Code.w}; height: ${v.win.Code.h}; z-index: ${v.win.Code.z}; animation: ${v.win.Code.anim}; opacity: ${v.win.Code.op}; pointer-events: ${v.win.Code.pe}; filter: ${v.win.Code.filter}; box-shadow: ${v.win.Code.shadow}; transition: ${v.tr}`}>
          <div style="height: 35px; flex: none; display: flex; align-items: center; gap: 10px; padding-left: 10px; background: #181818; border-bottom: 1px solid #2b2b2b; font-size: 12.5px; color: #cccccc">
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M11.5 1.5l3 1.4v10.2l-3 1.4-7-6.4-3 2.3-.8-.5V6.1l.8-.5 3 2.3z" fill="#0078d4"></path><path d="M11.5 4.8v6.4L7.4 8z" fill="#181818"></path></svg>
            <span class="rw-sm" style="display: flex; gap: 12px; color: #cccccc"><span>File</span><span>Edit</span><span>Selection</span><span>View</span><span>Go</span><span>···</span></span>
            <span style="flex: 1; display: flex; justify-content: center"><span class="rw-xs" style="display: flex; align-items: center; justify-content: center; gap: 6px; width: 70%; max-width: 300px; height: 24px; border-radius: 6px; background: #222222; border: 1px solid #3c3c3c; color: #9d9d9d; font-size: 12px"><svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><circle cx="5" cy="5" r="3.6" stroke="#9d9d9d" stroke-width="1.2" fill="none"></circle><path d="M7.7 7.7l3 3" stroke="#9d9d9d" stroke-width="1.2"></path></svg>RibbonWin</span></span>
            <span aria-hidden="true" style="display: flex; height: 100%"><span style="width: 46px; display: grid; place-items: center"><svg width="10" height="10"><path d="M0 5.5h10" stroke="#cccccc"></path></svg></span><span style="width: 46px; display: grid; place-items: center"><svg width="10" height="10"><rect x=".5" y=".5" width="9" height="9" rx="1.5" fill="none" stroke="#cccccc"></rect></svg></span><span style="width: 46px; display: grid; place-items: center"><svg width="10" height="10"><path d="M.5 .5l9 9M9.5 .5l-9 9" stroke="#cccccc"></path></svg></span></span>
          </div>
          <div style="flex: 1; min-height: 0; display: flex">
            <div style="width: 48px; flex: none; display: flex; flex-direction: column; align-items: center; gap: 22px; padding-top: 12px; background: #181818; border-right: 1px solid #2b2b2b">
              <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" style="box-shadow: -13px 0 0 -11px #0078d4"><path d="M14 3H7a1 1 0 0 0-1 1v15a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1V8zM14 3v5h5M3 7v14a1 1 0 0 0 1 1h11" fill="none" stroke="#d7d7d7" stroke-width="1.4"></path></svg>
              <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><circle cx="12.5" cy="9.5" r="6" fill="none" stroke="#868686" stroke-width="1.5"></circle><path d="M8 14l-5.5 5.5" stroke="#868686" stroke-width="1.5"></path></svg>
              <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><circle cx="6" cy="5" r="2.2" fill="none" stroke="#868686" stroke-width="1.4"></circle><circle cx="6" cy="17" r="2.2" fill="none" stroke="#868686" stroke-width="1.4"></circle><circle cx="16" cy="8" r="2.2" fill="none" stroke="#868686" stroke-width="1.4"></circle><path d="M6 7.2v7.6M16 10.2c0 3-4 3.2-9.2 5" fill="none" stroke="#868686" stroke-width="1.4"></path></svg>
              <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><path d="M7 4.5l11 6.5-11 6.5z" fill="none" stroke="#868686" stroke-width="1.4"></path></svg>
              <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><rect x="3" y="9" width="5.5" height="5.5" fill="none" stroke="#868686" stroke-width="1.4"></rect><rect x="9" y="9" width="5.5" height="5.5" fill="none" stroke="#868686" stroke-width="1.4"></rect><rect x="9" y="15" width="5.5" height="5.5" fill="none" stroke="#868686" stroke-width="1.4"></rect><rect x="13" y="2.5" width="5.5" height="5.5" fill="none" stroke="#868686" stroke-width="1.4" transform="rotate(12 15.7 5.2)"></rect></svg>
            </div>
            <div class="rw-sm" style="width: 190px; flex: none; background: #181818; border-right: 1px solid #2b2b2b; font-size: 12.5px; color: #cccccc">
              <div style="height: 35px; display: flex; align-items: center; padding: 0 12px 0 20px; font-size: 11px; letter-spacing: 0.04em; color: #bbbbbb">EXPLORER</div>
              <div style="padding: 2px 0 2px 8px; font-size: 11px; font-weight: 700">⌄ RIBBONWIN</div>
              <div style="padding: 2px 0 2px 16px">⌄ src</div>
              <div style="padding: 2px 0 2px 26px">› RibbonWin</div>
              <div style="padding: 2px 0 2px 26px">⌄ RibbonWin.Core</div>
              <div style="padding: 2px 0 2px 42px"><span style="color: #a074c4; font-size: 10px; font-weight: 700">C#</span> Layouts.cs</div>
              <div style="padding: 2px 0 2px 42px"><span style="color: #a074c4; font-size: 10px; font-weight: 700">C#</span> Stacks.cs</div>
              <div style="padding: 2px 0 2px 42px; background: #37373d; box-shadow: inset 1px 0 0 #0078d4, inset -1px 0 0 #0078d4, inset 0 1px 0 #0078d4, inset 0 -1px 0 #0078d4"><span style="color: #a074c4; font-size: 10px; font-weight: 700">C#</span> StripPlanner.cs</div>
              <div style="padding: 2px 0 2px 42px"><span style="color: #a074c4; font-size: 10px; font-weight: 700">C#</span> WindowTracker.cs</div>
              <div style="padding: 2px 0 2px 16px">› tests</div>
              <div style="padding: 2px 0 2px 16px"><span style="color: #519aba; font-size: 10px; font-weight: 700">M↓</span> README.md</div>
            </div>
            <div style="flex: 1; min-width: 0; display: flex; flex-direction: column; background: #1f1f1f">
              <div style="height: 35px; flex: none; display: flex; background: #181818; font-size: 12.5px">
                <span style="display: flex; align-items: center; gap: 6px; padding: 0 12px; background: #1f1f1f; color: #ffffff; box-shadow: inset 0 1px 0 #0078d4; border-right: 1px solid #2b2b2b"><span style="color: #a074c4; font-size: 10px; font-weight: 700">C#</span>StripPlanner.cs<span style="color: #cccccc; margin-left: 6px">×</span></span>
                <span class="rw-xs" style="display: flex; align-items: center; gap: 6px; padding: 0 12px; color: #9d9d9d; border-right: 1px solid #2b2b2b"><span style="color: #a074c4; font-size: 10px; font-weight: 700">C#</span>Stacks.cs</span>
              </div>
              <div style="height: 22px; flex: none; display: flex; align-items: center; padding: 0 14px; font-size: 12px; color: #a9a9a9; white-space: nowrap; overflow: hidden">src › RibbonWin.Core › StripPlanner.cs › ScrollFor</div>
              <div style="flex: 1; min-height: 0; display: flex">
                <div class="rw-scroll" style="flex: 1; min-width: 0; font: 13px/19px 'Cascadia Code', 'Cascadia Mono', Consolas, monospace; color: #cccccc; white-space: pre; padding-top: 2px">
                  <div><span style="display: inline-block; width: 46px; padding-right: 18px; text-align: right; color: #6e7681">1</span><span style="color: #569cd6">using</span> RibbonWin.Core.Model;</div>
                  <div><span style="display: inline-block; width: 46px; padding-right: 18px; text-align: right; color: #6e7681">2</span></div>
                  <div><span style="display: inline-block; width: 46px; padding-right: 18px; text-align: right; color: #6e7681">3</span><span style="color: #569cd6">namespace</span> RibbonWin.Core;</div>
                  <div><span style="display: inline-block; width: 46px; padding-right: 18px; text-align: right; color: #6e7681">4</span></div>
                  <div><span style="display: inline-block; width: 46px; padding-right: 18px; text-align: right; color: #6e7681">5</span><span style="color: #569cd6">public sealed class</span> <span style="color: #4ec9b0">StripPlanner</span></div>
                  <div><span style="display: inline-block; width: 46px; padding-right: 18px; text-align: right; color: #6e7681">6</span>{'{'}</div>
                  <div><span style="display: inline-block; width: 46px; padding-right: 18px; text-align: right; color: #6e7681">7</span>    <span style="color: #6a9955">// Scroll just enough to show the focused column.</span></div>
                  <div><span style="display: inline-block; width: 46px; padding-right: 18px; text-align: right; color: #6e7681">8</span>    <span style="color: #569cd6">public int</span> <span style="color: #dcdcaa">ScrollFor</span>(<span style="color: #4ec9b0">Column</span> <span style="color: #9cdcfe">col</span>, <span style="color: #569cd6">int</span> <span style="color: #9cdcfe">view</span>)</div>
                  <div><span style="display: inline-block; width: 46px; padding-right: 18px; text-align: right; color: #6e7681">9</span>    {'{'}</div>
                  <div><span style="display: inline-block; width: 46px; padding-right: 18px; text-align: right; color: #6e7681">10</span>        <span style="color: #569cd6">var</span> <span style="color: #9cdcfe">left</span>  = <span style="color: #9cdcfe">col</span>.X - Margin;</div>
                  <div><span style="display: inline-block; width: 46px; padding-right: 18px; text-align: right; color: #6e7681">11</span>        <span style="color: #569cd6">var</span> <span style="color: #9cdcfe">right</span> = <span style="color: #9cdcfe">col</span>.X + <span style="color: #9cdcfe">col</span>.Width + Margin;</div>
                  <div><span style="display: inline-block; width: 46px; padding-right: 18px; text-align: right; color: #6e7681">12</span>        <span style="color: #c586c0">if</span> (<span style="color: #9cdcfe">left</span> &lt; Scroll) <span style="color: #c586c0">return</span> <span style="color: #9cdcfe">left</span>;</div>
                  <div><span style="display: inline-block; width: 46px; padding-right: 18px; text-align: right; color: #6e7681">13</span>        <span style="color: #c586c0">if</span> (<span style="color: #9cdcfe">right</span> &gt; Scroll + <span style="color: #9cdcfe">view</span>) <span style="color: #c586c0">return</span> <span style="color: #9cdcfe">right</span> - <span style="color: #9cdcfe">view</span>;</div>
                  <div style="background: #262626; box-shadow: inset 0 1px 0 #282828, inset 0 -1px 0 #282828"><span style="display: inline-block; width: 46px; padding-right: 18px; text-align: right; color: #cccccc">14</span>{v.typed}<span data-anim style="display: inline-block; width: 2px; height: 17px; background: #aeafad; vertical-align: -4px; animation: rwblink 1s steps(1) infinite"></span></div>
                  <div><span style="display: inline-block; width: 46px; padding-right: 18px; text-align: right; color: #6e7681">15</span>    {'}'}</div>
                  <div><span style="display: inline-block; width: 46px; padding-right: 18px; text-align: right; color: #6e7681">16</span>{'}'}</div>
                </div>
                <div class="rw-sm" aria-hidden="true" style="width: 64px; flex: none; padding: 4px 8px; display: flex; flex-direction: column; gap: 3px; box-shadow: inset 1px 0 0 #2b2b2b">
                  <span style="height: 2px; width: 60%; background: #569cd6; opacity: .6"></span><span style="height: 2px; width: 0"></span><span style="height: 2px; width: 55%; background: #569cd6; opacity: .6"></span><span style="height: 2px; width: 0"></span><span style="height: 2px; width: 70%; background: #4ec9b0; opacity: .6"></span><span style="height: 2px; width: 10%; background: #cccccc; opacity: .5"></span><span style="height: 2px; width: 85%; background: #6a9955; opacity: .6"></span><span style="height: 2px; width: 90%; background: #dcdcaa; opacity: .5"></span><span style="height: 2px; width: 15%; background: #cccccc; opacity: .5"></span><span style="height: 2px; width: 65%; background: #9cdcfe; opacity: .5"></span><span style="height: 2px; width: 80%; background: #9cdcfe; opacity: .5"></span><span style="height: 2px; width: 70%; background: #c586c0; opacity: .5"></span><span style="height: 2px; width: 88%; background: #c586c0; opacity: .5"></span><span style="height: 12px; width: 100%; background: rgba(121,121,121,.25)"></span>
                </div>
              </div>
            </div>
          </div>
          <div style="height: 22px; flex: none; display: flex; align-items: center; gap: 12px; background: #181818; border-top: 1px solid #2b2b2b; font-size: 12px; color: #cccccc; white-space: nowrap; overflow: hidden">
            <span style="height: 100%; padding: 0 9px; display: grid; place-items: center; background: #0078d4; color: #ffffff">⌁</span>
            <span>⎇ main</span><span class="rw-xs">⊗ 0  ⚠ 0</span>
            <span style="flex: 1"></span>
            <span class="rw-sm">Ln 14, Col {v.typedCol}</span><span class="rw-sm">Spaces: 4</span><span class="rw-xs">UTF-8</span><span class="rw-xs">CRLF</span><span style="padding-right: 10px">C#</span>
          </div>
        </article>

        {/* ============ Music player (Spotify-style dark) ============ */}
        <article class="rw-win" data-anim onClick={v.win.Music.pick} aria-label="Music window" style={`position: absolute; left: 0; top: 0; display: flex; flex-direction: column; overflow: hidden; border-radius: 8px; background: #000000; transform: ${v.win.Music.t}; width: ${v.win.Music.w}; height: ${v.win.Music.h}; z-index: ${v.win.Music.z}; animation: ${v.win.Music.anim}; opacity: ${v.win.Music.op}; pointer-events: ${v.win.Music.pe}; filter: ${v.win.Music.filter}; box-shadow: ${v.win.Music.shadow}; transition: ${v.tr}; font-family: 'Segoe UI', system-ui, sans-serif`}>
          <div style="height: 52px; flex: none; display: flex; align-items: center; gap: 10px; padding-left: 14px; background: #000000; color: #b3b3b3; font-size: 13px">
            <span style="font-weight: 700; letter-spacing: 1px">···</span>
            <span class="rw-xs" style="display: flex; gap: 6px"><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3L5 8l5 5" fill="none" stroke="#b3b3b3" stroke-width="1.6"></path></svg><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3l5 5-5 5" fill="none" stroke="#5c5c5c" stroke-width="1.6"></path></svg></span>
            <span style="flex: 1; display: flex; justify-content: center; gap: 8px; min-width: 0">
              <span style="width: 40px; height: 40px; flex: none; border-radius: 50%; background: #1f1f1f; display: grid; place-items: center"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M3 8l6-5 6 5v7H11v-4H7v4H3z" fill="#ffffff"></path></svg></span>
              <span style="flex: 1; max-width: 320px; min-width: 0; height: 40px; border-radius: 20px; background: #1f1f1f; display: flex; align-items: center; gap: 10px; padding: 0 14px; white-space: nowrap; overflow: hidden"><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" style="flex: none"><circle cx="7" cy="7" r="5" stroke="#b3b3b3" stroke-width="1.6" fill="none"></circle><path d="M11 11l3.5 3.5" stroke="#b3b3b3" stroke-width="1.6"></path></svg>What do you want to play?</span>
            </span>
            <span class="rw-xs" style="width: 32px; height: 32px; flex: none; border-radius: 50%; background: #f573a0; color: #000000; font-weight: 700; font-size: 13px; display: grid; place-items: center">Y</span>
            <span aria-hidden="true" style="display: flex; height: 100%"><span style="width: 46px; display: grid; place-items: center"><svg width="10" height="10"><path d="M0 5.5h10" stroke="#b3b3b3"></path></svg></span><span style="width: 46px; display: grid; place-items: center"><svg width="10" height="10"><rect x=".5" y=".5" width="9" height="9" rx="1.5" fill="none" stroke="#b3b3b3"></rect></svg></span><span style="width: 46px; display: grid; place-items: center"><svg width="10" height="10"><path d="M.5 .5l9 9M9.5 .5l-9 9" stroke="#b3b3b3"></path></svg></span></span>
          </div>
          <div style="flex: 1; min-height: 0; display: flex; gap: 8px; padding: 0 8px">
            <div class="rw-sm" style="width: 72px; flex: none; border-radius: 8px; background: #121212; display: flex; flex-direction: column; align-items: center; gap: 10px; padding-top: 14px">
              <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><path d="M4 3v16M9 3v16M14 3l5 16" stroke="#b3b3b3" stroke-width="1.8" fill="none"></path></svg>
              <span style="width: 48px; height: 48px; border-radius: 4px; background: linear-gradient(135deg, #450af5, #c4efd9); display: grid; place-items: center"><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 14S1.5 10 1.5 5.5A3.2 3.2 0 0 1 8 4a3.2 3.2 0 0 1 6.5 1.5C14.5 10 8 14 8 14z" fill="#ffffff"></path></svg></span>
              <img src="/images/album-monet.jpg" alt="" style="width: 48px; height: 48px; border-radius: 4px; object-fit: cover" />
              <img src="/images/album-inness.jpg" alt="" style="width: 48px; height: 48px; border-radius: 4px; object-fit: cover" />
              <span style="width: 48px; height: 48px; border-radius: 4px; background: linear-gradient(135deg, #f7971e, #ffd200)"></span>
            </div>
            <div class="rw-scroll" style="flex: 1; min-width: 0; border-radius: 8px; background: #121212; color: #ffffff">
              <div style="display: flex; gap: 18px; align-items: flex-end; padding: 22px 20px 18px; background: linear-gradient(180deg, #7d8794 0%, #4a535e 100%)">
                <img src="/images/album-monet.jpg" alt="Album cover: Impression, Sunrise by Claude Monet" style="width: 132px; height: 132px; flex: none; object-fit: cover; box-shadow: 0 8px 24px rgba(0,0,0,.5)" />
                <div style="min-width: 0"><div style="font-size: 12px">Album</div><div style="font: 800 clamp(26px, 6cqw, 46px)/1.05 'Segoe UI', sans-serif; letter-spacing: -0.03em; margin: 4px 0 8px">Slow Morning</div><div style="font-size: 12.5px; color: #e8ecf0"><span style="font-weight: 700; color: #ffffff">The Paper Lanterns</span> · 2026 · 4 songs, 15 min</div></div>
              </div>
              <div style="padding: 16px 20px 8px; display: flex; align-items: center; gap: 22px; background: linear-gradient(180deg, rgba(74,83,94,.6), #121212 80%)">
                <span style="width: 52px; height: 52px; border-radius: 50%; background: #1ed760; display: grid; place-items: center">{(v.musicOn) && (<Fragment><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><rect x="4" y="3" width="3.5" height="12" rx=".8" fill="#000000"></rect><rect x="10.5" y="3" width="3.5" height="12" rx=".8" fill="#000000"></rect></svg></Fragment>)}</span>
                <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="9" stroke="#b3b3b3" stroke-width="1.6" fill="none"></circle><path d="M11 7v8M7 11h8" stroke="#b3b3b3" stroke-width="1.6"></path></svg>
                <span style="font-weight: 700; letter-spacing: 2px; color: #b3b3b3">···</span>
              </div>
              <div style="padding: 0 20px 16px; font-size: 13.5px">
                <div style="display: flex; gap: 14px; padding: 0 12px 8px; margin-bottom: 8px; border-bottom: 1px solid rgba(255,255,255,.1); color: #b3b3b3; font-size: 12.5px"><span style="width: 16px; text-align: right">#</span><span style="flex: 1">Title</span><span>⏱</span></div>
                {(v.songs).map((s, i) => (<Fragment key={i}>
                  <div onClick={s.pick} style={`display: flex; gap: 14px; align-items: center; padding: 6px 12px; border-radius: 4px; cursor: pointer; background: ${s.bg}`}>
                    <span style="width: 16px; text-align: right; color: #b3b3b3; display: flex; justify-content: flex-end; gap: 2px; align-items: flex-end; height: 14px">
                      {(s.on) && (<Fragment><span data-anim style="width: 3px; height: 12px; background: #1ed760; transform-origin: bottom; animation: rweq .9s ease-in-out infinite"></span><span data-anim style="width: 3px; height: 12px; background: #1ed760; transform-origin: bottom; animation: rweq .9s ease-in-out .3s infinite"></span><span data-anim style="width: 3px; height: 12px; background: #1ed760; transform-origin: bottom; animation: rweq .9s ease-in-out .6s infinite"></span></Fragment>)}
                      {(s.off) && (<Fragment>{s.n}</Fragment>)}
                    </span>
                    <span style="flex: 1; min-width: 0; line-height: 1.3"><span style={`display: block; color: ${s.color}; white-space: nowrap; overflow: hidden; text-overflow: ellipsis`}>{s.t}</span><span style="display: block; color: #b3b3b3; font-size: 12px">The Paper Lanterns</span></span>
                    <span style="color: #b3b3b3; font-size: 12.5px">{s.len}</span>
                  </div>
                </Fragment>))}
              </div>
            </div>
          </div>
          <div style="height: 76px; flex: none; display: flex; align-items: center; gap: 14px; padding: 0 14px; background: #000000; color: #ffffff">
            <div style="display: flex; align-items: center; gap: 10px; width: 30%; min-width: 0">
              <img src="/images/album-monet.jpg" alt="" style="width: 48px; height: 48px; flex: none; border-radius: 4px; object-fit: cover" />
              <span class="rw-xs" style="min-width: 0; line-height: 1.3"><span style="display: block; font-size: 13px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{v.songTitle}</span><span style="display: block; font-size: 11.5px; color: #b3b3b3">The Paper Lanterns</span></span>
            </div>
            <div style="flex: 1; min-width: 0; display: flex; flex-direction: column; align-items: center; gap: 6px">
              <div style="display: flex; align-items: center; gap: 18px">
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M1 4h3l7 8h4M1 12h3l2-2.3M9 6.3L11 4h4m-2-2l2 2-2 2m0 4l2 2-2 2" fill="none" stroke="#1ed760" stroke-width="1.3"></path></svg>
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 2v12M13 2L5 8l8 6z" fill="#b3b3b3" stroke="#b3b3b3" stroke-width="1.4"></path></svg>
                <span style="width: 32px; height: 32px; border-radius: 50%; background: #ffffff; display: grid; place-items: center"><svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><rect x="2" y="1.5" width="2.8" height="9" rx=".6" fill="#000000"></rect><rect x="7.2" y="1.5" width="2.8" height="9" rx=".6" fill="#000000"></rect></svg></span>
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M13 2v12M3 2l8 6-8 6z" fill="#b3b3b3" stroke="#b3b3b3" stroke-width="1.4"></path></svg>
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 7V5h10l-2-2M13 9v2H3l2 2" fill="none" stroke="#b3b3b3" stroke-width="1.3"></path></svg>
              </div>
              <div style="width: 100%; max-width: 420px; display: flex; align-items: center; gap: 8px; font-size: 11px; color: #b3b3b3"><span>{v.tNow}</span><div style="flex: 1; height: 4px; border-radius: 2px; background: #4d4d4d"><div style={`height: 100%; width: ${v.tBar}; border-radius: 2px; background: #ffffff`}></div></div><span>{v.tLen}</span></div>
            </div>
            <div class="rw-sm" style="width: 22%; display: flex; align-items: center; justify-content: flex-end; gap: 8px"><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 6h3l4-3v10L5 10H2z" fill="#b3b3b3"></path><path d="M11 5.5a3.5 3.5 0 0 1 0 5" stroke="#b3b3b3" stroke-width="1.3" fill="none"></path></svg><span style="width: 80px; height: 4px; border-radius: 2px; background: #4d4d4d"><span style="display: block; width: 65%; height: 100%; border-radius: 2px; background: #ffffff"></span></span></div>
          </div>
        </article>

        {/* ============ Photos (Windows 11 Photos, light) ============ */}
        <article class="rw-win" data-anim onClick={v.win.Photos.pick} aria-label="Photos window" style={`position: absolute; left: 0; top: 0; display: flex; flex-direction: column; overflow: hidden; border-radius: 8px; background: #f3f3f3; transform: ${v.win.Photos.t}; width: ${v.win.Photos.w}; height: ${v.win.Photos.h}; z-index: ${v.win.Photos.z}; animation: ${v.win.Photos.anim}; opacity: ${v.win.Photos.op}; pointer-events: ${v.win.Photos.pe}; filter: ${v.win.Photos.filter}; box-shadow: ${v.win.Photos.shadow}; transition: ${v.tr}`}>
          <div style="height: 40px; flex: none; display: flex; align-items: center; gap: 10px; padding-left: 14px; font-size: 12px; color: #1b1b1b">
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><rect x="1" y="2" width="14" height="12" rx="3" fill="#0f6cbd"></rect><circle cx="11" cy="6" r="1.6" fill="#ffd27a"></circle><path d="M2 12l4-4 3 3 2-2 4 4z" fill="#8fd3ff"></path></svg>
            <span>Photos</span>
            <span style="flex: 1; display: flex; justify-content: center"><span class="rw-xs" style="display: flex; align-items: center; gap: 8px; width: 60%; max-width: 320px; height: 30px; padding: 0 12px; border-radius: 4px; background: #fbfbfb; border: 1px solid #e5e5e5; color: #5c5c5c"><svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><circle cx="5" cy="5" r="3.8" stroke="#5c5c5c" stroke-width="1.2" fill="none"></circle><path d="M8 8l3 3" stroke="#5c5c5c" stroke-width="1.2"></path></svg>Search photos</span></span>
            <span aria-hidden="true" style="display: flex; height: 100%"><span style="width: 46px; display: grid; place-items: center"><svg width="10" height="10"><path d="M0 5.5h10" stroke="#1b1b1b"></path></svg></span><span style="width: 46px; display: grid; place-items: center"><svg width="10" height="10"><rect x=".5" y=".5" width="9" height="9" rx="1.5" fill="none" stroke="#1b1b1b"></rect></svg></span><span style="width: 46px; display: grid; place-items: center"><svg width="10" height="10"><path d="M.5 .5l9 9M9.5 .5l-9 9" stroke="#1b1b1b"></path></svg></span></span>
          </div>
          <div style="flex: 1; min-height: 0; display: flex">
            <div class="rw-sm" style="width: 170px; flex: none; padding: 4px 6px; font-size: 13px; color: #1b1b1b">
              <div style="padding: 8px 10px; border-radius: 4px">Home</div><div style="padding: 8px 10px; border-radius: 4px">Favorites</div><div style="padding: 8px 10px; border-radius: 4px; background: #eaeaea; box-shadow: inset 3px 0 0 #0f6cbd">Gallery</div><div style="padding: 8px 10px; border-radius: 4px">OneDrive</div><div style="padding: 8px 10px; border-radius: 4px">This PC</div>
            </div>
            <div class="rw-scroll" style="flex: 1; min-width: 0; margin: 0 6px 6px 0; border-radius: 8px 8px 6px 6px; background: #fbfbfb; box-shadow: 0 0 2px rgba(0,0,0,.1); padding: 14px 16px">
              <div style="font-size: 20px; font-weight: 600; color: #1b1b1b">Gallery</div>
              <div style="font-size: 12px; color: #5c5c5c; margin: 12px 0 8px">Saturday, 30 November 2026</div>
              <div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); grid-auto-rows: 104px; gap: 3px">
                <img src="/images/photo-1.jpg" alt="Sunset over a lake" style="width: 100%; height: 100%; object-fit: cover; grid-column: span 2" />
                <img src="/images/photo-2.jpg" alt="Moraine Lake" style="width: 100%; height: 100%; object-fit: cover" />
                <img src="/images/photo-3.jpg" alt="A beach at sunset" style="width: 100%; height: 100%; object-fit: cover" />
                <img src="/images/photo-4.jpg" alt="An autumn forest path" style="width: 100%; height: 100%; object-fit: cover" />
                <img src="/images/photo-5.jpg" alt="Clouds in a mountain lake" style="width: 100%; height: 100%; object-fit: cover" />
                <img src="/images/photo-6.jpg" alt="A small boat on a calm lake" style="width: 100%; height: 100%; object-fit: cover; grid-column: span 2" />
                <img src="/images/photo-7.jpg" alt="A city skyline at night" style="width: 100%; height: 100%; object-fit: cover" />
              </div>
            </div>
          </div>
        </article>

        {/* ============ Teams-style chat (light) ============ */}
        <article class="rw-win" data-anim onClick={v.win.Chat.pick} aria-label="Chat window" style={`position: absolute; left: 0; top: 0; display: flex; flex-direction: column; overflow: hidden; border-radius: 8px; background: #ebebeb; transform: ${v.win.Chat.t}; width: ${v.win.Chat.w}; height: ${v.win.Chat.h}; z-index: ${v.win.Chat.z}; animation: ${v.win.Chat.anim}; opacity: ${v.win.Chat.op}; pointer-events: ${v.win.Chat.pe}; filter: ${v.win.Chat.filter}; box-shadow: ${v.win.Chat.shadow}; transition: ${v.tr}`}>
          <div style="height: 40px; flex: none; display: flex; align-items: center; gap: 10px; padding-left: 12px; font-size: 12px; color: #242424">
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><rect x="1" y="3" width="10" height="10" rx="2" fill="#5b5fc7"></rect><path d="M4 6h4M6 6v5" stroke="#ffffff" stroke-width="1.4"></path><circle cx="13" cy="5" r="2" fill="#7f85f5"></circle><rect x="11" y="8" width="4" height="5" rx="1.5" fill="#7f85f5"></rect></svg>
            <span style="flex: 1; display: flex; justify-content: center"><span class="rw-xs" style="display: flex; align-items: center; gap: 8px; width: 70%; max-width: 300px; height: 28px; padding: 0 10px; border-radius: 4px; background: #ffffff; color: #616161"><svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><circle cx="5" cy="5" r="3.8" stroke="#616161" stroke-width="1.2" fill="none"></circle><path d="M8 8l3 3" stroke="#616161" stroke-width="1.2"></path></svg>Search</span></span>
            <span class="rw-xs" style="width: 26px; height: 26px; border-radius: 50%; background: #8764b8; color: #ffffff; font-size: 11px; font-weight: 600; display: grid; place-items: center">Y</span>
            <span aria-hidden="true" style="display: flex; height: 100%"><span style="width: 46px; display: grid; place-items: center"><svg width="10" height="10"><path d="M0 5.5h10" stroke="#242424"></path></svg></span><span style="width: 46px; display: grid; place-items: center"><svg width="10" height="10"><rect x=".5" y=".5" width="9" height="9" rx="1.5" fill="none" stroke="#242424"></rect></svg></span><span style="width: 46px; display: grid; place-items: center"><svg width="10" height="10"><path d="M.5 .5l9 9M9.5 .5l-9 9" stroke="#242424"></path></svg></span></span>
          </div>
          <div style="flex: 1; min-height: 0; display: flex">
            <div class="rw-sm" style="width: 64px; flex: none; display: flex; flex-direction: column; align-items: center; gap: 14px; padding-top: 6px; font-size: 10px; color: #616161">
              <span style="display: flex; flex-direction: column; align-items: center; gap: 2px"><svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3a5 5 0 0 0-5 5v3l-1.5 3h13L15 11V8a5 5 0 0 0-5-5zM8 16a2 2 0 0 0 4 0" fill="none" stroke="#616161" stroke-width="1.4"></path></svg>Activity</span>
              <span style="display: flex; flex-direction: column; align-items: center; gap: 2px; color: #5b5fc7; font-weight: 600; box-shadow: -14px 0 0 -11px #5b5fc7"><svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 4h14v9H8l-4 3v-3H3z" fill="#5b5fc7"></path></svg>Chat</span>
              <span style="display: flex; flex-direction: column; align-items: center; gap: 2px"><svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><circle cx="7" cy="7" r="2.5" fill="none" stroke="#616161" stroke-width="1.4"></circle><circle cx="14" cy="8" r="2" fill="none" stroke="#616161" stroke-width="1.4"></circle><path d="M2.5 16c.6-3 2.4-4.5 4.5-4.5s3.9 1.5 4.5 4.5M12 12c2.5 0 4.5 1.2 5 4" fill="none" stroke="#616161" stroke-width="1.4"></path></svg>Teams</span>
              <span style="display: flex; flex-direction: column; align-items: center; gap: 2px"><svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><rect x="3" y="4" width="14" height="13" rx="2" fill="none" stroke="#616161" stroke-width="1.4"></rect><path d="M3 8h14" stroke="#616161" stroke-width="1.4"></path></svg>Calendar</span>
            </div>
            <div style="flex: 1; min-width: 0; display: flex; flex-direction: column; margin: 0 6px 6px 0; border-radius: 6px; overflow: hidden; background: #f5f5f5; box-shadow: 0 0 2px rgba(0,0,0,.12)">
              <div style="height: 50px; flex: none; display: flex; align-items: center; gap: 10px; padding: 0 14px; background: #ffffff; border-bottom: 1px solid #e0e0e0">
                <span style="width: 30px; height: 30px; border-radius: 6px; background: #c19c00; color: #ffffff; font-size: 12px; font-weight: 600; display: grid; place-items: center">DT</span>
                <span style="font-size: 14px; font-weight: 600; color: #242424">Design team</span>
                <span class="rw-xs" style="display: flex; gap: 14px; margin-left: 10px; font-size: 13px; color: #616161"><span style="color: #242424; font-weight: 600; box-shadow: 0 15px 0 -13px #5b5fc7">Chat</span><span>Shared</span></span>
              </div>
              <div ref={v.chatRef} class="rw-scroll" style="flex: 1; min-height: 0; padding: 14px; display: flex; flex-direction: column; gap: 10px; font-size: 13px; line-height: 1.45; color: #242424">
                {(v.msgs).map((c, i) => (<Fragment key={i}>
                  {(c.them) && (<Fragment>
                    <div data-anim style="display: flex; gap: 8px; align-items: flex-start; max-width: 86%; animation: rwpop 360ms cubic-bezier(.23,1,.32,1)">
                      <span style={`width: 28px; height: 28px; flex: none; border-radius: 50%; display: grid; place-items: center; font-size: 11px; font-weight: 600; color: #ffffff; background: ${c.av}`}>{c.ini}</span>
                      <span style="padding: 8px 12px; border-radius: 6px; background: #ffffff; box-shadow: 0 1px 2px rgba(0,0,0,.08)"><span style="display: block; font-size: 11.5px; color: #616161; margin-bottom: 2px"><span style="font-weight: 600; color: #242424">{c.who}</span>  {c.time}</span>{c.text}</span>
                    </div>
                  </Fragment>)}
                  {(c.me) && (<Fragment>
                    <div data-anim style="align-self: flex-end; max-width: 80%; animation: rwpop 360ms cubic-bezier(.23,1,.32,1)">
                      <span style="display: block; text-align: right; font-size: 11.5px; color: #616161; margin-bottom: 2px">{c.time}</span>
                      <span style="display: block; padding: 8px 12px; border-radius: 6px; background: #e8ebfa">{c.text}</span>
                    </div>
                  </Fragment>)}
                </Fragment>))}
              </div>
              <div style="flex: none; margin: 0 14px 12px; padding: 9px 12px; border-radius: 4px; background: #ffffff; box-shadow: inset 0 -2px 0 #5b5fc7, 0 1px 2px rgba(0,0,0,.08); display: flex; align-items: center; gap: 10px; color: #616161; font-size: 13px"><span style="flex: 1">Type a message</span><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.3" fill="none" stroke="#616161" stroke-width="1.2"></circle><circle cx="6" cy="6.5" r=".9" fill="#616161"></circle><circle cx="10" cy="6.5" r=".9" fill="#616161"></circle><path d="M5.2 9.5c1.5 1.8 4.1 1.8 5.6 0" stroke="#616161" stroke-width="1.2" fill="none"></path></svg><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8l12-6-4 13-2.5-5z" fill="#5b5fc7"></path></svg></div>
            </div>
          </div>
        </article>

        {/* ============ Notepad (Windows 11) ============ */}
        <article class="rw-win" data-anim onClick={v.win.Notes.pick} aria-label="Notepad window" style={`position: absolute; left: 0; top: 0; display: flex; flex-direction: column; overflow: hidden; border-radius: 8px; background: #f3f3f3; transform: ${v.win.Notes.t}; width: ${v.win.Notes.w}; height: ${v.win.Notes.h}; z-index: ${v.win.Notes.z}; animation: ${v.win.Notes.anim}; opacity: ${v.win.Notes.op}; pointer-events: ${v.win.Notes.pe}; filter: ${v.win.Notes.filter}; box-shadow: ${v.win.Notes.shadow}; transition: ${v.tr}`}>
          <div style="height: 40px; flex: none; display: flex; align-items: flex-end; gap: 2px; padding-left: 8px; font-size: 12px; color: #1b1b1b">
            <span style="display: flex; align-items: center; gap: 8px; width: 170px; max-width: 55%; height: 32px; padding: 0 10px; border-radius: 8px 8px 0 0; background: #fbfbfb"><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" style="flex: none"><rect x="2" y="1" width="10" height="12" rx="1.5" fill="#ffffff" stroke="#0f6cbd" stroke-width="1.2"></rect><path d="M4 4.5h6M4 7h6M4 9.5h4" stroke="#0f6cbd" stroke-width="1"></path></svg><span style="flex: 1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">today.txt</span><svg width="8" height="8" aria-hidden="true"><path d="M.5 .5l7 7M7.5 .5l-7 7" stroke="#424242"></path></svg></span>
            <span style="height: 32px; width: 28px; display: grid; place-items: center; font-size: 16px; color: #424242">+</span>
            <span style="flex: 1"></span>
            <span aria-hidden="true" style="display: flex; height: 40px; align-self: flex-start"><span style="width: 46px; display: grid; place-items: center"><svg width="10" height="10"><path d="M0 5.5h10" stroke="#1b1b1b"></path></svg></span><span style="width: 46px; display: grid; place-items: center"><svg width="10" height="10"><rect x=".5" y=".5" width="9" height="9" rx="1.5" fill="none" stroke="#1b1b1b"></rect></svg></span><span style="width: 46px; display: grid; place-items: center"><svg width="10" height="10"><path d="M.5 .5l9 9M9.5 .5l-9 9" stroke="#1b1b1b"></path></svg></span></span>
          </div>
          <div style="height: 34px; flex: none; display: flex; align-items: center; gap: 4px; padding: 0 8px; background: #fbfbfb; font-size: 13px; color: #1b1b1b">
            <span style="padding: 4px 8px">File</span><span style="padding: 4px 8px">Edit</span><span style="padding: 4px 8px">View</span><span style="flex: 1"></span>
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="2.4" fill="none" stroke="#424242" stroke-width="1.2"></circle><path d="M8 1.5v2M8 12.5v2M1.5 8h2M12.5 8h2M3.4 3.4l1.4 1.4M11.2 11.2l1.4 1.4M3.4 12.6l1.4-1.4M11.2 4.8l1.4-1.4" stroke="#424242" stroke-width="1.2"></path></svg>
          </div>
          <div class="rw-scroll" style="flex: 1; min-height: 0; padding: 6px 10px; background: #ffffff; border-top: 1px solid #ececec; font: 14.5px/1.45 Consolas, 'Cascadia Mono', monospace; color: #1b1b1b; white-space: pre-wrap">
            <div>Today</div>
            {(v.todos).map((t, i) => (<Fragment key={i}>
              <div onClick={t.toggle} style="cursor: pointer">{t.line}</div>
            </Fragment>))}
            <div>{v.noteTyped}<span data-anim style="display: inline-block; width: 1px; height: 17px; background: #1b1b1b; vertical-align: -3px; animation: rwblink 1s steps(1) infinite"></span></div>
          </div>
          <div style="height: 26px; flex: none; display: flex; align-items: center; gap: 14px; padding: 0 12px; background: #f3f3f3; border-top: 1px solid #e5e5e5; font-size: 12px; color: #5c5c5c; white-space: nowrap; overflow: hidden">
            <span>Ln {v.noteLn}, Col {v.noteCol}</span><span class="rw-xs">{v.noteChars} characters</span><span style="flex: 1"></span><span class="rw-xs">100%</span><span class="rw-sm">Windows (CRLF)</span><span>UTF-8</span>
          </div>
        </article>

      </div>
    </div>

    {/* ============ Windows 11 taskbar ============ */}
    <div style="position: absolute; z-index: 6; left: 0; right: 0; bottom: 0; height: 48px; display: flex; justify-content: center; align-items: center; gap: 4px; background: rgba(32,34,52,0.72); backdrop-filter: blur(24px) saturate(1.4); -webkit-backdrop-filter: blur(24px) saturate(1.4); border-top: 1px solid rgba(255,255,255,0.08)">
      <span aria-hidden="true" style="width: 40px; height: 40px; display: grid; place-items: center"><img src="/logos/windows.svg" alt="" width="22" height="22" style="display: block; width: 22px; height: 22px" /></span>
      <span aria-hidden="true" class="rw-hide-m" style="display: flex; align-items: center; gap: 8px; height: 32px; width: 150px; padding: 0 12px; margin-right: 4px; border-radius: 16px; background: rgba(255,255,255,0.08); color: #c9cbd8; font-size: 12.5px"><svg width="13" height="13" viewBox="0 0 13 13"><circle cx="5.5" cy="5.5" r="4" stroke="#c9cbd8" stroke-width="1.3" fill="none"></circle><path d="M8.5 8.5l3.5 3.5" stroke="#c9cbd8" stroke-width="1.3"></path></svg>Search</span>
      <button type="button" onClick={v.dock.Mail.pick} aria-label="Mail" style={`position: relative; width: 44px; height: 44px; border: 0; border-radius: 6px; display: grid; place-items: center; cursor: pointer; background: ${v.dock.Mail.bg}`}><img src="/logos/outlook.svg" alt="" width="24" height="24" style="display: block; width: 24px; height: 24px; object-fit: contain" /><span data-anim style={`position: absolute; bottom: 2px; left: 50%; height: 3px; border-radius: 2px; transform: translateX(-50%); width: ${v.dock.Mail.barW}; background: ${v.dock.Mail.barBg}; transition: width 200ms cubic-bezier(.23,1,.32,1)`}></span></button>
      <button type="button" onClick={v.dock.Browser.pick} aria-label="Browser" style={`position: relative; width: 44px; height: 44px; border: 0; border-radius: 6px; display: grid; place-items: center; cursor: pointer; background: ${v.dock.Browser.bg}`}><img src="/logos/edge.svg" alt="" width="24" height="24" style="display: block; width: 24px; height: 24px; object-fit: contain" /><span data-anim style={`position: absolute; bottom: 2px; left: 50%; height: 3px; border-radius: 2px; transform: translateX(-50%); width: ${v.dock.Browser.barW}; background: ${v.dock.Browser.barBg}; transition: width 200ms cubic-bezier(.23,1,.32,1)`}></span></button>
      <button type="button" onClick={v.dock.Code.pick} aria-label="Code editor" style={`position: relative; width: 44px; height: 44px; border: 0; border-radius: 6px; display: grid; place-items: center; cursor: pointer; background: ${v.dock.Code.bg}`}><img src="/logos/vscode.svg" alt="" width="24" height="24" style="display: block; width: 24px; height: 24px; object-fit: contain" /><span data-anim style={`position: absolute; bottom: 2px; left: 50%; height: 3px; border-radius: 2px; transform: translateX(-50%); width: ${v.dock.Code.barW}; background: ${v.dock.Code.barBg}; transition: width 200ms cubic-bezier(.23,1,.32,1)`}></span></button>
      <button type="button" onClick={v.dock.Music.pick} aria-label="Music" style={`position: relative; width: 44px; height: 44px; border: 0; border-radius: 6px; display: grid; place-items: center; cursor: pointer; background: ${v.dock.Music.bg}`}><img src="/logos/spotify.svg" alt="" width="24" height="24" style="display: block; width: 24px; height: 24px; object-fit: contain" /><span data-anim style={`position: absolute; bottom: 2px; left: 50%; height: 3px; border-radius: 2px; transform: translateX(-50%); width: ${v.dock.Music.barW}; background: ${v.dock.Music.barBg}; transition: width 200ms cubic-bezier(.23,1,.32,1)`}></span></button>
      {(v.dock.Photos.show) && (<Fragment><button type="button" onClick={v.dock.Photos.pick} aria-label="Photos" style={`position: relative; width: 44px; height: 44px; border: 0; border-radius: 6px; display: grid; place-items: center; cursor: pointer; background: ${v.dock.Photos.bg}`}><svg width="24" height="24" viewBox="0 0 16 16" aria-hidden="true"><rect x="1" y="2" width="14" height="12" rx="3" fill="#0f6cbd"></rect><circle cx="11" cy="6" r="1.6" fill="#ffd27a"></circle><path d="M2 12l4-4 3 3 2-2 4 4z" fill="#8fd3ff"></path></svg><span data-anim style={`position: absolute; bottom: 2px; left: 50%; height: 3px; border-radius: 2px; transform: translateX(-50%); width: ${v.dock.Photos.barW}; background: ${v.dock.Photos.barBg}; transition: width 200ms cubic-bezier(.23,1,.32,1)`}></span></button></Fragment>)}
      <button type="button" onClick={v.dock.Chat.pick} aria-label="Chat" style={`position: relative; width: 44px; height: 44px; border: 0; border-radius: 6px; display: grid; place-items: center; cursor: pointer; background: ${v.dock.Chat.bg}`}><img src="/logos/teams.svg" alt="" width="24" height="24" style="display: block; width: 24px; height: 24px; object-fit: contain" /><span data-anim style={`position: absolute; bottom: 2px; left: 50%; height: 3px; border-radius: 2px; transform: translateX(-50%); width: ${v.dock.Chat.barW}; background: ${v.dock.Chat.barBg}; transition: width 200ms cubic-bezier(.23,1,.32,1)`}></span></button>
      <button type="button" onClick={v.dock.Notes.pick} aria-label="Notepad" style={`position: relative; width: 44px; height: 44px; border: 0; border-radius: 6px; display: grid; place-items: center; cursor: pointer; background: ${v.dock.Notes.bg}`}><svg width="24" height="24" viewBox="0 0 14 14" aria-hidden="true"><rect x="2" y="1" width="10" height="12" rx="1.5" fill="#ffffff" stroke="#0f6cbd" stroke-width="1.2"></rect><path d="M4 4.5h6M4 7h6M4 9.5h4" stroke="#0f6cbd" stroke-width="1"></path></svg><span data-anim style={`position: absolute; bottom: 2px; left: 50%; height: 3px; border-radius: 2px; transform: translateX(-50%); width: ${v.dock.Notes.barW}; background: ${v.dock.Notes.barBg}; transition: width 200ms cubic-bezier(.23,1,.32,1)`}></span></button>
      <div class="rw-hide-m" style="position: absolute; right: 12px; display: flex; align-items: center; gap: 14px; color: #ffffff; font-size: 12px">
        <span aria-hidden="true" style="display: flex; gap: 10px; align-items: center"><svg width="15" height="12" viewBox="0 0 15 12"><path d="M1 4.5a9 9 0 0 1 13 0M3.3 6.8a5.8 5.8 0 0 1 8.4 0M5.6 9.1a2.6 2.6 0 0 1 3.8 0" stroke="#ffffff" stroke-width="1.3" fill="none"></path></svg><svg width="14" height="12" viewBox="0 0 14 12"><path d="M1 4.5h2.5L7 1.5v9L3.5 7.5H1z" fill="#ffffff"></path><path d="M9 3.5a3.5 3.5 0 0 1 0 5M10.8 1.8a6 6 0 0 1 0 8.4" stroke="#ffffff" stroke-width="1.2" fill="none"></path></svg><svg width="20" height="11" viewBox="0 0 20 11"><rect x=".6" y=".6" width="16.5" height="9.8" rx="2" stroke="#ffffff" stroke-width="1.1" fill="none"></rect><rect x="2.3" y="2.3" width="10" height="6.4" rx=".8" fill="#ffffff"></rect><rect x="18" y="3.5" width="1.4" height="4" rx=".5" fill="#ffffff"></rect></svg></span>
        <span style="text-align: right; line-height: 1.3">{v.clock}<br />{v.date}</span>
      </div>
    </div>
  </section>
      </>
    );
  }
}
