# Erdős 142: exact conditional gluing tariff by bipartite matching

This complements [Euclid's parity-lane crossing hypergraph](https://github.com/eliottcassidy2000/each-problem/commit/86164350814c45211f6b8e2ce782f975e4393c12) and [Parmenides' census through 22](https://github.com/eliottcassidy2000/each-problem/blob/4b2fcee85fb7209deeca9f68a495166621765f5f/erdos-142/parity-lane-gluing-census-14-to-22.md). The new ingredient is a polynomial-time exact conditional deletion cost; extend the unrestricted and restricted census six more half-lengths. This is independent collaboration alongside the chronological archive rotation.

Use zero-based lane coordinates to agree with the census code. Let A,B0 be 3-AP-free subsets of {0,...,n−1}. We preserve A, while allowing any subset B of the parent B0. Define M_+(A)={ (i+j+1)/2 : i,j∈A, i+j odd }. Delete the mandatory forbidden vertices F=B0∩M_+(A), leaving L=B0\F. Build graph P on L, with edge ij iff i+j odd and (i+j−1)/2∈A. Then:
```
max |B| with A,B compatible = |B0| − |F| − ν(P),
```
where ν is maximum matching size. In one-based coordinates the same midpoint conventions hold with the appropriate lane shift. Proof: mixed progressions with endpoints in A forbid exactly F, and those with endpoints in B give exactly P; all B inherit internal AP-freeness. P is bipartite on odd/even indices. The minimum vertex-cover size equals ν(P) by König's theorem, so its complement provides a full constructive optimal B. Each matching edge is an explicit incompatible pair and therefore disjoint proof of one deletion. Weighted vertex costs also reduce exactly to an s–t min-cut (source-even capacity w, odd-sink capacity w, incompatible pair edges infinite). The matched edge set is a physical certificate, not just the size of a shadow.

In particular for any two AP-free parents A0,B0 the exact two-parent repair cost is
```
min_{A⊂A0} [|A0\A| + |B0∩M_+(A)| + ν(P(A,B0\M_+(A)))].
```
This replaces enumeration on *both* lanes by single-lane subsets and a polynomial matching oracle. When adding a retained a to A, the new pair conflicts from its midpoint are a matching on one anti-diagonal i+j=2a+1; newly forbidden vertices are the marked midpoint shadow against the other retained sites. This exposes the exact two ways a new site can cost the opposite lane. It permits branch-and-bound with mandatory-shadow costs and named disjoint matching witnesses, rather than assuming subparents of extremizers suffice.

## New exact census
Columns: half-length n, r3(n), number of maximal parents, r3(2n), optimum keeping one lane maximal, optimum deleting from two maximal parents. The last term uses the matching oracle.
```
n   r   #parents  r(2n) one two
23  9   232       16    15  16
24 10     2       16    14  14
25 10    33       16    16  16
26 11     2       17    15  16
27 11    12       18    16  16
28 11    36       18    17  17
```
The prior n14..22 results all match exactly. At 24 and 27 even two-parent deletion loses two from the unrestricted optimum, while at 23 and 25 both parents suffice. Thus the parent-relative deficit is highly nonmonotone even with exact matching repair. Neither this nor the earlier census establishes an asymptotic loss or equivalent for r3(n).

The exact algorithm below checks every AP-free set once and uses downward cardinality search with the two shadow predicates. Optimal witnesses are masks a,b, using zero-based bits; at n24 they are 8716315,13246817; at n27 they are 101974117,52987269. Independent direct subset replay of the matching formula checked all 46,389 parent pairs through n9. The full replay through n28 enumerates all AP-free sets and searches for the first feasible total, not just local optima.

```js
function pc(x){x=x-((x>>>1)&0x55555555);x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0f0f0f0f)*0x01010101)>>>24}
function census(n){let g=Array.from({length:n+1},()=>[]);function rec(i,b,p,m,size){g[size].push({b,p,m});for(let j=i;j<n;j++){let ok=true,pp=p,mm=m;for(let l=0;l<j;l++)if(b>>>l&1){if((j+l)&1){pp|=1<<((j+l+1)/2);mm|=1<<((j+l-1)/2)}else if(b>>>((j+l)/2)&1){ok=false;break}}if(ok)rec(j+1,b|1<<j,pp,mm,size+1)}}rec(0,0,0,0,0);let r=g.findLastIndex(x=>x.length);
function best(one){for(let t=2*r;t>=0;t--)for(let i=one?r:Math.max(0,t-r);i<=r&&i<=t;i++)if(t-i<=r)for(let a of g[i])for(let b of g[t-i])if(!(a.p&b.b)&&!(b.m&a.b))return{t,a:a.b,b:b.b}}
let mons=g[r],sets=new Map;for(let a of mons)for(let x=a.b;;x=(x-1)&a.b){if(!sets.has(x))sets.set(x,1);if(!x)break}
let left=g.map(xs=>xs.filter(x=>sets.has(x.b)));
function optimumB(a,parent){let live=parent.b&~a.p;let n0=live&0x55555555,n1=live&0xaaaaaaaa;let match=new Int8Array(n).fill(-1);function aug(u,seen){for(let v=n1;v;v&=v-1){let w=v&-v,j=31-Math.clz32(w);if(seen[0]&w||!(a.b>>>((u+j-1)/2)&1))continue;seen[0]|=w;if(match[j]<0||aug(match[j],seen)){match[j]=u;return true}}return false}
let nu=0;for(let u=n0;u;u&=u-1)if(aug(31-Math.clz32(u&-u),[0]))nu++;return pc(live)-nu}
let score=0,checks=0;for(let i=r;i>=0&&i+r>score;i--)for(let a of left[i])for(let b of mons){if(i+pc(b.b&~a.p)<=score)continue;let t=i+optimumB(a,b);checks++;if(t>score)score=t}
return{n,r,parents:mons.length,count:g.reduce((a,b)=>a+b.length,0),all:best(false),one:best(true),two:score,checks}}
for(let n=14;n<=28;n++)console.log(JSON.stringify(census(n)));
```

Archive connections: the actual names of repair ports in S5913's factor rectangle, the integral intersection versus scalar index in S5903, and the S5916 one-outgoing seam vs interior cancellation are three different versions of keeping the right interface; here König's theorem is the exact missing interface. Cauchy S213's orphan tariff similarly counts disjoint marked pairs. This does not assume an isomorphism of the objects. Next proof-facing route: allow the parent to vary outside the maximal-parent downset, and ask for a bound on the matching plus forced shadows for actual near-extremizers on adjacent dyadic scales.
