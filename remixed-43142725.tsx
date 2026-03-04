import { useState, useEffect, useCallback } from "react";

const FontLink = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&display=swap');
    *{box-sizing:border-box;margin:0;padding:0;}
    :root{
      --bg:#05050f;--bg2:#0d0d20;--card:#11112a;--card2:#16163a;
      --border:rgba(124,58,237,0.2);--border-h:rgba(124,58,237,0.5);
      --purple:#7c3aed;--purple-l:#a855f7;--pink:#ec4899;--pink-l:#f472b6;
      --text:#eeedf8;--text2:#b0aed0;--text3:#7370a0;
      --green:#10b981;--amber:#f59e0b;--red:#ef4444;
      --font-body:'DM Sans',sans-serif;--font-display:'Syne',sans-serif;
    }
    body{background:var(--bg);color:var(--text);font-family:var(--font-body);overflow-x:hidden;font-size:15px;line-height:1.6;-webkit-font-smoothing:antialiased;}
    ::-webkit-scrollbar{width:6px;}::-webkit-scrollbar-track{background:var(--bg);}::-webkit-scrollbar-thumb{background:var(--purple);border-radius:3px;}
    input,select,textarea{font-family:var(--font-body);font-size:14px;line-height:1.5;}
    input:focus,select:focus,textarea:focus{outline:none;}
    p{line-height:1.75;}
    @keyframes float{0%,100%{transform:translateY(0);}50%{transform:translateY(-20px);}}
    @keyframes pulse-glow{0%,100%{opacity:.3;}50%{opacity:.7;}}
    @keyframes slide-up{from{opacity:0;transform:translateY(30px);}to{opacity:1;transform:translateY(0);}}
    @keyframes fade-in{from{opacity:0;}to{opacity:1;}}
    .animate-slide-up{animation:slide-up .6s ease forwards;}
    .animate-fade{animation:fade-in .4s ease forwards;}
    .float{animation:float 6s ease-in-out infinite;}
    .pulse-glow{animation:pulse-glow 3s ease-in-out infinite;}
    .grad-text{background:linear-gradient(135deg,var(--purple-l),var(--pink));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;}
    .grad-btn{background:linear-gradient(135deg,var(--purple),var(--pink));border:none;cursor:pointer;color:#fff;font-family:var(--font-body);transition:all .3s;letter-spacing:.02em;}
    .grad-btn:hover{opacity:.85;transform:translateY(-1px);box-shadow:0 8px 32px rgba(124,58,237,.4);}
    .glass{background:rgba(17,17,42,.6);backdrop-filter:blur(16px);border:1px solid var(--border);}
    .card{background:var(--card);border:1px solid var(--border);border-radius:16px;transition:all .3s;}
    .card:hover{border-color:var(--border-h);transform:translateY(-3px);box-shadow:0 12px 40px rgba(124,58,237,.15);}
    .progress-bar{height:8px;border-radius:4px;background:rgba(124,58,237,.15);overflow:hidden;}
    .progress-fill{height:100%;background:linear-gradient(90deg,var(--purple),var(--pink));border-radius:4px;transition:width 1s ease;}
    .nav-link{color:var(--text2);text-decoration:none;padding:8px 14px;border-radius:10px;font-size:14px;font-weight:500;transition:all .2s;cursor:pointer;background:none;border:none;font-family:var(--font-body);}
    .nav-link:hover,.nav-link.active{color:var(--purple-l);background:rgba(124,58,237,.1);}
    .input-field{background:rgba(17,17,42,.8);border:1px solid var(--border);border-radius:12px;padding:12px 16px;color:var(--text);width:100%;font-size:14px;transition:border .2s;}
    .input-field:focus{border-color:var(--purple);}
    .input-field::placeholder{color:var(--text3);}
    .blob{position:fixed;border-radius:50%;filter:blur(80px);pointer-events:none;z-index:0;}
    .page-wrap{min-height:100vh;position:relative;z-index:1;padding-top:72px;}
    .section{max-width:1200px;margin:0 auto;padding:32px 24px;}
    h1,h2,h3,h4{font-family:var(--font-display);letter-spacing:-.01em;line-height:1.2;}
    .badge{display:inline-flex;align-items:center;gap:6px;padding:4px 12px;border-radius:20px;font-size:12px;font-weight:600;}
    .subject-color-sp{color:#818cf8;}.subject-color-ch{color:#34d399;}.subject-color-hu{color:#fbbf24;}.subject-color-ma{color:#f472b6;}.subject-color-ee{color:#60a5fa;}
    .bg-sp{background:rgba(129,140,248,.1);border-color:rgba(129,140,248,.3);}.bg-ch{background:rgba(52,211,153,.1);border-color:rgba(52,211,153,.3);}
    .bg-hu{background:rgba(251,191,36,.1);border-color:rgba(251,191,36,.3);}.bg-ma{background:rgba(244,114,182,.1);border-color:rgba(244,114,182,.3);}.bg-ee{background:rgba(96,165,250,.1);border-color:rgba(96,165,250,.3);}

    /* ── RESPONSIVE NAVBAR ── */
    .nav-desktop{display:flex;align-items:center;gap:4px;}
    .nav-right-desktop{display:flex;align-items:center;gap:10px;}
    .nav-hamburger{display:none;background:none;border:none;cursor:pointer;color:var(--text);font-size:22px;padding:6px;line-height:1;}
    .nav-mobile-menu{display:none;flex-direction:column;gap:4px;background:var(--bg2);border-top:1px solid var(--border);padding:12px 16px 16px;}
    .nav-mobile-menu.open{display:flex;}
    .nav-mobile-link{color:var(--text2);background:none;border:none;cursor:pointer;font-family:var(--font-body);font-size:15px;font-weight:500;padding:10px 14px;border-radius:10px;text-align:left;transition:all .2s;width:100%;}
    .nav-mobile-link:hover,.nav-mobile-link.active{color:var(--purple-l);background:rgba(124,58,237,.1);}
    .nav-mobile-divider{height:1px;background:var(--border);margin:6px 0;}
    .logout-btn{background:rgba(239,68,68,.08);border:1px solid rgba(239,68,68,.25);color:#ef4444 !important;border-radius:10px;cursor:pointer;font-family:var(--font-body);font-size:13px;font-weight:600;padding:7px 14px;transition:all .2s;}
    .logout-btn:hover{background:rgba(239,68,68,.18);}

    @media(max-width:900px){
      .nav-desktop{display:none;}
      .nav-right-desktop{display:none;}
      .nav-hamburger{display:block;}
    }
    @media(max-width:640px){
      .hero-grid{grid-template-columns:1fr !important;}
      .code-window{display:none !important;}
      .stats-grid{grid-template-columns:1fr 1fr !important;}
      .subjects-grid{grid-template-columns:1fr !important;}
      .section{padding:24px 16px;}
      .two-col{grid-template-columns:1fr !important;}
      .three-col{grid-template-columns:1fr !important;}
      .footer-grid{grid-template-columns:1fr 1fr !important;}
    }
    @media(max-width:480px){
      .stats-grid{grid-template-columns:1fr !important;}
      .footer-grid{grid-template-columns:1fr !important;}
    }
    @media(min-width:641px) and (max-width:900px){
      .hero-grid{grid-template-columns:1fr 1fr !important;}
      .stats-grid{grid-template-columns:1fr 1fr 1fr !important;}
    }
  `}</style>
);

/* ─── DATA ─── */
const SUBJECTS = [
  { id:"sp", name:"Structured Programming", short:"S.P.", icon:"💻", colorClass:"sp", topics:["Variables & Data Types","Control Flow","Arrays","Functions","Pointers","Structures","File I/O","Recursion","Sorting Algorithms","Linked Lists"], playlist:"https://youtube.com/playlist?list=PLBlnK6fEyqRjKA_NuK9mHmlk0dZzuP1P5", desc:"Master C language fundamentals, data structures, and algorithmic thinking." },
  { id:"ch", name:"Chemistry", short:"Chem", icon:"⚗️", colorClass:"ch", topics:["Atomic Structure","Periodic Table","Chemical Bonding","Thermodynamics","Kinetics","Equilibrium","Electrochemistry","Organic Reactions","Polymers","Environmental Chem"], playlist:"https://youtube.com/playlist?list=PLu0W_9lII9agICnT8t4iYVSZ3eZriDgO2", desc:"Physical, organic & inorganic chemistry for engineering applications." },
  { id:"hu", name:"Humanities", short:"Hum.", icon:"📚", colorClass:"hu", topics:["Technical Writing","Communication Skills","Ethics in Engineering","Sociology","Economics Basics","Philosophy of Science","Critical Thinking","Research Methods","Professional Ethics","Presentation Skills"], playlist:"https://www.youtube.com/playlist?list=PLmd0vPM6GEiTSSxUWlEHaHW0rMiaTj7qo", desc:"Communication, ethics, and social sciences for well-rounded engineers." },
  { id:"ma", name:"Mathematics", short:"Math", icon:"📐", colorClass:"ma", topics:["Limits & Continuity","Differentiation","Integration","Differential Equations","Matrix Algebra","Eigenvalues","Sequences & Series","Complex Numbers","Statistics","Probability"], playlist:"https://youtube.com/playlist?list=PLZHQObOWTQDMsr9K-rj53DwVRMYO3t5Yr", desc:"Calculus, linear algebra, and discrete math for computer science." },
  { id:"ee", name:"EEE", short:"EEE", icon:"⚡", colorClass:"ee", topics:["Basic Circuits","Ohm's Law","Kirchhoff's Laws","AC/DC Circuits","Capacitors","Inductors","Op-Amps","Digital Logic","Semiconductors","Power Systems"], playlist:"https://youtube.com/playlist?list=PLah0HUih_ZRkiQXDuElo_JW9OfmbEXRpj", desc:"Electrical engineering fundamentals, circuits, and electronics." },
];

const ARTICLES = [
  { id:1, title:"10 Tips to Ace Your First Semester", category:"Study Tips", date:"Feb 15, 2026", read:"5 min", excerpt:"Starting university can be overwhelming. Here are proven strategies to manage your time, notes, and stress effectively from day one.", author:"SemesterMate Team" },
  { id:2, title:"How to Study C Programming Effectively", category:"Tutorials", date:"Feb 10, 2026", read:"8 min", excerpt:"C programming is the foundation of CS. Learn the best practices, common pitfalls, and resources to master structured programming.", author:"Rahul Ahmed" },
  { id:3, title:"Understanding Engineering Mathematics", category:"Mathematics", date:"Feb 5, 2026", read:"6 min", excerpt:"Mathematics for engineers is different from pure math. Discover how to connect theory to real-world applications in your coursework.", author:"Priya Das" },
  { id:4, title:"The Power of Consistent Daily Study", category:"Productivity", date:"Jan 28, 2026", read:"4 min", excerpt:"Research shows that short, consistent study sessions outperform cramming. Build a habit that will carry you through your entire degree.", author:"SemesterMate Team" },
  { id:5, title:"Circuit Analysis Made Simple", category:"EEE", date:"Jan 20, 2026", read:"7 min", excerpt:"Kirchhoff's laws and Ohm's law form the backbone of circuit analysis. A beginner-friendly walkthrough with worked examples.", author:"Siam Hossain" },
  { id:6, title:"Writing Your First Lab Report", category:"Humanities", date:"Jan 12, 2026", read:"5 min", excerpt:"Technical writing is a skill every engineer needs. Learn the structure, language, and common mistakes to avoid in lab reports.", author:"Maliha Chowdhury" },
];

/* ─── UTILS ─── */
const useLS = (key, def) => {
  const [v, setV] = useState(() => { try { const s=localStorage.getItem(key); return s?JSON.parse(s):def; } catch { return def; } });
  const set = useCallback(val => { const next=typeof val==='function'?val(v):val; setV(next); try{localStorage.setItem(key,JSON.stringify(next));}catch{} }, [key]);
  return [v, set];
};

const doLogout = (setUser, setPage) => {
  setUser(null);
  try { localStorage.removeItem("sm_user"); } catch {}
  setPage("home");
};

/* ─── BLOBS ─── */
function Blobs() {
  return <>
    <div className="blob" style={{ width:600,height:600,background:"rgba(124,58,237,.06)",top:"-10%",left:"-10%" }}/>
    <div className="blob" style={{ width:500,height:500,background:"rgba(236,72,153,.05)",bottom:"10%",right:"-5%" }}/>
    <div className="blob pulse-glow" style={{ width:300,height:300,background:"rgba(124,58,237,.08)",top:"40%",left:"40%" }}/>
  </>;
}

/* ─── NAVBAR ─── */
function Navbar({ page, setPage, user, setUser }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { id:"home", label:"Home" },
    { id:"tutorials", label:"Tutorials" },
    { id:"playlists", label:"Playlists" },
    { id:"notes", label:"Notes" },
    { id:"articles", label:"Articles" },
    { id:"contact", label:"Contact" },
  ];

  const go = (p) => { setPage(p); setMenuOpen(false); };
  const logout = () => { doLogout(setUser, setPage); setMenuOpen(false); };

  return (
    <nav style={{ position:"fixed",top:0,left:0,right:0,zIndex:100,background:"rgba(5,5,15,.9)",backdropFilter:"blur(20px)",borderBottom:"1px solid var(--border)" }}>
      {/* Top bar */}
      <div style={{ maxWidth:1200,margin:"0 auto",padding:"0 20px",height:68,display:"flex",alignItems:"center",justifyContent:"space-between",gap:12 }}>
        {/* Logo */}
        <div style={{ display:"flex",alignItems:"center",gap:9,cursor:"pointer",flexShrink:0 }} onClick={()=>go("home")}>
          <div style={{ width:36,height:36,background:"linear-gradient(135deg,var(--purple),var(--pink))",borderRadius:10,display:"flex",alignItems:"center",justifyContent:"center",fontSize:17 }}>🎓</div>
          <span style={{ fontFamily:"Syne",fontWeight:800,fontSize:19,background:"linear-gradient(135deg,var(--purple-l),var(--pink))",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent" }}>SemesterMate</span>
        </div>

        {/* Desktop centre links */}
        <div className="nav-desktop">
          {navLinks.map(l => (
            <button key={l.id} className={`nav-link${page===l.id?" active":""}`} onClick={()=>go(l.id)}>{l.label}</button>
          ))}
        </div>

        {/* Desktop right — auth */}
        <div className="nav-right-desktop">
          {user ? (
            <>
              {/* Avatar + name */}
              <button className="nav-link" style={{ display:"flex",alignItems:"center",gap:8 }} onClick={()=>go("dashboard")}>
                <div style={{ width:32,height:32,background:"linear-gradient(135deg,var(--purple),var(--pink))",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,fontWeight:700,flexShrink:0 }}>
                  {user.name?.[0]?.toUpperCase()||"U"}
                </div>
                <span style={{ fontSize:14,fontWeight:600,color:"var(--text)" }}>{user.name}</span>
              </button>
              {/* Logout */}
              <button className="logout-btn" onClick={logout}>⏻ Logout</button>
            </>
          ) : (
            <button className="grad-btn" style={{ padding:"9px 22px",borderRadius:12,fontSize:14,fontWeight:600 }} onClick={()=>go("login")}>Login / Sign Up</button>
          )}
        </div>

        {/* Mobile hamburger */}
        <button className="nav-hamburger" onClick={()=>setMenuOpen(o=>!o)} aria-label="Toggle menu">
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile dropdown */}
      <div className={`nav-mobile-menu${menuOpen?" open":""}`}>
        {navLinks.map(l => (
          <button key={l.id} className={`nav-mobile-link${page===l.id?" active":""}`} onClick={()=>go(l.id)}>{l.label}</button>
        ))}
        <div className="nav-mobile-divider"/>
        {user ? (
          <>
            {/* Profile row */}
            <div style={{ display:"flex",alignItems:"center",gap:10,padding:"10px 14px" }}>
              <div style={{ width:36,height:36,background:"linear-gradient(135deg,var(--purple),var(--pink))",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:15,fontWeight:700,flexShrink:0 }}>
                {user.name?.[0]?.toUpperCase()||"U"}
              </div>
              <div>
                <div style={{ fontSize:14,fontWeight:700,color:"var(--text)" }}>{user.name}</div>
                <div style={{ fontSize:12,color:"var(--text3)" }}>{user.email}</div>
              </div>
            </div>
            <button className="nav-mobile-link active" style={{ fontWeight:600 }} onClick={()=>go("dashboard")}>👤 My Profile / Dashboard</button>
            <button onClick={logout} style={{ margin:"4px 0",padding:"10px 14px",borderRadius:10,border:"1px solid rgba(239,68,68,.3)",background:"rgba(239,68,68,.08)",color:"#ef4444",cursor:"pointer",fontFamily:"var(--font-body)",fontSize:14,fontWeight:600,width:"100%",textAlign:"left",transition:"all .2s" }}>⏻ Logout</button>
          </>
        ) : (
          <button className="grad-btn" style={{ padding:"11px 20px",borderRadius:12,fontSize:14,fontWeight:600,width:"100%",marginTop:4 }} onClick={()=>go("login")}>Login / Sign Up</button>
        )}
      </div>
    </nav>
  );
}

/* ─── FOOTER ─── */
function Footer({ setPage }) {
  return (
    <footer style={{ background:"#0a0a1a",borderTop:"1px solid var(--border)",padding:"48px 24px 24px",marginTop:80 }}>
      <div style={{ maxWidth:1200,margin:"0 auto" }}>
        <div className="footer-grid" style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:32,marginBottom:40 }}>
          <div>
            <div style={{ display:"flex",alignItems:"center",gap:9,marginBottom:14 }}>
              <div style={{ width:34,height:34,background:"linear-gradient(135deg,var(--purple),var(--pink))",borderRadius:9,display:"flex",alignItems:"center",justifyContent:"center",fontSize:15 }}>🎓</div>
              <span style={{ fontFamily:"Syne",fontWeight:800,fontSize:17,background:"linear-gradient(135deg,var(--purple-l),var(--pink))",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent" }}>SemesterMate</span>
            </div>
            <p style={{ color:"var(--text3)",fontSize:13,lineHeight:1.7 }}>Made for 1st Year Odd Semester CSE Students. Your personal study hub.</p>
          </div>
          {[
            { title:"Quick Links", links:[["Home","home"],["Tutorials","tutorials"],["Playlists","playlists"],["Notes","notes"]] },
            { title:"Tools", links:[["Articles","articles"],["Contact","contact"],["Dashboard","dashboard"],["Login","login"]] },
            { title:"Subjects", links:[["S. Programming","tutorials"],["Mathematics","tutorials"],["Chemistry","tutorials"],["EEE","tutorials"]] },
          ].map(col => (
            <div key={col.title}>
              <h4 style={{ fontFamily:"Syne",fontSize:14,fontWeight:700,marginBottom:14,color:"var(--text)" }}>{col.title}</h4>
              {col.links.map(([label, p]) => (
                <button key={label} onClick={()=>setPage(p)} style={{ display:"block",background:"none",border:"none",cursor:"pointer",color:"var(--text3)",fontSize:13,padding:"3px 0",transition:"color .2s",textAlign:"left",fontFamily:"var(--font-body)" }} onMouseOver={e=>e.currentTarget.style.color="var(--purple-l)"} onMouseOut={e=>e.currentTarget.style.color="var(--text3)"}>{label}</button>
              ))}
            </div>
          ))}
        </div>
        <div style={{ borderTop:"1px solid var(--border)",paddingTop:20,display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10 }}>
          <p style={{ color:"var(--text3)",fontSize:13 }}>© 2026 SemesterMate. Made with 💜 for CSE Students.</p>
          <p style={{ color:"var(--text3)",fontSize:13 }}>1st Year Odd Semester CSE</p>
        </div>
      </div>
    </footer>
  );
}

/* ══════════════════════════════════════════════
   PAGE: HOME
══════════════════════════════════════════════ */
function HomePage({ setPage, user }) {
  const stats = [
    { icon:"👥", val:"202K+", label:"Students" },
    { icon:"📖", val:"5+", label:"Courses" },
    { icon:"🏆", val:"2+", label:"Instructors" },
  ];
  return (
    <div className="page-wrap">
      <Blobs/>
      <div className="section" style={{ paddingTop:56 }}>
        {/* Hero */}
        <div className="hero-grid" style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:56,alignItems:"center",marginBottom:80 }}>
          <div className="animate-slide-up">
            <div style={{ display:"inline-flex",alignItems:"center",gap:8,padding:"6px 16px",borderRadius:20,border:"1px solid rgba(124,58,237,.3)",background:"rgba(124,58,237,.08)",marginBottom:22,fontSize:13,color:"var(--purple-l)" }}>
              🚀 1st Year Odd Semester Hub
            </div>
            <h1 style={{ fontSize:"clamp(2.2rem,5vw,4.2rem)",fontWeight:800,lineHeight:1.1,marginBottom:18 }}>
              Be a part of<br/>our <span className="grad-text">Future!</span>
            </h1>
            <p style={{ color:"var(--text2)",fontSize:"clamp(1rem,2vw,1.15rem)",lineHeight:1.85,marginBottom:30,maxWidth:480 }}>
              A community of students, making learning easier together. Learn, build, and grow with the best resources for your semester.
            </p>

            {/* CTA buttons — responsive row */}
            <div style={{ display:"flex",gap:12,flexWrap:"wrap",marginBottom:28 }}>
              {/* Always goes to Login/Sign Up */}
              <button
                className="grad-btn"
                style={{ padding:"13px 28px",borderRadius:14,fontSize:15,fontWeight:700,display:"flex",alignItems:"center",gap:8 }}
                onClick={() => setPage("login")}
              >
                Start Learning Journey <span>→</span>
              </button>

              {/* Browse Tutorial — only visible when logged in */}
              {user && (
                <button
                  style={{ padding:"13px 22px",borderRadius:14,fontSize:14,fontWeight:600,background:"transparent",border:"1px solid var(--border)",color:"var(--text2)",cursor:"pointer",transition:"all .2s" }}
                  onClick={() => setPage("tutorials")}
                  onMouseOver={e=>{e.currentTarget.style.borderColor="var(--purple)";e.currentTarget.style.color="var(--text)";}}
                  onMouseOut={e=>{e.currentTarget.style.borderColor="var(--border)";e.currentTarget.style.color="var(--text2)";}}
                >
                  Browse Tutorials
                </button>
              )}
            </div>

            <div style={{ display:"flex",gap:10 }}>
              {["🔗","📸","🐦"].map((icon,i)=>(
                <div key={i} style={{ width:42,height:42,borderRadius:11,border:"1px solid var(--border)",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",fontSize:17,transition:"all .2s" }} onMouseOver={e=>{e.currentTarget.style.borderColor="var(--purple)";e.currentTarget.style.transform="scale(1.1)";}} onMouseOut={e=>{e.currentTarget.style.borderColor="var(--border)";e.currentTarget.style.transform="scale(1)";}}>{icon}</div>
              ))}
            </div>
          </div>

          {/* Code Window */}
          <div className="code-window float">
            <div style={{ background:"var(--card)",borderRadius:20,border:"1px solid var(--border)",overflow:"hidden",boxShadow:"0 24px 80px rgba(124,58,237,.2)" }}>
              <div style={{ background:"var(--card2)",padding:"11px 18px",borderBottom:"1px solid var(--border)",display:"flex",alignItems:"center",justifyContent:"space-between" }}>
                <div style={{ display:"flex",gap:7 }}>
                  {["#ef4444","#f59e0b","#10b981"].map(c=><div key={c} style={{ width:11,height:11,borderRadius:"50%",background:c }}/>)}
                </div>
                <span style={{ color:"var(--text3)",fontSize:12 }}>SemesterMate.js</span>
                <div style={{ display:"flex",alignItems:"center",gap:5 }}>
                  <div style={{ width:7,height:7,borderRadius:"50%",background:"#10b981",animation:"pulse-glow 2s infinite" }}/>
                  <span style={{ color:"#10b981",fontSize:11 }}>Live</span>
                </div>
              </div>
              <div style={{ padding:22,fontFamily:"'Courier New',monospace",fontSize:12.5,lineHeight:1.9 }}>
                {[
                  <><span style={{color:"#a78bfa"}}>import</span> <span style={{color:"#60a5fa"}}>{"{useState}"}</span> <span style={{color:"#a78bfa"}}>from</span> <span style={{color:"#34d399"}}>'react'</span>;</>,
                  <>&nbsp;</>,
                  <><span style={{color:"#a78bfa"}}>const</span> <span style={{color:"#93c5fd"}}>SemesterMate</span> <span style={{color:"#f472b6"}}>=</span> () <span style={{color:"#f472b6"}}>{"=>"}</span> {"{"}</>,
                  <><span style={{paddingLeft:24}}><span style={{color:"#a78bfa"}}>const</span> [<span style={{color:"#93c5fd"}}>knowledge</span>] <span style={{color:"#f472b6"}}>=</span> <span style={{color:"#fbbf24"}}>useState</span>(<span style={{color:"#fb923c"}}>0</span>);</span></>,
                  <>&nbsp;</>,
                  <><span style={{paddingLeft:24}}><span style={{color:"#a78bfa"}}>return</span> <span style={{color:"#f472b6"}}>&lt;</span><span style={{color:"#60a5fa"}}>Success</span> <span style={{color:"#f472b6"}}>{"/"}&gt;</span>;</span></>,
                  <>{"}"}</>,
                ].map((code,i) => (
                  <div key={i} style={{ display:"flex",gap:14 }}>
                    <span style={{ color:"rgba(107,104,160,.5)",minWidth:22,userSelect:"none",fontSize:11 }}>{String(i+1).padStart(2,"0")}</span>
                    <span style={{ color:"#c4c2e8" }}>{code}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="stats-grid" style={{ display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:18,marginBottom:72 }}>
          {stats.map((s,i) => (
            <div key={s.label} className="card animate-slide-up" style={{ padding:28,textAlign:"center",animationDelay:`${i*.15}s` }}>
              <div style={{ width:60,height:60,background:"linear-gradient(135deg,var(--purple),var(--pink))",borderRadius:16,display:"flex",alignItems:"center",justifyContent:"center",fontSize:26,margin:"0 auto 14px" }}>{s.icon}</div>
              <div style={{ fontSize:32,fontWeight:800,fontFamily:"Syne" }}>{s.val}</div>
              <div style={{ color:"var(--text3)",fontSize:13,marginTop:3 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Subjects */}
        <div>
          <h2 style={{ fontSize:"clamp(1.7rem,3vw,2.3rem)",fontWeight:800,marginBottom:8,textAlign:"center" }}>5 Core <span className="grad-text">Subjects</span></h2>
          <p style={{ color:"var(--text3)",textAlign:"center",marginBottom:36 }}>Everything you need for your odd semester</p>
          <div className="subjects-grid" style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(190px,1fr))",gap:16 }}>
            {SUBJECTS.map((s,i) => (
              <div key={s.id} className="card" style={{ padding:22,cursor:"pointer" }} onClick={()=>setPage(`subject-${s.id}`)}>
                <div style={{ fontSize:34,marginBottom:11 }}>{s.icon}</div>
                <h3 style={{ fontSize:14,fontWeight:700,marginBottom:7 }}>{s.name}</h3>
                <p style={{ color:"var(--text3)",fontSize:13,lineHeight:1.6,marginBottom:14 }}>{s.desc}</p>
                <div className={`badge bg-${s.colorClass}`} style={{ fontSize:11 }}>
                  <span className={`subject-color-${s.colorClass}`}>{s.topics.length} topics</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer setPage={setPage}/>
    </div>
  );
}

/* ══════════════════════════════════════════════
   PAGE: LOGIN / SIGNUP
══════════════════════════════════════════════ */
function AuthPage({ setPage, setUser }) {
  const [tab, setTab] = useState("login");
  const [form, setForm] = useState({ name:"",email:"",password:"",confirm:"",semester:"1st",subjects:[] });
  const [showPw, setShowPw] = useState(false);
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const F = (k,v) => setForm(f=>({...f,[k]:v}));

  const toggleSubj = id => setForm(f=>({ ...f, subjects: f.subjects.includes(id)?f.subjects.filter(x=>x!==id):[...f.subjects,id] }));

  const handleLogin = () => {
    if(!form.email||!form.password){setErr("Please fill all fields.");return;}
    setLoading(true);
    setTimeout(() => {
      const u = { name:form.email.split("@")[0], email:form.email, semester:"1st", subjects:SUBJECTS.map(s=>s.id) };
      localStorage.setItem("sm_user",JSON.stringify(u));
      setUser(u); setPage("dashboard"); setLoading(false);
    },800);
  };

  const handleSignup = () => {
    if(!form.name||!form.email||!form.password){setErr("Please fill all fields.");return;}
    if(form.password!==form.confirm){setErr("Passwords don't match.");return;}
    setLoading(true);
    setTimeout(() => {
      const u = { name:form.name, email:form.email, semester:form.semester, subjects:form.subjects.length?form.subjects:SUBJECTS.map(s=>s.id) };
      localStorage.setItem("sm_user",JSON.stringify(u));
      setUser(u); setPage("dashboard"); setLoading(false);
    },800);
  };

  return (
    <div className="page-wrap" style={{ display:"flex",alignItems:"center",justifyContent:"center",minHeight:"100vh" }}>
      <Blobs/>
      <div className="glass animate-slide-up" style={{ width:"100%",maxWidth:460,margin:"20px 16px",borderRadius:24,padding:"36px 32px",position:"relative",zIndex:1 }}>
        <div style={{ textAlign:"center",marginBottom:28 }}>
          <div style={{ width:52,height:52,background:"linear-gradient(135deg,var(--purple),var(--pink))",borderRadius:15,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,margin:"0 auto 14px" }}>🎓</div>
          <h1 style={{ fontSize:24,fontWeight:800,marginBottom:4 }}>SemesterMate</h1>
          <p style={{ color:"var(--text3)",fontSize:14 }}>{tab==="login"?"Welcome back! Log in to continue.":"Create your free account"}</p>
        </div>

        <div style={{ display:"flex",background:"var(--bg)",borderRadius:12,padding:4,marginBottom:24 }}>
          {["login","signup"].map(t => (
            <button key={t} onClick={()=>{setTab(t);setErr("");}} style={{ flex:1,padding:"10px",borderRadius:10,border:"none",cursor:"pointer",fontFamily:"var(--font-body)",fontWeight:600,fontSize:14,transition:"all .2s",background:tab===t?"linear-gradient(135deg,var(--purple),var(--pink))":"transparent",color:tab===t?"#fff":"var(--text3)" }}>
              {t==="login"?"Login":"Sign Up"}
            </button>
          ))}
        </div>

        {err && <div style={{ background:"rgba(239,68,68,.1)",border:"1px solid rgba(239,68,68,.3)",borderRadius:10,padding:"9px 14px",marginBottom:18,color:"#ef4444",fontSize:13 }}>{err}</div>}

        <div style={{ display:"flex",flexDirection:"column",gap:14 }}>
          {tab==="signup" && (
            <div>
              <label style={{ fontSize:12,color:"var(--text3)",marginBottom:5,display:"block",fontWeight:500 }}>Full Name</label>
              <input className="input-field" placeholder="Your full name" value={form.name} onChange={e=>F("name",e.target.value)}/>
            </div>
          )}
          <div>
            <label style={{ fontSize:12,color:"var(--text3)",marginBottom:5,display:"block",fontWeight:500 }}>Email</label>
            <input className="input-field" type="email" placeholder="student@university.edu" value={form.email} onChange={e=>F("email",e.target.value)}/>
          </div>
          <div>
            <label style={{ fontSize:12,color:"var(--text3)",marginBottom:5,display:"block",fontWeight:500 }}>Password</label>
            <div style={{ position:"relative" }}>
              <input className="input-field" type={showPw?"text":"password"} placeholder="••••••••" value={form.password} onChange={e=>F("password",e.target.value)} style={{ paddingRight:44 }}/>
              <button onClick={()=>setShowPw(!showPw)} style={{ position:"absolute",right:13,top:"50%",transform:"translateY(-50%)",background:"none",border:"none",cursor:"pointer",color:"var(--text3)",fontSize:16 }}>{showPw?"🙈":"👁️"}</button>
            </div>
          </div>
          {tab==="signup" && <>
            <div>
              <label style={{ fontSize:12,color:"var(--text3)",marginBottom:5,display:"block",fontWeight:500 }}>Confirm Password</label>
              <input className="input-field" type="password" placeholder="••••••••" value={form.confirm} onChange={e=>F("confirm",e.target.value)}/>
            </div>
            <div>
              <label style={{ fontSize:12,color:"var(--text3)",marginBottom:5,display:"block",fontWeight:500 }}>Semester</label>
              <select className="input-field" value={form.semester} onChange={e=>F("semester",e.target.value)}>
                {["1st","2nd","3rd","4th","5th","6th","7th","8th"].map(s=><option key={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label style={{ fontSize:12,color:"var(--text3)",marginBottom:7,display:"block",fontWeight:500 }}>Select Subjects</label>
              <div style={{ display:"flex",flexWrap:"wrap",gap:8 }}>
                {SUBJECTS.map(s=>(
                  <button key={s.id} onClick={()=>toggleSubj(s.id)} style={{ padding:"6px 13px",borderRadius:8,border:`1px solid ${form.subjects.includes(s.id)?"var(--purple)":"var(--border)"}`,background:form.subjects.includes(s.id)?"rgba(124,58,237,.15)":"transparent",color:form.subjects.includes(s.id)?"var(--purple-l)":"var(--text3)",cursor:"pointer",fontSize:12,fontWeight:500,fontFamily:"var(--font-body)",transition:"all .2s" }}>{s.short}</button>
                ))}
              </div>
            </div>
          </>}
          <button className="grad-btn" style={{ padding:"13px",borderRadius:13,fontSize:15,fontWeight:700,marginTop:6,width:"100%" }} onClick={tab==="login"?handleLogin:handleSignup} disabled={loading}>
            {loading?"Please wait…":tab==="login"?"Login →":"Create Account →"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════
   PAGE: DASHBOARD / PROFILE
══════════════════════════════════════════════ */
function DashboardPage({ user, setPage, setUser, progress }) {
  const greeting = () => { const h=new Date().getHours(); return h<12?"Good Morning":h<17?"Good Afternoon":"Good Evening"; };
  const badges=[
    { icon:"🔥",label:"7-Day Streak",earned:true },
    { icon:"📚",label:"5 Topics Done",earned:true },
    { icon:"⏱️",label:"10h Study Time",earned:false },
    { icon:"🎯",label:"50% Math Done",earned:false },
    { icon:"⭐",label:"All Notes Read",earned:false },
  ];

  return (
    <div className="page-wrap">
      <Blobs/>
      <div className="section">
        {/* Header with inline logout */}
        <div style={{ display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:36,flexWrap:"wrap",gap:16 }}>
          <div>
            <h1 style={{ fontSize:"clamp(1.7rem,3vw,2.4rem)",fontWeight:800,marginBottom:6 }}>
              {greeting()}, <span className="grad-text">{user?.name||"Student"}! 👋</span>
            </h1>
            <p style={{ color:"var(--text3)" }}>Semester: {user?.semester||"1st"} • CSE • Here's your overview</p>
          </div>
          {/* Logout button — visible on all screen sizes */}
          <button
            className="logout-btn"
            style={{ padding:"10px 20px",fontSize:14,borderRadius:12,flexShrink:0 }}
            onClick={()=>doLogout(setUser,setPage)}
          >
            ⏻ Logout
          </button>
        </div>

        {/* Quick Stats */}
        <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))",gap:14,marginBottom:28 }}>
          {[
            { icon:"⏱️",val:"12h",label:"Study Hours",color:"var(--purple)" },
            { icon:"✅",val:"8",label:"Tasks Done",color:"var(--green)" },
            { icon:"📖",val:"23",label:"Topics Done",color:"var(--pink)" },
            { icon:"🔥",val:"7",label:"Day Streak",color:"#f59e0b" },
          ].map(s=>(
            <div key={s.label} className="card" style={{ padding:18,display:"flex",alignItems:"center",gap:14 }}>
              <div style={{ width:44,height:44,borderRadius:13,background:`${s.color}20`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,border:`1px solid ${s.color}40`,flexShrink:0 }}>{s.icon}</div>
              <div>
                <div style={{ fontSize:20,fontWeight:800,fontFamily:"Syne" }}>{s.val}</div>
                <div style={{ color:"var(--text3)",fontSize:12 }}>{s.label}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="two-col" style={{ display:"grid",gridTemplateColumns:"2fr 1fr",gap:22 }}>
          {/* Subject Progress */}
          <div className="card" style={{ padding:24 }}>
            <h3 style={{ fontSize:16,fontWeight:700,marginBottom:18 }}>Subject Progress</h3>
            {SUBJECTS.map((s,i) => {
              const pct=progress?.[s.id]||[20,35,15,45,10][i];
              return (
                <div key={s.id} style={{ marginBottom:18 }}>
                  <div style={{ display:"flex",justifyContent:"space-between",marginBottom:7 }}>
                    <span style={{ fontSize:14,fontWeight:500 }}>{s.icon} {s.name}</span>
                    <span style={{ fontSize:13,color:"var(--purple-l)",fontWeight:600 }}>{pct}%</span>
                  </div>
                  <div className="progress-bar"><div className="progress-fill" style={{ width:`${pct}%` }}/></div>
                </div>
              );
            })}
          </div>

          <div style={{ display:"flex",flexDirection:"column",gap:18 }}>
            {/* Achievements */}
            <div className="card" style={{ padding:22 }}>
              <h3 style={{ fontSize:15,fontWeight:700,marginBottom:14 }}>Achievements</h3>
              {badges.map(b=>(
                <div key={b.label} style={{ display:"flex",alignItems:"center",gap:11,marginBottom:11,opacity:b.earned?1:.4 }}>
                  <div style={{ width:34,height:34,borderRadius:10,background:b.earned?"linear-gradient(135deg,var(--purple),var(--pink))":"var(--card2)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,flexShrink:0 }}>{b.icon}</div>
                  <div>
                    <div style={{ fontSize:13,fontWeight:600 }}>{b.label}</div>
                    <div style={{ fontSize:11,color:"var(--text3)" }}>{b.earned?"Earned!":"Locked"}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Nav */}
            <div className="card" style={{ padding:22 }}>
              <h3 style={{ fontSize:15,fontWeight:700,marginBottom:14 }}>Quick Access</h3>
              {[["📚","Study Materials","tutorials"],["🎬","Playlists","playlists"],["📄","Notes","notes"],["📰","Articles","articles"]].map(([icon,label,p])=>(
                <button key={p} onClick={()=>setPage(p)} style={{ display:"flex",alignItems:"center",gap:11,width:"100%",background:"none",border:"none",cursor:"pointer",padding:"9px 0",borderBottom:"1px solid var(--border)",fontFamily:"var(--font-body)",color:"var(--text2)",fontSize:14,transition:"color .2s" }} onMouseOver={e=>e.currentTarget.style.color="var(--text)"} onMouseOut={e=>e.currentTarget.style.color="var(--text2)"}>
                  <span style={{ fontSize:17 }}>{icon}</span>{label}<span style={{ marginLeft:"auto",color:"var(--text3)" }}>→</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Footer setPage={setPage}/>
    </div>
  );
}

/* ══════════════════════════════════════════════
   PAGE: TUTORIALS HUB
══════════════════════════════════════════════ */
function TutorialsPage({ setPage, progress }) {
  return (
    <div className="page-wrap">
      <Blobs/>
      <div className="section">
        <div style={{ textAlign:"center",marginBottom:44 }}>
          <h1 style={{ fontSize:"clamp(1.9rem,4vw,3rem)",fontWeight:800,marginBottom:10 }}>Study <span className="grad-text">Materials</span></h1>
          <p style={{ color:"var(--text3)",fontSize:15 }}>5 subjects, complete resources for your odd semester</p>
        </div>
        <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))",gap:22 }}>
          {SUBJECTS.map((s,i) => {
            const pct=progress?.[s.id]||[20,35,15,45,10][i];
            return (
              <div key={s.id} className="card" style={{ padding:26,cursor:"pointer" }} onClick={()=>setPage(`subject-${s.id}`)}>
                <div style={{ display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:14 }}>
                  <div style={{ fontSize:42 }}>{s.icon}</div>
                  <div className={`badge bg-${s.colorClass}`}><span className={`subject-color-${s.colorClass}`}>{pct}% done</span></div>
                </div>
                <h3 style={{ fontSize:17,fontWeight:800,marginBottom:7 }}>{s.name}</h3>
                <p style={{ color:"var(--text3)",fontSize:13,lineHeight:1.7,marginBottom:18 }}>{s.desc}</p>
                <div className="progress-bar" style={{ marginBottom:14 }}>
                  <div className="progress-fill" style={{ width:`${pct}%` }}/>
                </div>
                <div style={{ display:"flex",gap:7,flexWrap:"wrap" }}>
                  <span style={{ fontSize:12,background:"rgba(124,58,237,.1)",border:"1px solid rgba(124,58,237,.2)",borderRadius:6,padding:"3px 9px",color:"var(--purple-l)" }}>▶ Playlist</span>
                  <span style={{ fontSize:12,background:"rgba(16,185,129,.1)",border:"1px solid rgba(16,185,129,.2)",borderRadius:6,padding:"3px 9px",color:"var(--green)" }}>📄 PDF Notes</span>
                  <span style={{ fontSize:12,background:"rgba(245,158,11,.1)",border:"1px solid rgba(245,158,11,.2)",borderRadius:6,padding:"3px 9px",color:"var(--amber)" }}>📝 Docs</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <Footer setPage={setPage}/>
    </div>
  );
}

/* ══════════════════════════════════════════════
   PAGE: SUBJECT DETAIL
══════════════════════════════════════════════ */
function SubjectDetailPage({ subjectId, setPage }) {
  const s = SUBJECTS.find(x=>x.id===subjectId)||SUBJECTS[0];
  const [done, setDone] = useLS(`sm_done_${s.id}`, []);
  const pct = Math.round((done.length/s.topics.length)*100);
  const toggleTopic = t => setDone(d=>d.includes(t)?d.filter(x=>x!==t):[...d,t]);

  return (
    <div className="page-wrap">
      <Blobs/>
      <div className="section">
        <button onClick={()=>setPage("tutorials")} style={{ background:"none",border:"none",cursor:"pointer",color:"var(--text3)",fontSize:14,marginBottom:22,display:"flex",alignItems:"center",gap:6,fontFamily:"var(--font-body)",padding:0,transition:"color .2s" }} onMouseOver={e=>e.currentTarget.style.color="var(--text)"} onMouseOut={e=>e.currentTarget.style.color="var(--text3)"}>← Back to Tutorials</button>

        <div style={{ display:"flex",alignItems:"center",gap:22,marginBottom:36,flexWrap:"wrap" }}>
          <div style={{ fontSize:66 }}>{s.icon}</div>
          <div style={{ flex:1,minWidth:200 }}>
            <div className={`badge bg-${s.colorClass}`} style={{ marginBottom:7 }}><span className={`subject-color-${s.colorClass}`}>{s.short}</span></div>
            <h1 style={{ fontSize:"clamp(1.7rem,3vw,2.6rem)",fontWeight:800,marginBottom:7 }}>{s.name}</h1>
            <p style={{ color:"var(--text3)",fontSize:14 }}>{s.desc}</p>
          </div>
          <div style={{ textAlign:"center",padding:"18px 28px",background:"var(--card)",borderRadius:16,border:"1px solid var(--border)",flexShrink:0 }}>
            <div style={{ fontSize:34,fontWeight:800,fontFamily:"Syne" }} className="grad-text">{pct}%</div>
            <div style={{ color:"var(--text3)",fontSize:13 }}>Completed</div>
          </div>
        </div>

        <div className="two-col" style={{ display:"grid",gridTemplateColumns:"2fr 1fr",gap:24 }}>
          <div>
            <div className="card" style={{ padding:26,marginBottom:22 }}>
              <h3 style={{ fontSize:16,fontWeight:700,marginBottom:18 }}>📑 Topics Checklist</h3>
              <div className="progress-bar" style={{ marginBottom:18 }}>
                <div className="progress-fill" style={{ width:`${pct}%` }}/>
              </div>
              {s.topics.map(t=>(
                <div key={t} onClick={()=>toggleTopic(t)} style={{ display:"flex",alignItems:"center",gap:13,padding:"11px 14px",borderRadius:11,background:done.includes(t)?"rgba(16,185,129,.08)":"var(--bg)",border:`1px solid ${done.includes(t)?"rgba(16,185,129,.2)":"var(--border)"}`,cursor:"pointer",transition:"all .2s",marginBottom:8 }}>
                  <div style={{ width:21,height:21,borderRadius:6,border:`2px solid ${done.includes(t)?"var(--green)":"var(--border)"}`,background:done.includes(t)?"var(--green)":"transparent",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,color:"#fff",flexShrink:0 }}>{done.includes(t)?"✓":""}</div>
                  <span style={{ fontSize:14,fontWeight:500,color:done.includes(t)?"var(--green)":"var(--text)",textDecoration:done.includes(t)?"line-through":"none" }}>{t}</span>
                </div>
              ))}
            </div>

            <div className="card" style={{ padding:26 }}>
              <h3 style={{ fontSize:16,fontWeight:700,marginBottom:18 }}>🎬 YouTube Playlist</h3>
              <div style={{ background:"var(--bg)",borderRadius:14,overflow:"hidden",border:"1px solid var(--border)",marginBottom:14 }}>
                <div style={{ background:"linear-gradient(135deg,#1a1a3a,#2a1a4a)",height:150,display:"flex",alignItems:"center",justifyContent:"center",position:"relative" }}>
                  <div style={{ width:52,height:52,borderRadius:"50%",background:"rgba(255,255,255,.1)",border:"2px solid rgba(255,255,255,.3)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:22 }}>▶</div>
                  <div style={{ position:"absolute",bottom:12,left:14,color:"#fff",fontSize:14,fontWeight:600 }}>{s.name}</div>
                </div>
                <div style={{ padding:14 }}>
                  <a href={s.playlist} target="_blank" rel="noreferrer" style={{ display:"inline-flex",alignItems:"center",gap:7,padding:"9px 18px",background:"linear-gradient(135deg,var(--purple),var(--pink))",color:"#fff",borderRadius:10,fontSize:13,fontWeight:600,textDecoration:"none" }}>▶ Open YouTube Playlist</a>
                </div>
              </div>
            </div>
          </div>

          <div style={{ display:"flex",flexDirection:"column",gap:18 }}>
            <div className="card" style={{ padding:22 }}>
              <h3 style={{ fontSize:15,fontWeight:700,marginBottom:14 }}>📄 PDF Notes</h3>
              {["Chapter 1 - Introduction","Chapter 2 - Core Concepts","Chapter 3 - Advanced Topics","Practice Problems","Exam Prep Guide"].map(n=>(
                <a key={n} href="#" style={{ display:"flex",alignItems:"center",gap:9,padding:"9px 0",borderBottom:"1px solid var(--border)",textDecoration:"none",color:"var(--text2)",fontSize:13,transition:"color .2s" }} onMouseOver={e=>e.currentTarget.style.color="var(--text)"} onMouseOut={e=>e.currentTarget.style.color="var(--text2)"}>
                  <span style={{ fontSize:17 }}>📄</span><span style={{ flex:1 }}>{n}</span><span style={{ color:"var(--purple-l)",fontSize:12 }}>↓</span>
                </a>
              ))}
            </div>
            <div className="card" style={{ padding:22,background:"linear-gradient(135deg,rgba(124,58,237,.06),rgba(236,72,153,.06))" }}>
              <div style={{ textAlign:"center" }}>
                <div style={{ fontSize:44,fontWeight:800,fontFamily:"Syne" }} className="grad-text">{pct}%</div>
                <p style={{ color:"var(--text3)",fontSize:13,marginBottom:14 }}>{done.length} of {s.topics.length} topics done</p>
                <div className="progress-bar"><div className="progress-fill" style={{ width:`${pct}%` }}/></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer setPage={setPage}/>
    </div>
  );
}

/* ══════════════════════════════════════════════
   PAGE: PLAYLISTS
══════════════════════════════════════════════ */
function PlaylistsPage({ setPage }) {
  const thumbColors=[["#1a1a4a","#2a1a6a"],["#0a2a1a","#1a4a2a"],["#2a1a0a","#4a3a0a"],["#2a0a2a","#4a1a4a"],["#0a1a2a","#1a2a4a"]];
  const accents=["#7c3aed","#059669","#d97706","#db2777","#2563eb"];
  return (
    <div className="page-wrap">
      <Blobs/>
      <div className="section">
        <div style={{ textAlign:"center",marginBottom:44 }}>
          <h1 style={{ fontSize:"clamp(1.9rem,4vw,3rem)",fontWeight:800,marginBottom:10 }}>YouTube <span className="grad-text">Playlists</span></h1>
          <p style={{ color:"var(--text3)",fontSize:15 }}>Curated video playlists for all 5 subjects</p>
        </div>
        <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(320px,1fr))",gap:24 }}>
          {SUBJECTS.map((s,i)=>(
            <div key={s.id} className="card" style={{ overflow:"hidden" }}>
              <div style={{ background:`linear-gradient(135deg,${thumbColors[i][0]},${thumbColors[i][1]})`,height:170,position:"relative",display:"flex",alignItems:"center",justifyContent:"center" }}>
                <div style={{ position:"absolute",inset:0,opacity:.3,background:`radial-gradient(circle at 30% 50%,${accents[i]}60,transparent)` }}/>
                <div style={{ fontSize:46,position:"relative",zIndex:1 }}>{s.icon}</div>
                <div style={{ position:"absolute",bottom:0,left:0,right:0,background:"linear-gradient(transparent,rgba(0,0,0,.8))",padding:"14px 18px" }}>
                  <h3 style={{ color:"#fff",fontSize:15,fontWeight:700 }}>{s.name}</h3>
                </div>
              </div>
              <div style={{ padding:20 }}>
                <p style={{ color:"var(--text3)",fontSize:13,lineHeight:1.7,marginBottom:14 }}>{s.desc}</p>
                <div style={{ display:"flex",gap:9 }}>
                  <a href={s.playlist} target="_blank" rel="noreferrer" style={{ flex:1,padding:"9px",background:"linear-gradient(135deg,var(--purple),var(--pink))",color:"#fff",borderRadius:10,fontSize:13,fontWeight:600,textDecoration:"none",textAlign:"center" }}>▶ Open Playlist</a>
                  <button onClick={()=>setPage(`subject-${s.id}`)} style={{ padding:"9px 14px",background:"transparent",border:"1px solid var(--border)",borderRadius:10,fontSize:13,color:"var(--text2)",cursor:"pointer",fontFamily:"var(--font-body)",transition:"all .2s" }} onMouseOver={e=>e.currentTarget.style.borderColor="var(--purple)"} onMouseOut={e=>e.currentTarget.style.borderColor="var(--border)"}>📚 Notes</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer setPage={setPage}/>
    </div>
  );
}

/* ══════════════════════════════════════════════
   PAGE: NOTES
══════════════════════════════════════════════ */
function NotesPage({ setPage }) {
  const [tab, setTab] = useState("sp");
  const [driveLinks, setDriveLinks] = useLS("sm_drive_links", {});
  const [linkInput, setLinkInput] = useState({ label:"", url:"", type:"gdrive" });
  const [linkErr, setLinkErr] = useState("");
  const s = SUBJECTS.find(x=>x.id===tab)||SUBJECTS[0];
  const noteSets = {
    sp:["Introduction to C","Variables & Operators","Control Structures","Functions","Arrays & Strings","Pointers","Structures & Unions","File Handling","Data Structures Intro","Previous Year Q&A"],
    ch:["Atomic Structure & Bonding","Thermodynamics Basics","Chemical Kinetics","Equilibrium & pH","Electrochemistry","Organic Chemistry I","Organic Chemistry II","Environmental Chemistry","Lab Manual","Formula Sheet"],
    hu:["Technical Writing Basics","Paragraph Development","Report Writing","Presentation Skills","Engineering Ethics","Economics Overview","Sociology for Engineers","Communication Theory","Professional Development","Sample Essays"],
    ma:["Limits & Continuity","Differential Calculus","Integral Calculus","Differential Equations","Matrix Operations","Eigenvalues & Vectors","Probability Theory","Statistics Basics","Complex Analysis","Formula Compendium"],
    ee:["Basic Circuits","Ohm's & Kirchhoff's Laws","AC Circuit Analysis","Capacitors & Inductors","Operational Amplifiers","Digital Logic Basics","Semiconductor Devices","Power Electronics","Lab Experiments Guide","Circuit Formula Sheet"],
  };
  const currentLinks = driveLinks[tab]||[];
  const typeIcons={gdrive:"🟢",onedrive:"🔵",other:"🔗"};
  const typeBg={gdrive:"rgba(52,211,153,.08)",onedrive:"rgba(96,165,250,.08)",other:"rgba(124,58,237,.08)"};
  const typeBorder={gdrive:"rgba(52,211,153,.2)",onedrive:"rgba(96,165,250,.2)",other:"rgba(124,58,237,.2)"};
  const typeColor={gdrive:"#34d399",onedrive:"#60a5fa",other:"var(--purple-l)"};
  const typeLabels={gdrive:"Google Drive",onedrive:"OneDrive",other:"Other"};

  const addLink = () => {
    if(!linkInput.url.trim()||!linkInput.url.startsWith("http")){setLinkErr("Please enter a valid URL.");return;}
    if(!linkInput.label.trim()){setLinkErr("Please add a label.");return;}
    setLinkErr("");
    setDriveLinks(d=>({...d,[tab]:[...(d[tab]||[]),{ id:Date.now(),label:linkInput.label.trim(),url:linkInput.url.trim(),type:linkInput.type }]}));
    setLinkInput(l=>({...l,label:"",url:""}));
  };
  const removeLink = id => setDriveLinks(d=>({...d,[tab]:(d[tab]||[]).filter(x=>x.id!==id)}));

  return (
    <div className="page-wrap">
      <Blobs/>
      <div className="section">
        <div style={{ textAlign:"center",marginBottom:44 }}>
          <h1 style={{ fontSize:"clamp(1.9rem,4vw,3rem)",fontWeight:800,marginBottom:10 }}>Notes & <span className="grad-text">Documentation</span></h1>
          <p style={{ color:"var(--text3)",fontSize:15 }}>Download PDF notes and save your Drive links</p>
        </div>
        <div style={{ display:"flex",gap:8,marginBottom:28,flexWrap:"wrap" }}>
          {SUBJECTS.map(sub=>(
            <button key={sub.id} onClick={()=>setTab(sub.id)} style={{ padding:"9px 18px",borderRadius:11,border:`1px solid ${tab===sub.id?"var(--purple)":"var(--border)"}`,background:tab===sub.id?"rgba(124,58,237,.15)":"transparent",color:tab===sub.id?"var(--purple-l)":"var(--text3)",cursor:"pointer",fontFamily:"var(--font-body)",fontWeight:600,fontSize:13,transition:"all .2s",display:"flex",alignItems:"center",gap:6 }}>
              {sub.icon} {sub.short}
              {(driveLinks[sub.id]||[]).length>0&&<span style={{ width:17,height:17,borderRadius:"50%",background:"var(--purple)",color:"#fff",fontSize:10,fontWeight:700,display:"inline-flex",alignItems:"center",justifyContent:"center" }}>{(driveLinks[sub.id]||[]).length}</span>}
            </button>
          ))}
        </div>
        <div className="two-col" style={{ display:"grid",gridTemplateColumns:"3fr 2fr",gap:24 }}>
          <div>
            <div className="card" style={{ padding:26,marginBottom:22 }}>
              <div style={{ display:"flex",alignItems:"center",gap:11,marginBottom:22 }}>
                <span style={{ fontSize:34 }}>{s.icon}</span>
                <div>
                  <h3 style={{ fontSize:17,fontWeight:700 }}>{s.name}</h3>
                  <p style={{ color:"var(--text3)",fontSize:13 }}>{(noteSets[tab]||[]).length} PDF documents available</p>
                </div>
              </div>
              <div className="three-col" style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:9 }}>
                {(noteSets[tab]||[]).map((n,i)=>(
                  <a key={n} href="#" style={{ display:"flex",alignItems:"center",gap:11,padding:"12px 13px",background:"var(--bg)",borderRadius:11,border:"1px solid var(--border)",textDecoration:"none",color:"var(--text)",transition:"all .2s" }} onMouseOver={e=>{e.currentTarget.style.borderColor="var(--purple)";e.currentTarget.style.background="rgba(124,58,237,.05)";}} onMouseOut={e=>{e.currentTarget.style.borderColor="var(--border)";e.currentTarget.style.background="var(--bg)";}}>
                    <div style={{ width:34,height:34,background:"rgba(239,68,68,.1)",border:"1px solid rgba(239,68,68,.2)",borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,flexShrink:0 }}>📄</div>
                    <div style={{ minWidth:0 }}>
                      <div style={{ fontSize:12,fontWeight:500,lineHeight:1.4,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap" }}>{n}</div>
                      <div style={{ fontSize:11,color:"var(--text3)",marginTop:2 }}>{(i%3+1)}.{((i*7)%9+1)} MB</div>
                    </div>
                    <span style={{ marginLeft:"auto",color:"var(--purple-l)",fontSize:13,flexShrink:0 }}>↓</span>
                  </a>
                ))}
              </div>
            </div>
            {currentLinks.length>0&&(
              <div className="card" style={{ padding:24 }}>
                <h3 style={{ fontSize:15,fontWeight:700,marginBottom:16 }}>🔗 Saved Links — {s.name}</h3>
                {currentLinks.map(lk=>(
                  <div key={lk.id} style={{ display:"flex",alignItems:"center",gap:11,padding:"12px 14px",background:typeBg[lk.type],borderRadius:11,border:`1px solid ${typeBorder[lk.type]}`,marginBottom:9 }}>
                    <span style={{ fontSize:19,flexShrink:0 }}>{typeIcons[lk.type]}</span>
                    <div style={{ flex:1,minWidth:0 }}>
                      <div style={{ fontSize:13,fontWeight:600,marginBottom:2 }}>{lk.label}</div>
                      <div style={{ fontSize:11,color:"var(--text3)",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap" }}>{lk.url}</div>
                    </div>
                    <div style={{ display:"flex",gap:7,flexShrink:0 }}>
                      <a href={lk.url} target="_blank" rel="noreferrer" style={{ padding:"5px 12px",background:"linear-gradient(135deg,var(--purple),var(--pink))",color:"#fff",borderRadius:7,fontSize:12,fontWeight:600,textDecoration:"none" }}>Open ↗</a>
                      <button onClick={()=>removeLink(lk.id)} style={{ padding:"5px 9px",background:"rgba(239,68,68,.1)",border:"1px solid rgba(239,68,68,.2)",borderRadius:7,color:"#ef4444",cursor:"pointer",fontSize:12,fontFamily:"var(--font-body)" }}>✕</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div style={{ display:"flex",flexDirection:"column",gap:18 }}>
            <div className="card" style={{ padding:22 }}>
              <h3 style={{ fontSize:15,fontWeight:700,marginBottom:4 }}>🔗 Add Drive Link</h3>
              <p style={{ color:"var(--text3)",fontSize:13,marginBottom:16,lineHeight:1.6 }}>Save cloud links for <strong style={{ color:"var(--text2)" }}>{s.name}</strong>.</p>
              {linkErr&&<div style={{ background:"rgba(239,68,68,.1)",border:"1px solid rgba(239,68,68,.3)",borderRadius:8,padding:"8px 13px",marginBottom:13,color:"#ef4444",fontSize:13 }}>{linkErr}</div>}
              <div style={{ display:"flex",flexDirection:"column",gap:11 }}>
                <div>
                  <label style={{ fontSize:12,color:"var(--text3)",marginBottom:5,display:"block",fontWeight:500 }}>Label</label>
                  <input className="input-field" placeholder="e.g. Chapter 1 Notes" value={linkInput.label} onChange={e=>setLinkInput(l=>({...l,label:e.target.value}))} style={{ fontSize:13 }}/>
                </div>
                <div>
                  <label style={{ fontSize:12,color:"var(--text3)",marginBottom:5,display:"block",fontWeight:500 }}>URL</label>
                  <input className="input-field" placeholder="https://drive.google.com/…" value={linkInput.url} onChange={e=>setLinkInput(l=>({...l,url:e.target.value}))} onKeyDown={e=>e.key==="Enter"&&addLink()} style={{ fontSize:13 }}/>
                </div>
                <div>
                  <label style={{ fontSize:12,color:"var(--text3)",marginBottom:6,display:"block",fontWeight:500 }}>Type</label>
                  <div style={{ display:"flex",gap:7 }}>
                    {Object.entries(typeLabels).map(([k,v])=>(
                      <button key={k} onClick={()=>setLinkInput(l=>({...l,type:k}))} style={{ flex:1,padding:"8px 4px",borderRadius:9,border:`1px solid ${linkInput.type===k?typeColor[k]:"var(--border)"}`,background:linkInput.type===k?typeBg[k]:"transparent",color:linkInput.type===k?typeColor[k]:"var(--text3)",cursor:"pointer",fontSize:11,fontWeight:600,fontFamily:"var(--font-body)",transition:"all .2s",display:"flex",flexDirection:"column",alignItems:"center",gap:3 }}>
                        <span style={{ fontSize:17 }}>{typeIcons[k]}</span>
                        <span style={{ lineHeight:1.2,textAlign:"center" }}>{k==="gdrive"?"G.Drive":k==="onedrive"?"OneDrive":"Other"}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <button className="grad-btn" style={{ padding:"11px",borderRadius:11,fontSize:13,fontWeight:700,width:"100%" }} onClick={addLink}>+ Save for {s.short}</button>
              </div>
            </div>
            <div className="card" style={{ padding:22 }}>
              <h3 style={{ fontSize:14,fontWeight:700,marginBottom:13 }}>📋 Links by Subject</h3>
              {SUBJECTS.map(sub=>{
                const cnt=(driveLinks[sub.id]||[]).length;
                return (
                  <div key={sub.id} onClick={()=>setTab(sub.id)} style={{ display:"flex",alignItems:"center",justifyContent:"space-between",padding:"8px 0",borderBottom:"1px solid var(--border)",cursor:"pointer" }}>
                    <span style={{ fontSize:13,fontWeight:500 }}>{sub.icon} {sub.short}</span>
                    <span style={{ fontSize:12,color:cnt>0?"var(--green)":"var(--text3)",fontWeight:600 }}>{cnt>0?`${cnt} link${cnt>1?"s":""}  ✓`:"None"}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      <Footer setPage={setPage}/>
    </div>
  );
}

/* ══════════════════════════════════════════════
   PAGE: ARTICLES
══════════════════════════════════════════════ */
function ArticlesPage({ setPage }) {
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState("All");
  const cats = ["All","Study Tips","Tutorials","Mathematics","Productivity","EEE","Humanities"];
  const filtered = filter==="All"?ARTICLES:ARTICLES.filter(a=>a.category===filter);
  const catColors={"Study Tips":"var(--purple-l)","Tutorials":"var(--green)","Mathematics":"var(--pink)","Productivity":"var(--amber)","EEE":"#60a5fa","Humanities":"#fbbf24"};

  if(selected) {
    const a=ARTICLES.find(x=>x.id===selected);
    return (
      <div className="page-wrap"><Blobs/>
        <div className="section" style={{ maxWidth:760 }}>
          <button onClick={()=>setSelected(null)} style={{ background:"none",border:"none",cursor:"pointer",color:"var(--text3)",fontSize:14,marginBottom:22,display:"flex",alignItems:"center",gap:6,fontFamily:"var(--font-body)",padding:0 }}>← Back to Articles</button>
          <div style={{ marginBottom:7 }}><span style={{ fontSize:13,fontWeight:600,color:catColors[a.category]||"var(--purple-l)",background:`${catColors[a.category]||"var(--purple)"}18`,padding:"4px 12px",borderRadius:20 }}>{a.category}</span></div>
          <h1 style={{ fontSize:"clamp(1.5rem,3vw,2.2rem)",fontWeight:800,lineHeight:1.3,marginBottom:14 }}>{a.title}</h1>
          <div style={{ display:"flex",gap:14,color:"var(--text3)",fontSize:13,marginBottom:28,flexWrap:"wrap" }}>
            <span>✍️ {a.author}</span><span>📅 {a.date}</span><span>⏱️ {a.read} read</span>
          </div>
          <div style={{ color:"var(--text2)",lineHeight:1.9,fontSize:15 }}>
            <p style={{ marginBottom:18 }}>{a.excerpt}</p>
            <p style={{ marginBottom:18 }}>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.</p>
            <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
          </div>
        </div>
        <Footer setPage={setPage}/>
      </div>
    );
  }

  return (
    <div className="page-wrap"><Blobs/>
      <div className="section">
        <div style={{ textAlign:"center",marginBottom:44 }}>
          <h1 style={{ fontSize:"clamp(1.9rem,4vw,3rem)",fontWeight:800,marginBottom:10 }}>Articles & <span className="grad-text">Blog</span></h1>
          <p style={{ color:"var(--text3)",fontSize:15 }}>Study tips, subject guides, and student resources</p>
        </div>
        <div style={{ display:"flex",gap:8,marginBottom:28,flexWrap:"wrap" }}>
          {cats.map(c=>(
            <button key={c} onClick={()=>setFilter(c)} style={{ padding:"8px 16px",borderRadius:10,border:`1px solid ${filter===c?"var(--purple)":"var(--border)"}`,background:filter===c?"rgba(124,58,237,.15)":"transparent",color:filter===c?"var(--purple-l)":"var(--text3)",cursor:"pointer",fontFamily:"var(--font-body)",fontWeight:600,fontSize:13,transition:"all .2s" }}>{c}</button>
          ))}
        </div>
        <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(320px,1fr))",gap:22 }}>
          {filtered.map(a=>(
            <div key={a.id} className="card" style={{ padding:26,cursor:"pointer" }} onClick={()=>setSelected(a.id)}>
              <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:14 }}>
                <span style={{ fontSize:12,fontWeight:600,color:catColors[a.category]||"var(--purple-l)",background:`${catColors[a.category]||"var(--purple)"}18`,padding:"4px 12px",borderRadius:20 }}>{a.category}</span>
                <span style={{ fontSize:12,color:"var(--text3)" }}>{a.read} read</span>
              </div>
              <h3 style={{ fontSize:17,fontWeight:800,lineHeight:1.4,marginBottom:10 }}>{a.title}</h3>
              <p style={{ color:"var(--text3)",fontSize:13,lineHeight:1.7,marginBottom:18 }}>{a.excerpt}</p>
              <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center" }}>
                <span style={{ fontSize:12,color:"var(--text3)" }}>✍️ {a.author}</span>
                <span style={{ fontSize:13,color:"var(--purple-l)",fontWeight:600 }}>Read more →</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer setPage={setPage}/>
    </div>
  );
}

/* ══════════════════════════════════════════════
   PAGE: CONTACT
══════════════════════════════════════════════ */
function ContactPage({ setPage }) {
  const [form,setForm]=useState({name:"",email:"",subject:"",msg:""});
  const [sent,setSent]=useState(false);
  const F=(k,v)=>setForm(f=>({...f,[k]:v}));
  return (
    <div className="page-wrap"><Blobs/>
      <div className="section" style={{ maxWidth:900 }}>
        <div style={{ textAlign:"center",marginBottom:44 }}>
          <h1 style={{ fontSize:"clamp(1.9rem,4vw,3rem)",fontWeight:800,marginBottom:10 }}>Contact <span className="grad-text">Us</span></h1>
          <p style={{ color:"var(--text3)",fontSize:15 }}>Have a question or suggestion? We'd love to hear from you.</p>
        </div>
        <div className="two-col" style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:36 }}>
          <div>
            {sent?(
              <div className="card" style={{ padding:40,textAlign:"center" }}>
                <div style={{ fontSize:52,marginBottom:14 }}>🎉</div>
                <h3 style={{ fontSize:19,fontWeight:800,marginBottom:7 }}>Message Sent!</h3>
                <p style={{ color:"var(--text3)" }}>Thanks for reaching out. We'll get back to you soon.</p>
                <button className="grad-btn" style={{ padding:"11px 22px",borderRadius:11,fontSize:14,fontWeight:600,marginTop:18 }} onClick={()=>setSent(false)}>Send Another</button>
              </div>
            ):(
              <div className="card" style={{ padding:26 }}>
                <h3 style={{ fontSize:15,fontWeight:700,marginBottom:18 }}>Send a Message</h3>
                <div style={{ display:"flex",flexDirection:"column",gap:14 }}>
                  {[["name","text","Your Name","Student Name"],["email","email","Email","you@university.edu"]].map(([k,t,label,ph])=>(
                    <div key={k}>
                      <label style={{ fontSize:12,color:"var(--text3)",marginBottom:5,display:"block",fontWeight:500 }}>{label}</label>
                      <input className="input-field" type={t} placeholder={ph} value={form[k]} onChange={e=>F(k,e.target.value)}/>
                    </div>
                  ))}
                  <div>
                    <label style={{ fontSize:12,color:"var(--text3)",marginBottom:5,display:"block",fontWeight:500 }}>Subject</label>
                    <select className="input-field" value={form.subject} onChange={e=>F("subject",e.target.value)}>
                      <option value="">Select a topic</option>
                      {["Study Materials","Bug Report","Suggestion","Partnership","Other"].map(o=><option key={o}>{o}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={{ fontSize:12,color:"var(--text3)",marginBottom:5,display:"block",fontWeight:500 }}>Message</label>
                    <textarea className="input-field" rows={5} placeholder="Your message…" value={form.msg} onChange={e=>F("msg",e.target.value)} style={{ resize:"vertical" }}/>
                  </div>
                  <button className="grad-btn" style={{ padding:"13px",borderRadius:12,fontSize:14,fontWeight:700 }} onClick={()=>{if(form.name&&form.email&&form.msg)setSent(true);}}>Send Message →</button>
                </div>
              </div>
            )}
          </div>
          <div style={{ display:"flex",flexDirection:"column",gap:18 }}>
            {[{icon:"📧",title:"Email Us",val:"hello@semestermate.com",sub:"Response within 24h"},{icon:"💬",title:"Community Discord",val:"discord.gg/semestermate",sub:"Real-time help from peers"},{icon:"📱",title:"Social Media",val:"@SemesterMate",sub:"Follow for updates"}].map(c=>(
              <div key={c.title} className="card" style={{ padding:22,display:"flex",gap:14,alignItems:"flex-start" }}>
                <div style={{ width:46,height:46,background:"linear-gradient(135deg,var(--purple),var(--pink))",borderRadius:13,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,flexShrink:0 }}>{c.icon}</div>
                <div><h4 style={{ fontSize:14,fontWeight:700,marginBottom:3 }}>{c.title}</h4><div style={{ fontSize:13,color:"var(--purple-l)",marginBottom:2 }}>{c.val}</div><div style={{ fontSize:12,color:"var(--text3)" }}>{c.sub}</div></div>
              </div>
            ))}
            <div className="card" style={{ padding:22,background:"linear-gradient(135deg,rgba(124,58,237,.06),rgba(236,72,153,.06))" }}>
              <h4 style={{ fontSize:14,fontWeight:700,marginBottom:10 }}>🎓 About SemesterMate</h4>
              <p style={{ color:"var(--text3)",fontSize:13,lineHeight:1.7 }}>Built by CSE students, for CSE students. SemesterMate is a free platform dedicated to making 1st year odd semester easier for everyone.</p>
            </div>
          </div>
        </div>
      </div>
      <Footer setPage={setPage}/>
    </div>
  );
}

/* ══════════════════════════════════════════════
   ROOT APP
══════════════════════════════════════════════ */
export default function App() {
  const [page, setPage] = useState("home");
  const [user, setUser] = useLS("sm_user", null);
  const [progress] = useLS("sm_progress", { sp:20, ch:35, hu:15, ma:45, ee:10 });

  useEffect(() => { window.scrollTo(0,0); }, [page]);

  const renderPage = () => {
    if(page==="home")     return <HomePage setPage={setPage} user={user}/>;
    if(page==="login")    return <AuthPage setPage={setPage} setUser={setUser}/>;
    if(page==="dashboard")return user?<DashboardPage user={user} setPage={setPage} setUser={setUser} progress={progress}/>:<AuthPage setPage={setPage} setUser={setUser}/>;
    if(page==="tutorials")return <TutorialsPage setPage={setPage} progress={progress}/>;
    if(page.startsWith("subject-")) return <SubjectDetailPage subjectId={page.replace("subject-","")} setPage={setPage}/>;
    if(page==="playlists")return <PlaylistsPage setPage={setPage}/>;
    if(page==="notes")    return <NotesPage setPage={setPage}/>;
    if(page==="articles") return <ArticlesPage setPage={setPage}/>;
    if(page==="contact")  return <ContactPage setPage={setPage}/>;
    return <HomePage setPage={setPage} user={user}/>;
  };

  return (
    <>
      <FontLink/>
      <Navbar page={page} setPage={setPage} user={user} setUser={setUser}/>
      {renderPage()}
    </>
  );
}
