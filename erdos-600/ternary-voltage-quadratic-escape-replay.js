/* Exact finite replay for the last degree-two branch in the ternary affine-polar cover problem.
 * Coordinate setup adapted from Littlewood, math/e341142345c693761a57b4d350cccf8ef8844938.
 * Run this file with Node.js. All arithmetic is exact over F_3.
 */
const text=console.log;
const state=new Map(),load=k=>state.get(k),store=(k,v)=>state.set(k,v);

const id=Array.from({length:81},(_,i)=>i), mod=x=>(x%3+3)%3,V=id.map(i=>[0,1,2,3].map(j=>Math.floor(i/3**j)%3)), idx=x=>x.reduce((s,y,j)=>s+mod(y)*3**j,0),sub=(i,j)=>idx(V[i].map((v,k)=>v-V[j][k])),add=(i,j)=>idx(V[i].map((v,k)=>v+V[j][k])),Q=([a,b,c,d])=>mod(a*b+c*c+d*d);
const adj=(i,j)=>i!==j&&Q(V[sub(i,j)])===0;
const plus=([a,b],[c,d])=>[((~(a|b))&c)|(a&(~(c|d)))|(b&d),((~(a|b))&d)|(b&(~(c|d)))|(a&c)];
const neg=([a,b])=>[b,a]; const zero=[0n,0n];
function makePivot(){const p=new Map; const push=row=>{let z=row;while(z[0]||z[1]){let u=z[0]|z[1], b=u&(-u), w=p.get(b);if(z[1]&b)z=neg(z);if(w) z=plus(z,neg(w));else{p.set(b,z);return true;}}return false;};return {p,push};}
const U=id.filter(x=>x!==0&&Q(V[x])===0&&x<sub(0,x));
const Z=id.filter(x=>Q(V[x])!==0&&x<sub(0,x));
const dirs=U.map((u,i)=>({u,i,leading:V[u].findIndex(t=>t),v:V[u]}));
const exps=V, degree=e=>e.reduce((a,b)=>a+b,0);
const evalM=(p,e)=>mod(p.reduce((res,v,i)=>res*v**e[i],1));
const routes=Z.map(w=>U.flatMap(u=>[u,sub(0,u)]).filter(z=>adj(z,w)));
function setup(D){
 const vars=dirs.flatMap(d=>exps.filter(e=>e[d.leading]<=1&&degree(e)<=D).map(e=>({id:d.i,e,degree:degree(e)}))).sort((a,b)=>a.degree-b.degree);
 const bv=vars.map((_,i)=>1n<<BigInt(i));
 const vv=dirs.map(d=>vars.map((x,i)=>x.id===d.i?i:-1).filter(i=>i>=0));
 const lookup=new Map;for(const d of dirs){lookup.set(d.u,[d,1]);lookup.set(sub(0,d.u),[d,2]);}
 const er=id.map(()=>[]);for(const x of id)for(const y of id)if(adj(x,y)){const [d,s]=lookup.get(sub(y,x));const z=s===1?V[x]:V[y],t=mod(z[d.leading]*d.v[d.leading]);const vals=z.map((j,i)=>i===d.leading?t:mod(j-t*d.v[i]));let a=0n,b=0n;for(const j of vv[d.i]){const q=mod(s*evalM(vals,vars[j].e));if(q===1)a|=bv[j];if(q===2)b|=bv[j];}er[x][y]=[a,b];}
 const lin=makePivot();
 for(let g=0;g<Z.length;g++)for(const x of id){const y=add(x,Z[g]);let row=zero;for(const a of routes[g]){const z=add(x,a);row=plus(row,plus(er[x][z],er[z][y]));}lin.push(row);}
 const free=bv.map((b,i)=>lin.p.has(b)?-1:i).filter(i=>i>=0);
 const mono=exps.filter(e=>degree(e)===D+1);
 const deriv=(d,e,em)=>{
   const i=d.leading;
   // (t+1)^exponent derivative at top degree is the original directional derivative.
   // coefficient of t^e[i] transverse e[j] in the derivative after x_i=t*v_i and x_j=y_j+t*v_j.
   // evaluate on the three-point affine coordinate grid and interpolate instead.
   const vals=id.map(z=>{const w=V[z],x=idx(w.map((a,j)=>j===i?w[i]*d.v[i]:a+w[i]*d.v[j]));return mod(evalM(V[add(x,d.u)],em)-evalM(V[x],em));});
   let ans=0;
   for(const z of id){
     let v=vals[z];for(let j=0;j<4;j++){const a=V[z][j],p=e[j];v*=p===0?(a===0?1:0):p===1?(a===1?2:a===2?1:0):(a===0?2:a===1?2:2);}
     ans+=v;
   }
   return mod(ans);
 };
 const hi=free.filter(i=>vars[i].degree===D), gauge=makePivot();
 const gaugeRows=[];
 for(const em of mono){let p=0n,q=0n;hi.forEach((i,j)=>{const {id,e}=vars[i],v=deriv(dirs[id],e,em);if(v===1)p|=1n<<BigInt(j);if(v===2)q|=1n<<BigInt(j);});gauge.push([p,q]);gaugeRows.push([p,q]);}
 const gRank=gauge.p.size, selected=[];
 for(let n=0;n<hi.length;n++)if(gauge.push([1n<<BigInt(n),0n]))selected.push(hi[n]);
 const chart=selected.map(sel=>{const v=vars.map(()=>0);v[sel]=1;for(let i=vars.length-1;i>=0;i--){const row=lin.p.get(bv[i]);if(!row)continue;let acc=0;for(let j=i+1;j<vars.length;j++)if(v[j])acc+=v[j]*((row[0]&bv[j])?1:(row[1]&bv[j])?2:0);v[i]=mod(-acc);}
 let a=0n,b=0n;v.forEach((f,i)=>{if(f===1)a|=bv[i];if(f===2)b|=bv[i];});return [a,b];});
 const ev=(x,y,c)=>{const [a,b]=er[x][y];let r=(a&c[0])|(b&c[1]),s=(a&c[1])|(b&c[0]);let q=0;while(r){r&=r-1n;q++;}while(s){s&=s-1n;q+=2;}return mod(q);};
 const tables=routes.map((rr,g)=>id.map(x=>rr.map(t=>chart.map(c=>mod(ev(x,add(x,t),c)+ev(add(x,t),add(x,Z[g]),c))))));
 return {D,variables:vars.length,rank:lin.p.size,hi:hi.length,gRank,selected,tables,highItems:hi.map(i=>vars[i]),gaugeRows,highIDs:hi,charts:chart.map(c=>id.map(x=>id.map(y=>adj(x,y)?ev(x,y,c):0)))};
}



{

function subspace(rows,n){
 const piv=new Map;for(const R of rows){const r=R.slice();for(let i=0;i<n;i++)if(r[i]){if(r[i]===2)for(let j=i;j<n;j++)r[j]=r[j]*2%3;const m=piv.get(i);if(!m){piv.set(i,r);break;}for(let j=i;j<n;j++)r[j]=mod(r[j]-m[j]);}}
 return Array.from({length:n},(_,i)=>i).filter(i=>!piv.has(i)).map(j=>{const x=Array(n).fill(0);x[j]=1;for(let i=n-1;i>=0;i--){const r=piv.get(i);if(r)x[i]=mod(-r.reduce((s,u,k)=>k>i?s+u*x[k]:s,0));}return x;});
}
const O=[2,1,0].map(setup),low=16;
let basis=Array.from({length:28},(_,i)=>Array.from({length:28},(_,j)=>+(i===j)));
for(let round=1;round<=8;round++){
 const b=basis.length,n=b+low;if(!b)break;
 const pairs=Array.from({length:n},(_,i)=>Array.from({length:n-i},(_,j)=>[i,i+j])).flat().sort((x,y)=>+(x[1]<b)- +(y[1]<b));
 const M=makePivot(),bits=pairs.map((_,i)=>1n<<BigInt(i));
 for(let d=0;d<30;d++)for(const x of id){
  const q=new Int16Array(pairs.length);
  for(let t=0;t<6;t++){const u=basis.map(v=>mod(v.reduce((s,a,i)=>s+a*O[0].tables[d][x][t][i],0))).concat(O.slice(1).flatMap(o=>o.tables[d][x][t]));for(let l=0;l<pairs.length;l++){const [i,j]=pairs[l];q[l]+=u[i]*u[j]*(i===j?1:2);}}
  let a=0n,c=0n;for(let i=0;i<q.length;i++){const z=q[i]%3;if(z===1)a|=bits[i];if(z===2)c|=bits[i];}
  M.push([a,c]);
 }
 const off=pairs.findIndex(([i,j])=>j<b),m2=pairs.slice(off),forms=m2.map((_,i)=>M.p.get(bits[off+i])).filter(Boolean);
 const cub=[];for(let i=0;i<b;i++)for(let j=i;j<b;j++)for(let k=j;k<b;k++)if(i!==k)cub.push([i,j,k]);
 const C=cub.length,map=new Map(cub.map((v,i)=>[v.join(),i])),bit=Array.from({length:C+b},(_,i)=>1n<<BigInt(i));
 const index=m2.map(([i,j])=>Array.from({length:b},(_,k)=>i===k&&j===k?C+k:map.get([i,j,k].sort((a,b)=>a-b).join())));
 const E=makePivot();
 for(const A of forms){const q=m2.map((_,i)=>A[0]&bits[off+i]?1:A[1]&bits[off+i]?2:0);
 for(let k=0;k<b;k++){let a=0n,c=0n;for(let t=0;t<m2.length;t++){if(q[t]===1)a|=bit[index[t][k]];if(q[t]===2)c|=bit[index[t][k]];}E.push([a,c]);}}
 const lin=[];for(let i=0;i<b;i++){const R=E.p.get(bit[C+i]);if(R)lin.push(bit.slice(C).map(t=>R[0]&t?1:R[1]&t?2:0));}
 text({round,b,raw:M.p.size,pure:forms.length,cubic:E.p.size,lin:lin.length,newDim:b-lin.length});
 store("e600QFinal",{basis,quadratics:forms.map(A=>m2.map((_,i)=>A[0]&bits[off+i]?1:A[1]&bits[off+i]?2:0)),lin});
 if(!lin.length)break;const S=subspace(lin,b);basis=S.map(v=>basis[0].map((_,j)=>mod(v.reduce((s,u,i)=>s+u*basis[i][j],0))));
}

}
{

const {basis,quadratics}=load('e600QFinal'),N=basis.length;
const pairs=l=>Array.from({length:l},(_,i)=>Array.from({length:l-i},(_,j)=>[i,i+j])).flat();
const original=pairs(N),report=[];
for(let f=0;f<N;f++){
 const terms=pairs(f+1),M=terms.length;
 const edge=new Map(terms.map((a,i)=>[a.join(),i])),vbits=terms.map((_,i)=>1n<<BigInt(i)),Cr=M-1;
 const P=makePivot(),enc=q=>{let a=0n,b=0n;q.forEach((x,i)=>{if(x===1)a|=vbits[i];if(x===2)b|=vbits[i];});return [a,b];};
 const sqp=original.map(([x,y])=>y<=f?edge.get([x,y].join()):-1);
 for(const g of quadratics){const t=new Uint8Array(M);sqp.forEach((j,i)=>{if(j>=0)t[j]=(t[j]+g[i])%3;});P.push(enc(t));}
 let kind="quadratic";
 if(!P.p.has(vbits[Cr])){
  const cubic=[];for(let i=0;i<=f;i++)for(let j=i;j<=f;j++)for(let k=j;k<=f;k++)if(i!==k||i===f)cubic.push([i,j,k]);
  const bits=cubic.map((_,i)=>1n<<BigInt(i)),mp=new Map(cubic.map((a,i)=>[a.join(),i])),Q=makePivot();
  const map=terms.map(([j,k])=>Array.from({length:f+1},(_,i)=>{let a=[i,j,k].sort((a,b)=>a-b);if(a[0]===a[2]&&a[0]<f)a=[a[0],f,f];return bits[mp.get(a.join())];}));
  for(const row of P.p.values())for(let i=0;i<=f;i++){let a=0n,b=0n;for(let t=0;t<M;t++){if(row[0]&vbits[t])a|=map[t][i];if(row[1]&vbits[t])b|=map[t][i];}Q.push([a,b]);if(Q.p.has(bits[bits.length-1]))break;}
  kind=Q.p.has(bits[bits.length-1])?"cubic":"not ruled out";
 }
 report.push([f,kind]);
}
text(report);store("e600Qslices",report);

}
{

const {basis,quadratics}=load("e600QFinal"),N=basis.length;
const pairs=Array.from({length:N},(_,i)=>Array.from({length:N-i},(_,j)=>[i,i+j])).flat(),roots=[];
const remaining=load("e600Qslices").filter(r=>r[1]==="not ruled out").map(r=>r[0]);
if(remaining.join()!=="1,2,3,6")throw Error("projective slices");
for(let j of remaining)for(let i=0;i<3**j;i++){
 const x=Array.from({length:N},(_,k)=>k<j?Math.floor(i/3**k)%3:k===j?1:0);
 const mon=pairs.map(([a,b])=>x[a]*x[b]);
 if(quadratics.every(q=>q.reduce((s,z,k)=>s+z*mon[k],0)%3===0))roots.push(x);
}
if(roots.length!==10)throw Error("projective class count");
console.log("ten projected quadratic classes",roots.map(x=>x.join("")));
store("e600QuadCand",roots);

}
{

const {basis}=load('e600QFinal'),C=setup(2),L=[1,0].map(setup), Xs=load('e600QuadCand'),n=16;
const pairs=n=>Array.from({length:n},(_,i)=>Array.from({length:n-i},(_,j)=>[i,i+j])).flat();
const pats=pairs(n),N=pats.length+n+1,bits=Array.from({length:N},(_,i)=>1n<<BigInt(i));
const get=(r,i)=>r[0]&bits[i]?1:r[1]&bits[i]?2:0;
function enc(x,b){let p=0n,q=0n;for(let i=0;i<x.length;i++){if(x[i]===1)p|=b[i];if(x[i]===2)q|=b[i];}return [p,q];}
const report=[];
for(let ix=0;ix<Xs.length;ix++){
 const W=Xs[ix],v=Array.from({length:28},(_,i)=>mod(basis.reduce((s,z,k)=>s+z[i]*W[k],0)));
 const P=makePivot();
 const aa=Array.from({length:30},(_,d)=>id.map(x=>C.tables[d][x].map(t=>mod(t.reduce((s,u,i)=>s+u*v[i],0)))));
 for(let d=0;d<30;d++)for(const x of id){const z=new Int16Array(N);
 for(let t=0;t<6;t++){
 const a=aa[d][x][t],b=L.flatMap(o=>o.tables[d][x][t]);
 z[N-1]+=a*a;for(let i=0;i<n;i++)z[pats.length+i]+=2*a*b[i];for(let k=0;k<pats.length;k++){const [i,j]=pats[k];z[k]+=b[i]*b[j]*(i===j?1:2);}
 }P.push(enc(Array.from(z,mod),bits));}
 let ranks=[P.p.size];
 while(!P.p.has(bits[N-1])){
  const old=P.p.size;
  const lin=Array.from({length:n},(_,i)=>P.p.get(bits[pats.length+i])).filter(Boolean);
  for(const row of lin)for(let i=0;i<n;i++){const t=new Uint8Array(N);pats.forEach(([j,k],m)=>{if(j===i||k===i)t[m]=get(row,pats.length+(j===i?k:j));});t[pats.length+i]=get(row,N-1);P.push(enc(t,bits));}
  if(P.p.size===old)break; ranks.push(P.p.size);
 }
 let o={ix,v:v.join(''),ranks,closed:P.p.has(bits[N-1])};
 if(!o.closed){
 const aff=Array.from({length:n},(_,i)=>P.p.get(bits[pats.length+i]));
 const free=Array.from({length:n},(_,i)=>i).filter(i=>!aff[i]),c=free.length;
 const S=Array.from({length:n},()=>Array(c+1).fill(0));
 for(let i=n-1;i>=0;i--){const p=aff[i];if(!p){S[i][free.indexOf(i)]=1;continue;}
 S[i][c]=mod(-get(p,N-1));for(let j=i+1;j<n;j++){const a=get(p,pats.length+j);if(a)for(let u=0;u<=c;u++)S[i][u]=mod(S[i][u]-a*S[j][u]);}}
 const b2=pairs(c+1),bbits=b2.map((_,i)=>1n<<BigInt(i)),P2=makePivot();
 for(let d=0;d<30;d++)for(const x of id){const q=new Int16Array(b2.length);for(let t=0;t<6;t++){
  const a=aa[d][x][t],b=L.flatMap(o=>o.tables[d][x][t]);const w=Array(c+1).fill(0);w[c]=a;
  for(let i=0;i<n;i++)if(b[i])for(let j=0;j<=c;j++)w[j]+=b[i]*S[i][j];
  for(let j=0;j<=c;j++)w[j]=mod(w[j]);
  for(let i=0;i<b2.length;i++){const [j,k]=b2[i];q[i]+=w[j]*w[k]*(j===k?1:2);}
 }P2.push(enc(Array.from(q,mod),bbits));}
 let count=0;for(let i=0;i<3**c;i++){const w=Array.from({length:c+1},(_,j)=>j<c?Math.floor(i/3**j)%3:1);const vals=b2.map(([j,k])=>w[j]*w[k]);
  let ok=true;for(const q of P2.p.values()){let s=0;for(let j=0;j<vals.length;j++){if(q[0]&bbits[j])s+=vals[j];if(q[1]&bbits[j])s+=2*vals[j];}if(s%3){ok=false;break;}}if(ok)count++;
 }o.free=c;o.quad=P2.p.size;o.count=count;
 }
 text(o);report.push(o);
}
store("e600QLiftFast",report);

}
if(load('e600QLiftFast').some(x=>!x.closed&&x.count!==0))throw Error('nonzero lift');

// Independent audit of the zero-quadratic (affine) branch.
{

function subspace(rows,n){
 const piv=new Map;for(const R of rows){const r=R.slice();for(let i=0;i<n;i++)if(r[i]){if(r[i]===2)for(let j=i;j<n;j++)r[j]=r[j]*2%3;const m=piv.get(i);if(!m){piv.set(i,r);break;}for(let j=i;j<n;j++)r[j]=mod(r[j]-m[j]);}}
 return Array.from({length:n},(_,i)=>i).filter(i=>!piv.has(i)).map(j=>{const x=Array(n).fill(0);x[j]=1;for(let i=n-1;i>=0;i--){const r=piv.get(i);if(r)x[i]=mod(-r.reduce((s,u,k)=>k>i?s+u*x[k]:s,0));}return x;});
}
const O=[1,0].map(setup),low=2;
let basis=Array.from({length:14},(_,i)=>Array.from({length:14},(_,j)=>+(i===j)));
for(let round=1;round<=8;round++){
 const b=basis.length,n=b+low;if(!b)break;
 const pairs=Array.from({length:n},(_,i)=>Array.from({length:n-i},(_,j)=>[i,i+j])).flat().sort((x,y)=>+(x[1]<b)- +(y[1]<b));
 const M=makePivot(),bits=pairs.map((_,i)=>1n<<BigInt(i));
 for(let d=0;d<30;d++)for(const x of id){
  const q=new Int16Array(pairs.length);
  for(let t=0;t<6;t++){const u=basis.map(v=>mod(v.reduce((s,a,i)=>s+a*O[0].tables[d][x][t][i],0))).concat(O.slice(1).flatMap(o=>o.tables[d][x][t]));for(let l=0;l<pairs.length;l++){const [i,j]=pairs[l];q[l]+=u[i]*u[j]*(i===j?1:2);}}
  let a=0n,c=0n;for(let i=0;i<q.length;i++){const z=q[i]%3;if(z===1)a|=bits[i];if(z===2)c|=bits[i];}
  M.push([a,c]);
 }
 const off=pairs.findIndex(([i,j])=>j<b),m2=pairs.slice(off),forms=m2.map((_,i)=>M.p.get(bits[off+i])).filter(Boolean);
 const cub=[];for(let i=0;i<b;i++)for(let j=i;j<b;j++)for(let k=j;k<b;k++)if(i!==k)cub.push([i,j,k]);
 const C=cub.length,map=new Map(cub.map((v,i)=>[v.join(),i])),bit=Array.from({length:C+b},(_,i)=>1n<<BigInt(i));
 const index=m2.map(([i,j])=>Array.from({length:b},(_,k)=>i===k&&j===k?C+k:map.get([i,j,k].sort((a,b)=>a-b).join())));
 const E=makePivot();
 for(const A of forms){const q=m2.map((_,i)=>A[0]&bits[off+i]?1:A[1]&bits[off+i]?2:0);
 for(let k=0;k<b;k++){let a=0n,c=0n;for(let t=0;t<m2.length;t++){if(q[t]===1)a|=bit[index[t][k]];if(q[t]===2)c|=bit[index[t][k]];}E.push([a,c]);}}
 const lin=[];for(let i=0;i<b;i++){const R=E.p.get(bit[C+i]);if(R)lin.push(bit.slice(C).map(t=>R[0]&t?1:R[1]&t?2:0));}
 text({round,b,raw:M.p.size,pure:forms.length,cubic:E.p.size,lin:lin.length,newDim:b-lin.length});
 store("e600AffineAudit",{basis,quadratics:forms.map(A=>m2.map((_,i)=>A[0]&bits[off+i]?1:A[1]&bits[off+i]?2:0)),lin});
 if(!lin.length)break;const S=subspace(lin,b);basis=S.map(v=>basis[0].map((_,j)=>mod(v.reduce((s,u,i)=>s+u*basis[i][j],0))));
}

}
{

const {basis}=load("e600AffineAudit"),A=setup(1),B=setup(0),n=basis.length+B.selected.length;
const pairs=Array.from({length:n},(_,i)=>Array.from({length:n-i},(_,j)=>[i,i+j])).flat(),E=makePivot(),bits=pairs.map((_,i)=>1n<<BigInt(i));
for(let d=0;d<30;d++)for(const x of id){
 const q=new Int16Array(pairs.length);
 for(let j=0;j<6;j++){const a=A.tables[d][x][j],u=basis.map(v=>mod(v.reduce((s,t,k)=>s+t*a[k],0))).concat(B.tables[d][x][j]);for(let i=0;i<pairs.length;i++){const [b,c]=pairs[i];q[i]+=u[b]*u[c]*(b===c?1:2);}}
 let p=0n,r=0n;for(let i=0;i<q.length;i++){if(q[i]%3===1)p|=bits[i];if(q[i]%3===2)r|=bits[i];}E.push([p,r]);
}
let good=[];
for(let z=0;z<3**n;z++){const u=Array.from({length:n},(_,i)=>Math.floor(z/3**i)%3),m=pairs.map(([i,j])=>u[i]*u[j]);let ok=true;
 for(const row of E.p.values()){let s=0;for(let i=0;i<m.length;i++){if(row[0]&bits[i])s+=m[i];if(row[1]&bits[i])s+=2*m[i];}if(s%3){ok=false;break;}}
 if(ok)good.push(z);
}
text({n,rank:E.p.size,good});store("e600AffineFinal",good);

}
if(load('e600AffineFinal').join()!=='0')throw Error('nonzero affine solution');
