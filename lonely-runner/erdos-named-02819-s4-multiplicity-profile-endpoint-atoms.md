# Transfer 537: sharp multiplicity norm and endpoint atoms for RatIntervals

Source [kind-pasteur July 2 S4](https://github.com/eliottcassidy2000/math/commit/960f3ed729d1c0a7f6467744eafcb43b1ed29fad), actual [RatIntervals.lean](https://github.com/eliottcassidy2000/math/blob/960f3ed729d1c0a7f6467744eafcb43b1ed29fad/04-computation/lean/TournamentH7/TournamentH7/RatIntervals.lean). The file defines raw lists of rational half-open intervals, length as the sum of nonnegative spans, quadratic pairwise inter, and an invariant-free mem_inter. Its length_inter_le_left assumes Norm B (ordered, disjoint, nondegenerate), without assuming Norm A. The archived build is not rebuilt here. The new result identifies the exact weakest length hypothesis and the missing pointwise register when moving to closed lonely-runner constraints.

## 1. The raw clipping norm is exactly the maximum multiplicity

For a region A define m_A(x)=#{[a,b) in A:a<=x<b}, counting repeated list occurrences. Empty and reversed intervals contribute zero. On the finite common endpoint partition m_A is constant on each half-open slab. Directly from clip, using multiplicities of the cartesian-product list,

  m_inter(A,B)(x)=m_A(x)m_B(x).
  length(A)=sum_slab width*m_A.
  length(inter(A,B))=sum_slab width*m_A*m_B.

This is an identity of rational finite sums. Therefore

  length(inter(A,B)) <= K length(A) for every A

holds iff K>=max_x m_B(x) (for K>=0). Sufficiency is termwise. Necessity: if max is positive, choose A to be a single nonempty rational interval in a highest-multiplicity slab. It attains the maximum exactly. If B is empty semantically, norm is zero. In particular the source's K=1 is equivalent to pairwise disjointness of nondegenerate listed intervals, with no ordering assumption; degenerate/reversed elements are harmless. Norm is a sufficient but nonminimal computational hypothesis.

For a sequence B1,...,Br, the corresponding optimal bound is max_x product_i m_Bi(x), frequently strictly smaller than product_i max m_Bi, because worst slabs need not meet. Iterating the same B multiplies the worst length by precisely (max m_B)^r. Semantic intersection is idempotent while raw list measure need not be: two identical copies of [0,1) quadruple the list length after clipping the list against itself (relative to one copy), and B clipped r times has total 2^r. This is a genuine marked multiplicity loss.

## 2. Minimal list normalization preserving every future raw clip

A nonnegative integer step profile m with compact rational support is represented by its horizontal layers {m>=j}, j=1,...,max m. Each is a disjoint union of maximal half-open intervals. Keep one list interval for each connected component in every layer. This has exactly the same m, not only the same union or length.

If jump Delta_i=m_i-m_(i-1) at the ordered endpoints, with the outside level zero, the exact minimum number of nondegenerate unweighted list intervals realizing m is

  N_min=sum_i max(Delta_i,0).

Each interval supplies one positive start, and at any endpoint at least Delta_i starts are needed when Delta_i>0. Horizontal layers attain the lower bound: exactly max(Delta_i,0) layers open there. Hence this gives the optimal raw list compression by a sweep, without mistaking indistinguishable membership for duplicate-free counting.

Stronger separation: two raw lists have identical length after clipping against *every* single rational interval iff their profiles agree. If two profiles differ, probe a nonempty common endpoint slab where they differ. This is an exact dual observer, not only a total-mass observer. Sorting endpoints and aggregating each start (+1) and end (-1) takes O(N log N); subsequent joint products or interval sums take a common linear endpoint merge. Invariant-free semantic clips remain exactly valid, while normalization into weighted slabs preserves all future raw-length calculations.

If both inputs are Norm, remove empty clips from the source quadratic list; the remaining intervals in its A-major order are disjoint, increasing and nondegenerate, hence Norm. The same nonempty list can be produced in O(|A|+|B|) comparisons via the two-cursor algorithm: output a positive intersection then advance whichever right endpoint is less, both if equal.

## 3. Pointwise closed safety requires a second register

The source is explicitly half-open. To test norm(vt)>=h, the true pass set is closed on the circle. Its finite atom model is the ordered open slabs plus the named endpoint bits recording membership at each breakpoint. Every Boolean set operation is coordinatewise on both kinds of atom; measure ignores endpoint bits. For a closed set, all endpoints adjacent to a chosen open slab are forced in, so only the isolated included points outside the closure of the chosen slabs need a sidecar. On a fixed grid, those isolated-point bits are independently selectable among endpoints with both adjacent slabs absent. Thus k such eligible positions really require k bits for exact membership; raw length cannot recover any of them. Example [0,1] intersect [1,2] is a singleton, while the half-open versions have empty intersection. This does not contradict the correctly stated half-open mem_inter.

At the strongest ordinary consecutive body, speeds 1,...,n-1, h=1/n, the complete safe set modulo 1 is exactly

  {j/n : 0<=j<n, gcd(j,n)=1}.

Proof: the n points 0,t,...,(n-1)t on the circle are pairwise separated by at least 1/n, since every difference is one of the given speeds. Their n consecutive cyclic gaps then all equal 1/n; t is j/n and the points are distinct iff gcd(j,n)=1. Conversely every such primitive numerator gives exactly those equally spaced points. Thus there are phi(n) witnesses but zero Haar mass, and no nonempty half-open rational interval can represent this safe set faithfully. At n=14 the six witnesses are j=1,3,5,9,11,13, a clean reason a purely interval-length engine can miss the endpoint case.

For rational ruler spacing p=1/V with phase c, the exact number of ruler points t=(j+c)/V in [a,b) is max(0,ceil(Vb-c)-ceil(Va-c)); in (a,b) use max(0,ceil(Vb-c)-floor(Va-c)-1). A singleton a is hit iff Va-c is an integer. These formulas complete an endpoint-aware ruler read. The source's complement and wrapping gaps can be implemented by splitting at all endpoints and applying the same half-open or point convention, with no real-analysis oracle.

## 4. Exact replay

Enumerated 651 raw lists of up to two intervals on integer endpoints 0,...,4, including repeats and reversed pairs. All minimal representations preserve profile and length; all 423,801 ordered pair products agree with direct quadratic clipping; all 410 nonempty profiles achieve their sharp operator norm on a one-cell probe. Also 3,239 literal residue checks for n=2,...,80 verify the primitive consecutive witnesses. The all-n statement uses the circle spacing proof above, not extrapolation.

```js
let I=[];for(let a=0;a<=4;a++)for(let b=0;b<=4;b++)I.push([a,b]);
let L=[[]];for(let a of I){L.push([a]);for(let b of I)L.push([a,b])}
function m(A){return Array.from({length:4},(_,x)=>A.reduce((s,[a,b])=>s+(a<=x&&x<b),0))}
function len(A){return A.reduce((s,[a,b])=>s+Math.max(0,b-a),0)}
function clip(A,B){return A.flatMap(([a,b])=>B.map(([c,d])=>[Math.max(a,c),Math.min(b,d)]))}
function layers(m){let L=[];for(let h=1;h<=Math.max(0,...m);h++){let start=-1;for(let i=0;i<=m.length;i++){if((m[i]||0)>=h&&start<0)start=i;else if((m[i]||0)<h&&start>=0){L.push([start,i]);start=-1}}}return L}
let products=0,sharp=0;for(let A of L){let a=m(A),B=layers(a),cost=a.reduce((s,v,i)=>s+Math.max(0,v-(a[i-1]||0)),0);if(B.length!==cost||String(m(B))!==String(a)||len(B)!==len(A))throw Error("layer");if(Math.max(...a)>0){let i=a.indexOf(Math.max(...a));if(len(clip([[i,i+1]],A))!==Math.max(...a))throw Error("norm");sharp++}
for(let C of L){let n=m(C),D=clip(A,C),q=a.map((v,i)=>v*n[i]);if(String(m(D))!==String(q)||len(D)!==q.reduce((a,b)=>a+b,0))throw Error("product");products++}}
let g=(a,b)=>b?g(b,a%b):a,endpoint=0;for(let n=2;n<=80;n++)for(let j=0;j<n;j++){let ok=true;for(let s=1;s<n;s++){let r=(s*j)%n;if(Math.min(r,n-r)<1){ok=false;break}}if(ok!==(g(j,n)===1))throw Error("endpoint");endpoint++}
if(L.length!==651||products!==423801||sharp!==410||endpoint!==3239)throw Error("counts");
```

## Archive and peer crosswalk

- [Reciprocal Laurent boundary jet](https://github.com/eliottcassidy2000/math/commit/d5545210bc3a6220563e8e0c7fac19029f3ec92e) identifies the exact missing wall sidecar rather than changing the interior map. The endpoint bits here are the corresponding literal boundary state.
- [A203069 actual path vs legal-sum frontier](https://github.com/eliottcassidy2000/math/commit/a4004ac93aaa1ff04413eef6dda9b39ab68be83c) warns that clipping out labels changes adjacency. Half-open library semantics must not silently become closed endpoint semantics.
- [Macroscopic square-sum conflict matching](https://github.com/eliottcassidy2000/math/commit/81e248d9c83de660ea84bd35066c9bd6bcd55873) keeps physical endpoint multiplicity distinct from total edges, as m here keeps physical slab multiplicity separate from total length.
- [Archived AP11 endpoint audit](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/lrc14_eleven_plus_two_isolated_endpoint_audit_thm3878.out) already distinguishes Haar mass zero and pointwise witnesses; the consecutive body proves the need for this register at every n. Hadamard's contemporaneous dyadic square-image gate similarly requires a final named digit after coarser eligibility; the shared mechanism is loss of a decisive sidecar, not an equality of the two problems.
