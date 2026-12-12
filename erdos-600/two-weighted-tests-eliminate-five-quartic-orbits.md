# Two weighted moment tests eliminate five quartic orbits

**Restricted result.** In the arbitrary ternary 81-point cover model, [Cauchy's degree-eight and degree-seven pruning](https://github.com/eliottcassidy2000/math/blob/e341142345c693761a57b4d350cccf8ef8844938/research/erdos600_ternary_voltage_quartic_quadric_eight_cases_20261212.md) leaves seven nonzero top-degree orbits and the zero branch. Testing the next layer kills **five of the seven nonzero orbits**, leaving only two nonzero quartic representatives and the lower-degree branch. The elimination is witnessed by one difference of two weighted moments. This does not settle existence of an eligible chord in every ternary cover or Erdős #600.

## The two tests

In Cauchy's chart write a degree-four representative modulo gauge as a sum of quartic, cubic, quadratic, linear and constant chart representatives. Such a decomposition exists by successively representing each graded quotient of the voltage filtration. Because gauge adds the same return shift to every path and the first moment vanishes, every second moment q_w(x) is gauge-independent. If there is no eligible chord, every q_w(x) vanishes over F_3; in particular so does
    Δ = Σ_(x∈F_3^4) x_1² [q_(1,1,0,0)(x) − q_(0,0,1,0)(x)].
The labels in base-three order are 4 and 9. This depends on the quartic, cubic and quadratic chart coordinates only: any term involving a degree≤1 part has total degree at most seven after multiplication by x_1² and sums to zero over the four ternary axes. Every term quadratic only in the lower degree pieces also has this bound. Thus the quadratic layer enters Δ only in the quartic–quadratic product.

The table lists Δ after imposing all of Cauchy's degree-seven equations. In each row the coefficient of every monomial involving any remaining cubic or quadratic variable is exactly zero, so the table gives a constant in F_3.
```
top weight  orbit size  Δ
000000      1           0
000010      20          0
000011      40          2
010001      80          1
110002      40          1
001020      2           2
220102      2           1
221122      4           0
```
For the last three excluded branches 110002, 001020, 220102, this particular Δ is already constant before imposing the degree-seven equations. For 000011 and 010001 it becomes constant on their affine spaces of cubic lifts. Since reflection preserves the equations necessary for a trap, all orbit members of an excluded representative are excluded. The number of possible top classes drops from 189 to at most 25, counting zero. The two surviving nonzero rows are **possibilities at this test**, not witnesses to fully saturated covers.

As an independent check using all 300 weighted tests (the 30 unoriented nonsingular displacements times the 10 degree-two monomials), eliminating the quadratic layer gives, on the cubic affine lifts, residual quadratic ranks 20, 11, 7, 2, 7, 12, 12, 2 in this row order. A constant obstruction occurs exactly in the five excluded rows. In the three survivors the rank on the 28 quadratic coordinates is 0, 8 and 18 respectively. Linear and constant position terms first become visible in still lower tests. This is why the replay is a pruning and not a completed finite proof.

## Exact replay

The voltage-chart setup below follows the pinned Cauchy chart verbatim so that the six-digit codes can be compared directly. The new computation tests the cubic affine lift and the single weighted difference. It prints for each row the counts of nonzero quadratic coefficients, nonconstant cubic monomials, and the constant, both before and after imposing the degree-seven equations. For an off-diagonal entry the code tracks the coefficient before multiplying by two, which is invertible over F_3 and preserves its vanishing.
```js
const text = console.log;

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




const D4=setup(4),D3=setup(3),D2=setup(2);
const roots=["000000","000010","000011","010001","110002","001020","220102","221122"].map(v=>v.split("").map(Number));
const dot=(a,b)=>mod(a.reduce((s,x,i)=>s+x*b[i],0));
const bits=n=>Array.from({length:n},(_,i)=>1n<<BigInt(i));
const pack=(x,bit)=>{let a=0n,b=0n;for(let j=0;j<x.length;j++){let v=mod(x[j]);if(v===1)a|=bit[j];if(v===2)b|=bit[j];}return [a,b];};
const weights=V.filter(e=>degree(e)===2).map(e=>id.map(x=>evalM(V[x],e)));
function cubicSystem(v){
 const lin=makePivot(),n=D3.selected.length,bb=bits(n+1);
 for(let d=0;d<30;d++)for(let h=0;h<4;h++){
  const row=Array(n+1).fill(0);
  for(let x of id)if(V[x][h])for(let j=0;j<6;j++){
   const a=dot(v,D4.tables[d][x][j]), t=D3.tables[d][x][j], w=V[x][h];
   row[n]+=w*a*a;for(let i=0;i<n;i++)row[i]+=2*w*a*t[i];
  }lin.push(pack(row,bb));
 }if(lin.p.has(bb[n]))throw Error("inconsistent cubic");
 const free=id.slice(0,n).filter(j=>!lin.p.has(bb[j]));
 const K=free.length+1,C=Array.from({length:n+1},()=>Array(K).fill(0));for(let j=0;j<free.length;j++)C[free[j]][j]=1;C[n][K-1]=1;
 for(let i=n-1;i>=0;i--)if(lin.p.has(bb[i])){const [p,q]=lin.p.get(bb[i]);for(let j=i+1;j<=n;j++){const f=(p&bb[j])?2:(q&bb[j])?1:0;if(f)for(let h=0;h<K;h++)C[i][h]=(C[i][h]+f*C[j][h])%3;}}
 return {C,K,free};
}


const d4=Z.indexOf(4),d9=Z.indexOf(9), c=D3.selected.length,b=D2.selected.length,w=V.map(a=>a[0]**2);
const get=(v,apply)=>{const {C,K}=cubicSystem(v),n=apply?K:c+1;let low=Array(b).fill(0),mat=Array.from({length:n},()=>Array(n).fill(0));
for(const [d,s] of [[d4,1],[d9,2]])for(const x of id)if(w[x])for(let j=0;j<6;j++){
  const q=dot(v,D4.tables[d][x][j]),B=D3.tables[d][x][j],L=D2.tables[d][x][j];
  for(let i=0;i<b;i++)low[i]+=2*s*w[x]*q*L[i];
  const a=apply?C[0].map((_,i)=>mod(B.reduce((s,t,k)=>s+t*C[k][i],0)+(i===n-1?q:0))):B.concat([q]);
  for(let i=0;i<n;i++)for(let k=i;k<n;k++)mat[i][k]+=s*w[x]*a[i]*a[k];
}
return [low.map(mod).filter(Boolean).length,mat.flat().slice(0,-1).map(mod).filter(Boolean).length,mod(mat[n-1][n-1])];};
for(const v of roots)text([v.join(""),get(v,false),get(v,true)]);

```
