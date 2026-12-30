# Complete strong nonzero-spectral-degree-six extension above order seven

30 December 2026. **Finite exact classification**, building on [Euclid's all-degree triangle cap](https://github.com/eliottcassidy2000/each-problem/commit/e1e36da8bbc069f776117b0644f2b1558d3562bc) and the [singular atom census](https://github.com/eliottcassidy2000/each-problem/commit/1b98b259d4634bab0e91b838273d7a460c66c62a). We do not rely on a guessed Perron-radius cutoff or claim a theorem about growing degree.

For a tournament matrix A, d is the number of nonzero eigenvalues with algebraic multiplicity, so χ_A(x)=x^(n−d)P(x), P monic integral with nonzero constant. Euclid's triangle cap gives c3≤d(d²−1)/24. Independently, if z_i=Re λ_i along the nonzero roots, then z_i≥−1/2, Σ z_i=0 and Σ(Im λ_i)²=Σ z_i² by tr(A²)=0. Hence

    3c3=tr A³≤Σ(z_i³+(3/2)z_i²)≤d(d²−1)/8

by convexity on [−1/2,∞) and the simplex extremum (one coordinate (d−1)/2, the others −1/2). For strong tournaments, sorted scores s_i have Σ_{i≤k}s_i≥binom(k,2)+1 for k<n. The extremal score vector (1,1,2,...,n−3,n−2,n−2) majorizes every strong score vector, and c3=binom(n,3)−Σbinom(s_i,2), proving c3≥n−2. Thus d≤6 implies n≤10, and for n≥8 the known degree-five cutoff means d exactly six.

## Score-sorted interval census avoids enumerating 2^45 boards

Use increasing score order, baseline orientation j→i for i<j. Call a backward edge the reverse i→j. Across cut after the first k vertices the number of such edges is exactly h_k=Σ_{i≤k}s_i−binom(k,2), i.e. the score surplus. Each is an interval crossing every cut between its endpoints. Process rows i in order, retaining the already incoming backward edges at i. The number of outgoing backward edges required at i (zero-indexed) is s_i−i+incoming_i. Try exactly that many future endpoints, decrementing each crossed cut by one, never allowing a negative budget. When leaving vertex i, its current cut must be zero (no future interval can cross it). This is a bijective enumeration of all tournaments with the specified sorted score vector: the row choices are literal, counts are exact, and any board with a non-strong SCC decomposition violates the strict sorted prefix inequality at a sink-component cut. Hence no extra connectivity heuristic is used.

Enumerate nondecreasing vectors 1≤s_i≤n−2 with correct total scores, strict prefix inequalities and c3≤8. There are 9,6,1 vectors at n=8,9,10 respectively. The row enumeration gives:

| n | score-sorted boards with c3≤8 | nonzero degree 6 boards | isomorphism classes degree 6 | self-converse |
|---:|---:|---:|---:|---:|
|8|1284|52|7|1|
|9|1248|32|4|0|
|10|256|0|0|0|

The complete degree distribution for these boards: n=8 degree6:52, 7:412, 8:820; n=9 degree6:32, 7:152, 8:268, 9:796; n=10 degree7:20, 8:20, 9:60, 10:156. In particular *the largest strong degree-six irreducible tournament has order nine*, not ten. The known enumeration at n≤7 is complementary.

The canonical mask below uses bit order (0,1),(0,2),...,(n−2,n−1) with bit 1 iff i→j. Labels are sorted scores; minimize over permutations inside equal-score blocks. Every class has aut=1. P(x) displayed by descending coefficients; all leading coefficients are (1,0,0).

|n|canonical mask|last four coefficients of P|H|self-converse|
|---:|---:|---|---:|---|
|8|67641346|−6,−6,−6,−1|51|no|
|8|71319554|−6,−6,−6,−1|51|no|
|8|17039364|−6,−7,−6,−2|49|yes|
|8|17825796|−7,−8,−9,−3|69|no|
|8|16777732|−7,−8,−9,−3|69|no|
|8|105398274|−8,−10,−11,−4|81|no|
|8|67633921|−8,−10,−11,−4|81|no|
|9|4299194370|−7,−8,−9,−3|85|no|
|9|18257805316|−7,−8,−9,−3|85|no|
|9|6509625346|−8,−10,−11,−4|105|no|
|9|17314088449|−8,−10,−11,−4|105|no|

For n=8,9 the six-root factor determines H at that fixed n in this restricted high-order bank. This is a finite negative test for new equal-spectrum unequal-H collisions **within these orders and degree six**, not a general assertion across all SCC compositions.

## Exact executable replay

All matrix powers used for Newton identities are integer counts; for n≤10 all entries and traces through order n, and the operations here, are exactly representable in JS Number. The bit masks are safe up to 45 bits (code accumulation by powers of 2, not 32-bit shifts; row masks below are at most 10 bits).

```js
function bin(n,k){return k===2?n*(n-1)/2:n*(n-1)*(n-2)/6}
function seqs(n){let out=[];function go(a,sum,sq){let i=a.length;if(i===n){if(sum===bin(n,2)&&bin(n,3)-sq<=8)out.push(a);return}
for(let v=a.at(-1)??1;v<=n-2;v++){let b=sum+v;if(i<n-1&&b<bin(i+1,2)+1)continue;if(b+(n-i-1)*v>bin(n,2)||b+(n-i-1)*(n-2)<bin(n,2))continue;go([...a,v],b,sq+bin(v,2))}}go([],0,0);return out}
function enumerate(s,fn){let n=s.length,incoming=Array(n).fill(0),rem=[],sum=0;
for(let i=0;i<n-1;i++){sum+=s[i];rem.push(sum-bin(i+1,2))}
let a=Array.from({length:n},(_,i)=>(1<<i)-1);
function row(i){if(i===n){if(rem.every(x=>x===0))fn(a.slice());return}
let d=s[i]-i+incoming[i];if(d<0||d>n-i-1)return;
function sel(j,k){if(k===0){if(i===n-1||rem[i]===0)row(i+1);return}
for(let t=j;t<=n-k;t++){
 if(rem.slice(i,t).some(x=>x===0))continue;
 for(let u=i;u<t;u++)rem[u]--;incoming[t]++;a[i]|=1<<t;a[t]&=~(1<<i);
 sel(t+1,k-1);a[i]&=~(1<<t);a[t]|=1<<i;incoming[t]--;for(let u=i;u<t;u++)rem[u]++;
}}sel(i+1,d)}row(0)}
function poly(a){let n=a.length,P=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+(i===j))),s=[];
for(let k=1;k<=n;k++){let Q=Array.from({length:n},()=>Array(n).fill(0));
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(a[j]>>i&1)for(let l=0;l<n;l++)Q[l][i]+=P[l][j];
 P=Q;s.push(P.reduce((v,r,i)=>v+r[i],0))}
let z=[1];for(let k=1;k<=n;k++){let x=0;for(let j=1;j<=k;j++)x+=z[k-j]*s[j-1];if(x%k)throw Error("Newton");z.push(-x/k)}
while(z.at(-1)===0)z.pop();return z}
function perms(a){return !a.length?[[]]:a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(p=>[x,...p]))}
function canon(a,s){let gs=[];for(let i=0;i<s.length;i++){if(!i||s[i]!==s[i-1])gs.push([]);gs.at(-1).push(i)}let P=[[]];for(let g of gs)P=P.flatMap(p=>perms(g).map(t=>[...p,...t]));
let best=Infinity,aut=0;for(let p of P){let c=0,m=1;
for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++){if(a[p[i]]>>p[j]&1)c+=m;m*=2}
if(c<best){best=c;aut=1}else if(c===best)aut++}return [best,aut]}
function H(a){let n=a.length,N=1<<n,D=Array.from({length:N},()=>Array(n).fill(0));for(let i=0;i<n;i++)D[1<<i][i]=1;
for(let S=1;S<N;S++)for(let i=0;i<n;i++)if(D[S][i])for(let j=0;j<n;j++)if((a[i]>>j&1)&&!(S>>j&1))D[S|1<<j][j]+=D[S][i];
return D[N-1].reduce((x,y)=>x+y,0)}
for(let n=8;n<=10;n++){let total=0,surv=0,classes=new Map;
for(let s of seqs(n))enumerate(s,a=>{total++;let p=poly(a);if(p.length-1>6)return;surv++;
let [mask,aut]=canon(a,s);
let b=Array.from({length:n},(_,i)=>{let x=0;for(let j=0;j<n;j++)if(i!==j&&(a[n-1-j]>>(n-1-i)&1))x|=1<<j;return x});
let blue=canon(b,s.map(x=>n-1-x).reverse())[0]===mask;
classes.set(mask,{p,H:H(a),aut,blue})});
let z=[total,surv,classes.size,[...classes.values()].filter(x=>x.blue).length];
if(JSON.stringify(z)!==JSON.stringify([[1284,52,7,1],[1248,32,4,0],[256,0,0,0]][n-8]))throw Error("census");
console.log(n,z,[...classes]);}
```

Archive lenses: [score-preserving staircase prefix cuts](https://github.com/eliottcassidy2000/each-problem/commit/aa942da975c863e06db10e51b6e30e4f78238be0) already suggest retaining literal cross-cut deficits; [archived principal self-converse paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c) supplies the named spine/converse distinction; [near-kill rank versus scalar count](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/famous-problem-residue-bridges.md) suggests why a spectral factor alone need not identify the physical core. This uses the strong tournament triangle lower bound to turn the fixed-degree rank constraint into a small cut enumeration. It does not prove Chan–Pak or determine arbitrary growing-degree cores.
