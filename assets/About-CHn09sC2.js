import{St as n,bt as a,rt as o,wt as s}from"./index-D3k1s_9w.js";
import{f as l,t as f}from"./Project.shell-CvWw6I06.js";
import{r as p,t as m}from"./about-Ch_2PEua.js";

var g=s(n(),1),_=a();

var FOLDERS=[
  {num:"01",tilt:"1",title:"Spiny3D",sub:"Full-Stack & 3D",ui:["WEBGL STAGE","ORBIT SPRING"],url:"https://spiny3d.antideploy.app",repo:"https://github.com/DwijKansagara/Spiny3D"},
  {num:"02",tilt:"2",title:"Hey Clicky / Coucou",sub:"AI & Agents",ui:["VOICE AGENT","PC CONTROL"],url:"https://heyclicky.antideploy.app",repo:"https://github.com/DwijKansagara/heyclicky"},
  {num:"03",tilt:"3",title:"LUMINA AI",sub:"ML & Audio",ui:["GESTURE CAM","WEB AUDIO"],url:"https://lumina.antideploy.com",repo:"https://github.com/DwijKansagara/LUMINA-AI"},
  {num:"04",tilt:"4",title:"J.A.R.V.I.S.",sub:"Personal AI",ui:["OPENROUTER","GOOGLE APIS"],url:"https://dwij-jarvis.antideploy.com",repo:"https://github.com/DwijKansagara/JARVIS"},
  {num:"05",tilt:"5",title:"DIY 4-DOF Robotic Arm",sub:"Robotics & Hardware",ui:["ESP32 / NODEMCU","ULTRASONIC"],url:null,repo:null},
  {num:"06",tilt:"6",title:"Celebria",sub:"Games & Creative Web",ui:["HTML5 CANVAS","3D CAROUSEL"],url:"https://celebria.antideploy.app",repo:null}
];

var ARSENAL=[
  {title:"Web & 3D",items:["TypeScript","JavaScript","Next.js","React","Three.js / WebGL","HTML5 Canvas","Tailwind CSS"]},
  {title:"AI & ML",items:["Python","OpenRouter","Google Gemini & Cloud APIs","Google Teachable Machine","Hugging Face"]},
  {title:"Systems & Tools",items:["C# / .NET","Node.js","Git & GitHub","REST APIs","Automated Auditing"]},
  {title:"Robotics & Embedded",items:["ESP32","NodeMCU","Arduino IDE (C++)","Servo & Ultrasonic Sensors","Tinkercad 3D"]}
];

var CREDENTIALS=[
  {badge:"IIT MADRAS SCHOOL CONNECT",detail:"Completed 8-week Game Tech Explorers: Understanding Humans, Machines, and Play certification with final project."},
  {badge:"IOQM 2026",detail:"Participant, Indian Olympiad Qualifier in Mathematics."},
  {badge:"SAINT PAUL'S SCHOOL, RAJKOT (CLASS X)",detail:"Led Team Protean's Sweep the Stereotype amphibious robotic vacuum concept & school robotics integrations."}
];

function y({children:e,overlay:t,back:n,...r}){
  let i=p.use(),a={dim:i.veilDim,centre:i.veilCentre,blur:0,scrolled:i.veilScrolled};
  return(0,_.jsx)(f,{...r,back:n,landing:m(i),overlay:t,veil:a,children:e});
}

function AnalogClockIST(){
  let[now,setNow]=(0,g.useState)(()=>new Date());
  (0,g.useEffect)(()=>{
    let id=window.setInterval(()=>setNow(new Date()),1000);
    return()=>window.clearInterval(id);
  },[]);
  let ist=new Date(now.toLocaleString("en-US",{timeZone:"Asia/Kolkata"}));
  let hDeg=(ist.getHours()%12)*30+ist.getMinutes()*0.5;
  let mDeg=ist.getMinutes()*6;
  let sDeg=ist.getSeconds()*6;
  let timeStr=ist.toLocaleTimeString("en-IN",{hour:"2-digit",minute:"2-digit",hour12:true});
  return(0,_.jsxs)("div",{className:"dk-clock-card text-center",children:[
    (0,_.jsxs)("div",{className:"dk-analog-face",children:[
      (0,_.jsx)("div",{className:"dk-hand hour",style:{transform:`rotate(${hDeg}deg)`}}),
      (0,_.jsx)("div",{className:"dk-hand min",style:{transform:`rotate(${mDeg}deg)`}}),
      (0,_.jsx)("div",{className:"dk-hand sec",style:{transform:`rotate(${sDeg}deg)`}})
    ]}),
    (0,_.jsx)("div",{className:"font-mono text-[11px] text-white",children:timeStr}),
    (0,_.jsx)("div",{className:"font-mono text-[10px] text-[#8a8d93] uppercase mt-0.5",children:"IST · RAJKOT"})
  ]});
}

function triggerWhiteSparkles(){
  for(let i=0;i<26;i++){
    let el=document.createElement("div");
    el.className="dk-confetti-piece";
    el.style.left="50%";
    el.style.bottom="2.5rem";
    document.body.appendChild(el);
    let angle=-Math.PI/2+(Math.random()-0.5)*2.1;
    let dist=90+Math.random()*220;
    let tx=Math.cos(angle)*dist;
    let ty=Math.sin(angle)*dist;
    el.animate([
      {transform:"translate3d(0,0,0) scale(1)",opacity:1},
      {transform:`translate3d(${tx}px,${ty}px,0) scale(0.2)`,opacity:0}
    ],{duration:850+Math.random()*350,easing:"cubic-bezier(0.22,1,0.36,1)"}).onfinish=()=>el.remove();
  }
}

export default function AboutExpanded(props){
  let[activeIdx,setActiveIdx]=(0,g.useState)(0);
  let[storyOpen,setStoryOpen]=(0,g.useState)(false);
  let[copied,setCopied]=(0,g.useState)(false);

  // Scroll-scrubbed clip-path reveals
  (0,g.useEffect)(()=>{
    let els=[...document.querySelectorAll("[data-dk-clip]")];
    let io=new IntersectionObserver((entries)=>{
      for(let ent of entries){
        if(ent.isIntersecting)ent.target.setAttribute("data-dk-clip","visible");
      }
    },{threshold:0.08});
    for(let el of els)io.observe(el);
    return()=>io.disconnect();
  },[]);

  // Keyboard arrows for 3D Depth Carousel
  (0,g.useEffect)(()=>{
    function onKey(e){
      if(e.key==="ArrowRight")setActiveIdx(i=>(i+1)%FOLDERS.length);
      if(e.key==="ArrowLeft")setActiveIdx(i=>(i-1+FOLDERS.length)%FOLDERS.length);
      if(e.key==="Escape")setStoryOpen(false);
    }
    window.addEventListener("keydown",onKey);
    return()=>window.removeEventListener("keydown",onKey);
  },[]);

  // Scroll-up at top returns to Project 04 (HEY CLICKY)
  (0,g.useEffect)(()=>{
    let upAccum=0,timer=0,locked=false;
    function onWheel(ev){
      if(locked||storyOpen)return;
      let scroller=document.scrollingElement||document.documentElement;
      if(window.scrollY<=2&&scroller.scrollTop<=2&&ev.deltaY<0){
        upAccum+=ev.deltaY;
        window.clearTimeout(timer);
        timer=window.setTimeout(()=>{upAccum=0;},220);
        if(upAccum<-80){
          locked=true;
          let api=window.__ATRIUM_API__;
          if(api){api.goProject(api.projects.length-1);api.goHome();}
        }
      }else{upAccum=0;}
    }
    window.addEventListener("wheel",onWheel,{passive:true});
    return()=>{window.removeEventListener("wheel",onWheel);window.clearTimeout(timer);};
  },[storyOpen]);

  return(0,_.jsx)(y,{
    ...props,
    back:false,
    overlay:null,
    children:(0,_.jsxs)("article",{
      className:"dk-about-page",
      ...l("page"),
      children:[
        (0,_.jsx)("span",{hidden:true,...l("back")}),
        (0,_.jsx)("span",{hidden:true,...l("media")}),

        /* Top Status Pill + Action Links */
        (0,_.jsxs)("div",{
          className:"dk-about-top-bar",
          children:[
            (0,_.jsxs)("div",{
              className:"dk-status-pill",
              ...l("facts"),
              children:[
                (0,_.jsx)("span",{className:"dk-status-dot"}),
                (0,_.jsx)("span",{children:"Dwij Kansagara · Rajkot, Gujarat, India · Open to collaborations"})
              ]
            }),
            (0,_.jsxs)("div",{
              className:"flex flex-wrap gap-2",
              ...l("meta"),
              children:[
                (0,_.jsx)("a",{className:"dk-btn-secondary",href:"https://github.com/dwijkansagara",target:"_blank",rel:"noopener noreferrer",children:"GITHUB ↗"}),
                (0,_.jsx)("a",{className:"dk-btn-secondary",href:"https://www.linkedin.com/in/dwij-kansagara-77956b446/",target:"_blank",rel:"noopener noreferrer",children:"LINKEDIN ↗"}),
                (0,_.jsx)("button",{type:"button",className:"dk-btn-primary",onClick:()=>{
                  navigator.clipboard?.writeText("dwijkansagara150911@gmail.com");
                  o.emailCopied?.();
                  setCopied(true);
                  window.setTimeout(()=>setCopied(false),1600);
                },children:copied?"EMAIL COPIED":"COPY EMAIL"})
              ]
            })
          ]
        }),

        /* Section 1: Physical-Tab Floating Folders + Supporting Bento */
        (0,_.jsxs)("section",{
          className:"dk-bento-stage",
          "data-dk-clip":"visible",
          children:[
            (0,_.jsx)("div",{
              className:"dk-folders-playground",
              children:FOLDERS.map((fld,idx)=>
                (0,_.jsxs)("button",{
                  type:"button",
                  className:"dk-phys-folder",
                  "data-tilt":fld.tilt,
                  onClick:()=>{
                    if(fld.url)window.open(fld.url,"_blank","noopener,noreferrer");
                    else setActiveIdx(idx);
                  },
                  children:[
                    (0,_.jsx)("div",{className:"dk-folder-tab-ear"}),
                    (0,_.jsxs)("div",{
                      className:"dk-folder-body",
                      children:[
                        (0,_.jsxs)("div",{
                          className:"dk-folder-badge-row",
                          children:[
                            (0,_.jsx)("span",{className:"dk-folder-num",children:fld.num}),
                            (0,_.jsx)("span",{className:"font-mono text-[10px] text-[#8a8d93]",children:fld.url?"↗":"●"})
                          ]
                        }),
                        (0,_.jsxs)("div",{
                          className:"dk-folder-mini-ui",
                          children:[
                            (0,_.jsxs)("div",{
                              className:"dk-mini-bar",
                              children:[
                                (0,_.jsx)("span",{children:fld.ui[0]}),
                                (0,_.jsx)("span",{children:fld.ui[1]})
                              ]
                            }),
                            (0,_.jsxs)("div",{
                              className:"dk-mini-lines",
                              children:[
                                (0,_.jsx)("div",{className:"dk-mini-line short"}),
                                (0,_.jsx)("div",{className:"dk-mini-line mid"}),
                                (0,_.jsx)("div",{className:"dk-mini-line"})
                              ]
                            })
                          ]
                        }),
                        (0,_.jsx)("div",{className:"dk-folder-title",children:fld.title}),
                        (0,_.jsx)("div",{className:"dk-folder-sub",children:fld.sub})
                      ]
                    })
                  ]
                },fld.num)
              )
            }),

            (0,_.jsxs)("div",{
              className:"dk-bento-side",
              children:[
                (0,_.jsxs)("div",{
                  className:"dk-note-card",
                  ...l("title"),
                  children:[
                    (0,_.jsx)("p",{
                      className:"dk-note-text",
                      children:"I'm Dwij, a 15-year-old Full-Stack, AI & Robotics Builder — Studying at Saint Paul's School, competing in IIT Madras & IOQM — shipping 3D web apps, Gemini voice agents, and ESP32 robotics."
                    }),
                    (0,_.jsx)("div",{
                      className:"mt-4",
                      children:(0,_.jsx)("a",{className:"dk-btn-primary",href:"mailto:dwijkansagara150911@gmail.com",children:"↗ Say hello"})
                    })
                  ]
                }),
                (0,_.jsxs)("div",{
                  className:"dk-side-row",
                  children:[
                    (0,_.jsxs)("button",{
                      type:"button",
                      className:"dk-story-card",
                      onClick:()=>setStoryOpen(true),
                      children:[
                        (0,_.jsx)("div",{className:"font-mono text-[10px] text-[#8a8d93] uppercase",children:"FILE // MARKDOWN"}),
                        (0,_.jsx)("div",{className:"font-mono text-[13px] text-white",children:"Dwij_Story.md"}),
                        (0,_.jsx)("div",{className:"font-mono text-[10px] text-[#8a8d93]",children:"CLICK TO READ →"})
                      ]
                    }),
                    (0,_.jsx)(AnalogClockIST,{})
                  ]
                })
              ]
            })
          ]
        }),

        /* Section 2: Interactive 3D Depth Carousel (perspective: 1200px) */
        (0,_.jsxs)("section",{
          className:"dk-carousel-section",
          "data-dk-clip":"hidden",
          ...l("next"),
          children:[
            (0,_.jsx)("div",{className:"dk-section-label",children:"[ 3D DEPTH SHOWCASE · CLICK OR USE ARROWS ]"}),
            (0,_.jsx)("div",{
              className:"dk-carousel-viewport",
              children:FOLDERS.map((item,i)=>{
                let offset=i-activeIdx;
                if(offset>FOLDERS.length/2)offset-=FOLDERS.length;
                if(offset<-FOLDERS.length/2)offset+=FOLDERS.length;
                let abs=Math.abs(offset);
                let tx=offset*260;
                let tz=-abs*160;
                let ry=-offset*18;
                let op=abs>2?0:1-abs*0.32;
                return(0,_.jsxs)("div",{
                  className:"dk-carousel-card",
                  onClick:()=>setActiveIdx(i),
                  style:{
                    transform:`translate3d(${tx}px, 0, ${tz}px) rotateY(${ry}deg)`,
                    opacity:op,
                    zIndex:10-abs,
                    pointerEvents:abs>2?"none":"auto"
                  },
                  children:[
                    (0,_.jsxs)("div",{
                      className:"flex items-center justify-between font-mono text-[11px] text-[#8a8d93]",
                      children:[
                        (0,_.jsxs)("span",{children:[item.num," / ",item.sub]}),
                        (0,_.jsx)("span",{children:offset===0?"ACTIVE":"VIEW"})
                      ]
                    }),
                    (0,_.jsx)("h2",{className:"mt-3 font-display text-[26px] text-white",children:item.title}),
                    (0,_.jsxs)("div",{
                      className:"dk-stack-row mt-3",
                      children:item.ui.map(u=>(0,_.jsx)("span",{className:"dk-stack-pill",children:u},u))
                    }),
                    (item.url||item.repo)&&(0,_.jsxs)("div",{
                      className:"flex flex-wrap gap-2 mt-5",
                      children:[
                        item.url&&(0,_.jsx)("a",{className:"dk-btn-primary",href:item.url,target:"_blank",rel:"noopener noreferrer",onClick:e=>e.stopPropagation(),children:"LIVE ↗"}),
                        item.repo&&(0,_.jsx)("a",{className:"dk-btn-secondary",href:item.repo,target:"_blank",rel:"noopener noreferrer",onClick:e=>e.stopPropagation(),children:"GITHUB ↗"})
                      ]
                    })
                  ]
                },item.num);
              })
            }),
            (0,_.jsxs)("div",{
              className:"dk-carousel-controls",
              children:[
                (0,_.jsx)("button",{type:"button",className:"dk-btn-secondary",onClick:()=>setActiveIdx(i=>(i-1+FOLDERS.length)%FOLDERS.length),children:"← PREV"}),
                (0,_.jsxs)("span",{className:"font-mono text-[11px] text-[#8a8d93]",children:[String(activeIdx+1).padStart(2,"0")," / ",String(FOLDERS.length).padStart(2,"0")]}),
                (0,_.jsx)("button",{type:"button",className:"dk-btn-secondary",onClick:()=>setActiveIdx(i=>(i+1)%FOLDERS.length),children:"NEXT →"})
              ]
            })
          ]
        }),

        /* Section 3: Technical Arsenal & Credentials */
        (0,_.jsxs)("section",{
          className:"mt-14 grid gap-10",
          "data-dk-clip":"hidden",
          children:[
            (0,_.jsxs)("div",{
              children:[
                (0,_.jsx)("div",{className:"dk-section-label",children:"[ TECHNICAL ARSENAL ]"}),
                (0,_.jsx)("div",{
                  className:"dk-arsenal-table",
                  children:ARSENAL.map(cat=>
                    (0,_.jsxs)("div",{
                      className:"dk-card-surface",
                      children:[
                        (0,_.jsx)("h3",{className:"font-mono text-[11px] tracking-[0.08em] uppercase text-white",children:cat.title}),
                        (0,_.jsx)("div",{className:"dk-stack-row mt-3",children:cat.items.map(t=>(0,_.jsx)("span",{className:"dk-stack-pill",children:t},t))})
                      ]
                    },cat.title)
                  )
                })
              ]
            }),
            (0,_.jsxs)("div",{
              children:[
                (0,_.jsx)("div",{className:"dk-section-label",children:"[ CREDENTIALS & HIGHLIGHTS ]"}),
                (0,_.jsx)("div",{
                  className:"grid gap-3",
                  children:CREDENTIALS.map(c=>
                    (0,_.jsxs)("div",{
                      className:"dk-card-surface",
                      children:[
                        (0,_.jsx)("div",{className:"font-mono text-[11px] tracking-[0.08em] uppercase text-white",children:c.badge}),
                        (0,_.jsx)("p",{className:"mt-1.5 text-[13.5px] leading-[1.55] text-[#8a8d93]",children:c.detail})
                      ]
                    },c.badge)
                  )
                })
              ]
            }),
            (0,_.jsx)("div",{
              className:"font-mono text-[11px] tracking-[0.08em] text-[#8a8d93] uppercase pb-6",
              children:"22.3039° N, 70.8022° E · RAJKOT, GUJARAT, INDIA"
            })
          ]
        }),

        /* Bottom Floating Action Dock */
        (0,_.jsxs)("div",{
          className:"dk-bottom-dock",
          children:[
            (0,_.jsx)("a",{className:"dk-btn-secondary",href:"mailto:dwijkansagara150911@gmail.com",children:"Message me ↗"}),
            (0,_.jsx)("button",{type:"button",className:"dk-btn-secondary",onClick:triggerWhiteSparkles,children:"Celebrate"}),
            (0,_.jsx)("button",{type:"button",className:"dk-btn-primary",onClick:()=>{window.location.href="/";},children:"Replay Intro"})
          ]
        }),

        /* Dwij_Story.md Modal */
        storyOpen&&(0,_.jsx)("div",{
          className:"dk-story-modal",
          onClick:()=>setStoryOpen(false),
          children:(0,_.jsxs)("div",{
            className:"dk-story-modal-card",
            onClick:e=>e.stopPropagation(),
            children:[
              (0,_.jsxs)("div",{
                className:"flex items-center justify-between mb-4",
                children:[
                  (0,_.jsx)("span",{className:"font-mono text-[11px] text-[#8a8d93] uppercase",children:"Dwij_Story.md"}),
                  (0,_.jsx)("button",{type:"button",className:"dk-btn-secondary",onClick:()=>setStoryOpen(false),children:"CLOSE ×"})
                ]
              }),
              (0,_.jsx)("h2",{className:"font-display text-[28px] text-white",children:"Dwij Kansagara"}),
              (0,_.jsx)("p",{className:"mt-3 text-[14.5px] leading-[1.65] text-[#8a8d93]",children:"15-year-old Class 10 student at Saint Paul's School, Rajkot, Gujarat, India. Building full-stack web apps, WebGL/Three.js 3D experiences, Gemini & OpenRouter voice agents, and ESP32/Arduino robotics."}),
              (0,_.jsxs)("div",{
                className:"mt-5 grid gap-2 font-mono text-[11px] text-[#8a8d93]",
                children:[
                  (0,_.jsx)("div",{children:"• IIT Madras School Connect — Game Tech Explorers Certification"}),
                  (0,_.jsx)("div",{children:"• IOQM 2026 — Indian Olympiad Qualifier in Mathematics"}),
                  (0,_.jsx)("div",{children:"• Team Protean — Sweep the Stereotype amphibious robotic vacuum"})
                ]
              })
            ]
          })
        })
      ]
    })
  });
}
