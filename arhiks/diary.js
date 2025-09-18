const pages = [
  "First of all, to smj ni a rha kya khun...mtlb alfaaz nhi gather ho paa rhay..🤔 Lakin aj k din tmko thora special feel krwana chahti thi..surprise plan krti agr faislabad hoty...aj milne ka bhi dil ho rha tha chlo khair..koi ni😊",
  "or doosray number pe me ne tmko kbhi tang kia ho...jab kbhi rude hui..jab kbhi gussa kia...to apna smj kr shaid be dehaani me kr dia...baqi usk liye mazraat..🤢😑",
  "or han shaid...me ne tmse hmesha sikayatain hi ki...kbhi ye nhi btaya k tm kitni khass ho mery liye🥰🌹 itni k shaid alfaaz nhi hain mery pass..han mery pass ek cheese hai...ek booklet..jis me woo sab kuch likha hua hai..jo shaid me kbhi keh nhi pai...han jab kbhi himmat aye gi tab wo booklet tmko send krun gi...😊",
  "Pta nhi ander hi ander se bhut akeli ho gai hn..bhut zyada akeli..jesy poori duniya me akeli hn me...or han abhi bhi asea hi...is me tmhara koi fault nhi hai..asea hi hona tha...asea hi hona likha tha...jo jagah tmhari hai...wo nhi ho skti kisi or ki..chahy kuch bhi ho jaye...ya chahy kitna hi waqat guzar jaye...",
  "Tm rho ya na rho...doobara acha waqat wapis aye ya na aye lakin phir bhi sada tmhi rho gi...or ye sab literally mery control me nhi hai...acha ek bat btaon..secret hai kisi ko btana ni...me apni beti ka naam rkhun gi tmhary naam per taa k agr tm sath na bhi ho..to bhi ho",
  "Hmesha yaad kia hai me ne..wahan bethy huy bhi..when you're busy with another whatever she is mjy ignore kr k...her us lamhay..jab kbhi room me nhi thi...her us waqat jab kbhi mery sath nhi thi...lakin phir bhi sahid kami chore di me ne...",
  "Ye tm ne ARHIKS perha ho ga peechy wo me ne ek page bnaya tha insta ka kafi arsaa pehly...or socha tha apni software company bnaon gi..ye uska naam ho ga...by combining our names...",
  "me bhula hi ni paa rhi..un sab baton ko..un sab ravion ko..is liye asi batin kr ri hn...lakin meri koshish rhay gi...k rabtaa khatam na ho...kbhi bhi na ho",
  "Pta ni kya hai tm me...kuch bhi ho jayeee...tmhri taraf se dil khatta ni ho skta...tmko kbhi nazar andaaz nhi kr skta....ab to asey lgta hai jab jab dekhti hn ya awaz sunti hn to...apne ander utarti..apne jisam me jazab hoti mehsoos hoti hai...asey bhut si batin yaad anay lgti hain...or bhut sa pyaar ata hai...na jane khain se a gya itna...itna to shaid mery ander bhi ni tha..jitna tmhary liye a gya..",
  "tmhain ek bar btaya tha na me ne k jab babar azam ko dekhti hn ti asey ankhain bheegne lgti hain...ab tmhary case me asea hota hai...jab tmko dekhti hn ya awaz sunti hn to ankhain geeli geeli mehsos hoti hain...wo tmhain yaad ho ga last time cheese lover ankhon me pani a rha tha..tm ne notice kia tha...wo bhi isi wajah se tha....",
  "tm kehti ho na k me peechy hatt rhi hn...mjy asea lgta hai k mtlb mery sath milne bat krne mtlb meri koi zrorat or koi chahat nhi hai...is liye me ne socha k tmko tang krne se behter hai k apna patta saaf kr liya jaye...lakin mery liye to mumkin nhi hai saari baton ki ek ye wahad wajah hai...",
  "me janti hn...ye sab batin bekaar hain...lakin...khair",
  "Mere mood mere Dil mere demag Meri Zindagi ki Khushi gham her cheese Ka ikhtayar control hai tmhary pass... Me jitni bhi disturb hon...jitni bhi dukhi hon...ya jitne bhi time se aesi situation me hon... tmhary Chund alfaaz tmhari Chund batin Kafi hoti hain mere Liye..mjy Meri Zindagi k her dukh her gham or her Khushi me tm sab SE pehly chahiye ho...or isi Tarah me bhi me her Khushi me her jagah tmhary Sath khry rehna chahti hn....",
  "agr hmari cast same hoti na..to phir me tmko apni bhabi bnati..taa k tm kbhi kahi na jaa skti...ya phir..😂😂",
  "Tm bhut dair se milli mjy...or aik short se khushhaal arsay k bad bhut jald bicher gain....",
  "jab tm asey admit krti ho...care affection show krti ho...to lgtaaa hai k bass zindagi me sab dekh lia....ab mar bhi jao to gham ni hai...seroon khoon berh jata hai...asey hawa me feel krne lgti hn khud ko...",
  "zyada achy rhay ga mjy tm hmesha chahiye ho...pta ni koi ajeeb sa connection hai alfaaz me byaan ni kia jaa skta...na smjhaya jaa skta sirf smjha jaa skta shaid",
  "umer bhar tujy khone ka mlaal to rhay ga...... zindagi se mera ye sawal to rhay ga....",
  "Baqi allah kray hmesha khush rho...kbhi koi pareshani na aye...kbhi ankh me ansu tak na ye...me her waqat tmhary liye hon...chahy tmko kbhi zrorat pray kisi bhi qisam ki...sirf ek awaz ki doori per...shaid ab doobara na millain asey shaid wo safer akhri tha...",
  "Halaat kuch asey ho gaye hain...chahy yaad na krna per kbhi bhula na dena demag me hmesha ek naam mehfooz rkhna...",
  "tm jigar ka toota thi, ho, or rho gi, is baat se koi frq ni perhta hallat kesy ho gaye...",
  "pta ni kia bolti gai hn...kya kya kehti gai hn...pta ni kya ajeeb sa kuch ho gya hai...bhut si baton ki wajah se na ab us tarah haq jtaya jata hai na haq samjha jata hai or dastberdar hona to wesy hi bass me nhi hai...ajeeb confusion her waqat demag me ghiri rehti hai...lakin khair ab ye to hona hi tha...",
  "aj yaad a ri thi bhut...wo jab pink shirt or white shalwar pehne ai thi...wo sab yaad a rha...tab bhut achi lag rhi thi..wo yaad a rha tha...mjy to khud ni pta itni achi q lgti ho kya wajah hai bass lgti ho..hai bass",
  "doobara koi bhi buri lgay ya.....lgi hui yaad ho to mazrat....",
];
let current = 0;
const content = document.getElementById('content');
const page = document.getElementById('page');

function showPage(){
  content.textContent = pages[current];
}
document.getElementById('next').onclick = () => {
  if (current < pages.length - 1){
    content.style.opacity = 0;
    setTimeout(()=>{
      current++;
      showPage();
      content.style.opacity = 1;
    }, 300);
  }
}
document.getElementById('prev').onclick = () => {
  if (current > 0){
    content.style.opacity = 0;
    setTimeout(()=>{
      current--;
      showPage();
      content.style.opacity = 1;
    }, 300);
  }
}
showPage();

// Falling stars animation
const canvas = document.getElementById('stars'), ctx = canvas.getContext('2d');
function resize(){ canvas.width = 600; canvas.height = 500; }
window.addEventListener('resize', resize); resize();
const stars = Array.from({length:200}, () => ({
  x: Math.random()*600,
  y: Math.random()*500,
  r: Math.random()*1.5+0.5,
  vy: Math.random()*0.5+0.2,
  o: Math.random()
}));
function draw(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  stars.forEach(s => {
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI*2);
    ctx.fillStyle = `rgba(255,255,255,${s.o})`;
    ctx.fill();
    s.y += s.vy;
    if (s.y > canvas.height) {
      s.y = 0; s.x = Math.random()*canvas.width;
      s.o = Math.random();
    }
  });
}
(function animate(){ draw(); requestAnimationFrame(animate); })();

// Background music control
const audio = document.getElementById('bgm');
const btn = document.getElementById('muteBtn');
btn.onclick = () => {
  if (audio.paused) { audio.play(); btn.textContent='🔈 Pause Music'; }
  else { audio.pause(); btn.textContent='🔇 Play Music'; }
};
