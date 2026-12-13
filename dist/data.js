let companyYear=''
const sectors={Metals:'Metaller',Seafood:'Fisk'}
function profiles(){
 const report='https://www.espersen.com/Files/Images/Espersen/Sustainability/Espersen_Sustainability_report_2025_.pdf#page=35'
 return [
 [2026,'NLMK DanSteel A/S','Frederiksværk','Metals',t('Stål','Steel'),
 t('I december 2026 omtalte Daily Northern med henvisning til DR fortsatte stålleverancer fra Rusland til Frederiksværk. Havnestatistikken viser ikke virksomhedens egne indkøb.','In December 2026 Daily Northern, citing DR, reported continued steel deliveries from Russia to Frederiksværk. Port figures do not establish the company’s purchases.'),newsSteel,'Daily Northern · 08.12.2026',''],
 [2025,'A. Espersen A/S','Kastrup','Seafood',t('Fisk','Fish'),
 t('Espersens rapport for 2025 nævner Rusland som hovedkilde i fangstområde FAO 61 på side 35. FiskerForum omtalte russiske leverandører i oktober 2025. Fangstområdet viser ikke, hvor fisken blev leveret.','Espersen’s 2025 report identifies Russia as the main source in fishing area FAO 61 on page 35. FiskerForum reported Russian suppliers in October 2025. The catch area does not establish where the fish was delivered.'),report,'Espersen · 2025',fishNews],
 [2025,'Jeka Fish A/S','Lemvig · CVR 76129010','Seafood',t('Fisk','Fish'),
 t('FiskerForum skrev i oktober 2025, at Jeka Fish fortsat handlede med russiske leverandører. Artiklen oplyser ikke, hvor mange leverancer der gik til Danmark.','In October 2025 FiskerForum reported that Jeka Fish continued to trade with Russian suppliers. The article does not specify how many shipments reached Denmark.'),fishNews,'FiskerForum · 01.10.2025','https://www.jekafish.com/'],
 [2025,'Kangamiut Group','Dronninglund · CVR 28842007','Seafood',t('Fisk','Fish'),
 t('FiskerForum beskrev i oktober 2025, at koncernen havde reduceret antallet af russiske leverandører. Artiklen identificerer ikke den enkelte importør i koncernen.','In October 2025 FiskerForum reported that the group had reduced its number of Russian suppliers. The article does not identify the individual importer within the group.'),fishNews,'FiskerForum · 01.10.2025','https://www.kangamiut.com/contact/']
 ].filter(r=>r[0]>=2025&&r[0]<=2026).sort((a,b)=>b[0]-a[0])
}
const scopeNote=()=>t('Kun virksomheder med oplysninger om handel eller indkøb i 2025 eller 2026 vises. Året angiver den seneste dokumentation. Oplysninger fra 2025 bekræfter ikke handel i 2026. Vi har ikke verificerede købsbeløb eller antal leverancer pr. virksomhed.','Only companies with evidence of trade or sourcing in 2025 or 2026 are shown. Each year marks the latest evidence. Reporting from 2025 does not confirm trade in 2026. Company purchase values and shipment counts remain unverified.')
function matchingProfiles(){
 return profiles().filter(([y,name,location,group,goods])=>(!companyYear||y===+companyYear)&&(!sector||sector===group)&&normalize([name,location,goods,group,sectors[group]].join(' ')).includes(normalize(q)))
}
function companies(){
 const cards=matchingProfiles()
 $('csv').disabled=!cards.length


 $('result').innerHTML=cards.length?`<p class="caption">${scopeNote()}</p><div class="recent">${cards.map(([y,name,place,group,goods,note,source,label,extra])=>`<article><div class="flex"><small>${goods}</small><strong>${y}</strong></div><h2>${name}</h2><span>${place}</span><p>${note}</p><div class="filters">${external(source,label)}${extra?external(extra,extra===fishNews?'FiskerForum · 01.10.2025':t('Virksomhed','Company')):`<a href="${url('ports')}">${t('Havnetal','Port data')}</a>`}</div></article>`).join('')}</div>`:`<p>${t('Ingen resultater.','No results.')} <button onclick="companyYear=q=sector='';render()">${t('Ryd filtre','Clear filters')}</button></p>`
 $('result').innerHTML+=`<p class="foot"><a href="${url('energy')}&tab=shipping">${t('Se også Fayard og Seapeak under skibsfart og service','See also Fayard and Seapeak under shipping and services')}</a></p>`
}
function downloadProfiles(){
 const headers=[t('Seneste år','Latest year'),t('Virksomhed','Company'),t('Sted','Location'),t('Branche','Sector'),t('Vare','Product'),t('Oplysninger','Evidence'),t('Kilde','Source'),t('Udgiver','Publisher'),t('Ekstra kilde','Additional source'),t('Afgrænsning','Scope')]
 saveCSV([headers,...matchingProfiles().map(([y,name,place,group,...rest])=>[y,name,place,t(sectors[group],group),...rest,scopeNote()])],'Importtal-companies-'+(companyYear||'2025-2026')+'.csv')
}
