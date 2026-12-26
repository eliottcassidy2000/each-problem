# Transfers 791–793: completed H orders and actual flip barriers

Manifest rows 791–793: [S20aa](https://github.com/eliottcassidy2000/math/commit/05978ad5160d9c2d9057e886f0b548b58de27a7e), [S20ab](https://github.com/eliottcassidy2000/math/commit/03fbaf0f2941bc68c317ae52fbc12b12641c7a0d), [S20ac](https://github.com/eliottcassidy2000/math/commit/238407235c92c2f815cbef8f6c726f5456e7f3dc). Next row: 794.

S20aa's order-five metagraph with 12 vertices and 30 actual edges is correct. Its transitive *completion* puts arcs across all missing adjacencies by H order with a tie-break, so transitivity there does not certify a legal improving path. S20ab's exact H and score partitions also answer different questions: sorting can give an order without giving access. S20ac's implication from a DAG to globally successful ascent is false. Orienting strictly by a scalar always produces a DAG, irrespective of local traps.

## Exact quotient census and correction

Keep real one-flip adjacency. Encode the tournament on 0,...,n-1 by its lexicographically ordered upper-triangle bits, low bit first, with 1 meaning i -> j. Use the least labeled mask as orbit ID. Contracting connected equal-H components gives the correct acyclic object for arbitrary tie moves: nondecreasing paths reach a global maximum from everywhere iff every sink component lies at the global maximum. This does not say that arbitrary tie choices terminate.

Reverse search from all maximizing classes uses only edges toward equal or smaller H. To measure the least drop needed starting at T, find the largest threshold f for which T lies in a component of the induced subgraph H>=f containing a global maximizer. The least drop, measured below initial H(T), is H(T)-f. These two tests distinguish monotone access from paths that merely never go below the starting level.

* Orders 3–6: all quotient classes reach a global maximum nondecreasingly. At six, one nonmaximum class has no strict ascent: representative 144 at H=37 can go 144 -> 148 -> 2196 with H=37,37,45 (these are literal labeled flips, not necessarily least-mask representatives at the last two vertices).
* Order seven: 456 quotient classes, 4086 simple edges, optimum H=189. Exactly four classes cannot reach it nondecreasingly. The class with H=159 is a flat trap, while the other three have all flip neighbors strictly lower. The table records a threshold-attaining path of quotient IDs for each. The reverse search above the threshold certifies minimality.

| Orbit ID | H | Best neighboring H | Labeled orbit size | Maximin level | Minimum drop | Threshold-attaining path |
|---:|---:|---:|---:|---:|---:|---|
| 5680 | 159 | 159 | 1680 | 151 | 8 | 5680 → 5682 → 9528 → 9520 → 9524 → 85298 |
| 8992 | 135 | 129 | 1008 | 129 | 6 | 8992 → 8993 → 9272 → 9400 → 9524 → 85298 |
| 17976 | 175 | 157 | 720 | 157 | 18 | 17976 → 9784 → 9521 → 9520 → 9524 → 85298 |
| 22066 | 171 | 153 | 1680 | 153 | 18 | 22066 → 9400 → 9524 → 85298 |

The entire barrier histogram is 452 at drop 0, one at 6, one at 8, and two at 18. The identity of the four traps follows from named quotient transitions, not from the order of counts. This is a finite audit, not a claim about asymptotic basin structure or Chan–Pak.

[Peer's score-memory test](https://github.com/eliottcassidy2000/each-problem/commit/3bbed82c33ef162d2b4efcb3e10726eabbde686a) shows another failure of discarding intermediate states: even the two-step return differs under the stationary score projection. [Collatz residue reachability](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/research/collatz-profinite-reachability-topology-and-descent-barrier.md) contrasts reachability with orientation. [Gilbreath's odd zero-toll plateau](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/research/gilbreath-odd-plateau-two-axis-displacement-bound.md) measures an actual flat traversal rather than compressing it to one count. [Odd Pollock local depths](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/05-knowledge/results/pollock_odd_local_depth_and_extrema_20261210.md) illustrates when a finite observer really suffices for extrema; the completed H order fails even at order six.

## Replay (JavaScript)

Adjacent label transpositions generate every relabeling. Such a transposition complements its own arc and swaps the other incident coordinate pairs, with no extra sign since the vertex labels are adjacent. Each orbit contributes one representative to the DP. One representative's full flip list determines every neighboring orbit by equivariance. The code retains loops in that list for flat search; simple edge counts omit loops. Hamilton DP extends one terminal vertex at a time.

```js
const census = (n)=>{let ps=[],idx=Array.from({length:n},()=>[]);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){idx[i][j]=idx[j][i]=ps.length;ps.push([i,j])}let m=ps.length,N=1<<m, acts=Array.from({length:n-1},(_,i)=>{let a=[];for(let j=0;j<n;j++)if(j!==i&&j!==i+1)a.push([idx[i][j],idx[i+1][j]]);return [1<<idx[i][i+1],a]});let cl=new Int32Array(N).fill(-1),roots=[],size=[];
for(let x=0;x<N;x++)if(cl[x]<0){let q=[x],t=roots.length;cl[x]=t;roots.push(x);for(let l=0;l<q.length;l++){let y=q[l];for(let [sg,sw] of acts){let z=y^sg;for(let [a,b] of sw)if(((y>>a)^(y>>b))&1)z^=(1<<a)|(1<<b);if(cl[z]<0){cl[z]=t;q.push(z)}else if(cl[z]!==t)throw Error("orbit")}}size.push(q.length)}
let h=roots.map(x=>{let a=Array(n).fill(0),F=(1<<n)-1,d=new Uint16Array((F+1)*n);ps.forEach(([i,j],k)=>{if(x>>k&1)a[i]|=1<<j;else a[j]|=1<<i});for(let i=0;i<n;i++)d[(1<<i)*n+i]=1;for(let s=1;s<F;s++)for(let i=0;i<n;i++)if(d[s*n+i])for(let q=a[i]&~s;q;q&=q-1){let v=q&-q,j=31-Math.clz32(v);d[(s|v)*n+j]+=d[s*n+i]}return d.slice(F*n).reduce((a,b)=>a+b,0)});
let A=roots.map(x=>[...new Set(ps.map((_,i)=>cl[x^(1<<i)]))]),max=Math.max(...h),g=h.flatMap((v,i)=>v===max?[i]:[]);
function walk(q,ok){q=q.slice();let s=new Set(q);for(let r=0;r<q.length;r++)for(let j of A[q[r]])if(!s.has(j)&&ok(q[r],j)){s.add(j);q.push(j)}return s}
let up=walk(g,(i,j)=>h[i]>=h[j]),trap=h.flatMap((v,i)=>up.has(i)?[]:[[roots[i],v,Math.max(...A[i].map(j=>h[j])),size[i]]]),weak=h.flatMap((v,i)=>Math.max(...A[i].map(j=>h[j]))<=v?[[roots[i],v,size[i]]]:[]);
let ds={},first={};for(let t=max;t>0;t-=2){let s=walk(g,(i,j)=>h[j]>=t);for(let i of s)if(first[i]===undefined){first[i]=t;let d=h[i]-t;ds[d]=(ds[d]??0)+1}}
return {n,classes:roots.length,edges:A.reduce((s,a,i)=>s+a.filter(j=>j>i).length,0),max,weak,trap,ds}};
for(let n=3; n<=7; n++) console.log(census(n));
```
