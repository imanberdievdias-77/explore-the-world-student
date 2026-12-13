(function(){'use strict';
const videos={
  1:{title:'Explore the World',description:'Meet new places, landmarks and sports around the world.'},
  4:{title:'Present Perfect + for',description:'Review the travellers, the timeline and how to talk about a duration.'},
  6:{title:'Question Tags & Intonation',description:'Review question tags and see how the pitch can rise or fall.',note:'This video uses visual pitch diagrams. Hear the separate rising and falling examples in the Pronunciation Lab.'}
};
function mount(main,mission){
  const config=videos[mission]; if(!config)return;
  const anchor=mission===1?main.querySelector('.learning-box'):main.querySelector(mission===4?'#m4-learn':'#m6-grammar');
  if(!anchor)return;
  const path='assets/videos/mission-'+String(mission).padStart(2,'0')+'/';
  const section=document.createElement('section');section.className='lesson-video';section.setAttribute('aria-labelledby','lesson-video-title-'+mission);
  section.innerHTML=`<div class="lesson-video-heading"><p class="eyebrow">WATCH &amp; LEARN · OPTIONAL</p><h2 id="lesson-video-title-${mission}">${config.title}</h2><p>${config.description}</p><p class="lesson-video-review">Optional video with synthetic narration.</p>${config.note?`<p class="lesson-video-note">${config.note}</p>`:''}</div><div class="lesson-video-frame"><video controls playsinline preload="none" poster="${path}poster.jpg" aria-label="${config.title} video"><source src="${path}video.mp4" type="video/mp4"><track kind="captions" srclang="en" label="English" src="${path}captions.vtt">Your browser cannot play this video. Continue with the activities below.</video></div><div class="lesson-video-options"><label><input type="checkbox" data-video-captions> Show English captions</label><label>Playback speed <select data-video-speed aria-label="Playback speed for ${config.title}"><option value="0.75">0.75×</option><option value="1" selected>Normal</option><option value="1.25">1.25×</option><option value="1.5">1.5×</option></select></label></div><p class="lesson-video-status" role="status" aria-live="polite">Video is optional. Use the player controls to play or pause.</p>`;
  if(mission===1)anchor.insertAdjacentElement('afterend',section);else anchor.insertAdjacentElement('afterbegin',section);
  const player=section.querySelector('video'),track=section.querySelector('track'),captions=section.querySelector('[data-video-captions]'),speed=section.querySelector('[data-video-speed]'),status=section.querySelector('.lesson-video-status');
  const mediaError=()=>{status.textContent='The video could not load or play. Check the files or connection, then continue with the lesson.';};
  player.addEventListener('error',mediaError);
  section.querySelector('source').addEventListener('error',mediaError);
  track.addEventListener('error',()=>{status.textContent='English captions could not load. You can continue with the lesson.';captions.checked=false;});
  captions.addEventListener('change',()=>{if(!player.textTracks||!player.textTracks.length){captions.checked=false;status.textContent='Captions are not available in this browser. Continue with the lesson.';return;}player.textTracks[0].mode=captions.checked?'showing':'disabled';status.textContent=captions.checked?'English captions are on.':'English captions are off.';});
  if(player.textTracks&&player.textTracks.addEventListener)player.textTracks.addEventListener('change',()=>{captions.checked=player.textTracks[0]&&player.textTracks[0].mode==='showing';});
  if(mission!==1)new MutationObserver(()=>{if(anchor.hidden)player.pause();}).observe(anchor,{attributes:true,attributeFilter:['hidden']});
  speed.addEventListener('change',()=>{try{player.playbackRate=Number(speed.value);status.textContent='Playback speed: '+speed.options[speed.selectedIndex].text+'.';}catch(_){speed.value='1';status.textContent='Playback speed cannot be changed in this browser.';}});
}
window.LessonVideo={mount};
})();
