# Erdős #142: adaptive affine banks and a uniform ceiling on popular reflected owners

Follow [the fixed-center moving-seam bound](https://github.com/eliottcassidy2000/each-problem/commit/f800d9947f787c5e3494317c79ac766a602352d2) and [the equality graph](https://github.com/eliottcassidy2000/each-problem/commit/ffc0be6e1306652aab7fbb814a953cad595c1e3f). The following two results genuinely allow the bank to vary with the seam. The second, a ceiling for heavily incident centers, quantifies over *all* centers simultaneously.

Use an actual 3-AP-free parent A⊂[0,N), |A|=R. Scan h_j=h₀+dj, j=0,...,H−1, odd h_j, d positive even, with 6h_max≤N and h_max≤2h_min. Let δ=r₃(H)/H. Remove the tail and one lift per collided residue modulo 3h_j, permitting arbitrary collision choices. Equality edges are in the two physical middle lanes b=0,1, namely [h_j,2h_j), [4h_j,5h_j). Their distinct occupied endpoints satisfy a+a'=2w+3h_j(2b−1), where w∈A is an outside center. For a fixed w each lane contributes a matching, hence total E_j(w)≤R/2.

## 1. Affine-track complexity extends the fixed-bank conclusion

Allow a predeclared list of affine tracks w_j=u+v j (integer on its domain) whose domains are arbitrary arithmetic progressions of seam indices. For a track of domain length L, sum all its actual E_j(w_j) over that domain. If v is nonzero, the track itself is injective affine: at most r₃(L) indices have w_j∈A. At each such index the matching bound is R/2. If v=0, it is the original fixed-center proof on that AP, since for each endpoint its lane is unique across the scan and the potential reflected partner is injective affine in the domain parameter. Thus in either case
Σ_(j in domain) E_j(w_j) ≤ R r₃(L)/2.
This includes the previously unaddressed resonant center slope v=±3d/2, when the partner can remain fixed: the moving center itself then supplies the AP-free constraint.

A seam-dependent selected bank may choose ANY sublist of the tracks at each j. If there are K full-length tracks, total mean deletion cost, beyond tail trim, to clear collisions plus every selected equality edge while keeping the surviving selected outside centers is at most (1+K/2)δR. More generally the sufficient cost is [δ+(Σ_t r₃(L_t))/(2H)]R. Delete one middle endpoint per charged edge, which cannot create other edges. A piecewise affine bank or periodic-affine bank can use its segment/residue-class tracks; no independence between the selection and A is assumed. In particular a persistent cR charge on fraction β of seams requires Σ_t r₃(L_t)/H≥2(cβ−δ) for every such cover. This is an adaptive-description-complexity constraint, not a bound for arbitrary choices with high-complexity trajectories.

## 2. Every sufficiently popular center is rare, even under arbitrary adaptive selection

First prove an independent AP-free reflection packing lemma. For any finite 3-AP-free C of size B>0, define C_s={a∈C:s−a∈C}, r_s=|C_s|. For s≠t, an element a of C_s∩C_t gives the pair s−a,t−a∈C at difference t−s. The graph of difference t−s on C is a matching: two incident edges would give a nontrivial 3-AP. Thus |C_s∩C_t|≤B/2. In particular r_s+r_t≤3B/2, so there is at most one s with r_s>3B/4.

For θ>1/√2, let M be the number of sums with r_s≥θB. If M>0, write d_a for membership multiplicity. We have Σ_a d_a≥MθB and by Cauchy-Schwarz
Σ_a d_a(d_a−1)≥ B(M²θ²−Mθ)
(the quadratic increases on the relevant range). On the other hand summing pair intersections gives ≤ M(M−1)B/2. Hence
M≤floor((θ−1/2)/(θ²−1/2)).
For θ>3/4 use the improved bound M≤1. Call these bounds M_θ. They do not depend on B or the actual positions.

Now stabilize the two physical middle lanes by retaining only C₀=A∩[h_max,2h_min) and C₁=A∩[4h_max,5h_min). Their fringe losses are at most 3(h_max−h_min) and 9(h_max−h_min), respectively, uniformly across seams. If desired remove all bands where any of the six lane labels changes, total length at most 21(h_max−h_min); tail after 6h_max is separate. For an extremizer and a sublinear window H=N^(1/4), the fringe plus tail (if scan ends at the last permissible h) is o(R) by the standard ternary digit lower construction. Let B_b=|C_b|. Ignore empty lanes. At any seam, if some surviving center has at least θ B_b/2 edges between retained sites of lane b, its reflection sum s=2w+3h_j(2b−1) satisfies r_s(C_b)≥θ B_b. This is true regardless of the collision trim, because deleting middle points can only reduce the edge count.

There are at most M_θ such physical sums per stable lane. For each fixed s, the corresponding possible center
w_j=(s−3h_j(2b−1))/2
is either never integral (parity mismatch) or a nonconstant integer affine progression. Therefore it hits A in at most r₃(H) seams. Taking the union over the two sets of popular sums gives
# seams with ANY center heavy in ANY stable lane ≤ 2 M_θ r₃(H).
Equivalently, for fixed θ>1/√2, on all but O_θ(δ) of seams *every* center has strictly fewer than θ B_b/2 edges within each stable lane. No restriction on size or complexity of the adaptive bank is needed for this ceiling. For θ>3/4 only 2δ fraction can have such a center. The fringe can be restored in the statement at a cost of at most its size in extra matching edges.

The result is limited but is a genuine change of quantifier: heavy individual centers cannot hide in arbitrary seam-dependent choices. It does not bound the union of many lighter matchings, so does not prove a signed mean for r₃(N), or settle whether many low-degree centers can collectively force a large deletion loss. Also, if preserving the selected centers is *not* required, any short adaptive bank can simply be removed at cost its cardinality; the preservation distinction is essential.

## Three older lenses

- [Littlewood's million-width two-center screen](https://github.com/eliottcassidy2000/math/blob/38bb361092b6af7b985e8bf32277ac40124f514f/research/littlewood-gilbreath-octic-two-center-radius-and-reflection-path-screen.md) enumerates reflection centers through a constrained arithmetic progression of starts. Affine center tracks here supply an AP-free scan bound rather than a moment-integrality screen.
- [Square-sum palette and physical reflection composition](https://github.com/eliottcassidy2000/math/blob/38bb361092b6af7b985e8bf32277ac40124f514f/research/first-25-square-sum-cycle-palette-and-five-edge-repair.md) keeps the actual affine reflections distinct from their parity labels. Here two reflections compose to the fixed-difference matching that controls their common endpoints.
- [Erdős #25 anchored variance beyond private coprime packing](https://github.com/eliottcassidy2000/math/blob/38bb361092b6af7b985e8bf32277ac40124f514f/research/heraclitus-erdos25-anchored-variance-beyond-coprime-packing.md) uses a second-moment rather than an independence requirement. Here the affine overlap multiplicities and Cauchy bound put the heavy bank into a fixed finite list of possible reflection sums.

## Exact replay

11,176 packing/track checks on 400 deterministic greedy AP-free parents; H=8, h0=101,d=2. The heavy-reflection scan tests actual parent membership for every candidate owner. The track tests count all actual same-lane reflected partners, even before collision clearing, and thus bound the trimmed edges. All pass, including 87 nonzero heavy scan cases.

```js
function ap(S,x){for(let y of S){if(S.has(2*x-y)||S.has(2*y-x)||((x+y)%2===0&&S.has((x+y)/2)))return true;}return false}
let seed=17;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
function r3(n){let best=0;for(let mask=0;mask<1<<n;mask++){let S=new Set();let ok=true;for(let i=0;i<n;i++)if(mask>>i&1){if(ap(S,i)){ok=false;break;}S.add(i)}if(ok)best=Math.max(best,S.size)}return best}
let checks=0,nonzero=0;
const H=8,h0=101,d=2,hmax=h0+d*(H-1),N=6*hmax,r=r3(H);
for(let trial=0;trial<400;trial++){
 let arr=Array.from({length:N},(_,i)=>i);for(let i=N-1;i>0;i--){let j=rnd()%(i+1);[arr[i],arr[j]]=[arr[j],arr[i]]}
 let A=new Set();for(let a of arr)if(!ap(A,a))A.add(a);
 for(let b of [0,1]){
 let C=[...A].filter(x=>x>=((b===0)?hmax:4*hmax)&&x<((b===0)?2*h0:5*h0)),B=C.length;if(!B)continue;
 let sums=new Map();for(let a of C)for(let w of C)sums.set(a+w,(sums.get(a+w)||0)+1);
 for(let [p,q] of [[3,4],[5,7],[4,5],[9,10]]){let heavy=[...sums].filter(([s,c])=>q*c>=p*B).map(([s])=>s);let M=heavy.length; if(M*(2*p*p-q*q)>q*(2*p-q))throw Error("packing");
 let marks=0;for(let j=0;j<H;j++){let h=h0+d*j;if(heavy.some(s=>(s-3*h*(2*b-1))%2===0&&A.has((s-3*h*(2*b-1))/2)))marks++}
 if(marks>M*r)throw Error("scan");checks++;if(marks)nonzero++;
 }
 }
 for(let t=0;t<20;t++){let u=rnd()%N,v=(rnd()%17)-8,total=0;for(let j=0;j<H;j++){let w=u+v*j,h=h0+d*j;if(!A.has(w))continue;for(let b of [0,1]){let L=b===0?h:4*h,U=b===0?2*h:5*h;if((w>=L&&w<U))continue;for(let a of A)if(a>=L&&a<U){let z=2*w-a+3*h*(2*b-1);if(z>a&&z>=L&&z<U&&A.has(z))total++;}}}
 if(2*total>A.size*r)throw Error(JSON.stringify({trial,u,v,total,R:A.size,r}));checks++;
 }
}return {checks,nonzero,r,H};
```
