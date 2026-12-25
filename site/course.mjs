const subjects=['Ports & motherboard connections','Power, cooling & storage','Internal components & diagnosis','Firmware & startup faults','Mobile devices & docks','Networking fundamentals'];
const brief=['The rear ports still work.','Investigate random restarts before upgrading a PC.','Diagnose a desktop that powers on with no picture.','Find out why a workstation cannot boot.','Set up a dock, then check the network cable and power budget.','Follow the path from a device to the internet.'];
const shapes=['M5 5h14v14H5z M9 9h6v6H9z M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3','M14 2 4 14h7l-1 8 10-12h-8z','M2 4h20v13H2z M8 21h8m-4-4v4M6 9l2 2-2 2m5 0h4','M12 3v9M6 5a9 9 0 1 0 12 0','M7 2h10v20H7zM11 18h2','M2 8q10-10 20 0M5 12q7-7 14 0M8 16q4-4 8 0M12 20h.1'];
const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}};
const root='core-1/',mock='sankofa-core1-l01-l05-mock-v1';
const path=i=>root+'0'+i+'/index.html';
const badge=i=>'<span class="subject"><svg viewBox="0 0 24 24" aria-hidden="true" class="icon"><path d="'+shapes[i-1]+'"/></svg></span>';
export function hub(view,hasDraft=false){
 const review=read(mock+'-cards',{}), exam=read(mock,null);
 const stats=subjects.map((title,k)=>{
  const i=k+1, caseData=read('case-v1-'+i,{}), guided=read('guided-v1-'+i,{}), notes=read('sankofa-workbook-v1-/core-1/0'+i+'/',[]);
  const filled=Array.isArray(notes)?notes.filter(x=>typeof x==='string'&&x.trim()).length:0;
  const count=i===6?Object.keys(read('l6-cards',{})).length:Object.keys(review).filter(id=>id.startsWith('L0'+i+'-F')).length;
  const retry=caseData.score<3, pass=caseData.score===3;
  return {title,i,count,step:Number(guided.step)||0,practice:guided.scores?.bench,exam:guided.scores?.exam,filled,retry,pass,stamp:Number(caseData.when)||0,section:Math.min(10,Math.max(1,Number(read('section-v1-'+i,1))||1))};
 });
 const redo=stats.filter(x=>x.retry).sort((a,b)=>b.stamp-a.stamp)[0];
 const last=stats.find(x=>x.i===read('recent-v1',0)&&x.i<=5&&(x.step||!x.pass));
 const next=redo||last||stats.find(x=>!x.pass)||stats[0];
 const cards=view==='flashcards',overview=view==='overview', practice=view==='practice';
 const total=stats.reduce((a,x)=>a+x.count,0);
 const deck=i=>i===6?root+'06/cards.html':root+'practice/index.html?cards='+i;
 const resumable=exam&&!exam.finished;
 const destination=hasDraft?'#practice':resumable?root+'practice/index.html?exam=1':path(next.i)+(redo?'#s8':last&&next.step?'#step'+next.step:last?'#s'+next.section:'');
 const label=hasDraft?'Resume practice':resumable?'Resume mock exam':redo?'Retry case':last?'Continue lesson':next.i===6?'Open networking lesson':'Start lesson';
 const questions=['Why does the front USB port fail?','Why does this PC restart?','Why is the screen blank?','Why won’t this PC boot?','Why is the dock offline?','Why won’t sites load?'];
 const headline=hasDraft?'Continue your practice':resumable?'Your mock exam':questions[next.i-1];
 const hero='<section class="feature"><div><small>A+ SANKOFA · CORE 1 / '+(hasDraft||resumable?'IN PROGRESS':(redo?'REVIEW':'LESSON')+'&nbsp;0'+next.i)+'</small><h1>'+headline+'</h1><p>'+(hasDraft||resumable?'Return to your saved attempt. Timed sections continue while you are away.':brief[next.i-1])+'</p><a href="'+destination+'">'+label+' <span aria-hidden="true">→</span></a></div></section>';
 const toolbox='<aside class="tools"><h2>Practice studio</h2>'+
 '<a href="#flashcards"><b>Flashcards</b><span>'+total+' of 600 reviewed</span><progress value="'+total+'" max="600" aria-label="Cards reviewed"></progress></a>'+
 '<a href="'+root+'practice/index.html?exam=1"><b>'+(resumable?'Resume mock exam':exam?.finished?'View mock results':'Mock exam')+'</b><span>50 questions · 90 minutes</span></a>'+
 '<a href="'+(redo?path(redo.i)+'#s8':'#corrections')+'"><b>'+(redo?'Retry lesson 0'+redo.i:'Correction log')+'</b><span>'+(redo?'Revisit your missed decisions':'Review mistakes and plan a retest')+'</span></a>'+
 '<p class="muted">'+stats.filter(x=>x.pass).length+' of 5 reference cases at 3/3</p></aside>';
 const listings=stats.slice(0,6).map(({i,title,count,filled,retry,pass,step,practice,exam})=>{
 const meta=cards?count+' of 100 reviewed':i===6?'55 min · practical · assessment · 100 cards':step?'Stage '+step+'/6 · Practical '+(practice??'–')+'/3 · Check '+(exam??'–')+'/4':(pass?'Case 3/3':retry?'Retry case':filled?filled+' responses saved':'52 min plan and lab')+' · 100 cards';
 return '<div class="track" '+(step||count||filled||retry||pass?'data-saved':'')+'><a href="'+(cards?deck(i):path(i))+'">'+badge(i)+'<span><strong><b>0'+i+'</b><span>'+title+'</span></strong><small>'+meta+'</small></span></a>'+
 (!overview?'<a class="alternate" href="'+(cards?path(i):deck(i))+'">'+(cards?'Workbook':'100 cards')+'</a>':'<span aria-hidden="true">›</span>')+'</div>';
 }).join('');
 const heading=cards?'600 flashcards':overview?'Learning path':'Core 1 lessons';
 const tag=overview?'h2':'h1';
 const list='<section class="tracks"><div class="row"><'+tag+'>'+heading+'</'+tag+'><a href="core-1/index.html">Resources ↗</a></div>'+(cards?'':"<a style=\"display:block;padding:14px;margin:12px auto;background:#103139;color:#ccffe9;border-radius:12px;font:bold 1rem/1.45 system-ui;text-align:center\" href=\"/field/index.html\">Lessons 01–08 · Six levels of field practice →</a>")+listings+'</section>';
 if(practice)return '<div class="course">'+toolbox.replace('class="tools"','class="tools compact"')+'</div>';
 return '<div class="course">'+(overview?hero:'')+'<div class="path-grid">'+list+toolbox+'</div></div>';
}
