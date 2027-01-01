# S22 transfer 2344: exact odd/even cycle Walsh shells with a Hamilton spine

Sources read: [KPS S22](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1183-from-kind-pasteur-2026-06-20-kps-s22-tournaments-are-quant.md), [THM-560](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-560-ocf-degree-ladder-magic-onset.md), [HYP-2707](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/hypotheses/HYP-2707-tournament-clifford-magic-hierarchy.md), [actual computation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/conn_clifford-magic_kps-Sx-wf.py). The source proves the degree upper bound by reversal but establishes equality only by a finite transform. We supply the general witness and entire top-layer support, including the even side, with an exact run-count enumerator. This is a real normalized Walsh calculation; the source's uncentered Boolean Möbius coefficient squares are not the same as orthogonal Fourier energy. Neither the full integer c3 distribution nor generic quantum computation complexity follows from the binary phase rank.

## 1. Arbitrary fixed arcs, exact top shells

Let G be the undirected graph of unpinned pairs (all others have any fixed directions). Give each free edge a fair spin x_e in {−1,1} relative to a fixed reference direction; write c_r(x) for the number of simple directed r-cycles counted up to cyclic shift. Normalize Walsh coefficients by the average over all free spins.

For odd r>=3:
- c_r has degree at most r−1.
- Its degree-(r−1) Walsh support is **exactly the edge sets of undirected simple r-vertex paths in G**.
- Every such coefficient has absolute magnitude 2^(1−r). In particular equality in the degree bound holds iff G has a simple r-vertex path.

For even r>=4:
- Its degree-r Walsh support is exactly the undirected r-cycles of G, each coefficient magnitude 2^(1−r).
- Its degree-(r−1) support is precisely the undirected r-vertex free paths whose closing pair is PINNED (not in G), also each coefficient magnitude 2^(1−r).
- If G has a free r-cycle, degree is r. If not, but a free path with fixed closure exists, degree is r−1. Otherwise it is lower.

Proof. Each compatible oriented cycle contributes a product of factors (1+epsilon_e x_e)/2 over its free arcs, with epsilon_e=±1, times 0 or 1 for fixed arcs. If a cycle is all-free, the reversed orientation replaces every epsilon by −epsilon. Thus their contributions cancel at odd degree and double at even degree on that same cyclic support. A degree-r monomial requires the whole undirected cycle (and its two orientations). A monomial on r−1 edges requires a path with r distinct vertices, which has a UNIQUE closing pair; hence no other underlying cycle can contribute to it. If closure is free, both orientations contribute and the degree-(r−1) coefficient doubles for odd r or vanishes for even r. If closure is pinned, exactly one directed orientation survives and its coefficient has magnitude 2^(-(r−1)), identical to the doubled coefficient. This settles necessity, sufficiency and magnitudes. Below these shells different cycle completions can share a support; the theorem makes no lower-shell independence claim.

As a consequence the squared L2 energy of the odd top shell is P_r(G)·4^(1−r), where P_r is the number of undirected r-vertex paths. For even r the last two energies are respectively C_{r,0}·4^(1−r) and C_{r,1}·4^(1−r), where C_{r,j} counts undirected r-cycles having exactly j pinned pairs. The second correspondence follows by deleting the unique pinned pair from a one-pinned cycle.

## 2. Descending Hamilton spine: the all-order ladder

With the source's spine n→n−1→...→1 pinned, G is the complement of the n-vertex path. For n≥5 a free Hamilton path is 1,3,5,...,largest odd,2,4,6,...,largest even. The only junction between parity classes has gap at least 3. At n=4 use 3,1,4,2. Prefixes furnish all free r-vertex paths. Hence the source's degree equality is proved uniformly for odd 3<=r<=n, n>=4. At n=3 the unique free chord gives c3 degree 1, a necessary small-order exception.

For even r>=6, the same odd-then-even order on vertices 1,...,r closes with a free pair (r,1); for r=4,n>=5 use cycle 1,4,2,5. Thus c_r has degree r for every even r<=n with n>=5. At n=r=4 the free Hamilton path closes across a pinned pair, so the degree is 3. This is an exact odd/even contrast, not a statement of extremal cycle counts.

## 3. Explicit top-shell enumerators by the physical forbidden spine

Let f≥1 be a number of selected forbidden spine edges, c the number of runs of those edges along the spine. They use exactly f+c vertices, and the number of such selections is
A(n,f,c)=binom(f−1,c−1) binom(n−f,c).
This is the stars-and-bars count of positive run lengths and positive internal gaps, with freely sized two boundary gaps.

For each selection contained in an ordered r-vertex path, choose the remaining r−f−c vertices in binom(n−f−c,r−f−c) ways, contract each run to one block, orient each of the c blocks in two ways, and arrange the r−f entities. Inclusion-exclusion on the forbidden spine edges therefore gives
2 P_r(G) = binom(n,r) r! + sum_{1<=f<r, 1<=c<=min(f,r−f)} (−1)^f A(n,f,c) binom(n−f−c,r−f−c) (r−f)! 2^c.
Divide by two since reversing the path is the only orientation identification.

For cycles replace the linear permutation factorial by the cyclic one:
B_f = sum_c A(n,f,c) binom(n−f−c,r−f−c) (r−f−1)! 2^c, with B_0=binom(n,r)(r−1)!.
Then 2 C_{r,0} = sum_f (−1)^f B_f and 2 C_{r,1} = sum_{f>=1} (−1)^(f−1) f B_f. The second identity weights a cycle containing t pinned edges by sum_{f=1..t} (−1)^(f−1) f binom(t,f), equal to 1 exactly when t=1 and 0 otherwise. The contracted circular ordering also works with one or two blocks: the expanded directed cycle has r>=3 distinct vertices and closes uniquely. All formulas use polynomially many binomial/factorial evaluations, not a tournament-state enumeration.

For example the free Hamilton-path counts P_n at n=3,...,14 are 0,1,7,45,323,2621,23811,239653,2648395,31889517,415641779,5830753109. For odd n≥5, these P_n are exactly the number of top cycle-count Walsh modes.

## 4. Direct Hamilton path degree (no OCF extrapolation)

The source also conjectures/finite-checks H's degree. A directed Hamilton path and its reversal have opposite free-edge leading signs at odd degree if all its required edges are free. Consequently H has degree at most n−1 at odd n and n−2 at even n (the only possible forbidden top n−1 at even n is all-free). For odd n≥5 take any free Hamilton path P; its edge monomial has exactly the two ordered Hamilton paths P and its reverse, coefficient magnitude 2^(2−n). For even n≥4 take a free path P with n−1 vertices. There are four ordered Hamilton paths containing its edges, obtained by prepending/appending the last vertex to either orientation of P. For each endpoint, the two directions of the connecting pair have total constant coefficient 1 (even if pinned); P has n−2 even many free edges, so its spin-product sign is preserved by reversal. The two endpoint contributions add, magnitude 2^(3−n). Thus H has exactly n−1 degree for odd n≥5, exactly n−2 for even n≥4. At n=3 it has degree1. This is an all-order degree theorem, not an efficiency lower bound or a Hamilton extremum.

## 5. Checks

Independent analytical audit confirmed the cycle support, all-order witnesses and path inclusion-exclusion. Primary literal Walsh replay on 109 pinned/unpinned cases n=3..7 checked 59,176 top coefficients and all higher-level vanishing; 90 path-DP versus IE checks through n=14; 42 cycle-run count checks through n=8; exact H transform n=3..7. No Lean claim.

Three independent executable JS controls (run separately):
```js
console.log((()=>{
const assert=(a,m)=>{if(!a)throw Error(m)};
const pc=x=>{let c=0;while(x){c++;x&=x-1}return c};
function choose(n,k){if(k<0||k>n||n<0)return 0n;let x=1n;for(let i=1;i<=k;i++)x=x*BigInt(n-i+1)/BigInt(i);return x}
function fact(n){let x=1n;for(let i=1;i<=n;i++)x*=BigInt(i);return x}
function IE(n,r){let z=fact(r)*choose(n,r);for(let f=1;f<r;f++)for(let c=1;c<=f&&f+c<=r;c++){let term=choose(f-1,c-1)*choose(n-f,c)*choose(n-f-c,r-f-c)*fact(r-f)*2n**BigInt(c);z+=(f%2?-term:term)}assert(z%2n===0n,'IE parity');return z/2n}
function cycleLists(n,r){
 let a=[];for(let root=0;root<n;root++){function rec(w,u){if(w.length===r){a.push(w.slice());return}for(let v=root+1;v<n;v++)if(!(u>>v&1))rec([...w,v],u|1<<v)}
 rec([root],1<<root)}
 return a;
}
function audit(n,free,base){
 const all=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)all.push([i,j]);
 const find=new Map(all.map((e,j)=>[e.join(','),j])),ind=new Map(free.map((e,j)=>[e,j])),F=free.length,M=1<<F;let reads=0;
 for(let r=3;r<=n;r++){
  const vals=new Int32Array(M);
  for(const w of cycleLists(n,r)){
   let mask=0,need=0,ok=true;
   for(let i=0;i<r;i++){let a=w[i],b=w[(i+1)%r],e=find.get([Math.min(a,b),Math.max(a,b)].join(',')),bbit=a<b?1:0;
    if(ind.has(e)){let j=ind.get(e);mask|=1<<j;if(bbit)need|=1<<j;}else if(base[e]!==bbit){ok=false;break}}
   if(!ok)continue;
   const rest=(M-1)^mask;for(let y=rest;;y=(y-1)&rest){vals[need|y]++;if(!y)break}
  }
  for(let d=1;d<M;d*=2)for(let j=0;j<M;j+=2*d)for(let k=0;k<d;k++){let a=vals[j+k],b=vals[j+k+d];vals[j+k]=a+b;vals[j+k+d]=a-b}
  for(let mask=0;mask<M;mask++){
   const k=pc(mask),v=vals[mask];if(k>r-(r%2))assert(v===0,'degree upper');
   if(k!==r-1&&k!==r)continue;
   const deg=Array(n).fill(0),p=Array.from({length:n},(_,i)=>i);
   const root=i=>{while(p[i]!=i)i=p[i];return i};
   for(let j=0;j<F;j++)if(mask>>j&1){const [a,b]=all[free[j]];deg[a]++;deg[b]++;p[root(a)]=root(b)}
   const active=deg.map((d,i)=>d?i:-1).filter(i=>i>=0),end=active.filter(i=>deg[i]===1);
   const connected=active.length&&active.every(i=>root(i)===root(active[0]));
   let expect=false;if(k===r&&r%2===0)expect=connected&&active.length===r&&active.every(i=>deg[i]===2);
   if(k===r-1&&connected&&active.length===r&&end.length===2&&active.every(i=>deg[i]<=2)){
    const e=find.get([Math.min(...end),Math.max(...end)].join(','));expect=(r%2===1||!ind.has(e));
   }
   assert(Math.abs(v)*2**(r-1)===(expect?M:0),'top support n='+n+' r='+r+' k='+k);
   reads++;
  }
 }
 return reads
}
let checks=0,cases=0,seed=433;
for(let n=3;n<=7;n++){const all=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)all.push([i,j]);const spine=all.map(([a,b],e)=>b-a>1?e:-1).filter(i=>i>=0);
 checks+=audit(n,spine,all.map(()=>0));cases++;
 if(n<=6){checks+=audit(n,all.map((e,j)=>j),all.map(()=>0));cases++;
 for(let j=0;j<25;j++){const b=[],free=[];for(let k=0;k<all.length;k++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const z=seed>>>30;b.push(z&1);if(z>=2)free.push(k)}
 checks+=audit(n,free,b);cases++}}
}
let dpChecks=0;const totals=[];
for(let n=3;n<=14;n++){const M=1<<n,dp=new Float64Array(M*n),sums=Array(n+1).fill(0);
 for(let v=0;v<n;v++)dp[(1<<v)*n+v]=1;
 for(let m=1;m<M;m++){let k=pc(m);for(let v=0;v<n;v++)if(m>>v&1){let d=dp[m*n+v];sums[k]+=d;for(let u=0;u<n;u++)if(!(m>>u&1)&&Math.abs(u-v)>1)dp[(m|1<<u)*n+u]+=d}}
 for(let r=2;r<=n;r++){assert(BigInt(sums[r])/2n===IE(n,r),'IE');dpChecks++}
 totals.push([n,IE(n,n).toString()]);
}
return {cases,checks,dpChecks,totals};
})());
```
```js
console.log((()=>{
const assert=(a,m)=>{if(!a)throw Error(m)};
const pc=x=>{let c=0;while(x){c++;x&=x-1}return c};
function choose(n,k){if(k<0||k>n||n<0)return 0n;let x=1n;for(let i=1;i<=k;i++)x=x*BigInt(n-i+1)/BigInt(i);return x}
function fact(n){let x=1n;for(let i=1;i<=n;i++)x*=BigInt(i);return x}
function IE(n,r){let z=fact(r)*choose(n,r);for(let f=1;f<r;f++)for(let c=1;c<=f&&f+c<=r;c++){let term=choose(f-1,c-1)*choose(n-f,c)*choose(n-f-c,r-f-c)*fact(r-f)*2n**BigInt(c);z+=(f%2?-term:term)}assert(z%2n===0n,'IE parity');return z/2n}
function cycleLists(n,r){
 let a=[];for(let root=0;root<n;root++){function rec(w,u){if(w.length===r){a.push(w.slice());return}for(let v=root+1;v<n;v++)if(!(u>>v&1))rec([...w,v],u|1<<v)}
 rec([root],1<<root)}
 return a;
}

function cyIE(n,r){
 let z=choose(n,r)*fact(r-1),one=0n;
 for(let f=1;f<r;f++)for(let c=1;c<=f&&f+c<=r;c++){
  let t=choose(f-1,c-1)*choose(n-f,c)*choose(n-f-c,r-f-c)*fact(r-f-1)*2n**BigInt(c);
  z+=(f%2?-t:t);one+=BigInt(f)*(f%2?t:-t);
 }
 assert(z%2n===0n&&one%2n===0n,'cycle parity');return [z/2n,one/2n]
}
let checks=0;
for(let n=3;n<=8;n++)for(let r=3;r<=n;r++){
 let z=0n,o=0n;for(let w of cycleLists(n,r)){let f=0;for(let j=0;j<r;j++)if(Math.abs(w[j]-w[(j+1)%r])===1)f++;if(f===0)z++;if(f===1)o++}
 let a=cyIE(n,r);assert(a[0]*2n===z&&a[1]*2n===o,'cycle IE');checks+=2;
}
return checks;
})());
```
```js
console.log((()=>{
const assert=(x)=>{if(!x)throw Error('Hamilton check')};let out=[];
for(let n=3;n<=7;n++){
 const free=[];const find=new Map();for(let a=0;a<n;a++)for(let b=a+2;b<n;b++){find.set(a*n+b,free.length);free.push([a,b])}
 const F=free.length,M=1<<F,V=new Int32Array(M);
 function rec(w,left,mask,need){
  if(!left){const rest=(M-1)^mask;for(let y=rest;;y=(y-1)&rest){V[need|y]++;if(!y)break}return;}
  for(let u=0;u<n;u++)if(left>>u&1){let v=w[w.length-1];if(w.length&&Math.abs(v-u)===1&&v<u)continue;let k=w.length?find.get(Math.min(u,v)*n+Math.max(u,v)):undefined;rec([...w,u],left^(1<<u),k===undefined?mask:mask|1<<k,k===undefined?need:need|(v<u?1<<k:0))}
 }
 rec([], (1<<n)-1,0,0);
 for(let d=1;d<M;d*=2)for(let j=0;j<M;j+=2*d)for(let k=0;k<d;k++){let a=V[j+k],b=V[j+k+d];V[j+k]=a+b;V[j+k+d]=a-b}
 let deg=0,energy=0;for(let mask=0;mask<M;mask++){if(!V[mask])continue;let t=0,z=mask;while(z){z&=z-1;t++}if(t>deg){deg=t;energy=0}if(t===deg)energy+=V[mask]**2}
 assert(deg===(n===3?1:n-(n%2?1:2)));out.push({n,F,degree:deg,rawTopEnergy:energy})
}
return out;
})());
```
