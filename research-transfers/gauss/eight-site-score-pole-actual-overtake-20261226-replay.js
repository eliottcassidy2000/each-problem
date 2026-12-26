// Exact witnesses and fixed-pole census for the accompanying note.
const n=8,m=6,L=6,U=7,A=new Uint8Array(n*n),edges=[];
for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)edges.push([i,j]);
function arc(i,j){A[i*n+j]=1;A[j*n+i]=0;}
function core(mask){for(let k=0;k<edges.length;k++){
  const [i,j]=edges[k]; if(mask>>k&1)arc(i,j); else arc(j,i);
}for(let i=0;i<m;i++){arc(i,L);arc(U,i);}}
const D=new Uint32Array((1<<n)*n);
function hp(){D.fill(0);for(let i=0;i<n;i++)D[(1<<i)*n+i]=1;
  for(let S=1;S<1<<n;S++)for(let i=0;i<n;i++){const q=D[S*n+i];if(q)
    for(let j=0;j<n;j++)if(!(S>>j&1)&&A[i*n+j])D[(S|1<<j)*n+j]+=q;}
  let h=0;for(let i=0;i<n;i++)h+=D[((1<<n)-1)*n+i];return h;
}
function score(){return Array.from({length:n},(_,i)=>A.slice(i*n,(i+1)*n).reduce((a,b)=>a+b,0)).sort().join("");}
const target="12334456";
core(24);arc(L,U);if(score()!==target||hp()!==319)throw Error("cyclic witness");
core(9);arc(U,L);arc(L,5);arc(1,U);if(score()!==target||hp()!==357)throw Error("opposite witness");
const bins=[{},{}];
function add(h,b){bins[b][h]=(bins[b][h]||0)+1;}
for(let mask=0;mask<1<<edges.length;mask++){core(mask);arc(L,U);
  const s=Array.from({length:m},(_,i)=>A.slice(i*n,i*n+m).reduce((a,b)=>a+b,1));
  const good=()=>[...s,1,6].sort().join("")===target;
  if(good())add(hp(),0);
  arc(U,L);for(let a=0;a<m;a++)for(let b=0;b<m;b++){
    s[a]--;s[b]++;if(good()){arc(L,a);arc(b,U);add(hp(),1);arc(a,L);arc(U,b);}s[a]++;s[b]--;
  }
}
const totals=bins.map(h=>Object.values(h).reduce((a,b)=>a+b,0));
if(totals.join()!=="8640,250560"||bins[0][319]!==1440||bins[0][389]!==720||bins[1][357]!==720)throw Error("census");
console.log(bins);
