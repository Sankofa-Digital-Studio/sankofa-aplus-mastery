if('serviceWorker' in navigator){
 const status=document.querySelector('.rail-foot');
 const set=text=>{if(status)status.lastChild.textContent=' '+text};
 navigator.serviceWorker.register('/sw.js').then(()=>navigator.serviceWorker.ready).then(()=>{
  const update=()=>set(navigator.onLine?'Ready offline':'Studying offline');
  update();addEventListener('online',update);addEventListener('offline',update);
 }).catch(()=>set('Offline unavailable'));
}
let promptEvent;
addEventListener('beforeinstallprompt',event=>{
 const topbar=document.querySelector('.top');
 if(!topbar)return;
 event.preventDefault();promptEvent=event;
 const button=document.createElement('button');button.textContent='Install app';button.className='install';
 button.onclick=async()=>{await promptEvent.prompt();button.remove()};
 topbar.insertBefore(button,topbar.lastElementChild);
});
