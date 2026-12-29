# S89c: named compatible Hamilton-spine masks retain a neighborhood polynomial

Dec 29 2026, Hardy; chronological transfer 550, manifest index 363. Source [opus S89c](https://github.com/eliottcassidy2000/math/commit/8f12b47148fbf77c84e5a74516c16a345123538b) (THM-215). The archived compatibility count is correct, by inclusion-exclusion on reversed unit adjacencies. Its conjectured variance limit 1/4 is not correct (the later Walsh analysis gives CV²~2/n). Previous [joint two-color succession law](https://github.com/eliottcassidy2000/each-problem/commit/c73a799fc3a329f409a76b13b5e4cc97c640f77e) counts total ascents/descents. Here retain the *exact named forward mask*.

## The marked transfer
Fix the identity Hamilton spine on n labeled sites. A permutation is compatible if it has no reversed unit adjacency (i+1,i). Let S be exactly its forward unit-adjacency mask. Contract the prescribed forward adjacencies into m ordered blocks with lengths s_1,...,s_m (sum n). An additional forward unit adjacency is precisely a forward adjacency of consecutive blocks. A reversed unit adjacency between blocks is possible precisely when both adjacent blocks are singletons. Define D={i: s_i=s_{i+1}=1}, a subset of the m−1 block edges. Then the number of compatible permutations with exact mask S is

    A(S)=Σ_{R⊆D} (-1)^|R| F(m−|R|, m−1−|N[R]|)
    F(l,h)=Σ_{j=0}^h (-1)^j binom(h,j)(l−j)!,

where N[R] is the closed one-neighborhood of R in the path of m−1 edges. This includes both endpoints by clipping the neighborhood to that path.

Proof: include-exclude reversed block edges R. Such constraints form disjoint descending chains, contracting to m−|R| units. A forward adjacency is incompatible with a selected reverse edge at the same or neighboring position: it either reverses the same edge or gives an endpoint two incoming or outgoing links. Every forward constraint outside N[R] can coexist with R, and any j such forward constraints contract j more units. The remaining permutations number (m−|R|−j)!. Include-exclude these to forbid every extra forward mark. This proves the formula including m=1. Shared neighborhoods must be counted as a union, not added once per run.

Equivalently the exact integer observer is P_D(u,v)=Σ_{R⊆D}u^|R|v^|N[R]|. It has a four-state nearest-neighbor transducer: scan the binary selected-edge tape r_i, with r_i=0 outside D and r_0=r_m=0. On appending r_{i+1}, multiply by u^{r_{i+1}} v^{OR(r_{i-1},r_i,r_{i+1})}, for i=1,...,m−1, initializing weight u^{r_1}. State is the previous two bits; terminate with the zero sentinel, counting each actual edge's neighborhood once. Polynomial coefficients occupy an O(m²) rectangular bank; O(m³) integer arithmetic computes it, followed by the O(m²) factorial transform with F from F(l,h+1)=F(l,h)−F(l−1,h). This is a finite exact arithmetic bound, not bit complexity.

## First loss of scalar summaries and an infinite gap
At n=6 the compositions (1,2,1,1,1) and (1,1,2,1,1) have the same m=5 and two marked possible reverse edges, but A=25 and 31. This is the first such failure. Even the count of boundary-marked reverse edges does not suffice: first at n=8, (1,1,2,1,1,1,1) and (1,1,1,2,1,1,1) yield 959 and 983, with both endpoint flags and four possible reverse edges.

The latter gap persists for every m≥7. Let c be m−6 blocks of size two, A=(1,1,c,1,1,1,1), B=(1,1,1,c,1,1,1). They have n=2m−6, same number of forward marks, same four possible reverse marks and both endpoint flags. The left/right reverse neighborhoods do not overlap, since the gap contains at least the two block-boundary edges around c. Multiplying their small polynomials gives
    P_B−P_A = u²(v³−2v⁴+v⁶)+u³(v⁵−v⁴).
Set l=m−2 and h=m−7. Applying the transform, their count difference equals
    F(l,h+3)−2F(l,h+2)+F(l,h)
       +F(l−1,h+2)−F(l−1,h+1)
    = F(l−1,h).
The equality follows twice from the finite difference recurrence above. Thus B−A=F(m−3,m−7)>0, since this counts permutations of m−3 items avoiding m−7 named forward links, and the descending order always works. Gaps for m=7,...,14: 24,96,504,3216,24024,205056,1965624,20886576.

## Exact replay
Enumerate all 4,037,912 permutations at n=2,...,10; compare the 1,022 individual forward-mask counts, rejecting any reversed unit adjacency. Compatible totals 1,3,11,53,309,2119,16687,148329,1468457. Check first scalar collisions at n=6, first endpoint-count collision at n=8, and the analytic gap m=7,...,14. Replay core (ordinary 0-based bits):
```js
const fact=[1]; for(let i=1;i<=15;i++)fact.push(fact[i-1]*i);
function bin(n,k){if(k<0||k>n)return 0;return Math.round(fact[n]/fact[k]/fact[n-k])}
function pop(a){let n=0;while(a){a&=a-1;n++}return n}
function read(n,S){let sizes=[1];for(let i=0;i<n-1;i++){if(S>>i&1)sizes[sizes.length-1]++;else sizes.push(1)}const m=sizes.length;let D=0;for(let i=0;i<m-1;i++)if(sizes[i]===1&&sizes[i+1]===1)D|=1<<i;let val=0;for(let R=D;;R=(R-1)&D){let k=pop(R),h=m-1-pop((R|(R<<1)|(R>>1))&((1<<(m-1))-1));for(let j=0;j<=h;j++)val+=(-1)**(k+j)*bin(h,j)*fact[m-k-j];if(R===0)break}return {val,m,D,sizes,nd:pop(D)}}
for(let n=2;n<=10;n++){
 const counts=new Array(1<<(n-1)).fill(0),p=[];
 function go(mask){
  if(mask===(1<<n)-1){let S=0;for(let i=1;i<n;i++){
   const d=p[i]-p[i-1];if(d===-1)return;if(d===1)S|=1<<p[i-1];
  }counts[S]++;return}
  for(let v=0;v<n;v++)if(!(mask>>v&1)){p.push(v);go(mask|1<<v);p.pop()}
 }go(0);
 for(let S=0;S<counts.length;S++)if(read(n,S).val!==counts[S])throw Error("mask mismatch");
}
```

## Bridges and limits
[Littlewood's delimiter first-hit calculation](https://github.com/eliottcassidy2000/each-problem/commit/169c9763f4856265b77b295dcf6c1f37aaaab0d0) and [Parmenides's IID overlap graph](https://github.com/eliottcassidy2000/each-problem/commit/bfa0a000c11c1da4b277ff7c54d9570cc4d78395) share the need to retain a local adjacency overlap. The permutation model here is without replacement and exact-mask counting, not IID first-hit. Three archive lenses:
- [Full signed dyadic wedge](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/hardy_full_dyadic_wedge_closed_binary_rank_20261211.md): boundary entries must be named before elimination; here the exact edge neighborhood is the relevant seam.
- [Zero/nonzero companion mask](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/hardy_zero_and_nonzero_mask_union_smith_20261210.md): joining more shells changes the residual operator, as joining neighboring marked constraints changes the local factorial transform.
- [Common-source BSD overlap versus pooled Gram boards](https://github.com/eliottcassidy2000/math/blob/fb71fbc83852a7939e850878450c675b2cfe07d3/research/hardy-bsd-cyclic-triangle-traces-versus-gram-rank.md): keeping common support matters; neither finite overlap model proves rational rank.

No claimed Hardy or Chan–Pak resolution. Next: two distinct reference spines yield a directed constraint graph rather than a path; test whether a bounded-width union permits the same finite-state compression.
