function noteHTML(n,i){
  const why=(n.why||[]).map(p=>'<p class="why">'+fmt(p)+'</p>').join('');
  const facts=(n.body&&n.body.length)?'<h3>Key facts</h3><ul>'+n.body.map(x=>'<li>'+fmt(x)+'</li>').join('')+'</ul>':'';
  const cs=n.case?'<div class="callout"><b>At the clinic</b>'+fmt(n.case)+'</div>':'';
  const tr=n.trap?'<div class="callout trap"><b>Exam trap</b>'+fmt(n.trap)+'</div>':'';
  return '<details '+(i===0?'open':'')+'><summary>'+esc(n.h)+'</summary>'+why+facts+cs+tr+'</details>';
}
