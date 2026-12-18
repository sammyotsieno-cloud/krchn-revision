'use strict';
function mascot(mood,size){
  mood=mood||'happy';size=size||96;
  const eyes={
    happy:'<circle cx="45" cy="57" r="8" fill="#fff"/><circle cx="75" cy="57" r="8" fill="#fff"/><circle cx="47" cy="58" r="4" fill="#17323A"/><circle cx="77" cy="58" r="4" fill="#17323A"/><circle cx="48.5" cy="56.5" r="1.4" fill="#fff"/><circle cx="78.5" cy="56.5" r="1.4" fill="#fff"/>',
    cheer:'<path d="M37 60q8-11 16 0M67 60q8-11 16 0" stroke="#17323A" stroke-width="4.5" fill="none" stroke-linecap="round"/>',
    oops:'<circle cx="45" cy="58" r="8" fill="#fff"/><circle cx="75" cy="58" r="8" fill="#fff"/><circle cx="45" cy="60" r="4" fill="#17323A"/><circle cx="75" cy="60" r="4" fill="#17323A"/><path d="M36 46l16 4M84 46l-16 4" stroke="#17323A" stroke-width="3.5" stroke-linecap="round"/>',
    think:'<circle cx="45" cy="57" r="8" fill="#fff"/><circle cx="75" cy="57" r="8" fill="#fff"/><circle cx="48" cy="54" r="4" fill="#17323A"/><circle cx="78" cy="54" r="4" fill="#17323A"/><text x="92" y="30" font-size="24" font-weight="800" fill="#F5A524">?</text>'
  };
  const wings=mood==='cheer'
    ?'<path d="M26 68q-18-8-14-28q14 6 22 22z" fill="#0B7C8B"/><path d="M94 68q18-8 14-28q-14 6-22 22z" fill="#0B7C8B"/>'
    :'<path d="M24 72q-12 6-9 22q13-1 19-14z" fill="#0B7C8B"/><path d="M96 72q12 6 9 22q-13-1-19-14z" fill="#0B7C8B"/>';
  const mouth=mood==='oops'?'<path d="M53 85q7-6 14 0" stroke="#17323A" stroke-width="3" fill="none" stroke-linecap="round"/>':'';
  return '<svg class="mascot" width="'+size+'" height="'+size+'" viewBox="0 0 120 120" role="img" aria-label="Nuru the sunbird">'
    +'<path d="M48 104v8M72 104v8M43 112h10M67 112h10" stroke="#FF9F43" stroke-width="3.5" stroke-linecap="round"/>'
    +wings
    +'<ellipse cx="60" cy="72" rx="38" ry="34" fill="#13A3B5"/>'
    +'<ellipse cx="60" cy="84" rx="23" ry="19" fill="#FFE08A"/>'
    +eyes[mood]
    +'<path d="M53 67h14l-7 12z" fill="#FF9F43"/>'+mouth
    +'<path d="M33 42q27-32 54 0q-27 9-54 0z" fill="#fff" stroke="#CFE6EA" stroke-width="2"/>'
    +'<path d="M60 31c-3-5-10-2-7 3l7 6 7-6c3-5-4-8-7-3z" fill="#E5484D"/>'
    +'</svg>';
}
function scene(){
  return '<svg class="scene" viewBox="0 0 400 190" preserveAspectRatio="xMidYMax slice" aria-hidden="true">'
  +'<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9FE3EC"/><stop offset="1" stop-color="#EAF8FA"/></linearGradient></defs>'
  +'<rect width="400" height="190" fill="url(#sk)"/>'
  +'<circle cx="340" cy="44" r="40" fill="#FFD25E" opacity=".28"/><circle cx="340" cy="44" r="26" fill="#FFD25E"/>'
  +'<ellipse cx="80" cy="40" rx="32" ry="9" fill="#fff" opacity=".95"/><ellipse cx="106" cy="32" rx="20" ry="8" fill="#fff" opacity=".95"/>'
  +'<ellipse cx="250" cy="70" rx="24" ry="7" fill="#fff" opacity=".8"/>'
  +'<path d="M0 142q60-34 130-10t140-6q70-14 130 12v52H0z" fill="#A6E8C8"/>'
  +'<path d="M0 164q80-26 170-6t230-8v40H0z" fill="#76D4A8"/>'
  +'<g fill="#fff" opacity=".9"><path d="M30 118h8v-8h6v8h8v6h-8v8h-6v-8h-8z"/><path d="M200 126h6v-6h4v6h6v4h-6v6h-4v-6h-6z"/></g>'
  +'</svg>';
}
function flame(s){s=s||22;return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-4 3-7 1 1 1 2 2 3 1-2 1-5 1-8z" fill="#FF8A1F"/><path d="M12 22a3.5 3.5 0 0 1-3.5-3.5c0-2 2-3 3.5-5 1.5 2 3.5 3 3.5 5A3.5 3.5 0 0 1 12 22z" fill="#FFD25E"/></svg>'}
function bolt(s){s=s||26;return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2 4 14h6l-1 8 9-12h-6z" fill="#17323A"/></svg>'}
function puzzle(s){s=s||26;return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4" width="11" height="11" rx="3" fill="#fff"/><rect x="11" y="9" width="11" height="11" rx="3" fill="#FFC83D"/></svg>'}
function star(s,f){s=s||20;return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 3 6.5 7 .8-5.2 4.8 1.4 7L12 17.600 5.800 21.100l1.400-7L2 9.300l7-.8z" fill="'+(f||'#FFC83D')+'"/></svg>'}
function badgeSVG(i,locked){
  const cs=['#FFC83D','#0F8FA0','#E8508F','#7C5CFF','#2FB170','#F97316','#3B82F6','#E5484D','#0E9F8E','#F5A524'];
  const c=locked?'#CBD8DB':cs[i%cs.length];
  return '<svg width="52" height="52" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="25" fill="'+c+'"/><circle cx="26" cy="26" r="19" fill="none" stroke="rgba(255,255,255,.6)" stroke-width="2" stroke-dasharray="3 4"/>'
   +(locked?'<rect x="18" y="24" width="16" height="12" rx="3" fill="#fff"/><path d="M21 24v-4a5 5 0 0 1 10 0v4" stroke="#fff" stroke-width="3" fill="none"/>'
            :'<path d="m26 12 4.500 9.500 10.500 1.200-7.800 7.200 2.100 10.400L26 35 16.700 41.300l2.100-10.400L11 23.700l10.500-1.200z" fill="#fff"/>')
   +'</svg>';
}
function icon(id,size){
  size=size||44;const c=col(id);
  let a=[];for(let d=0;d<360;d+=45){const r=d*Math.PI/180;a.push('<line x1="24" y1="24" x2="'+(24+14*Math.cos(r)).toFixed(1)+'" y2="'+(24+14*Math.sin(r)).toFixed(1)+'" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>')}
  const heart='<path d="M24 38 11 25a7.500 7.500 0 0 1 13-8 7.500 7.500 0 0 1 13 8z" fill="#fff"/>';
  const g={
    imm:'<g transform="rotate(-45 24 24)"><rect x="13" y="19" width="19" height="10" rx="2.500" fill="#fff"/><rect x="32" y="22.500" width="6" height="3" fill="#fff"/><rect x="38" y="23" width="6" height="2" fill="#fff"/><rect x="8" y="21" width="3" height="6" rx="1" fill="#fff"/><rect x="21" y="15" width="3" height="18" rx="1" fill="#fff"/></g>',
    anc:'<circle cx="24" cy="25" r="14" fill="#fff"/><circle cx="24" cy="26" r="6.500" fill="'+c+'"/><circle cx="24" cy="26" r="2.500" fill="#fff"/>',
    pnc:'<rect x="18" y="20" width="12" height="20" rx="3.500" fill="#fff"/><rect x="21" y="14" width="6" height="6" rx="2" fill="#fff"/><path d="M22 14q2-6 4 0z" fill="#fff"/><path d="M18 27h12M18 32h12" stroke="'+c+'" stroke-width="2"/>',
    child:'<rect x="9" y="26" width="13" height="13" rx="2.500" fill="#fff"/><rect x="26" y="26" width="13" height="13" rx="2.500" fill="#fff"/><rect x="17.500" y="11" width="13" height="13" rx="2.500" fill="#fff" transform="rotate(-8 24 17)"/>',
    inf:a.join('')+'<circle cx="24" cy="24" r="9.500" fill="#fff"/><circle cx="21" cy="23" r="1.700" fill="'+c+'"/><circle cx="27" cy="23" r="1.700" fill="'+c+'"/><path d="M21 27q3 2.500 6 0" stroke="'+c+'" stroke-width="1.600" fill="none" stroke-linecap="round"/>',
    rh:'<rect x="10" y="13" width="28" height="26" rx="4.500" fill="#fff"/><path d="M10 18q0-5 5-5h18q5 0 5 5v2H10z" fill="rgba(0,0,0,.2)"/><circle cx="24" cy="30" r="5" fill="'+c+'"/>',
    epi:'<rect x="10" y="27" width="7" height="12" rx="2" fill="#fff"/><rect x="20.500" y="19" width="7" height="20" rx="2" fill="#fff"/><rect x="31" y="11" width="7" height="28" rx="2" fill="#fff"/>',
    phc:'<path d="M7 25 24 9l17 16v14H7z" fill="#fff"/><path d="M24 24v10M19 29h10" stroke="'+c+'" stroke-width="3.500" stroke-linecap="round"/>',
    env:'<path d="M24 8q13 15 13 24a13 13 0 0 1-26 0q0-9 13-24z" fill="#fff"/>',
    ncd:heart,
    ment:'<circle cx="18" cy="22" r="8" fill="#fff"/><circle cx="30" cy="22" r="8" fill="#fff"/><rect x="20" y="28" width="8" height="10" rx="3" fill="#fff"/>',
    nut:'<path d="M24 16c-8-5-15 1-12 11 2 8 8 12 12 9 4 3 10-1 12-9 3-10-4-16-12-11z" fill="#fff"/><path d="M24 15c0-4 2-7 6-8" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>',
    soc:'<circle cx="17" cy="18" r="5" fill="#fff"/><circle cx="31" cy="18" r="5" fill="#fff"/><path d="M8 38c0-8 4-11 9-11s9 3 9 11zM22 38c0-8 4-11 9-11s9 3 9 11z" fill="#fff"/>',
    res:'<circle cx="21" cy="21" r="9" fill="none" stroke="#fff" stroke-width="4"/><path d="M28 28l10 10" stroke="#fff" stroke-width="5" stroke-linecap="round"/>',
    law:'<path d="M24 9v30M14 39h20M24 14H12M24 14h12" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M8 26l4-12 4 12a4.500 4.500 0 0 1-8 0zM32 26l4-12 4 12a4.500 4.500 0 0 1-8 0z" fill="#fff"/>',
    theatre:'<circle cx="24" cy="16" r="9" fill="#fff"/><path d="M24 25v9M15 41h18M24 34l-9 7" stroke="#fff" stroke-width="3.5" stroke-linecap="round" fill="none"/>',
    icu:'<path d="M6 26h10l4-11 6 21 5-15 3 5h8" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    medsurg:'<rect x="8" y="26" width="32" height="8" rx="2" fill="#fff"/><path d="M8 20v18M40 30v8" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/><circle cx="17" cy="20" r="4.5" fill="#fff"/>',
    gyn:'<circle cx="24" cy="18" r="9" fill="none" stroke="#fff" stroke-width="4"/><path d="M24 27v15M17 35h14" stroke="#fff" stroke-width="4" stroke-linecap="round"/>',
    couns:'<path d="M10 11h28a3 3 0 0 1 3 3v15a3 3 0 0 1-3 3H26l-8 7v-7h-8a3 3 0 0 1-3-3V14a3 3 0 0 1 3-3z" fill="#fff"/>',
    chn:'<path d="M24 8 6 24h5v16h26V24h5z" fill="#fff"/><rect x="20" y="28" width="8" height="12" fill="#15803D"/>',
    hbc:'<path d="M24 8 6 24h5v16h26V24h5z" fill="#fff"/><path d="M24 25v10M19 30h10" stroke="#9A3412" stroke-width="3.5" stroke-linecap="round"/>',
    tl:'<rect x="8" y="9" width="32" height="22" rx="3" fill="#fff"/><path d="M14 17h20M14 24h12" stroke="#4338CA" stroke-width="3" stroke-linecap="round"/><path d="M16 39h16" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>',
    mgt:'<rect x="12" y="11" width="24" height="29" rx="4" fill="#fff"/><rect x="18" y="8" width="12" height="7" rx="3" fill="rgba(0,0,0,.25)"/><path d="M17 23h14M17 29h14M17 35h8" stroke="'+c+'" stroke-width="2.500" stroke-linecap="round"/>'
  };
  return '<svg class="ticon" width="'+size+'" height="'+size+'" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="24" fill="'+c+'"/>'+(g[id]||heart)+'</svg>';
}
