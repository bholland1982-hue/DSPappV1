const sections=[...document.querySelectorAll('.section')];
document.querySelectorAll('.nav').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.nav').forEach(b=>b.classList.remove('active'));btn.classList.add('active');sections.forEach(s=>s.classList.remove('active'));document.getElementById(btn.dataset.section).classList.add('active');}));
function num(id){return Number(String(document.getElementById(id)?.value||'0').replace(/[^0-9.-]/g,''))||0}
function money(n){return n.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0})}
function pct(n){return isFinite(n)?(n*100).toFixed(1)+'%':'—'}
function calc(){const rev=num('monthlyRevenue'), flower=num('flowerCost'), field=num('fieldLabor'), office=num('officePayroll'), misc=num('miscCosts'); const labor=field+office, overhead=misc; document.getElementById('flowerPct').textContent=pct(flower/rev); document.getElementById('laborPct').textContent=pct(labor/rev); document.getElementById('overheadPct').textContent=pct(overhead/rev); document.getElementById('netProfit').textContent=money(rev-flower-labor-overhead);}
document.querySelectorAll('.metric').forEach(i=>i.addEventListener('input',calc));calc();
function addRow(tableId){const table=document.getElementById(tableId); const cells=table.tHead.rows[0].cells.length; const row=table.tBodies[0].insertRow(); for(let i=0;i<cells;i++){const c=row.insertCell(); c.contentEditable='true'; c.textContent='';}}
document.getElementById('saveBtn').addEventListener('click',()=>{localStorage.setItem('dspCommandSnapshot',document.body.innerHTML); alert('Snapshot saved in this browser.');});
