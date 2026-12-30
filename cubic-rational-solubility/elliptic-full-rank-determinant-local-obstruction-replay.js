// Exact standalone JS replay (node).
const mod=(x,p)=>((x%p)+p)%p;
let cases=0,checks=0;
for(let p=5;p<=211;p++){if(Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).some(x=>p%x===0))continue;
 let inv=new Array(p),cube=new Array(p).fill(0);
 for(let a=1;a<p;a++){for(let b=1;b<p;b++)if(a*b%p===1){inv[a]=b;break}cube[a*a*a%p]++}
 for(let r=1;r<p;r++){const seen=new Set();let aff=0;
 for(let t=1;t<p-1;t++)aff+=cube[mod(-r*inv[t]*inv[t+1],p)];
 for(let a=1;a<p;a++)seen.add(mod(a*a-r*inv[a],p));
 if(3*(p-seen.size)!==aff+3)throw Error('elliptic count');
 cases++;checks+=p-1}}
console.log({cases,checks});
const p=101;const iv=x=>{let a=1,b=mod(x,p),e=p-2;while(e){if(e&1)a=a*b%p;b=b*b%p;e>>=1}return a};
const mon=(n,d)=>n===1?[[d]]:Array.from({length:d+1},(_,i)=>mon(n-1,d-i).map(v=>[i,...v])).flat();
const terms=[[2,[3,0,0,0,0,0]],[300,[0,3,0,0,0,0]],[13750,[0,0,3,0,0,0]],[105,[1,1,0,1,0,0]],[-35,[0,0,0,3,0,0]],[900,[1,0,1,0,1,0]],[-300,[0,0,0,0,3,0]],[6375,[0,1,1,0,0,1]],[-2125,[0,0,0,0,0,3]],[150,[1,1,1,0,0,0]],[300,[0,0,0,1,1,1]],[-150,[1,0,0,0,0,2]],[-150,[0,1,0,0,2,0]],[-150,[0,0,1,2,0,0]]];
function rank(d,addX){let cols=mon(6,d),ix=new Map(cols.map((v,i)=>[v.join(),i])),basis=[];
let put=(r)=>{for(let j=0;j<r.length;j++){if(!r[j])continue;if(basis[j]){let q=r[j];for(let k=j;k<r.length;k++)r[k]=mod(r[k]-q*basis[j][k],p)}else{let q=iv(r[j]);for(let k=j;k<r.length;k++)r[k]=r[k]*q%p;basis[j]=r;return}}};
for(let i=0;i<6;i++)for(let m of mon(6,d-2)){let row=new Int32Array(cols.length);for(let [c,v] of terms){if(v[i]){let w=v.map((x,j)=>x+m[j]-(j===i?1:0));let k=ix.get(w.join());row[k]=mod(row[k]+c*v[i],p)}}put(row)}
if(addX){for(let m of mon(6,d-1)){let row=new Int32Array(cols.length);m[0]++;row[ix.get(m.join())]=1;put(row)}}return [basis.filter(Boolean).length,cols.length]}
const ranks=[2,3,4,5,6].map(d=>rank(d,false));
console.log({p,ranks,plusX:rank(4,true)});
