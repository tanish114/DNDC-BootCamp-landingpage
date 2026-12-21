import React, { useRef, useState } from "react";
import dndcLogo from "./assets/DNDC-header-logo.png";

// Use the /exec URL from the deployment running the included Code.gs.
const GOOGLE_SHEET_URL = "https://script.google.com/macros/s/AKfycbwVn45g3EkJMJsG8GilG72cntlYoKYHFjeYz3zkoLBUIE-H91np88AgOLqH3a5lzn2I/exec";
const whatsapp = "https://wa.me/917879645092?text=" + encodeURIComponent("Hi DNDC! Can you share the next batch dates for the ₹6,999 course?");
const tracks = [
  ["Development", "C++ & Python", "Solve 200+ industry-style coding problems on LeetCode."],
  ["Data analytics", "Power BI & ETL", "You’ll build a data automation project."]
];

export default function HeroSection() {
  const [course, setCourse] = useState("");
  const [status, setStatus] = useState("");
  const request = useRef({});
  const busy = status === "sending";
  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    if (!GOOGLE_SHEET_URL) return setStatus("setup");
    const body = new URLSearchParams(new FormData(event.currentTarget));
    const key = body.toString();
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 18000);
    setStatus("sending");
    try {
      if (request.current.key !== key) request.current = {key, id: crypto.randomUUID()};
      body.set("id", request.current.id);
      body.set("courseMode", body.get("course")); // Support the original deployment too.
      const response = await fetch(GOOGLE_SHEET_URL, {method:"POST", body, signal:controller.signal});
      const result = await response.json();
      if (!response.ok || !(result.ok === true || result.result === "success")) throw Error("Sheet did not confirm save");
      setStatus("saved");
    } catch (error) {
      console.error("DNDC enquiry submission failed", error.name, error.message);
      setStatus("error");
    } finally {
      clearTimeout(timer);
    }
  }

  return (
    <div className="dnad">
      <style>{styles}</style>
      <header><div className="dnwrap">
        <a className="dnbrand" href="https://dndc.in"><img src={dndcLogo} alt="DNDC" /></a>
        <a className="dnchat" href={whatsapp}>WhatsApp us ↗</a>
      </div></header>
      <main className="dnwrap">
        <section>
          <div className="dnorbit" aria-hidden="true">
            <div className="dnring"><i/><i/></div>
            <div className="dnchip">&lt;/&gt;</div>
            <div className="dnchart"><i/><i/><i/><i/></div>
          </div>
          <div className="dneyebrow"><i/> DNDC · NEW BATCH</div>
          <h1>Start your tech<br/><span>career here.</span></h1>
          <p>Pick one hands-on course at DNDC in Bhopal.</p>
          <div className="dnprice"><strong>₹6,999</strong><b>Full course fee<br/>for either track</b></div>
          <div className="dnfacts"><div>2 months<small>Course duration</small></div><div>2 hours<small>Class daily</small></div><div>20 seats<small>Limited batch</small></div></div>
          <a className="dnmobile" href="#dnapply">Get batch details ↓</a>
          <div className="dntracks">
            {tracks.map(([title, value, description], index) =>
              <button key={value} type="button" disabled={busy || status==="saved"} aria-pressed={course===value}
                onClick={() => {setCourse(value); document.getElementById("dnapply")?.scrollIntoView({block:"center"});}}>
                <svg viewBox="0 0 40 32" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  {index ? <path d="M5 27V17h6v10zM17 27V10h6v17zM29 27V4h6v23z"/> : <path d="M11 8L3 16l8 8M29 8l8 8-8 8M23 4l-6 24"/>}
                </svg>
                <em>{course===value ? "✓" : "↗"}</em>
                <small>{title}</small><b>{value}</b>{description}
              </button>
            )}
          </div>
          <div className="dncert"><svg width="30" height="36" viewBox="0 0 30 36" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M8 20L5 33l10-5 10 5-3-13"/><circle cx="15" cy="13" r="11"/><path d="M10 13l4 4 6-8"/></svg>
            <div><b>Earn a DNDC completion certificate</b></div>
          </div>
        </section>
        <aside id="dnapply">
          <div className="dnlabel">ADMISSIONS OPEN</div>
          {status==="saved" ? <div role="status"><h2>Enquiry received!</h2><p>Thanks for choosing {course}. Contact us to confirm your seat.</p><a href={whatsapp}>Chat on WhatsApp ↗</a></div> :
          <form onSubmit={submit}>
            <fieldset disabled={busy}>
            <h2>Get batch details</h2>
            <p>Choose your course and we’ll email you the details.</p>
            <div className="dnContactRow">
              <label>Full name<input name="name" required maxLength={100} pattern=".*\S.*" autoComplete="name" placeholder="Your full name"/></label>
              <label>Mobile number<input type="tel" name="phone" required inputMode="numeric" autoComplete="tel-national" pattern="[0-9]{10}" maxLength={10} placeholder="10-digit number" title="Enter 10 digits without +91 or spaces" /></label>
            </div>
            <label>Email address<input type="email" name="email" required maxLength={254} pattern=".+@.+[.].+" autoComplete="email" placeholder="you@example.com"/></label>
            <label>Course of interest<select name="course" value={course} onChange={e=>setCourse(e.target.value)} required>
              <option value="" disabled>Choose your course</option>
              {tracks.map(([,value])=><option key={value}>{value}</option>)}
            </select></label>
            <button disabled={busy} type="submit">{busy ? "Submitting…" : "Send my enquiry →"}</button>
            {status==="setup" && <p role="alert">Online enquiries are opening soon. <a href={whatsapp}>Enquire on WhatsApp</a>.</p>}
            {status==="error" && <p role="alert">We couldn’t confirm your enquiry. Retry or <a href={whatsapp}>message DNDC</a>.</p>}
            <small>By submitting, you agree that DNDC may call or email you about this course. No payment required.</small>
          </fieldset></form>}
        </aside>
      </main>
    </div>
  );
}

const styles = `
body:has(.dnad){margin:0;display:block}
#root:has(.dnad){max-width:none;padding:0;width:100%}
.dnad,.dnad *{box-sizing:border-box}
.dnad{min-height:100vh;text-align:left;background:radial-gradient(ellipse at 80% 35%,#ffe5cc,transparent 56%),#fffaf3;color:#192f36;color-scheme:light;font:16px/1.45 "Segoe UI",Arial,sans-serif}
.dnad .dnwrap{width:min(1140px,92%);margin:auto}
.dnad header{background:#fffdf9;border-bottom:1px solid #f5dfcd;position:static;padding:0}
.dnad header .dnwrap,.dnprice,.dncert,.dneyebrow{display:flex;align-items:center;gap:16px}
.dnad header .dnwrap{justify-content:space-between;height:64px}
.dnad header img{display:block;width:auto;max-width:40vw;height:53px;object-fit:contain;opacity:1;filter:none;mix-blend-mode:normal}
.dnad a{color:#a53a00;font-weight:700}
.dnad .dnchat{background:#d6f9e9;color:#075b40;text-decoration:none;padding:10px 16px;border-radius:24px;font-size:14px}
.dnad main{display:grid;grid-template-columns:1.24fr 1fr;gap:7%;align-items:center;padding:16px 0;min-height:calc(100svh - 65px)}
.dnad section{padding:0;background:none;position:relative}
.dneyebrow,.dnlabel{font-size:12px;font-weight:800;letter-spacing:2px;color:#08776a}
.dneyebrow i{width:9px;height:9px;background:currentColor;border-radius:50%;box-shadow:0 0 0 0 #07867475}
.dnad h1,.dnad h2{font-weight:800;color:inherit;line-height:1.02;letter-spacing:-.055em;margin:14px 0}
.dnad h1{font-size:clamp(42px,min(4.25vw,7.7vh),64px)}
.dnad h1 span,.dnprice strong,.dnfacts div:last-child{color:#bd4100}
.dnad p{margin:0;color:#43575c;font-size:18px;max-width:460px}
.dnprice{margin:8px 0 12px}
.dnprice strong{font-size:clamp(48px,8.7vh,74px);letter-spacing:-.06em;line-height:1.14}
.dnprice b{font-size:15px;line-height:1.3}
.dnfacts,.dntracks{display:grid;grid-template-columns:repeat(3,1fr)}
.dnfacts{font-size:clamp(17px,2vw,23px);font-weight:bold}
.dnfacts div+div{border-left:1px solid #e9cfbc;padding-left:14%}
.dnad small{display:block;font-size:14px;color:#546368;font-weight:400}
.dntracks{grid-template-columns:1fr 1fr;gap:14px;margin:16px 0}
.dnad button,.dnmobile{font:inherit;cursor:pointer;border-radius:16px;transition:transform .2s,background .2s}
.dntracks button{padding:14px;box-shadow:0 5px 18px #7c3d1010;background:#fff;color:#45565a;text-align:left;border:1px solid #efdac8;font-size:14px}
.dntracks button:hover,.dntracks button[aria-pressed=true]{background:#fff2e6;border-color:#ed630b;transform:translateY(-4px)}
.dntracks svg{width:36px;color:#08776a}
.dntracks button+button svg{color:#c75000}
.dntracks em{float:right;font:22px Arial}
.dntracks b{display:block;color:#192f36;font-size:20px;margin-bottom:5px}
.dncert svg{color:#c75000;flex:none}
.dnad aside{scroll-margin:18px;background:white;color:#192f36;padding:clamp(22px,4vh,36px);border-radius:26px;border:1px solid #f3ddcc;box-shadow:0 22px 60px #8c44151a,0 4px 10px #8c441509;color-scheme:light}
.dnad fieldset{border:0;padding:0;margin:0;min-width:0}
.dnlabel{color:#b64000}
.dnad h2{font-size:clamp(30px,3vw,40px)}
.dnad aside p{color:#54617b;font-size:16px;margin-bottom:12px}
.dnContactRow{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 12px}
.dnContactRow label,.dnContactRow input{min-width:0}
.dnContactRow input{padding-inline:9px}
@media(max-width:500px),(min-width:841px) and (max-width:1050px){.dnContactRow{grid-template-columns:1fr}}
.dnad label{display:block;font-size:14px;font-weight:650;margin-top:11px}
.dnad input,.dnad select{display:block;margin-top:6px;width:100%;font:400 16px "Segoe UI",Arial,sans-serif;background:#fffcf8;border:1px solid #d9d2c9;color:#192042;border-radius:10px;padding:0 12px;height:44px}
.dnad :focus-visible{outline:3px solid #36b9ac;outline-offset:3px}
.dnad form button,.dnad .dnmobile{box-shadow:0 6px 15px #d9530026;background:linear-gradient(110deg,#b93c00,#d34a00,#af3500);background-size:200%;border:none;color:white;font-weight:700;font-size:18px;padding:13px;width:100%;margin:18px 0 10px;text-align:center;text-decoration:none}
.dnad form button:hover{transform:translateY(-2px)}
.dnad button:disabled{cursor:default}
.dnad form small{text-align:center;color:#5f6982;font-size:13px}
.dnad p[role=alert]{color:#a61e30}
.dnmobile{display:none}
@media(prefers-reduced-motion:no-preference){
.dnad section,.dnad aside{animation:dnrise .65s ease-out both}
.dnad aside{animation-delay:.15s}
.dnad form button,.dnmobile{animation:dnshine 4s ease-in-out infinite alternate}
@keyframes dnrise{from{opacity:0;transform:translateY(20px)}}
@keyframes dnshine{to{background-position:100%}}
}
.dnad .dnbrand{display:flex;align-items:center;background:#ff6600;padding:0 9px;border-radius:10px;box-shadow:0 3px 22px #ff660030}
.dnorbit{position:absolute;right:0;top:12px;width:min(21%,17vh,124px);aspect-ratio:1;pointer-events:none;background:radial-gradient(circle,#ffad6555,transparent 70%)}
.dnring,.dnring:before{position:absolute;inset:0;border-radius:50%;border:1px solid #dd854699}
.dnring:before{content:"";inset:14%;border-style:dashed}
.dnring i{position:absolute;top:46%;left:-4px;width:8px;height:8px;background:#00998a;border-radius:50%;box-shadow:0 0 14px #00998a}
.dnring i+i{left:auto;right:-4px;background:#ffae51;box-shadow:0 0 14px orange}
.dnchip,.dnchart{color:white;position:absolute;display:flex;justify-content:center;align-items:center;width:57%;height:51%;top:11%;left:5%;background:linear-gradient(145deg,#32b9a6,#00685e);box-shadow:0 5px #064f49,0 12px 22px #00504733;border:1px solid #b5f7ee;border-radius:24%;transform:rotate(-12deg);font:bold min(2vw,3vh) monospace}
.dnchart{top:48%;left:46%;transform:rotate(12deg);background:linear-gradient(145deg,#ffe787,#ff891f);border-color:#ffed98;box-shadow:0 5px #c45b19,0 10px 18px #8c44032e;gap:6%;align-items:end;padding-bottom:8%}
.dnchart i{width:10%;height:36%;background:#452809;border-radius:2px;transform-origin:bottom}
.dnchart i:nth-child(2){height:58%;animation-delay:-.6s}
.dnchart i:nth-child(3){height:45%;animation-delay:-.3s}
.dnchart i:last-child{height:75%;animation-delay:-.9s}
.dnad{position:relative;isolation:isolate;overflow:clip}
.dnad:before{content:"";position:absolute;inset:-10%;z-index:-1;background:radial-gradient(ellipse at 68% 70%,#ffb26c40,transparent 38%),radial-gradient(ellipse at 15% 20%,#fbd79852,transparent 30%)}
.dnprice strong{background:linear-gradient(105deg,#bd3900 28%,#e6640a 42%,#b63c00 54%);background-size:280%;background-clip:text;color:transparent}
@media(prefers-reduced-motion:no-preference){
.dnad:before{animation:dnshift 8s ease-in-out infinite alternate}
.dnring{animation:dnspin 10s linear infinite}
.dnchip,.dnchart{animation:dnfloat 2.6s ease-in-out infinite alternate}
.dnchart{animation-delay:-2.6s}
.dnchart i{animation:dnbars 1.3s ease-in-out infinite alternate}
.dnprice strong{animation:dngold 4s ease-out infinite}
.dneyebrow i{animation:dnpulse 1.8s infinite}
@keyframes dnshift{to{transform:translate(7%,-7%)}}
@keyframes dnspin{to{transform:rotate(360deg)}}
@keyframes dnfloat{to{translate:0 -9px;rotate:6deg}}
@keyframes dnbars{to{transform:scaleY(.45)}}
@keyframes dngold{0%{background-position:100%}55%,100%{background-position:0%}}
@keyframes dnpulse{to{box-shadow:0 0 0 10px transparent}}
}
@media(min-width:841px) and (max-height:760px){
.dnad main{padding:10px 0}
.dnad h1,.dnad h2{margin:8px 0}
.dnad section p{font-size:16px}
.dntracks{margin:12px 0}
.dntracks button{padding:12px}
.dntracks svg{float:left;margin-right:10px;width:30px}
.dntracks b{font-size:18px}
.dnfacts{font-size:20px}
.dnad aside p{font-size:15px}
}
@media(min-width:841px) and (max-height:590px){
.dnad main{padding:6px 0}
.dnad aside{padding:15px 22px}
.dnad label{margin-top:6px}
.dnad form button{margin:10px 0 6px}
.dnad input,.dnad select{height:39px}
.dntracks{margin:8px 0}
.dnprice{margin:4px 0}
.dnad h1{font-size:38px}
}
@media(max-width:1000px){.dnorbit{display:none}}
@media(forced-colors:active){.dnprice strong{color:CanvasText}}

@media(max-width:840px){
.dnad main{grid-template-columns:1fr;min-height:0;gap:32px;padding:30px 0;width:min(92%,550px)}
.dnmobile{display:block}
.dnad h1{font-size:clamp(34px,11vw,62px)}
.dntracks{gap:10px;margin-top:16px}
.dntracks button{padding:12px;font-size:13px}
.dntracks b{font-size:17px}
.dnad small{font-size:12px}
.dnfacts div+div{padding-left:9%}
.dnad header .dnwrap{height:66px}
.dncert{font-size:14px;gap:10px}
}
@media(prefers-reduced-motion:reduce){.dnad *{transition:none}}
`;

