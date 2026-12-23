const $=s=>document.querySelector(s), page=$('#page')
const num=i=>String(i+1).padStart(2,'0')
const menuTitle=([id,title])=>({philo:"Philosophie OOC",rejoindre:"Rejoindre"}[id]||title)
const link=i=>'<a href="#'+chapitres[i][0]+'"><span class="label">'+num(i)+'</span>'+menuTitle(chapitres[i])+'</a>'
const pic=c=>'<img src="images/'+c[0]+'.jpg" alt="'+c[3]+'">'
const home=()=>`<section class="hero"><div class="wrap"><div class="label">Los Santos County · 1998</div><h1>Detective<br>Division</h1><p>Découvrez les deux bureaux de la division, leurs missions et leur façon de travailler ensemble.</p><a class="cta" href="#histoire">Commencer la lecture <span aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h17m-7-7 7 7-7 7"/></svg></span></a></div></section>`
function body(s){return s.split('\n').map(l=>{let tag=l.startsWith('# ')?'h2':l.startsWith('> ')?'blockquote':'p';return '<'+tag+'>'+l.replace(/^[#>] /,'').replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>')+'</'+tag+'>'}).join('')}
function timeline(s){
 const events=s.split(/^# /m).filter(Boolean).map(block=>{
 const [heading,...lines]=block.trim().split('\n')
 const [date,title]=heading.split(' · ')
 return '<li><div class="date">'+date+'</div><div class="event"><h2>'+title+'</h2>'+body(lines.join('\n'))+'</div></li>'
 })
 return '<ol class="timeline">'+events.join('')+'</ol>'
}
function organisation(c){
 const [intro,,chef,mission,commun,vie,,ocb,,get,civil,patrouille,grade,rappel,urgent]=c[4].split('\n')
 const row=(name,status,info)=>'<tr><th scope="row">'+name+'</th><td><strong>'+status+'</strong>'+info+'</td></tr>'
 return `<div class="org">
 <div class="chief">${pic(c)}<div><div class="label">LSSD · Corps d’enquête</div><h2>Sgt. Gabriel Talamantes</h2>Direction de la Detective Division</div></div>
 <div class="branches"><a href="#ocb"><b class="bureau-name">OCB<svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 16 16 4M5 4h11v11"/></svg></b><small>Organized Crime Bureau</small></a><a href="#oss"><b class="bureau-name">OSS<svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 16 16 4M5 4h11v11"/></svg></b><small>Operation Safe Streets Bureau</small></a></div>
 <p>Les deux bureaux interviennent dans tout le comté de Los Santos. Chaque membre rejoint un seul bureau, avec possibilité de mutation. Talamantes participe aux missions de terrain. Tous lui rendent directement compte, superviseurs compris.</p>
 <h2>Qui décide ?</h2>
 <dl class="decisions">
 <dt>Reprise d’une affaire</dt><dd>Les patrouilles peuvent demander à Talamantes de reprendre une affaire. Il décide de la suite.</dd>
 <dt>En opération</dt><dd>La personne désignée commande le temps de la mission, quel que soit son grade.</dd>
 <dt>Entre bureaux</dt><dd>Talamantes désigne qui mène et qui appuie. Pour le renseignement et le fichage, les deux bureaux collaborent librement.</dd>
 </dl>
 <p>Chaque bureau a ses propres grades, indépendants du corps d’application.</p>
 ${body(vie)}
 <h2>Qui répond au dispatch ?</h2>
 <table><thead><tr><th>Mission</th><th>Appels courants</th></tr></thead><tbody>
 ${row('OCB','Renfort exceptionnel',ocb)}
 ${row('OSS · GET','Priorité aux gangs',get.split('gangs. ')[1])}
 ${row('OSS · Civil','Dispense',civil.split('** ')[1])}
 ${row('OSS · Patrouille','Appels classiques','Sans mission DD, signalez votre disponibilité au dispatch. Vous suivez la hiérarchie du corps d’application et tenez le rôle d’un Deputy II, sans former les recrues ni exercer d’autorité supplémentaire.')}
 </tbody></table>
 <div class="patrol"><p><strong>Présentation.</strong> Adjoint du shérif, mention de l’OSS facultative. Si on vous demande votre grade, donnez celui du corps d’enquête.</p><p><strong>Rappel par la DD.</strong> Terminez ou transmettez l’intervention, prévenez le dispatch et rejoignez la division.</p></div>
 ${body(urgent)}</div>`
}
function ocb(c){
 const [title,,heading,crime,cases,gang,example,,day,,kit,badge,ranks,...roles]=c[4].split('\n')
 const pair=line=>line.split('**').slice(1)
 const column=line=>{const [label,text]=pair(line);return '<div><h3>'+label.slice(0,-1)+'</h3>'+text+'</div>'}
 return `<div class="ocb">
 <div class="chief">${pic(c)}<div><div class="label">Dillimore · Ganton</div><h2>${title.slice(2)}</h2>À l’oral, « Detective »</div></div>
 <h2>Quelles affaires pour l’OCB ?</h2>
 <div class="cases">${column(crime)}${column(cases)}</div>
 <div class="case"><div class="label">Homicide · OCB ou OSS ?</div>
 <p><strong>Mobile inconnu, victime membre d’un gang.</strong> L’OCB mène avec l’appui de l’OSS.</p>
 <p><strong>Conflit entre gangs confirmé.</strong> Talamantes réévalue l’affaire. Elle revient généralement à l’OSS, sauf décision contraire.</p></div>
 <h2>Une journée de détective</h2>
 ${body(day)}
 <dl class="decisions"><dt>Tenue</dt><dd>Tenue civile libre, crédible pour 1998. Équipement discret et adapté à la mission.</dd>
 <dt>Déplacements</dt><dd>Véhicules exclusivement banalisés. Aucune patrouille classique.</dd>
 <dt>Identification</dt><dd>Gardez votre plaque et votre arme de service sur vous. Restez discret si nécessaire. <strong>Dès que vous intervenez en qualité de policier, montrez votre plaque et identifiez-vous.</strong></dd></dl>
 <h2>${ranks.slice(2)}</h2>${rankList(roles)}</div>`
}
function rankList(roles){
 return '<ol class="ranks">'+roles.filter(Boolean).map(line=>{const [,name,text]=line.split('**');return '<li><strong>'+name.slice(0,-1)+'</strong>'+text+'</li>'}).join('')+'</ol>'
}
function oss(c){
 const [title,,heading,crime,follow,contacts,quote,get,uniform,cars,civil,team,gear,regular,,ranks,...roles]=c[4].split('\n')
 return `<div class="ocb oss">
 <div class="chief">${pic(c)}<div><div class="label">Poste principal · Ganton</div><h2>${title.slice(2)}</h2>À l’oral, « Deputy Sheriff »</div></div>
 <h2>${heading.slice(2)}</h2>
 <div class="cases"><div><h3>Gangs de rue et street mobs</h3>${crime}</div><div><h3>Suivi des gangs</h3>${follow}</div></div>
 <div class="case"><div class="label">Au contact des habitants</div><p>${contacts}</p><p><strong>${quote.slice(2)}</strong></p></div>
 <h2>Trois missions, une même équipe</h2>
 <dl class="decisions"><dt>${get.slice(2)}</dt><dd>${body(uniform)}</dd>
 <dt>${civil.slice(2)}</dt><dd>${team}</dd>
 <dt>${regular.slice(2)}</dt><dd>Sans mission DD ou sans binôme GET disponible, signalez-vous au dispatch. Vous occupez le rôle d’un Deputy II et conservez votre grade OSS.</dd></dl>
 <h2>Tenue et véhicules</h2>
 <div class="cases"><div><h3>En GET</h3>${cars}</div><div><h3>En civil</h3>${gear}</div></div>
 <h2>${ranks.slice(2)}</h2>${rankList(roles)}</div>`
}
function dossiers(c){
 const [access,,,create,,,source,example]=c[4].split('\n')
 const step=(title,text)=>'<li><h3>'+title+'</h3>'+text+'</li>'
 return `<div class="ocb records">
 <div class="chief">${pic(c)}<div><div class="label">OCB · OSS</div><h2>Du renseignement à l’enquête</h2></div></div>
 <p>${access}</p>
 <div class="cases"><div><h3>Dossier · Ce qu’on sait</h3>${create}</div>
 <div><h3>Enquête · Ce qu’on cherche à établir</h3>Un même dossier peut alimenter plusieurs enquêtes. Chacune répond à une question précise, comme l’origine des armes d’un gang.</div></div>
 <h2>Tenir un dossier</h2>
 <dl class="decisions"><dt>Fiche individuelle</dt><dd>${source}</dd><dt>Modifications</dt><dd>Tous les membres de la DD peuvent modifier la fiche. L’historique conserve l’auteur, la date et le contenu de chaque modification.</dd></dl>
 <div class="case"><div class="label">Sur le terrain</div><p>${example.slice(2)}</p></div>
 <h2>Le déroulement d’une enquête</h2>
 <ol class="ranks course">
 ${step('De la piste à la demande d’ouverture','Chacun peut creuser une piste. Dès que vous avez des faits précis et un objectif clair, proposez l’ouverture d’une enquête, même sans suspect identifié.')}
 ${step('Ouverture et choix du référent','Talamantes ou le Bureau Supervisor par délégation valide l’ouverture et désigne un membre qualifié selon ses compétences et l’affaire. Il fixe aussi son degré d’autonomie pour cette enquête, indépendamment du grade ou de l’ancienneté.')}
 ${step('Premières démarches','Le référent répartit les tâches et organise les vérifications courantes.<div class="cases"><div><h3>Sans autonomie</h3>Il fait valider les décisions importantes avant d’agir.</div><div><h3>Avec autonomie</h3>Il choisit les prochaines démarches dans les limites de sa mission.</div></div><div class="case"><strong>Dans les deux cas</strong>, changer l’objectif ou engager l’autre bureau demande l’accord de Talamantes ou de son délégué.</div>')}
 ${step('Nouvelles pistes et suivi','Transmettez toute nouvelle piste au référent. Il décide de la consigner ou non et des suites à donner.<p>Il tient les résultats à jour. La direction consulte l’enquête et demande un point si besoin. Aucun compte rendu périodique.</p>')}
 ${step('Clôture','L’objectif est atteint ? L’enquête peut être clôturée. Si toutes les pistes sont épuisées sans résultat, classez-la comme <strong>non résolue</strong>.<p>Le référent autonome peut clôturer seul. Sinon, il fait valider la clôture. Si l’enquête et les fiches sont à jour, le motif suffit.</p>')}
 </ol>
 <div class="case"><div class="label">Après la clôture</div><p>Le dossier continue de s’enrichir des résultats de cette enquête et des suivantes. Une nouvelle piste peut justifier une réouverture, toujours soumise à l’accord de Talamantes ou de son délégué.</p></div>
 </div>`
}
function philo(c){
 const [intro,...parts]=c[4].split(/\n# /)
 const [[lose,a],[space,b],[play,d],[,question,e],[ripou,f,g],[others,h,j],[us,k,quote]]=parts.map(s=>s.split('\n'))
 const step=(title,text)=>'<li><h3>'+title+'</h3>'+text+'</li>'
 return `<div class="ocb ethos">
 <div class="chief">${pic(c)}<div><div class="label">Entre joueurs</div><h2>${quote.slice(2)}</h2></div></div>
 <p>${intro}</p>
 <h2>En scène</h2>
 <ol class="ranks course">
 ${step(play,d)}
 ${step(space,b)}
 ${step(lose,a)}
 </ol>
 <div class="case"><div class="label">Avant d’utiliser une info ou une preuve</div><h3>${question.slice(2)}</h3>${e}</div>
 <h2>${ripou}</h2>
 <dl class="decisions"><dt>Motivations</dt><dd>${f.split('. ')[0]}.</dd><dt>Prévenir la direction</dt><dd>${f.slice(f.indexOf('. ')+2)}</dd><dt>Accès aux dossiers</dt><dd>${g.slice(0,g.lastIndexOf('. ')+1)}</dd><dt>Conséquences</dt><dd>${g.slice(g.lastIndexOf('. ')+2)}</dd></dl>
 <h2>Quand la tension monte</h2>
 <div class="cases"><div><h3>${others}</h3>${h}</div><div><h3>${us}</h3>${k}</div></div>
 <div class="case"><div class="label">Après une scène difficile</div><p>${j}</p></div>
 </div>`
}
function rejoindre(c){
 const [intro,,interview,transfer,,stage,ocbRule,,review,,,progress,senior,supervisor,,move,,leave,back]=c[4].split('\n')
 const step=(title,text)=>'<li><h3>'+title+'</h3>'+text+'</li>'
 const role=line=>{const [,name,text]=line.split('**');return '<div><h3>'+name.slice(0,-1)+'</h3>'+text+'</div>'}
 return `<div class="ocb join">
 <div class="chief">${pic(c)}<div><div class="label">Recrutement · OCB et OSS</div><h2>Accessible dès le grade de Deputy I</h2></div></div>
 <h2>De la candidature au bilan</h2>
 <ol class="ranks course">
 ${step('Choisir son bureau','Contactez Talamantes ou le Bureau Supervisor du bureau souhaité. Des campagnes de recrutement ont aussi lieu ponctuellement. Si la DD vous approche, vous suivez le même parcours.')}
 ${step('Passer l’entretien',interview)}
 ${step('Intégrer le corps d’enquête',transfer)}
 ${step('Faire ses preuves en stage',stage+'<p><strong>À l’OCB</strong>, vous devez aussi mener une enquête sous supervision.</p>')}
 ${step('Faire le bilan',review)}
 </ol>
 <div class="case"><div class="label">Les quatre suites possibles</div><ul>
 <li><strong>Qualification</strong> au grade de Detective ou Gang Enforcement Deputy.</li>
 <li><strong>Prolongation</strong> du stage.</li>
 <li><strong>Essai dans l’autre bureau</strong> d’un commun accord.</li>
 <li><strong>Retour au corps d’application</strong> au grade précédent.</li></ul></div>
 <h2>Progresser dans la division</h2><p>${progress}</p>
 <div class="cases">${role(senior)}${role(supervisor)}</div>
 <h2>Changer d’affectation</h2>
 <dl class="decisions"><dt>Mutation entre bureaux</dt><dd>${move}</dd><dt>Départ après qualification</dt><dd>${leave}</dd><dt>Réintégration</dt><dd>${back}</dd></dl>
 </div>`
}
function histoire(c){return `<div class="ocb history"><div class="chief">${pic(c)}<div><div class="label">1971 — 1998</div><h2>Les années qui ont façonné la DD</h2></div></div></div>${timeline(c[4])}`}
const chapters=document.createElement('select')
chapters.className='mobile-chapters'
chapters.setAttribute('aria-label','Naviguer entre les chapitres')
chapters.innerHTML=chapitres.map(([key],j)=>'<option value="'+key+'">'+num(j)+' · '+menuTitle(chapitres[j])+'</option>').join('')
chapters.onchange=()=>location.hash=chapters.value
$('header').append(chapters)
function render(){
let id=location.hash.slice(1)||'accueil',i=chapitres.findIndex(c=>c[0]===id),c=chapitres[i]
chapters.hidden=!c;chapters.value=id;document.title=(c?c[1]+' — ':'')+'Detective Division · Guide OOC'
page.innerHTML=!c?home():`<div class="wrap read"><aside><strong class="label">Chapitres</strong>${chapitres.map((_,j)=>link(j)).join('')}</aside><article><span class="label">Chapitre ${num(i)}</span><h1>${c[1]}</h1>${id==="culture"?culture(c):id==="histoire"?histoire(c):id==="rejoindre"?rejoindre(c):id==="philo"?philo(c):id==="bureau"?dossiers(c):id==="oss"?oss(c):id==="ocb"?ocb(c):id==="organisation"?organisation(c):`<figure>${pic(c)}<figcaption>${c[3]}</figcaption></figure>${body(c[4])}`}</article></div>`
document.querySelectorAll('nav a,aside a').forEach(a=>a.hash==='#'+id?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))
scrollTo(0,0)
}
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#menu')){$('nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false')}
let a=e.target.closest('a');if(a){if(a.hash===location.hash)render()}})
window.onhashchange=render
render()




const themeButton=$('#theme')
function updateTheme(){
 const night=document.documentElement.classList.contains('night')
 themeButton.setAttribute('aria-pressed',String(night))
 themeButton.title=night?'Passer au mode clair':'Passer au mode nuit'
}
themeButton.onclick=()=>{
 const night=document.documentElement.classList.toggle('night')
 updateTheme()
 try{localStorage.setItem('dd-theme',night?'night':'light')}catch{}
}
updateTheme()
