# S40 transfer: complete all-order odd-cycle packing dictionary through ten cycles

The historical [opus S40](https://github.com/eliottcassidy2000/math/commit/ab63289a5d32ecfafe8dc95c79e5f62548c4e473) found the (α1,i2) jumps around H=21 from small boards, with some open pattern cases. Later work established the H=7,21 exclusions. This transfer makes the *entire packing-polynomial dictionary at α1≤10* exact for arbitrary order, not a random n≤8 census. It also distinguishes numerical observations at small order from what can happen after adjoining more SCCs.

Let P_T(z)=Σ_j p_j z^j count vertex-disjoint directed odd-cycle packs, p_0=1, c=p_1. The odd-cycle formula gives H(T)=P_T(2). Every directed cycle lies within one strong component, and ordinal sums multiply these polynomials.

**Finite reduction.** A strong tournament of order n has at least n−k+1 cycles of each length 3≤k≤n, by [Moon's vertex-pancyclic theorem and induction](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/research/strong-tournament-packing-long-cycle-envelope.md). At n≥8 the sum over odd k is at least 6+4+2=12. Therefore any nontrivial SCC of a tournament with c≤10 has order 3≤n≤7. In these orders at most two disjoint odd cycles fit, and a disjoint pair consists of two triangles. So a strong core polynomial is 1+c z+p z².

**Exact complete core bank.** Exhaust all labeled orientations in orders 3–7, retaining strong boards with c≤10. The entries below are (c,p): labeled count:
```
3: (1,0):2
4: (2,0):24
5: (4,0):240 (5,0):120 (6,0):120 (7,0):64
6: (6,1):720 (7,0):1440 (8,0):720 (9,0):1440 (9,1):1440 (10,2):720
7: (9,3):5040 (10,2):10080
```
This is a census of labeled orientations, not isoclass counts. The twelve distinct core polynomials are consequently
    1+z, 1+2z, 1+4z, 1+5z, 1+6z, 1+7z,
    1+8z, 1+9z, 1+6z+z², 1+9z+z²,
    1+9z+3z², 1+10z+2z².
Every product of these whose linear coefficient is at most ten is physically attained by ordinal sum; adding any singleton does not alter P. Conversely the finite reduction proves that every such tournament polynomial is in this exact dictionary. Dynamic multiplication, deduplicating coefficient vectors, yields 108 polynomials including 1, in c=0,...,10 banks of sizes
    1,1,2,2,4,5,9,11,17,23,33.
In particular the all-order second coefficients at the three most relevant linear levels are
    c=6: 0,1,5,8,9,12,13,14,15;
    c=8: 0,7,12,13,14,16,17,18,20,21,22,24,25,26,27,28;
    c=10: 2,9,10,12,16,17,23,24,25,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45.
Thus c=8,p=1 and c=10,p=0 are genuinely impossible at arbitrary order, while the old small-order observation “c=10 always p=2” is false once independent components are added. Similarly c=3 has only p=2 or3. Since H=7 or21 requires c≤10, evaluating this full finite dictionary also independently certifies those known exclusions. It does not settle other heights by extrapolating the first ten linear levels.

## Exact replay

The following standalone JS uses deterministic bitsets, exact integer arithmetic at these sizes, no graph-isomorphism heuristics. It first filters using Moon's lower counts for the longer odd cycles, not an empirical classifier. Each remaining tournament is checked strongly connected by forward and reverse reachability. A DFS counts every longer directed cycle with its smallest label fixed as the start, terminating only when total c>10; triangle pairs are counted explicitly. The full product dictionary then follows by increasing linear term.
```javascript
function pop(x){x=x-((x>>>1)&0x55555555);x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0f0f0f0f)*0x01010101)>>>24}
let all=[],types=new Set();
for(let n=3;n<=7;n++){
 let E=[],lo=Array(n).fill(0),hi=Array(n).fill(0);
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let b=1<<E.length;E.push([i,j,b]);lo[i]|=b;hi[j]|=b}
 let count={},maxT=10;for(let k=5;k<=n;k+=2)maxT-=n-k+1;
 let deg=new Int8Array(n),adj=new Int8Array(n),C3=n*(n-1)*(n-2)/6,full=(1<<n)-1;
 let tri=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)tri.push([a,b,c,(1<<a)|(1<<b)|(1<<c)]);
 for(let mask=0;mask<1<<E.length;mask++){
  let t=C3;for(let i=0;i<n;i++){let d=pop(mask&lo[i])+i-pop(mask&hi[i]);deg[i]=d;t-=d*(d-1)/2}
  if(t>maxT||t<n-2||deg.some(d=>d===0||d===n-1))continue;
  adj.fill(0);for(let [i,j,b] of E)if(mask&b)adj[i]|=1<<j;else adj[j]|=1<<i;
  let ss=1;while(true){let next=ss;for(let i=0;i<n;i++)if(ss&1<<i)next|=adj[i];if(next===ss)break;ss=next}if(ss!==full)continue;
  ss=1;while(true){let next=ss;for(let i=0;i<n;i++)if(adj[i]&ss)next|=1<<i;if(next===ss)break;ss=next}if(ss!==full)continue;
  let ts=[];for(let [a,b,c,v] of tri)if((!!(adj[a]&1<<b))===(!!(adj[b]&1<<c))&&(!!(adj[b]&1<<c))===(!!(adj[c]&1<<a)))ts.push(v);
  if(ts.length!==t)throw Error('triangle count');
  let p=0;for(let i=0;i<t;i++)for(let j=0;j<i;j++)if(!(ts[i]&ts[j]))p++;
  let c=t;
  function dfs(start,last,used,len,allowed){
   if(c>10)return;if(len>=5&&(len&1)&&(adj[last]&1<<start))c++;
   let z=adj[last]&allowed&~used;while(z&&c<=10){let b=z&-z;dfs(start,31-Math.clz32(b),used|b,len+1,allowed);z^=b}
  }
  for(let a=0;a<=n-5&&c<=10;a++)dfs(a,a,1<<a,1,full&~((1<<(a+1))-1));
  if(c>10)continue;let k=c+','+p;count[k]=(count[k]||0)+1;types.add(k)
 }
 all.push({n,count})
}
let P=Array.from({length:11},()=>new Map());P[0].set('1',[1]);
for(let i=0;i<=10;i++)for(let poly of P[i].values())for(let t of types){
 let [c,p]=t.split(',').map(Number);if(i+c>10)continue;
 let q=new Array(poly.length+2).fill(0);
 for(let j=0;j<poly.length;j++){q[j]+=poly[j];q[j+1]+=c*poly[j];q[j+2]+=p*poly[j]}
 while(q.at(-1)===0)q.pop();P[i+c].set(q.join(','),q)
}
console.log(all,P.map(x=>x.size))
```

Archive lenses: [S40](https://github.com/eliottcassidy2000/math/commit/ab63289a5d32ecfafe8dc95c79e5f62548c4e473) posed the missing second-coefficient levels; [strong tournament long-cycle envelope](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/research/strong-tournament-packing-long-cycle-envelope.md) makes the finite reduction mathematically complete; [full conflict-graph rigidity](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/05-knowledge/results/chanpak_cross_problem_theorems_20261114/CONFLICT_GRAPHS.md) explains why formal graph polynomial coefficients are not sufficient for realizability. Our [minimum-triangle interval compiler](https://github.com/eliottcassidy2000/each-problem/commit/cd17a6c833643f8031e707ecace02753fa9387c7) independently identifies the six-site minimum-triangle part. This is a complete finite-reduction theorem for the stated cutoff, not a new proof of unrestricted Chan–Pak or literature priority for the already-known exclusions.
