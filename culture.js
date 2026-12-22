function culture(c){
 const themes=['Politique','Voitures','Technologie','Musique','Vie privée']
 const title=i=>`<h2 tabindex="-1" id="theme-${i}"><span>${num(i)}</span>${themes[i]}</h2>`
 const devices=[
 ['fixe','Téléphone fixe','À la maison ou au poste. Dehors, cherchez une cabine pour rappeler.'],
 ['bip','Pager','Un numéro ou un message court à la ceinture. À vous de trouver un téléphone.'],
 ['mobile','Portable','Appels et SMS. En 1998, tout le monde n’en a pas un.'],
 ['ordinateur','Ordinateur','Rapports au bureau, copies imprimées et fichiers sur disquette.'],
 ['argentique','Appareil photo','Avec une pellicule, il faut attendre le développement pour voir les clichés.'],
 ['magneto','Dictaphone','Pour retrouver un passage sur cassette, on rembobine.']
 ]
 const songs=[
 ['Rap West Coast','2Pac feat. Dr. Dre','California Love'],
 ['Rap East Coast','The Notorious B.I.G.','Hypnotize'],
 ['R&B','Mark Morrison','Return of the Mack'],
 ['R&B','Blackstreet feat. Dr. Dre & Queen Pen','No Diggity'],
 ['Rock alternatif','Third Eye Blind','Semi-Charmed Life'],
 ['Pop','Backstreet Boys','Quit Playing Games (With My Heart)'],
 ['Pop','Spice Girls','Wannabe'],
 ['Country','LeAnn Rimes','How Do I Live']
 ]
 return `<div class="ocb life">
 <div class="chief">${pic(c)}<div><div class="label">San Andreas · 1998</div><h2>Vivre à Los Santos</h2></div></div>
 <div class="themes">${themes.map((n,i)=>'<button data-theme="'+i+'">'+n+'</button>').join('')}</div>
 ${title(0)}
 <h3>Renaissance, une ville à deux vitesses</h3>
 <p>Le gouverneur de San Andreas, <strong>Nathaniel Crowe</strong>, mise sur la rénovation de Los Santos pour attirer des entreprises et créer des emplois. La question qui divise les habitants, c’est de savoir qui pourra encore se permettre d’y vivre.</p>
 <p>Les travaux peuvent assurer plusieurs mois de salaire à une famille. Une hausse de loyer peut aussi la pousser à quitter son quartier. Les deux peuvent arriver à la même famille.</p>
 <div class="case"><div class="label">Du point de vue de la DD</div><p>Un adjoint qui loue à Ganton et un collègue propriétaire peuvent avoir des avis très différents sur Crowe. Sur le terrain, gardez en tête qu’un habitant menacé de devoir partir peut se méfier de ceux qui représentent les autorités. Ça peut expliquer ses réticences à vous parler.</p></div>
 ${title(1)}
 <div class="cases"><div><h3>Après le service</h3>Une compacte d’occasion pour limiter les frais, une berline familiale pour les trajets avec les enfants, un pick-up pour qui bricole le week-end. Un passionné peut aussi consacrer une bonne part de sa paie à une ancienne.</div>
 <div><h3>En banalisée</h3>Imaginez une berline quatre portes de série, gris clair, beige ou bleu sombre, du genre qu’on croise partout. Choisissez parmi les véhicules disponibles en jeu. Une voiture discrète le premier jour finit par se faire connaître si elle revient tous les soirs.</div></div>
 <p class="period">Ces silhouettes sont des exemples. En jeu, gardez les marques et modèles fictifs de myRP.</p>
 ${title(2)}
 <div class="devices">${devices.map(([file,name,text])=>`<div><img src="images/${file}.jpg" alt=""><div><strong>${name}</strong>${text}</div></div>`).join('')}</div>
 <p class="period">Pour trouver une adresse, pensez au plan de rues, à la radio ou aux indications d’un passant. Pas de smartphone ni de GPS dans chaque voiture.</p>
 ${title(3)}
 <p>Dans l’autoradio ou sur une cassette prêtée par un collègue, voici quelques titres populaires aux États-Unis qu’on pouvait déjà écouter en janvier 1998.</p>
 <table class="songs"><thead><tr><th scope="col">Style</th><th scope="col">Artiste</th><th scope="col">Morceau</th></tr></thead><tbody>
 ${songs.map(([genre,artist,song])=>'<tr><td>'+genre+'</td><td>'+artist+'</td><td><i>'+song+'</i></td></tr>').join('')}
 </tbody></table>
 ${title(4)}
 <h3>Que reste-t-il de la paie ?</h3>
 <p>Deux adjoints du même grade peuvent avoir des niveaux de vie très différents. L’un partage son loyer et met de côté pour acheter. L’autre rembourse sa voiture, verse une pension et aide un parent. Un troisième vit confortablement grâce à deux revenus dans le foyer.</p>
 <p>Une réparation imprévue suffit à faire ressortir la différence. Qui paie tout de suite ? Qui attend la prochaine paie ? Qui appelle son beau-frère pour emprunter ses outils ?</p>
 <div class="case"><div class="label">Des habitudes qui reviennent en jeu</div><p>Gardez un lieu familier, une personne à qui votre personnage consacre du temps et une dépense à laquelle il tient. Un adjoint peut apporter son déjeuner tous les jours pour économiser et ne jamais manquer le match du dimanche avec sa fille.</p></div>
 <div class="refs"><strong>Repères myRP</strong>
 <a href="https://ucp.myroleplay.world/wiki#page-8">Wiki — Lore officiel</a>
 <a href="https://ucp.myroleplay.world/view/post/93/mairie-de-los-santos">Mairie de Los Santos</a>
 <a href="https://ucp.myroleplay.world/view/post/100/los-santos-county-sheriff-s-department">LSSD</a>
 <a href="https://ucp.myroleplay.world/wiki#page-1">Wiki — Téléphone et pager</a>
 <a href="https://ucp.myroleplay.world/view/post/66/reglement-general-du-serveur#rg-art-2">Cohérence avec l’époque</a></div>
 </div>`
}
document.addEventListener('click',event=>{
 const button=event.target.closest('button[data-theme]')
 if(!button)return
 const target=document.getElementById('theme-'+button.dataset.theme)
 target.focus({preventScroll:true})
 target.scrollIntoView()
})


