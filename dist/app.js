const $=s=>document.getElementById(s),params=new URLSearchParams(location.search)
let en=params.get('lang')==='en',page=['directory','ports','trade','energy'].includes(params.get('page'))?params.get('page'):/\/directory(?:\.html)?\/?$/.test(location.pathname)?'directory':'home',year=2026,view='m',q='',sector='',rows=[],headers=[],records=[]
const t=(da,eng)=>en?eng:da,loc=()=>t('da-DK','en-GB'),fmt=(x,n=0)=>x==null?'—':x.toLocaleString(loc(),{minimumFractionDigits:n,maximumFractionDigits:n})
const labels={
c72:'Jern og stål|Iron and steel',c03:'Fisk og skaldyr|Fish and seafood',c28:'Uorganiske kemikalier|Inorganic chemicals',c75:'Nikkel og nikkelvarer|Nickel and articles',c95:'Legetøj, spil og sport|Toys, games and sports',c21:'Diverse fødevarer|Miscellaneous food preparations',c62:'Beklædning, ikke strikket|Clothing, non-knit',c61:'Strikket beklædning|Knit apparel',c87:'Køretøjer og dele|Vehicles and parts',c96:'Diverse færdigvarer|Miscellaneous manufactures',cXX:'Øvrige kategorier|Other categories',
p72071210:'Halvfabrikata af jern eller ulegeret stål|Semi-finished iron or non-alloy steel',p03036390:'Frossen stillehavstorsk|Frozen Pacific cod',p72249014:'Halvfabrikata af legeret stål|Semi-finished alloy steel',p03048910:'Frosne fileter af ferskvandsfisk|Frozen freshwater fish fillets',p03047190:'Frosne torskefileter|Frozen cod fillets',p28444110:'Tritium og forbindelser|Tritium and compounds',p75072000:'Rørfittings af nikkel|Nickel pipe fittings',p03033110:'Frossen hellefisk|Frozen Greenland halibut',p03038910:'Andre frosne ferskvandsfisk|Other frozen freshwater fish',p21011292:'Kaffepræparater|Coffee preparations',p72104900:'Galvaniserede stålplader|Zinc-coated steel sheets',p21022090:'Inaktive mikroorganismer|Inactive microorganisms',p94036090:'Andre træmøbler|Other wooden furniture',p97019100:'Malerier og tegninger|Paintings and drawings'}
const icon=(d)=>'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg>'
const download=icon('M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5'),openIcon=icon('M13 4h7v7m0-7L10 14M9 5H4v15h15v-5')
function url(which){return '/?lang='+t('da','en')+(['directory','ports','trade','energy'].includes(which)?'&page='+which:'')}
const link=(which,title)=>`<a class="${page===which?'active':''}" href="${url(which)}">${title}</a>`
const directory=()=>t('Virksomhedsregister','Company directory')
function render(){
 document.documentElement.lang=t('da','en')
 const home=page==='home',trade=page==='trade'
 const title=page==='energy'?t('Energi og Rusland','Energy and Russia'):page==='ports'?t('Danske havne','Danish ports'):home?t('Import fra Rusland i 2026','Imports from Russia in 2026'):trade?t('Importstatistik','Import statistics'):directory()
 document.title=title+' · Importtal'
 $('root').innerHTML=`<header><div class="wrap flex"><a href="${url('home')}" class="brand"><svg aria-hidden="true" width="36" height="36" viewBox="0 0 36 36"><path fill="#008878" d="M1 9L18 1l17 8-17 8ZM1 17l5-2.5L18 20l12-5.5 5 2.5-17 8Z"/><path fill="#123545" d="M1 25l5-2.5L18 28l12-5.5 5 2.5-17 8Z"/></svg>Importtal</a><nav>${link('home',t('Top 10','Top 10'))}${link('energy',t('Energi','Energy'))}${link('ports',t('Havne','Ports'))}${link('directory',t('Virksomheder','Companies'))}${link('trade',t('Statistik','Trade data'))}<button data-action="method">${t('Kilder','Sources')}</button></nav><div class="lang">${['DA','EN'].map((l,i)=>`<button aria-pressed="${en===!!i}" data-action="language" data-value="${i}">${l}</button>`).join('')}</div></div></header>
${trade?'<div class="wrap" id="analysis"></div>':!home?`<div class="wrap"><h1 class="compact">${title}</h1></div>`:`<section><div class="wrap hero"><img src="ship.svg" width="640" height="330" fetchpriority="high" alt=""><div><small><i></i>${t('DANMARK','DENMARK')} &nbsp; / &nbsp; ${t('RUSLAND','RUSSIA')}</small><h1>${title}</h1><p>${t('De ti største importvarer målt på værdi fra januar til oktober.','The ten leading products by import value from January through October.')}</p>
<div class="metrics"><a href="${url('trade')}"><span>${t('Samlet importværdi','Total import value')}</span><strong>${fmt(stats.total[0]/1e9,3)} ${t('mia. kr.','bn DKK')}</strong></a><a href="${url('trade')}"><span>${t('Samlet vægt','Total weight')}</span><strong>${fmt(stats.total[1]/1000)} ${t('ton','tonnes')}</strong></a></div>
<a class="compare" href="${url('trade')}">${t('Sammenlign med sidste år','Compare with last year')} →</a></div></div></section>`}
<div class="wrap content">${home?`<aside>${icon('M12 11v5m0-9v.4M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0')}<div><b>${t('Om tallene','About the data')}</b> · ${t('Listen viser varer efter værdi. Danmarks Statistik oplyser ikke de enkelte virksomheders køb i denne tabel.','The list ranks products by value. Statistics Denmark’s table does not identify individual buyers.')} <a href="${url('ports')}">${t('Se havnetal for 2026','See 2026 port data')}</a> · <a href="${url('energy')}">${t('Olie og gas','Oil and gas')}</a></div></aside>` : ''}<div class="flex toolbar"><h2>${home?t('Top 10 varer efter værdi','Top 10 products by value'):trade?t('Tal i detaljer','Detailed data'):page==='energy'?t('Olie, gas, kul og el','Oil, gas, coal and electricity'):page==='ports'?t('Gods fra russiske havne','Cargo from Russian ports'):t('Søg i registret','Search directory')}</h2>
<div class="actions">${home?`<a class="btn" target="_blank" rel="noopener" href="${url('directory')}">${openIcon}${t('Virksomheder','Companies')}</a>`:''}<button class="btn filled" id="csv" data-action="export">${download}${page==='directory'?t('Profiler CSV','Profiles CSV'):t('Hent CSV','Export CSV')}</button></div></div>
<div id="options"></div><div id="result"></div>
<footer><button data-action="about">${t('Om Importtal','About Importtal')}</button><span>Importtal · ${t('Opdateret 11. december 2026','Updated 11 December 2026')}</span> <button data-action="method">${t('Kilder og metode','Sources and methodology')}</button><div class="legal"><a href="mailto:site@tsrv.pw" data-fjord="contact">site@tsrv.pw</a><a href="${t('/privacy','/privacy/en')}">${t('Privatlivspolitik','Privacy notice')}</a></div></footer></div>`
 if(home){
 $('options').innerHTML='<p class="caption">'+t('Januar–oktober 2026 · Andel af den samlede importværdi fra Rusland','January–October 2026 · Share of total import value from Russia')+'</p>'
 records=Object.keys(stats).filter(k=>k.startsWith('p')).sort((a,b)=>stats[b][0]-stats[a][0]).slice(0,10)
 headers=[t('Placering og vare','Rank and product'),t('Værdi (DKK)','Value (DKK)'),t('Vægt (kg)','Weight (kg)'),t('Andel','Share'),t('Varekode','CN code')]
 rows=records.map((k,i)=>[i+1+'. '+labels[k].split('|')[+en],stats[k][0],stats[k][1],stats[k][0]*100/stats.total[0],k.slice(1)])
 table(rows.map(([name,a,b,s,code])=>[name,fmt(a),fmt(b),s<0.01?t('<0,01%','<0.01%'):fmt(s,2)+'%',code]))
 }else if(page==='ports')ports()
 else if(trade)national()
 else if(page==='energy')energy()
 else{
 $('options').innerHTML=`<div class="filters"><input type="search" id="query" aria-label="${t('Søg','Search')}" placeholder="${t('Søg efter virksomhed eller vare','Search companies or goods')}"><select id="sector" aria-label="${t('Branche','Sector')}"><option value="">${t('Alle brancher','All sectors')}</option>${Object.keys(sectors).map(k=>`<option value="${k}">${t(sectors[k],k)}</option>`).join('')}</select>
<select id="companyYear" aria-label="${t('Seneste år','Latest year')}"><option value="">2025–2026</option><option>2026</option><option>2025</option></select></div>`
 $('companyYear').value=companyYear
 $('companyYear').onchange=e=>{companyYear=e.target.value;companies()}
 if(!home){$('query').value=q;$('sector').value=sector;$('query').oninput=e=>{q=e.target.value;companies()};$('sector').onchange=e=>{sector=e.target.value;companies()}}
 companies()
 }
}
function language(i){en=!!i;const u=new URL(location.href);u.searchParams.set('lang',t('da','en'));history.replaceState(null,'',u);render()}
function normalize(s){return s.toLowerCase().replaceAll('ø','o').replaceAll('æ','ae').replace(/[^a-z0-9]/g,'')}
function table(cells){
 const trade=page!=='directory'
 $('csv').disabled=!rows.length
 $('result').innerHTML=`<div class="table ${trade?'trade':''}"><div class="row heading">${headers.map(h=>'<span>'+h+'</span>').join('')}</div>`+cells.map((r,i)=>`<button class="row" data-action="detail" data-value="${i}">${r.map((v,j)=>`<span data-label="${headers[j]}">${v}</span>`).join('')}<span class="chev">›</span></button>`).join('')+(rows.length?'':`<p>${t('Ingen resultater.','No matches.')} <button data-action="reset">${t('Ryd filtre','Clear filters')}</button></p>`)+`</div><p class="foot">${t('Kilde: Danmarks Statistik, KN8MEST. Vælg en række for at se detaljerne.','Source: Statistics Denmark, KN8MEST. Select a row for details.')}</p>`
}
const time=y=>y==2026?t('Jan.–okt. 2026','Jan–Oct 2026'):y==2022?t('Mar.–dec. 2022','Mar–Dec 2022'):String(y)
function change(a,b){return b?(a>b?'+':'')+fmt(100*(a/b-1),1)+'%':'—'}
function national(){
 const tabs={m:t('Måneder','Months'),c:t('Kategorier','Categories'),p:t('Varekoder','Product codes'),h:t('Historik','History')}
 const d=year===2026?stats:prev
 const months=Object.keys(d).filter(k=>k.startsWith('m')).sort()
 const max=Math.ceil(Math.max(...months.flatMap(k=>[d[k][0],d[k][2]]))/1e8)*1e8
 const inMillions=n=>fmt(n/1e6,1)
 const unit=t('mio. kr.','m DKK')
 const month=k=>new Date(year,+k.slice(1)-1,1).toLocaleString(loc(),{month:'short'}).replace('.','')
 const period=t('Sammenligningsperiode','Comparison period')
 $('analysis').innerHTML=`<div class="chartHead"><h1>${t('Importstatistik','Import statistics')}</h1>
 <select aria-label="${period}" id="tradeYear">${[2026,2025].map(y=>`<option value="${y}" ${year===y?'selected':''}>${time(y)}</option>`).join('')}</select></div>
 <div class="comparison"><div class="insight"><b>${t('Vareimport fra Rusland','Goods imports from Russia')}</b>
 <strong>${fmt(d.total[0]/1e9,3)} ${t('mia. kr.','bn DKK')}</strong>
 <p><b>${change(d.total[0],d.total[2])}</b> ${t('i forhold til samme periode i','compared with the same period in')} ${year-1}</p></div>
 <div class="plot"><div class="plotKey">${t('Pr. måned i mio. kr.','Monthly, million DKK')} <span>${year-1}</span><span>${year}</span></div>
 <div class="columns"><div class="scale"><span>${max/1e6}</span><span>${max/2e6}</span><span>0</span></div>
 ${months.map(k=>{const [now,,before]=d[k],text=month(k)+' · '+(year-1)+': '+inMillions(before)+' · '+year+': '+inMillions(now)+' '+unit
 return `<button aria-label="${text}" title="${text}" data-month="${k}"><i style="height:${before*100/max}%"></i><i style="height:${now*100/max}%"></i><span>${month(k)}</span></button>`}).join('')}</div></div></div>`
 $('tradeYear').onchange=e=>{year=+e.target.value;national()}
 document.querySelectorAll('[data-month]').forEach(button=>{
  const k=button.dataset.month,[now,,before]=d[k]
  button.onclick=()=>show(month(k)+' · '+unit,`<p>${year-1} · ${inMillions(before)}</p><p>${year} · ${inMillions(now)}</p><strong>${change(now,before)}</strong>`)
 })
 $('options').innerHTML=`<div class="filters tabs">${Object.entries(tabs).map(([v,l])=>`<button aria-pressed="${v===view}" data-action="view" data-value="${v}">${l}</button>`).join('')}</div>`
 const u=new URL(location.href)
 u.searchParams.set('year',year);u.searchParams.set('view',view);history.replaceState(null,'',u)
 if(view==='h'){
 headers=[t('Periode','Period'),t('Importværdi (DKK)','Import value (DKK)'),t('Vægt (kg)','Weight (kg)')]
 records=Object.keys(historyData).reverse()
 rows=records.map(y=>[time(y),...historyData[y]])
 $('options').innerHTML+='<p class="caption">'+t('Første hele måned efter 24. februar 2022 er marts. 2022 og 2026 dækker kun dele af året.','March is the first full month after 24 February 2022. Both 2022 and 2026 are partial years.')+'</p>'
 table(rows.map(([l,a,b])=>[l,fmt(a),fmt(b)]));return
 }
 headers=[tabs[view],t('Værdi (DKK)','Value (DKK)'),t('Vægt (kg)','Weight (kg)'),t('Andel','Share'),t('Ændring','Change')]
 records=Object.keys(d).filter(k=>k[0]===view)
 if(view==='m')records.sort().reverse()
 rows=records.map(k=>{
 const [a,b,c]=d[k],name=view==='m'?new Date(year,+k.slice(1)-1,1).toLocaleString(loc(),{month:'long'}):labels[k].split('|')[+en]
 return [name,a,b,a/d.total[0]*100,change(a,c)]
 })
 $('options').innerHTML+='<p class="caption">'+time(year)+' · '+fmt(d.total[0])+' DKK · '+fmt(d.total[1])+' kg · '+change(d.total[0],d.total[2])+' '+t('i forhold til samme periode året før. Andel af samlet importværdi.','versus the same period a year earlier. Shares use total import value.')+'</p>'
 table(rows.map(([name,a,b,s,c])=>[name,fmt(a),fmt(b),s<0.01?t('<0,01%','<0.01%'):fmt(s,2)+'%',c]))
}
function about(){
 show(t('Om Importtal','About Importtal'),`<p>${t('Importtal er en uafhængig oversigt over Danmarks vareimport fra Rusland. Vi samler tal fra Danmarks Statistik og Eurostat samt oplysninger fra virksomhedsrapporter og medier.','Importtal is an independent overview of Danish goods imports from Russia. We bring together Statistics Denmark and Eurostat figures, company reports and news coverage.')}</p>
 <strong>${t('Perioder og afgrænsning','Periods and coverage')}</strong>
 <p>${t('Varestatistikken dækker januar–oktober 2026. Havnestatistikken dækker januar–juni 2026 og viser, hvor godset blev lastet. Tallene overlapper og kan ikke lægges sammen.','Goods figures cover January–October 2026. Port figures cover January–June 2026 and identify where cargo was loaded. The figures overlap and cannot be added together.')}</p>
 <p>${t('Virksomhedsregistret er et udvalg baseret på kilder om 2025 og 2026. En omtale dokumenterer ikke i sig selv brud på sanktioner. Vi opdaterer oplysningerne manuelt.','The directory is a selection based on evidence from 2025 and 2026. Inclusion does not establish a sanctions violation. Updates are manual.')}</p>
 <strong>${t('Privatliv','Privacy')}</strong><p>${t('Søgninger, filtre og CSV-udtræk behandles i din browser. Med dit samtykke tæller Fjord brugen af funktioner uden søgetekst. Du kan ændre dit valg under Privatliv. Eksterne kilder har egne privatlivsvilkår.','Searches, filters and CSV exports run in your browser. With your permission, Fjord counts feature use without search text. Change your choice under Privacy. External sources have their own privacy policies.')}</p>`)
}
function show(title,html){
 $('modal').innerHTML=`<button class="close" aria-label="${t('Luk','Close')}" data-action="close">×</button><h2 id="dialogTitle">${title}</h2>${html}`
 $('modal').showModal();$('modal').scrollTop=0
}
const official='<a target="_blank" rel="noopener" href="https://www.statbank.dk/KN8MEST">Danmarks Statistik · KN8MEST</a>'
function detail(i){
 const e=records[i]
 if(page==='home'){
 show(rows[i][0],`<p>${time(2026)} · CN ${e.slice(1)}</p><strong>${fmt(stats[e][0])} DKK · ${fmt(stats[e][1])} kg</strong><p>${t('Andel af importværdien','Share of import value')} · ${fmt(rows[i][3],4)}%</p>${official}`);return
 }
 if(page==='trade'){
 const [a,b,c,d]=view==='h'?historyData[e]:(year===2026?stats:prev)[e]
 show(rows[i][0],`<p>${view==='h'?'':time(year)} ${['p','c'].includes(view)&&e!=='cXX'?' · CN '+e.slice(1):''}</p><strong>${fmt(a)} DKK · ${fmt(b)} kg</strong>${view==='h'?'':`<p>${t('Samme periode i','Same period in')} ${year-1}<br>${c==null?t('Ikke oplyst','Unavailable'):fmt(c)+' DKK · '+fmt(d)+' kg'}</p>`}${official}`);return
 }
}
function method(){
 if(page==='energy')return show(t('Energikilder og metode','Energy sources and methodology'),`<p>${fuelScope()}</p><p>${t('Grænsepassage måler varer, der krydser grænsen. Ejerskifte måler handel mellem danske og udenlandske ejere. Transit, skibsdrift og værftsservice indgår ikke som køb af brændstof i denne oversigt.','Border crossing tracks goods moving across the border. Change of ownership measures transactions between residents and non-residents. This overview treats transit, vessel management and yard services separately from fuel purchases.')}</p>${external(energyDataURL,'Danmarks Statistik · SITC2R4')}${external(gasUrl,'Eurostat · NRG_TI_GASM')}${external(oilUrl,'Eurostat · NRG_TI_OILM')}${external(partnerUrl,'Eurostat · '+t('Gas efter handelspartner','Gas by partner'))}${external(euRule,'EUR-Lex · 2025/1494')}${energyCases().map(r=>external(r[3],r[0]+' · Danwatch')).join('')}`)

 if(page==='ports'&&annual)return show('Danmarks Statistik · SKIB44','<p>'+annualNote()+'</p>'+external(annualSource,'SKIB44 (CSV)'))
 if(page==='ports')return show(t('Havnestatistik','Port statistics'),'<p>'+portNote()+'</p>'+external(euro,'Eurostat · MAR_GO_QM_DK'))
 if(page==='directory')return show(directory(),'<p>'+scopeNote()+'</p>'+profiles().map(r=>external(r[6],r[1]+' · '+r[7])).join(''))
 show(t('Kilder og metode','Sources and methodology'),`<p>${t('Vi viser varer fra Rusland, som krydsede Danmarks grænse. De nationale beløb kan ikke fordeles på virksomheder. Importtallene er grupperet efter udvalgte kapitler i EU’s kombinerede nomenklatur. Top 10 varer er rangeret efter værdi pr. ottecifret varekode.','We report goods from Russia crossing the Danish border. National values cannot be assigned to companies. Categories group selected chapters of the EU Combined Nomenclature. The top 10 products are ranked by value per eight-digit commodity code.')}</p>${official}<p>${scopeNote()}</p>`)
}
function exportRows(){
 if(page==='energy')return exportEnergy()
 if(page==='directory')return downloadProfiles()
 if(page==='ports'){
 if(annual)return saveCSV([[...headers,t('Kilde','Source'),t('Note','Note')],...rows.map(r=>[...r,annualSource,annualNote()])],'Importtal-SKIB44-'+annualYear+'.csv')
 const lines=[[t('Havn','Port'),t('Havnekode','Port code'),t('Godstype','Cargo'),t('Kvartal','Quarter'),t('Bruttovægt (ton)','Gross weight (tonnes)'),t('Lasteområde','Loading region'),t('Kilde','Source'),t('Note','Note')],...records.flatMap(r=>r.list.map(x=>[r.name,r.code,r.cargo,x[3],x[4],areaText(r.code,x[3]),euro+'&rep_mar='+r.code,portNote()]))]
 return saveCSV(lines,'Importtal-ports-'+year+'.csv')
 }
 const extra=[...(page==='home'?[]:['CN']),t('Periode','Period'),t('Kilde','Source')]
 const lines=[[...headers,...extra],...rows.map((r,i)=>{
 const e=records[i],v=[...r]
 if(view!=='h')v[3]=fmt(v[3],6)+'%'
 return [...v,...[...(page==='home'?[]:[/^[cp]\d/.test(e)?e.slice(1):'']),view==='h'?time(e):time(year),'https://www.statbank.dk/KN8MEST']]
 })]
 saveCSV(lines,'Importtal-'+page+'-'+(page==='home'?'top10-2026':view+'-'+(view==='h'?'2022-2026':year))+'.csv')
}
function saveCSV(lines,name){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob(['\ufeff'+lines.map(r=>r.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(t(';',','))).join('\r\n')],{type:'text/csv;charset=utf-8'}))
 a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
$('modal').onclick=e=>{if(e.target===$('modal'))$('modal').close()}
if(page==='energy'&&['supply','trading','shipping'].includes(params.get('tab')))energyTab=params.get('tab')
if(page==='trade'&&['c','p','m','h'].includes(params.get('view')))view=params.get('view')
if(page==='trade'&&params.get('year')==='2025')year=2025
render()

// Delegate only the known controls, without inline script or evaluation.
document.addEventListener('click', event=>{
 const button=event.target.closest('button[data-action]')
 if(!button)return
 const v=button.dataset.value
 switch(button.dataset.action){
  case 'about': return about()
  case 'method': return method()
  case 'export': return exportRows()
  case 'close': return $('modal').close()
  case 'language': return language(+v)
  case 'detail': return detail(+v)
  case 'annualDetail': return annualDetail(+v)
  case 'portDetail': return portDetail(+v)
  case 'quarterly': annual=false;return ports()
  case 'annual': annual=true;return ports()
  case 'portYear': year=+v;return ports()
  case 'annualYear': annualYear=+v;return ports()
  case 'fuelYear': fuelYear=+v;return energy()
  case 'view': view=v;return national()
  case 'energy': return switchEnergy(v)
  case 'resetAll': companyYear='';q=sector='';return render()
  case 'reset': q=sector='';return render()
 }
})
