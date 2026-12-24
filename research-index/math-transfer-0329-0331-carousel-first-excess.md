# First excess above minimum rooted-carousel repair

The [strict clean-cut uncrossing](https://github.com/eliottcassidy2000/each-problem/commit/1aee3db69d7d9545fd9e517c4fd898c351) makes every optimal target factor into common clean windows. This note keeps the next coefficient.

For each common clean window i, let M_i be the number of its minimum local targets, K_i the number at exactly one above its minimum, and F_i,L_i the numbers of local optima whose first or last cross-diagonal entry, respectively, is wrong in the original tournament. The entry is evaluated on that target's ordered labels; in the target such an entry is always O→I. Let s be the number of windows, including singleton spectator windows, and M=∏ M_i. Then the number of global root-preserving targets at exactly one edit above minimum is
```
M ∑_(i=1)^s [K_i + 1[i>1]F_i + 1[i<s]L_i]/M_i.
```
No counts for unrestricted moving-root targets are implied.

## Quantitative uncrossing and the boundary test

A target is specified uniquely by its two shore orders (the target's individual shore tournaments are transitive, so they recover those orders). Let J count all inversions of distinct window labels, in the two orders combined. Stable-sort each shore by window. Each sorting swap exchanges an adjacent inverted pair and reduces J by exactly one. As in the strict uncrossing, the swap saves one internal disagreement and corrects at least one of the two changed cross arcs. Since the other cross arc is toggled, total cost drops by either 1 or 3. Relative to the stably sorted target, the excess is therefore J+2Q for a nonnegative integer Q, independent of the sorting route because the endpoints and J are fixed.

A first-excess target with J=0 has a single local window at first excess. One with J>0 has J=1, Q=0, and sorts to a clean minimum. Its unique inversion is a swap across two neighboring windows and extends from one of the minima as follows. At boundary rank k, swapping O_k,O_(k+1) toggles exactly their arcs to target I_(k+1) in the cross matrix, as well as their shore arc. The between-window contact and the shore arc each add one error. The third toggled arc reduces cost by one exactly when the **first** diagonal entry of the next window was wrong. Thus the swap costs one exactly in those F_(i+1) optima. Swapping I_k,I_(k+1) instead uses O_k and costs one exactly in the L_i optima. This exhausts the unique J=1 case, and stable sorting gives an inverse, so none are counted twice. Multiply by the optimum counts of all unchanged windows and sum.

A singleton spectator has M_i=1 and K_i=F_i=L_i=0. Therefore inserting any number of spectators at an existing *internal* clean boundary does not change either the minimum count or first-excess count. At a terminal boundary only the first inserted spectator can change the latter, by the corresponding F or L mark. This does not assert higher-coefficient invariance.

## Replay

The full target permutations and the local formula agree in 85 deterministic checks on orders 7,9,11, including 21 with multiple windows and 66 with a nonzero first excess. The [C=2 exact minimum census](https://github.com/eliottcassidy2000/math/commit/4f533b6aa69fcdb43aa35fc92dd4d6bedc17de6f) is complementary: it counts the optimum multiplicities, while the present formula also uses the location of a crossed diagonal.

```js
const perma=new Map;
function perms(L){const k=L.join(",");if(perma.has(k))return perma.get(k);const P=L.length?L.flatMap((x,i)=>perms(L.filter((_,j)=>j!==i)).map(T=>[x,...T])):[[]];perma.set(k,P);return P;}
function circ(n){const m=(n-1)/2;return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>Number(i!==j&&(j-i+n)%n<=m)));}
function rev(A,a,b,c){if(A[a][b]!==A[b][c]||A[b][c]!==A[c][a])return false;for(const [x,y] of [[a,b],[b,c],[c,a]]){A[x][y]^=1;A[y][x]^=1;}return true;}
function check(A,r){
 const n=A.length,m=(n-1)/2,O=[],I=[];for(let i=0;i<n;i++)if(i!==r)(A[r][i]?O:I).push(i);
 for(const S of [O,I]){const v=S.map(u=>[u,S.reduce((s,w)=>s+A[u][w],0)]).sort(([u,a],[v,b])=>b-a||u-v);S.splice(0,m,...v.map(x=>x[0]));}
 const ends=[0];for(let k=1;k<m;k++)if([O,I].every(S=>S.slice(0,k).every(i=>S.slice(k).every(j=>A[i][j]))))ends.push(k);ends.push(m);
 const less=m=>Array.from({length:m},(_,i)=>i);
 function hist(U,V){const D=[];let min=1e9,N=0,first=0,last=0;const P=perms(U),Q=perms(V);
 for(const u of P)for(const v of Q){let d=0;
  for(let i=0;i<u.length;i++)for(let j=i+1;j<u.length;j++)d+=2-A[u[i]][u[j]]-A[v[i]][v[j]];
  for(let i=0;i<u.length;i++)for(let j=0;j<u.length;j++)d+=A[u[i]][v[j]]!==Number(i>=j);
  D[d]=(D[d]||0)+1;if(d<min){min=d;N=first=last=0;}if(d===min){N++;first+=1-A[u[0]][v[0]];last+=1-A[u.at(-1)][v.at(-1)];}
 }
 return [min,N,D[min+1]||0,first,last];
 }
 const H=ends.slice(1).map((e,i)=>hist(O.slice(ends[i],e),I.slice(ends[i],e)));
 const d=H.reduce((s,x)=>s+x[0],0),N=H.reduce((s,x)=>s*x[1],1);
 let f=0;H.forEach(([_,v,C,F,L],i)=>{f+=(N/v)*(C+(i>0?F:0)+(i+1<H.length?L:0));});
 const G=hist(O,I);
 if([d,N,f].some((x,i)=>x!==G[i]))throw Error([n,r,H,G]);
 return [n,ends.length-1,G[2]];
}
let state=718151;const rng=n=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state%n;};
const out=[];
for(const n of [7,9,11]){
 const A=circ(n), m=(n-1)/2, B=circ(n);
 if(m>=3)rev(B,1,3,m+2);
 if(m>=5){const C=circ(n);rev(C,2,4,m+3);out.push(check(C,0));}
 for(let i=0;i<(n===11?4:30);i++){
   if(i<8)out.push(check(B,i%n));
   out.push(check(A,i%n));
   for(let t=0;t<5;t++){const x=rng(n),y=rng(n),z=rng(n);if(new Set([x,y,z]).size===3)rev(A,x,y,z);}
 }
}
console.log([out.length,out.filter(x=>x[1]>1).length,out.filter(x=>x[2]>0).length]);
```

## Transfer 329–331

- [329/S71g](https://github.com/eliottcassidy2000/math/blob/ce33a9651cd1d7386fd8bd9b0984bed65a32da54/agents/broadcast/MSG-213-from-opus-2026-03-14-opus-2026-03-14-s71g-thm-200.md): archive H=7 and forbidden conflict-graph tests. These are obstruction statements, not an all-odd realization theorem. SCC products and a modern bounded-core reduction are compared in the [recent core fence](https://github.com/eliottcassidy2000/each-problem/commit/61f011216122c5ab2662e65ffc8bb72ccd8dda75).
- [330/S71h](https://github.com/eliottcassidy2000/math/blob/f5a136589f467138572a1a136052f8d95a5a897d/agents/broadcast/MSG-228-from-opus-2026-03-14-opus-2026-03-14-s71h-ω-comple.md): odd-cycle conflict graph is complete on at most five tournament sites, by physical support size. The canonical-rotation correction matters: different cycles on the same vertex set must not be merged.
- [331/S71i](https://github.com/eliottcassidy2000/math/blob/e980b4c4aa057e56fc3e7483708c210cd8d8b2cd/agents/broadcast/MSG-236-from-opus-2026-03-14-opus-2026-03-14-s71i-baer-tow.md): early Baer-tower extrapolation is refuted in the archive; the stand-alone weighted-path identity I(P_n,2)=(2^(n+2)−(−1)^n)/3 follows from the independent-set recurrence, not from any tournament realizability.

Three niche lenses: [denominator row/column modes](https://github.com/eliottcassidy2000/math/blob/439f5aa718184103728ed8525993375cad1ec6da/05-knowledge/hypotheses/HYP-1881-lrc-column-row-recursion.md) suggests keeping two boundary-sided modes separate; [pair resonance vs screening](https://github.com/eliottcassidy2000/math/blob/a204b5da02f9918beb40424a559392ccd2b9c43b/07-reflections/the-fourier-pair-resonance-kernel-is-exact-11-over-7203-and-the-screening-is-the-rest-opus-S151.md) distinguishes a pair observer that closes from the remaining multibody data; [unique-channel correction](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2744-from-boxeph-2026-07-22-boxeph-s230-bypass-the-gmc2-d.md) cautions that a useful physical support restriction must be verified, not read from a nominal level. The [local-update atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/local-update-global-read/README.md) motivates charging only actual toggled contacts. Here a single boundary bit certifies first excess but not the whole edit polynomial.
