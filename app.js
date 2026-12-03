const slides=[
  ['foto-02.webp','Seu sorriso deixa qualquer dia mais leve.'],
  ['foto-03.webp','Cada aventura fica melhor ao seu lado.'],
  ['foto-04.webp','Eu torço por você em cada conquista.'],
  ['foto-05.webp','A vida ganha cor quando estamos juntos.'],
  ['foto-06.webp','Até os momentos simples viram lembranças especiais.'],
  ['foto-07.webp','Com você, quero viver muitas histórias.'],
  ['foto-10.webp','Feliz aniversário, meu amor.']
];
const stage=document.querySelector('#slide-stage'),photo=document.querySelector('#slide-image'),number=document.querySelector('#slide-number'),caption=document.querySelector('#slide-text'),bar=document.querySelector('#progress-bar'),playButton=document.querySelector('#play');
let index=0,playing=true,last=performance.now();const interval=4700;
function showSlide(next){index=(next+slides.length)%slides.length;stage.classList.add('changing');setTimeout(()=>{photo.src='assets/'+slides[index][0];photo.alt=slides[index][1];number.textContent=String(index+1).padStart(2,'0')+' / '+String(slides.length).padStart(2,'0');caption.textContent=slides[index][1];stage.classList.remove('changing')},230);last=performance.now()}
document.querySelector('#prev').addEventListener('click',()=>showSlide(index-1));document.querySelector('#next').addEventListener('click',()=>showSlide(index+1));playButton.addEventListener('click',()=>{playing=!playing;playButton.textContent=playing?'❚❚':'▶';playButton.setAttribute('aria-label',playing?'Pausar apresentação':'Reproduzir apresentação');last=performance.now()});
function tick(now){if(playing){const elapsed=now-last;if(elapsed>=interval)showSlide(index+1);bar.style.width=Math.min(100,(now-last)/interval*100)+'%'}requestAnimationFrame(tick)}requestAnimationFrame(tick);
const lightbox=document.querySelector('#photo-lightbox'),lightboxImage=document.querySelector('#lightbox-image'),lightboxCount=document.querySelector('#lightbox-count'),lightboxCaption=document.querySelector('#lightbox-caption');
let lightboxIndex=0,wasPlaying=false,touchStartX=0;
function renderLightbox(){lightboxImage.src='assets/'+slides[lightboxIndex][0];lightboxImage.alt=slides[lightboxIndex][1];lightboxCount.textContent=String(lightboxIndex+1).padStart(2,'0')+' / '+String(slides.length).padStart(2,'0');lightboxCaption.textContent=slides[lightboxIndex][1]}
function moveLightbox(direction){lightboxIndex=(lightboxIndex+direction+slides.length)%slides.length;renderLightbox()}
function openLightbox(){lightboxIndex=index;wasPlaying=playing;playing=false;renderLightbox();lightbox.showModal();document.body.classList.add('lightbox-open')}
function closeLightbox(){lightbox.close()}
stage.addEventListener('click',openLightbox);stage.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();openLightbox()}});
document.querySelector('#lightbox-close').addEventListener('click',closeLightbox);document.querySelector('#lightbox-prev').addEventListener('click',()=>moveLightbox(-1));document.querySelector('#lightbox-next').addEventListener('click',()=>moveLightbox(1));
lightbox.addEventListener('keydown',event=>{if(event.key==='ArrowLeft'){event.preventDefault();moveLightbox(-1)}if(event.key==='ArrowRight'){event.preventDefault();moveLightbox(1)}});
lightbox.addEventListener('click',event=>{if(event.target===lightbox)closeLightbox()});
lightbox.addEventListener('touchstart',event=>{touchStartX=event.changedTouches[0].screenX},{passive:true});
lightbox.addEventListener('touchend',event=>{const dx=event.changedTouches[0].screenX-touchStartX;if(Math.abs(dx)>45)moveLightbox(dx<0?1:-1)},{passive:true});
lightbox.addEventListener('close',()=>{document.body.classList.remove('lightbox-open');showSlide(lightboxIndex);playing=wasPlaying;playButton.textContent=playing?'❚❚':'▶';playButton.setAttribute('aria-label',playing?'Pausar apresentação':'Reproduzir apresentação')});
const questions=[['Quem dorme mais?','Eduarda'],['Quem é melhor atacante?','Eduarda'],['Quem é mais avoado(a)?','Eduarda'],['Quem é mais preguiçoso(a)?','Eduarda'],['Quem é mais bagunceiro(a)?','Eduarda'],['Quem é mais chorão/chorona?','Ricardo'],['Quem é mais bonito(a)?','Ambos'],['Quem ama mais?','Eduarda']];
let quizIndex=0,answered=false;const qCount=document.querySelector('#quiz-count'),qTitle=document.querySelector('#quiz-question'),qChoices=document.querySelector('#quiz-choices'),qFeedback=document.querySelector('#quiz-feedback'),qNext=document.querySelector('#quiz-next');
function renderQuestion(){answered=false;qCount.textContent=String(quizIndex+1).padStart(2,'0')+' / 08';qTitle.textContent=questions[quizIndex][0];qFeedback.textContent='';qNext.hidden=true;qChoices.hidden=false;qChoices.querySelectorAll('button').forEach(b=>{b.disabled=false;b.className=''})}
qChoices.addEventListener('click',e=>{const button=e.target.closest('button');if(!button||answered)return;answered=true;const correct=questions[quizIndex][1],selected=button.dataset.answer;button.classList.add('selected');qChoices.querySelectorAll('button').forEach(b=>b.disabled=true);if(quizIndex===7){qFeedback.textContent='Porque Ricardo é maravilhoso, lindo, perfeito e a melhor pessoa do mundo. Impossível não amar o Ricardo! ❤️'}else if(correct==='Ambos'){qFeedback.textContent='Os dois, do nosso jeito ❤️'}else{qFeedback.textContent=selected===correct?'Acertou! ❤️':'Na nossa brincadeira, a resposta é '+correct+' ❤️'}qNext.hidden=false;qNext.textContent=quizIndex===7?'Ver o final ♥':'Próxima pergunta →'});
qNext.addEventListener('click',()=>{if(quizIndex===questions.length-1){document.querySelector('.ending').scrollIntoView({behavior:'smooth'});qNext.hidden=true;return}quizIndex++;renderQuestion()});renderQuestion();
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}})},{threshold:.12});document.querySelectorAll('.paper>p:not(.eyebrow)').forEach(p=>{p.classList.add('reveal-line');observer.observe(p)})}
if(location.protocol==='https:'&&location.hostname!=='localhost'&&location.hostname!=='127.0.0.1'){const url=location.origin+location.pathname;document.querySelector('#qr-image').src='https://api.qrserver.com/v1/create-qr-code/?size=200x200&margin=12&data='+encodeURIComponent(url);document.querySelector('#share-url').textContent=url;document.querySelector('#share-qr').hidden=false}
