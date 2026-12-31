# Two-sided growth bracket for all-expanding physical Collatz inverse trees

Independently replayed the [13/25 upper certificate](https://app.slack.com/archives/C0CR5PHT4LR/p1798691652115139); this adds a complementary 477/1000 LOWER exponent on the same marked residue table. In particular every odd 3-unit root u>=5, regardless of eventual basin, has all-expanding odd-unit descendant count N_u(X) satisfying
```
c (X/u)^.477 <= N_u(X) <= C (X/u)^.52  (X/u sufficiently large)
```
with absolute positive constants. Only inverse exponents k>=2 are included. The lower certificate uses 2<=k<=60; the upper covers all lengths. This does not characterize the full inverse tree, nor the debt-36 tree, nor show convergence.

The physical successors are x=(2^k y−1)/3, fertile when integral and a 3-unit. Every such step strictly increases from y>=5. For a path let D=product(2^k/3). The exact affine correction gives x/D=u−(1/3)sum_i D_i^−1, with D_i>= (4/3)^i; hence (u−1)D<=x<=uD. Distinct paths have distinct physical endpoints: the odd forward map is deterministic, and any collision of unequal depths would return to the root, impossible in this strictly growing inverse tree.

## Exact joint replay

Use M=3^7, N=3M, P=10^9, Q=10^12. Every row keeps its actual one of three lifts mod N. For upper exponent 13/25, weights are rounded upward, maximum over lifts, plus an infinite tail of 1670 P. For lower exponent 477/1000, round downward and take minimum over lifts; discard all exponents beyond 60. The same iteration with floor/ceiling as appropriate gives two independent positive lattice potentials. The exact outputs:
```
direction exponent  min V      max V       checksum   scaled extremal ratio
upper     13/25      76842934   1000000000  197330886  ceil  998977747
lower     477/1000   122693572  1000000000  126109122  floor 1000220785
```
Ratio scale is 10^9. Thus the upper row ratio is <.999 and the lower is >1.00022. Each checks 4,374 marked physical lift rows. Candidate construction and the final comparison are BigInt; no spectral estimates assumed.

```js
const M=3**7,N=3*M,Q=10n**12n,P=10n**9n,K=60,units=Array.from({length:M},(_,i)=>i).filter(x=>x%3),ix=new Int32Array(M).fill(-1);
units.forEach((v,i)=>ix[v]=i);
const edges=units.map(y=>Array.from({length:3},(_,j)=>{
 let out=[],p=4;
 for(let k=2;k<=K;k++,p=p*2%N){
  let t=p*(y+j*M)-1;
  if(t%3===0&&t%9!==0)out.push([k,ix[t/3%M]]);
 }return out;
}));
function cert(a,b,upper,expected){
 const W=[0n,0n];
 for(let k=2;k<=61;k++){
  let lo=0n,hi=Q,target=3n**a*Q**b,pow=2n**(a*BigInt(k));
  while(lo<hi){
   let m=upper?(lo+hi)/2n:(lo+hi+1n)/2n;
   if(upper){
    if(m**b*pow>=target)hi=m;else lo=m+1n;
   }else{
    if(m**b*pow<=target)lo=m;else hi=m-1n;
   }
  }W.push(lo);
 }
 let T=upper?(10n*W[61]+2n)/3n:0n;
 if(upper&& (T!==1670n||!(2n**13n*7n**25n>10n**25n)))throw Error("tail");
 const rows=V=>edges.map(es=>{
  let m=null;
  for(let r of es){
   let sum=T*P;
   for(let [k,x] of r)sum+=W[k]*V[x];
   if(m===null||(upper?sum>m:sum<m))m=sum;
  }return m;
 });
 let V=units.map(()=>P);
 for(let j=0;j<120;j++){
  let A=rows(V),mx=A.reduce((m,x)=>x>m?x:m,0n);
  V=A.map(x=>upper?(P*x+mx-1n)/mx:P*x/mx);
 }
 let A=rows(V),rat=A.reduce((m,x,i)=>{
  let a=upper?(P*x+Q*V[i]-1n)/(Q*V[i]):P*x/(Q*V[i]);
  return m===null||(upper?a>m:a<m)?a:m;
 },null);
 let rec=[V.reduce((m,x)=>x<m?x:m,P),V.reduce((s,x,i)=>(s+BigInt(i+1)*x)%1000000007n,0n),rat];
 if(rec.some((x,i)=>x!==expected[i]))throw Error(rec.join(","));
 return rec;
}
cert(13n,25n,true,[76842934n,197330886n,998977747n]);
cert(477n,1000n,false,[122693572n,126109122n,1000220785n]);
```
The tail comparison (7/10)^25>2^−13 yields the displayed 10/3 geometric factor; we overcount forbidden exponents in the tail, so the upper is safe.

## From pressure to physical count

With upper potential V, summing V(child)D^−s over depth r is at most .999^r V(root). Sum all r (including 0), restrict x<=X, and use D<=X/(u−1) to get at most (1/.001)(max V/min V)(X/(u−1))^.52 distinct vertices. This is a convergent total depth budget, not just one level.

With the lower potential use finite-rail probability on each set of children proportional to (3/2^k)^s V(child). The lower row inequality implies P(path)<= (max V/min V) D^−s <= (max V/min V)(x/u)^−s. Every infinite ray strictly grows; stop at first x>=Ru. Every stopped x is <(2^60/3)Ru. The stopped cylinders partition mass one and are injective as integers; therefore there are >=(min V/max V)R^.477 actual distinct starts in that shell. Choose R=3X/(2^60 u) to get the stated lower bound for large X/u. The constant is small because the lower proof retained exponents up to 60; it is uniform and does not require prior basin membership.

The [raw-clock finite-range all-miss bound](https://github.com/eliottcassidy2000/each-problem/commit/504ff73c0dea3b427fa1fea49e84cb39f1c9c48a) instead describes a selected forward policy. Neither statement implies that independently chosen inverse branches are reached by forward orbits. The connection is exact marked-row accounting, not a common random-orbit assumption.
