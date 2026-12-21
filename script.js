const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('v');io.unobserve(x.target)}}),{threshold:.12});
document.querySelectorAll('.rv').forEach(e=>io.observe(e));
(function(){const g=document.getElementById('ttt');for(let i=0;i<9;i++)g.appendChild(document.createElement('div'));
const c=[...g.children],L=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];let b,t;
const win=()=>L.find(l=>b[l[0]]&&l.every(i=>b[i]===b[l[0]]));
function reset(){b=Array(9).fill('');c.forEach(x=>{x.textContent='';x.className=''});t='X'}
function step(){const e=b.map((v,i)=>v?-1:i).filter(i=>i>=0),w=win();
 if(w||!e.length){if(w)w.forEach(i=>c[i].classList.add('w'));setTimeout(()=>{reset();step()},1700);return}
 const i=e[Math.random()*e.length|0];b[i]=t;c[i].textContent=t;c[i].classList.add(t);t=t==='X'?'O':'X';setTimeout(step,650)}
reset();step()})();
(function(){const el=document.getElementById('term');
const code=`const waheb = {
  nom: "Waheb Mraihi",
  age: 19,
  github: "wahebmraihi6-dotcom",
  email: "wahebmraihi6@gmail.com",
  tel: "22262673",
  stage: "hiver 2026"
};`;
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const hl=s=>esc(s).replace(/("[^"\n]*"?)|\b(const)\b|\b(\d+)\b|\b(\w+)(?=:)/g,(m,a,b,c,d)=>a?'<span class="s">'+a+'</span>':b?'<span class="k">'+b+'</span>':c?'<span class="n">'+c+'</span>':'<span class="p">'+d+'</span>');
let i=0;(function f(){el.innerHTML=hl(code.slice(0,i))+'<span class="cur"></span>';
 if(i<code.length){i++;setTimeout(f,code[i-1]==='\n'?260:48)}else setTimeout(()=>{i=0;f()},3200)})();})();
(function(){const el=document.getElementById('tree'),RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const T=[[0,'etudes','d'],[1,'licence-TI','d'],[2,'1ere-annee','d'],
[3,'fondements-de-l-IT','d','algorithmique · logique combinatoire'],[3,'programmation','d','C · Python · PHP'],[3,'sql','d','bases de données'],[3,'data','d'],[3,'cloud','d'],[3,'mathematiques','d'],[3,'linux','d','terminal · shell'],[3,'study-skills','d','gestion du temps'],
[0,'auto-apprentissage','d'],[1,'javascript-et-html','d','en cours'],[1,'git-et-github','d'],[1,'understanding-cloud-computing','f','PDF'],[1,'aws-concepts','f','PDF'],[1,'aws-cloud-technology-services','f','PDF'],[1,'aws-security-cost-management','f','PDF'],
[0,'langues','d'],[1,'francais','f','FR'],[1,'anglais','f','EN'],[1,'italien','f','IT'],[1,'espagnol','f','ES']];
const rows=T.map(([d,n,t,x])=>{const r=document.createElement('div');r.className=t;r.style.paddingLeft=(12+d*22)+'px';
 if(t==='f')r.dataset.e=x;r.append(n+(t==='d'?'/':''));
 if(t==='d'&&x){const m=document.createElement('em');m.textContent=x;r.append(m)}
 el.append(r);return r});
let go=false;function start(){if(go)return;go=true;const g=RM?0:170;
 rows.forEach((r,i)=>setTimeout(()=>r.classList.add('on'),i*g));
 setTimeout(()=>{let k=0;setInterval(()=>{rows.forEach(r=>r.classList.remove('sel'));rows[k++%rows.length].classList.add('sel')},750)},rows.length*g+400)}
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){start();o.disconnect()}},{threshold:.2}).observe(el);})();

(function(){
const cb=document.getElementById('cb'),cw=document.getElementById('cw'),cm=document.getElementById('cm'),cq=document.getElementById('cq'),ci=document.getElementById('ci'),cs=document.getElementById('cs'),cl=document.getElementById('cl'),cx=document.getElementById('cx');
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const E='wahebmraihi6@gmail.com',G='github.com/wahebmraihi6-dotcom',P='22262673';
const KB=[
[/\b(bonjour|bonsoir|salut|coucou|hello|hi|hey|salam|ahla)\b/g,
`Bonjour ! Je suis l’assistant de Waheb. Demandez-moi ce que vous voulez savoir sur son parcours, ses compétences ou son stage d’hiver.`,
`Hello! I’m Waheb’s assistant. Ask me anything about his background, skills or his winter internship.`],
[/(are you|es tu|etes vous|tu es)( a| an| un| une)? (bot|ai|human|real|humain|robot|ia|chatgpt)\b/g,
`Je suis l’assistant automatique du portfolio de Waheb. Je réponds à partir des informations qu’il a validées, sans rien inventer.`,
`I’m the automatic assistant of Waheb’s portfolio. I answer from the information he has approved, without making anything up.`],
[/\b(cv|resume|curriculum)\b/g,
`Son CV n’est pas en ligne pour le moment. Vous pouvez le demander par e-mail : ${E}.`,
`His CV isn’t online yet. You can ask for it by email: ${E}.`],
[/\b(contact\w*|e mail|email|mail|gmail|joindre|reach|phone|telephone|tel|numero|appeler|call|number|whatsapp|github|linkedin|ecrire|write)\b/g,
`E-mail : ${E} · GitHub : ${G} · Téléphone : ${P}.`,
`Email: ${E} · GitHub: ${G} · Phone: ${P}.`],
[/\b(stage|stages|disponib\w*|internship|intern|available|availability|hiver|winter|quand|when|periode|date|dates)\b/g,
`Waheb est disponible pour un stage d’hiver en informatique du 23 décembre 2026 au 23 janvier 2027, et reste ouvert à la suite. Pour lui proposer un stage : ${E}.`,
`Waheb is available for a winter internship in IT from 23 December 2026 to 23 January 2027, and is open to what comes next. To offer him an internship: ${E}.`],
[/\b(bac|baccalaureat|lycee|svt|mention|notes|marks|grades|moyenne|high school|diploma)\b/g,
`Il a obtenu son baccalauréat SVT en 2026 à Tunis, avec de bons résultats, puis il a choisi l’informatique : il est en 1re année de licence TI.`,
`He earned his SVT baccalauréat in 2026 in Tunis, with good results, then chose IT: he is now in the first year of a bachelor’s in Information Technology.`],
[/\b(etudes?|etudi\w*|licence|ecole|universite|faculte|school|university|study|studies|studying|degree|formation|cursus|parcours|education|college)\b/g,
`Waheb est en 1re année de licence Technologies de l’Information, à Tunis. Au programme : Fondements de l’IT (algorithmique, logique combinatoire), mathématiques, Linux, SQL, data, cloud et Study Skills. Il a eu son baccalauréat SVT en 2026.`,
`Waheb is in the first year of a bachelor’s in Information Technology, in Tunis. The programme includes Fondements de l’IT (algorithmics, combinational logic), mathematics, Linux, SQL, data, cloud and Study Skills. He earned his SVT baccalauréat in 2026.`],
[/\b(langues?|speak|spoken|french|english|italian|spanish|francais|anglais|italien|espagnol|arabe|arabic|bilingue|multilingue|trilingue)\b/g,
`Waheb parle français, anglais, italien et espagnol.`,
`Waheb speaks French, English, Italian and Spanish.`],
[/\b(projets?|projects?|realis\w*|built|build|creations?|created|develop\w*|portfolio|travaux|exercices?|jeu|game|morpion|caisse|tic tac toe)\b/g,
`Waheb a réalisé plusieurs projets en C et en algorithmique : un jeu Tic Tac Toe en console, un simulateur de caisse, des programmes sur les tableaux et les chaînes, et des TP Linux. Son code n’est pas public pour l’instant, mais il peut être montré sur demande : ${E}.`,
`Waheb has built several projects in C and algorithmics: a console Tic Tac Toe game, a cash register simulator, programs on arrays and strings, and Linux labs. His code isn’t public yet, but it can be shown on request: ${E}.`],
[/\b(experiences?|travail\w*|emploi|job|jobs|work|worked|professionnel\w*|professional|employeur|employer|previous|anterieur\w*)\b/g,
`Waheb n’a pas encore d’expérience professionnelle : il cherche justement son premier stage. Il est membre du club de robotique Tunivisions et pratique la programmation en parallèle de ses études.`,
`Waheb has no professional experience yet, which is why he is looking for his first internship. He is a member of the Tunivisions robotics club and practises programming alongside his studies.`],
[/\b(certif\w*|certificates?|attestations?|datacamp|mooc|online courses?|cours en ligne|formations|accomplishment|understanding cloud|aws|amazon)\b/g,
`Waheb a terminé quatre formations en ligne sur DataCamp, toutes avec une attestation de réussite : « Understanding Cloud Computing » (2 h, 25 novembre 2026), « AWS Cloud Technology and Services Concepts » (3 h, 19 décembre 2026), « AWS Concepts » (2 h, 20 décembre 2026) et « AWS Security and Cost Management Concepts » (3 h, 20 décembre 2026). Les attestations sont visibles dans la section Formations du portfolio.`,
`Waheb completed four online courses on DataCamp, each with a statement of accomplishment: “Understanding Cloud Computing” (2 hours, 25 November 2026), “AWS Cloud Technology and Services Concepts” (3 hours, 19 December 2026), “AWS Concepts” (2 hours, 20 December 2026) and “AWS Security and Cost Management Concepts” (3 hours, 20 December 2026). The certificates are shown in the Formations section of this portfolio.`],
[/\b(club|robotique|robotics|tunivisions|association|associative|benevol\w*|volunteer\w*|extracurricular|parascolaire|activites?)\b/g,
`Waheb est membre du club de robotique Tunivisions.`,
`Waheb is a member of the Tunivisions robotics club.`],
[/\b(niveau|level|debutant|beginner|expert|avance|advanced|senior|junior)\b/g,
`Waheb est étudiant de 1re année : ses bases se construisent et il cherche un stage pour progresser sur de vrais projets, en équipe.`,
`Waheb is a first-year student: he is building his foundations and is looking for an internship to grow on real projects, in a team.`],
[/\b(competences?|skills?|savoir|sait|know|knows|technolog\w*|stack|langages?|programm\w*|coding|coder|code|python|php|sql|javascript|js|html|css|git|linux|cloud|data|maths?|mathematiques|tools|outils|logiciels?)\b/g,
`Programmation : C, Python, PHP, SQL, JavaScript et HTML. Outils : Git, GitHub et Linux. Il étudie aussi les mathématiques, la data et le cloud (notions AWS, validées par des attestations DataCamp), et pratique ces outils sur des exercices et des projets.`,
`Programming: C, Python, PHP, SQL, JavaScript and HTML. Tools: Git, GitHub and Linux. He also studies mathematics, data and cloud (AWS fundamentals, backed by DataCamp certificates), and practises these on exercises and projects.`],
[/\b(pourquoi|why|recruter|embaucher|hire|hiring|atouts?|strengths?|forces?|qualites?|motivation|motive|valeur|apport|choisir|choose)\b/g,
`Waheb est un étudiant motivé qui cherche son premier stage. Il pratique déjà plusieurs langages (C, Python, JavaScript, SQL), connaît Linux et Git, participe à un club de robotique et parle quatre langues. Écrivez-lui : ${E}.`,
`Waheb is a motivated student looking for his first internship. He already practises several languages (C, Python, JavaScript, SQL), knows Linux and Git, takes part in a robotics club and speaks four languages. Write to him: ${E}.`],
[/\b(where|ville|pays|location|based|habite|habit\w*|live|lives|tunis|tunisie|tunisia|remote|distance|presentiel|onsite|salaire|remuner\w*|paid|pay|unpaid|conditions)\b/g,
`Waheb est basé à Tunis, en Tunisie. Pour le lieu, le format et les conditions du stage, le mieux est de lui écrire : ${E}.`,
`Waheb is based in Tunis, Tunisia. For the location, format and conditions of the internship, the best way is to write to him: ${E}.`],
[/\b(age|ans|old|born|naissance|naitre)\b/g,
`Waheb a 19 ans.`,
`Waheb is 19 years old.`],
[/\b(merci|thanks?|thank|bye|au revoir|a bientot)\b/g,
`Avec plaisir ! N’hésitez pas à poser une autre question ou à écrire à Waheb : ${E}.`,
`My pleasure! Feel free to ask another question or write to Waheb: ${E}.`],
[/\b(qui|who|presente|presenter|introduce|yourself|a propos|about|decris|describe|parlez moi|parle moi|tell me|raconte)\b/g,
`Waheb Mraihi a 19 ans, vit à Tunis et étudie en 1re année de licence Technologies de l’Information. Il cherche un stage d’hiver en informatique pour apprendre sur de vrais projets.`,
`Waheb Mraihi is 19, lives in Tunis and studies in the first year of a bachelor’s in Information Technology. He is looking for a winter internship in IT to learn on real projects.`]
];
const FB=[`Je n’ai pas cette information. Vous pouvez me demander ses études, ses compétences, ses projets, sa disponibilité ou son contact, ou écrire directement à ${E}.`,
`I don’t have that information. You can ask about his studies, skills, projects, availability or contact, or write directly to ${E}.`];
const OT=`Je réponds pour l’instant en français et en anglais. / I currently answer in French and English. Contact : ${E}`;
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]+/g,' ').replace(/\s+/g,' ').trim();
function det(s,L){
 if(/\b(ciao|grazie|hola|gracias|buongiorno|buenos)\b/.test(s))return 'x';
 const f=/\b(le|la|les|un|une|des|est|quel|quels|quelle|quelles|comment|pourquoi|bonjour|salut|merci|vous|tu|il|ses|son|sa|quand|avez|etudes?|competences?|projets?)\b/.test(s);
 const e=/\b(the|is|are|what|how|why|hello|hi|thanks|you|your|his|can|do|does|where|when|skills?|projects?|studies)\b/.test(s);
 return e&&!f?'en':f&&!e?'fr':L}
function pick(s,L){let best=null,sc=0;KB.forEach(k=>{const n=(s.match(k[0])||[]).length;if(n>sc){sc=n;best=k}});
 const i=L==='en'?2:1;return best?best[i]:FB[i-1]}

const Q={fr:['Disponible quand ?','Quelles compétences ?','Quels projets ?','Comment le contacter ?'],en:['When is he available?','What are his skills?','What projects has he done?','How can I contact him?']};
let L=(navigator.language||'fr').toLowerCase().startsWith('en')?'en':'fr',opened=false,busy=false;
function scroll(){cm.scrollTop=cm.scrollHeight}
function add(c){const d=document.createElement('div');d.className='m '+c;cm.append(d);scroll();return d}
function linkify(el,t){el.textContent='';t.split(/(wahebmraihi6@gmail\.com|github\.com\/wahebmraihi6-dotcom)/).forEach(p=>{
 if(p==='wahebmraihi6@gmail.com'){const a=document.createElement('a');a.href='mailto:'+p;a.textContent=p;el.append(a)}
 else if(p==='github.com/wahebmraihi6-dotcom'){const a=document.createElement('a');a.href='https://'+p;a.target='_blank';a.rel='noopener';a.textContent=p;el.append(a)}
 else el.append(p)})}
function say(t){busy=true;const d=add('b t');d.innerHTML='<i></i><i></i><i></i>';
 setTimeout(()=>{d.classList.remove('t');d.textContent='';let i=0;const st=Math.max(1,Math.ceil(t.length/70));
  (function f(){i+=st;if(i>=t.length){linkify(d,t);scroll();busy=false;return}d.textContent=t.slice(0,i);scroll();setTimeout(f,RM?0:18)})()},RM?0:650)}
function chips(){cq.textContent='';Q[L].forEach(q=>{const b=document.createElement('button');b.type='button';b.textContent=q;b.addEventListener('click',()=>send(q));cq.append(b)});cl.textContent=L.toUpperCase();ci.placeholder=L==='fr'?'Posez une question…':'Ask a question…'}
function send(v){v=(v||'').trim();if(!v||busy)return;const s=norm(v),l=det(s,L);
 add('u').textContent=v;ci.value='';
 if(l==='x'){say(OT);return}
 if(l!==L){L=l;chips()}
 say(pick(s,L))}
function open(o){cw.classList.toggle('o',o);cb.setAttribute('aria-expanded',o);cw.setAttribute('aria-hidden',!o);cb.classList.toggle('x',o);
 if(o){if(!opened){opened=true;chips();say(KB[0][L==='en'?2:1])}setTimeout(()=>ci.focus({preventScroll:true}),300)}}
cb.addEventListener('click',()=>open(!cw.classList.contains('o')));
cx.addEventListener('click',()=>open(false));
cl.addEventListener('click',()=>{L=L==='fr'?'en':'fr';chips()});
cs.addEventListener('click',()=>send(ci.value));
ci.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();send(ci.value)}});
addEventListener('keydown',e=>{if(e.key==='Escape')open(false)});
})();
