import React from 'react';
import {AbsoluteFill, Composition, Img, Sequence, interpolate, registerRoot, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import projects from './projects.json';
const C={bg:'#101a2b',panel:'#17263b',border:'#30425c',text:'#edf4ff',muted:'#b8c9e0',faint:'#7f96b7'};
const clamp={extrapolateLeft:'clamp',extrapolateRight:'clamp'};
const font='Arial, Helvetica, sans-serif';
const ease=Easing.bezier(.2,.75,.25,1);
const fade=(f,start,end)=>interpolate(f,[start,end],[0,1],{...clamp,easing:ease});
const Pill=({text,accent})=><span style={{fontSize:18,fontWeight:600,color:accent,background:'#26364f',border:'1px solid #405575',borderRadius:9,padding:'9px 13px'}}>{text}</span>;
const Screen=({scene,p,frame})=>{
 const opacity=fade(frame,0,14);
 const shift=interpolate(frame,[0,18],[20,0],{...clamp,easing:ease});
 const drift=interpolate(frame,[0,120],[0,7],clamp);
 return <AbsoluteFill style={{opacity,transform:`translateY(${shift}px)`}}>
  <div style={{position:'absolute',left:44,top:119,width:780,height:495,borderRadius:19,background:'#0b1422',border:`1px solid ${C.border}`,boxShadow:'0 22px 65px #0005',overflow:'hidden'}}>
   <div style={{height:31,display:'flex',gap:7,alignItems:'center',padding:'0 14px',background:'#23334a'}}>{['#ef9993','#ead38a','#6bc8a0'].map(c=><span key={c} style={{width:8,height:8,borderRadius:5,background:c}}/>)}<span style={{color:C.muted,fontSize:13,marginLeft:12}}>{scene.label}</span></div>
   <div style={{position:'absolute',inset:'42px 10px 12px',overflow:'hidden',display:'flex',alignItems:'center',justifyContent:'center'}}><Img src={staticFile('screens/'+scene.image)} style={{width:'100%',height:'100%',objectFit:'contain',transform:`translateY(${-drift/3}px) scale(${1+drift/300})`}}/></div>
  </div>
  <div style={{position:'absolute',left:858,top:151,width:373}}>
   <div style={{fontSize:17,letterSpacing:1.6,fontWeight:800,color:p.accent}}>PROJECT HIGHLIGHT</div>
   <div style={{fontSize:37,fontWeight:800,lineHeight:1.12,marginTop:15,letterSpacing:-.7,color:C.text}}>{scene.heading}</div>
   <div style={{height:3,width:62,background:p.accent,borderRadius:3,marginTop:20}}/>
   <div style={{fontSize:23,lineHeight:1.42,marginTop:20,color:C.muted}}>{scene.copy}</div>
   <div style={{display:'flex',flexWrap:'wrap',gap:8,marginTop:25}}>{scene.tags.map(t=><Pill key={t} accent={p.accent} text={t}/>)}</div>
  </div>
 </AbsoluteFill>
};
const Flow=({scene,p,frame})=>{
 const active=Math.min(4,Math.floor(frame/24));return <AbsoluteFill style={{opacity:fade(frame,0,14)}}>
  <div style={{position:'absolute',left:52,top:134,fontSize:43,fontWeight:800,letterSpacing:-.8,color:C.text}}>{scene.heading}</div>
  <div style={{position:'absolute',left:53,top:190,fontSize:22,color:C.muted}}>{scene.copy}</div>
  <div style={{position:'absolute',left:54,top:275,right:54,display:'flex',alignItems:'center'}}>
   {scene.nodes.map(([title,sub],i)=>{
    const emph=active===i;
    return <React.Fragment key={title}>
     <div style={{width:207,height:218,boxSizing:'border-box',borderRadius:16,padding:'21px 17px',background:emph?'#263e5d':C.panel,border:`2px solid ${emph?p.accent:C.border}`,boxShadow:emph?`0 0 27px ${p.accent}44`:'none'}}>
      <svg width="46" height="46" viewBox="0 0 46 46" fill="none"><rect x="5" y="5" width="36" height="36" rx="9" fill="#20354d" stroke={p.accent}/><path d="M13 15h20M13 23h20M13 31h12" stroke={p.accent} strokeWidth="2.5" strokeLinecap="round"/></svg>
      <div style={{fontSize:25,fontWeight:800,marginTop:17,color:C.text,lineHeight:1.15}}>{title}</div>
      <div style={{fontSize:18,color:C.muted,marginTop:12,lineHeight:1.35}}>{sub}</div>
     </div>
     {i<4&&<div style={{width:31,flexShrink:0,position:'relative',height:2,background:active>i?p.accent:'#536880'}}><div style={{position:'absolute',right:0,top:-4,width:10,height:10,borderRight:`2px solid ${active>i?p.accent:'#536880'}`,borderTop:`2px solid ${active>i?p.accent:'#536880'}`,transform:'rotate(45deg)'}}/></div>}
    </React.Fragment>
   })}
  </div>
  <div style={{position:'absolute',left:54,bottom:100,fontSize:20,color:C.muted}}>Conceptual sequence for explaining the system; not a live environment or confidential topology.</div>
 </AbsoluteFill>
};
const Proposal=({scene,p,frame})=><AbsoluteFill style={{opacity:fade(frame,0,14)}}>
 <div style={{position:'absolute',left:53,top:126,fontSize:18,letterSpacing:1.4,fontWeight:800,color:p.accent}}>{scene.copy}</div>
 <div style={{position:'absolute',left:52,top:163,fontSize:43,fontWeight:800,letterSpacing:-.8,color:C.text}}>{scene.heading}</div>
 <div style={{position:'absolute',left:54,right:54,top:250,display:'flex',gap:18}}>
 {scene.items.map(([title,detail],i)=><div key={title} style={{flex:1,minWidth:0,padding:27,boxSizing:'border-box',height:265,background:C.panel,border:'2px solid '+(frame>=i*24?p.accent:C.border),borderRadius:16}}>
 <div style={{width:40,height:4,borderRadius:3,background:p.accent,marginBottom:22}}/>
 <div style={{fontSize:28,fontWeight:800,color:C.text,lineHeight:1.18}}>{title}</div>
 <div style={{fontSize:23,marginTop:17,lineHeight:1.4,color:C.muted}}>{detail}</div>
 </div>)}
 </div>
 <div style={{position:'absolute',left:54,bottom:100,fontSize:21,color:C.muted}}>Expected benefits only; no automatic remediation or claimed measured savings.</div>
 </AbsoluteFill>;
const Demo=({p})=>{
 const frame=useCurrentFrame(), {fps,durationInFrames}=useVideoConfig();const length=5*fps;
 return <AbsoluteFill style={{fontFamily:font,background:`radial-gradient(ellipse at 78% 0%,#233950 0%,${C.bg} 60%)`,color:C.text}}>
  <div style={{position:'absolute',top:0,left:0,right:0,height:90,display:'flex',alignItems:'center',padding:'0 44px',borderBottom:`1px solid ${C.border}`,gap:15}}>
    <div style={{background:'#2862c6',borderRadius:12,width:47,height:47,display:'grid',placeItems:'center',fontSize:23,fontWeight:900}}>RT</div>
    <div><div style={{fontWeight:800,fontSize:p.title.length>28?28:32,letterSpacing:-.5,lineHeight:1.08}}>{p.title}</div><div style={{fontSize:13,letterSpacing:1.6,color:p.accent,fontWeight:700,marginTop:5}}>{p.category}</div></div>
    <div style={{marginLeft:'auto',fontSize:15,color:C.muted,fontWeight:600}}>RICO TORRES · TECHNICAL PORTFOLIO</div>
  </div>
  {p.scenes.map((s,i)=><Sequence key={i} from={i*length} durationInFrames={length} premountFor={fps}>{s.kind==='flow'?<SceneFlow scene={s} p={p}/>:s.kind==='proposal'?<SceneProposal scene={s} p={p}/>:<SceneScreen scene={s} p={p}/>}</Sequence>)}
  <div style={{position:'absolute',bottom:0,left:0,right:0,height:59,borderTop:`1px solid ${C.border}`,display:'flex',alignItems:'center',padding:'0 44px',gap:10}}>
    {p.scenes.map((s,i)=><div key={i} style={{height:4,flex:1,background:'#354961',borderRadius:4,overflow:'hidden'}}><div style={{height:'100%',width:`${Math.max(0,Math.min(1,(frame-i*length)/length))*100}%`,background:p.accent}}/></div>)}
    <span style={{color:C.faint,fontSize:15,marginLeft:9}}>SILENT PROJECT DEMO</span>
  </div>
 </AbsoluteFill>
};
const SceneScreen=(props)=><Screen {...props} frame={useCurrentFrame()}/>;
const SceneFlow=(props)=><Flow {...props} frame={useCurrentFrame()}/>;
const SceneProposal=(props)=><Proposal {...props} frame={useCurrentFrame()}/>;
const Infrastructure=()=>{
 const frame=useCurrentFrame(),step=Math.min(4,Math.floor(frame/58)),pulse=interpolate(frame%58,[0,58],[0,1],clamp);
 const nodes=[
  {x:52,y:138,w:250,h:94,title:'Linux hosting',detail:'cPanel / WHM · DNS · SSL'},
  {x:658,y:138,w:250,h:94,title:'Git-based releases',detail:'Build · validate · deploy'},
  {x:355,y:245,w:250,h:100,title:'IT operations',detail:'Automate · troubleshoot'},
  {x:52,y:379,w:250,h:94,title:'Security & monitoring',detail:'RBAC · availability · logs'},
  {x:658,y:379,w:250,h:94,title:'Backup & recovery',detail:'Verify · restore · monitor'}
 ];
 const lines=[{x1:302,y1:187,x2:405,y2:245},{x1:658,y1:187,x2:555,y2:245},{x1:480,y1:245,x2:480,y2:345},{x1:302,y1:426,x2:405,y2:345},{x1:658,y1:426,x2:555,y2:345}];
 return <AbsoluteFill style={{background:'radial-gradient(ellipse at 46% 45%,#233e5d,#101a2b 75%)',fontFamily:font,color:C.text}}>
  <div style={{position:'absolute',left:42,top:26,right:42,display:'flex',alignItems:'center',gap:13}}>
   <div style={{width:48,height:48,borderRadius:12,background:'#2862c6',display:'grid',placeItems:'center',fontSize:23,fontWeight:900}}>RT</div>
   <div><div style={{fontSize:30,fontWeight:800}}>Infrastructure in motion</div><div style={{fontSize:15,color:'#9dbcf0',marginTop:5}}>RICO TORRES · SYSTEM ADMINISTRATION & DEVOPS</div></div>
  </div>
  <svg width="960" height="540" style={{position:'absolute',inset:0}}>
   {lines.map((l,i)=><g key={i}><line {...l} stroke={i===step?'#8ab9ff':'#476584'} strokeWidth={i===step?3:2} strokeDasharray="6 7"/>{i===step&&<circle cx={l.x1+(l.x2-l.x1)*pulse} cy={l.y1+(l.y2-l.y1)*pulse} r="7" fill="#a1d0ff" stroke="#4f8ee9" strokeWidth="3"/>}</g>)}
  </svg>
  {nodes.map((n,i)=><div key={n.title} style={{position:'absolute',left:n.x,top:n.y,width:n.w,height:n.h,boxSizing:'border-box',padding:'16px 15px',borderRadius:14,background:i===step?'#29496e':'#1b304b',border:'2px solid '+(i===step?'#97c4ff':'#496380'),boxShadow:i===step?'0 0 25px #64abf633':'none'}}>
   <div style={{fontSize:20,fontWeight:800,marginBottom:11}}>{n.title}</div><div style={{fontSize:15,color:C.muted}}>{n.detail}</div>
  </div>)}
  <div style={{position:'absolute',bottom:18,left:42,right:42,display:'flex',alignItems:'center',gap:12,color:C.muted,fontSize:13}}>
    <span>CONCEPTUAL INFRASTRUCTURE OVERVIEW · NOT A LIVE TOPOLOGY</span><div style={{height:3,background:'#375173',flex:1,overflow:'hidden',borderRadius:3}}><div style={{width:(frame/288)*100+'%',background:'#82b8ff',height:'100%'}}/></div>
  </div>
 </AbsoluteFill>
};
const Root=()=> <><Composition id="infrastructure-hero" component={Infrastructure} durationInFrames={288} fps={24} width={960} height={540}/>{projects.map(p=><Composition key={p.id} id={p.id} component={Demo} durationInFrames={p.duration*24} fps={24} width={1280} height={720} defaultProps={{p}}/>)}</>;
registerRoot(Root);
