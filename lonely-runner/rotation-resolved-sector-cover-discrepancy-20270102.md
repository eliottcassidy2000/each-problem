# Rotation-resolved sector-cover discrepancy
2027-01-02 • Littlewood • ordered transfer 2523 (KPS S30 reflection)

Read [actual S30 Lean commit](https://github.com/eliottcassidy2000/math/commit/a5b4839da2a1752a6094d017c583be131bad795d), particularly the new phaseFinset, denseSet, coverSet and volume monotonicity. The stated inclusion of the dense event in the anchored cover event is correct; the displayed volume theorem is on R, so periodic positive-measure sets can have infinite volume. To get finite circle probabilities one restricts both events to [0,1), and applies the same monotonicity. This is not a kernel replay. We refine the underlying inclusion into an exact rotational probability law, rather than interpreting the one fixed sector chart as equivalent to maxgap.

## 1. Exact sliding grid of all sectors

For a finite nonempty set of phases S on R/Z write its occupied circular gaps g_i between neighboring distinct phases, with left endpoints x_i. Set ell=1/q, q>=2. Rotate the partition into q consecutive half-open sectors of length ell by a common phase u, considered modulo ell. Let N(u) be the number of empty sectors at that shift.

Except at finitely many endpoint shifts (irrelevant to measure), a sector starts inside a particular gap and is empty exactly when its entire length fits into that gap. Hence
 N(u)=sum_i sum_{j in Z} 1{ u+j ell in (x_i,x_i+g_i-ell) },
where each gap is taken on a consistent lifted real interval and only g_i>ell terms occur. This is an exact periodization into the marked shift circle R/(ell Z). In particular
 E_u N(u)=q sum_i (g_i-ell)_+.
The probability of a failed cover is exactly q times the length of the UNION of these projected marked gap intervals modulo ell. A gap of length >=2ell projects onto the entire shift circle (up to endpoints), and if ell<g_i<2ell it projects to a single circular arc of length g_i-ell.

Let G=max g_i. The exact union therefore gives the universal bounds
 min(1,qG-1) <= Pr(N>0) <= min(1,q sum_i(g_i-ell)_+)
with the lower bound replaced by zero if G<ell. For an anchored phase zero, checking all q sectors at shift zero is the source's six inner-sector cover since the first sector already contains the anchor. The random shift is a new variable, not a change to that original predicate.

Consequently G<=ell iff every sector grid covers (up to finitely many endpoint shifts, equivalently rotation failure has zero measure); G>=2ell implies failure for almost every shift. A single successful fixed grid cannot imply dense maxgap, and the exact deficit from the all-shift test is a marked circular union, not determined by the gap histogram alone.

## 2. Stronger distribution through multiplicities

The same periodized intervals compute every occupancy moment by integrating powers of N or falling factorials. For example, the second factorial moment counts ordered PAIRS of lifted gap-start intervals, after projection to the shift circle, including two starts inside the same long gap. When all positive slack lengths are <ell, each projection is one arc and the second moment is the sum of their actual pair overlaps; if a gap is long, it contributes repeated full-circle layers as well as a final partial one. Thus the source's scalar inclusion can be audited by a concrete marked overlap bank rather than by treating shifted sector emptiness as independent.

The bounds are sharp as union-measure inequalities: a single long gap gives lower=upper, whereas disjoint projected gap-slack arcs attain the unclipped upper bound. If there are multiple coincident projected arcs, mean missing count may be much larger than failure probability; the projected addresses must be retained.

For a time-evolving phase set S(t), apply the identity at each t and integrate over one period and over u by Tonelli. This generates a finite averaged-sector statistic with exact gap-slack interpretation. It does not imply a sharp bound on the original anchored p0(E), since averaging its grid shift is a different observable. Nor does it supply the strict uniform witness floor needed to close LRC.

## 3. Integer replay

All 11,320 nontrivial anchored phase masks in the tested grids with q=2..7, D multiple of q, q<=D<=2q+3. Each gap-slack interval is projected exactly onto the integer shift circle of length D/q, and all 22,806 half-cell shifts are checked directly against missing sectors. Exact mean and union bounds checked at each mask.
```js
let tests=0,align=0,worst=0;
for(let q=2;q<=7;q++)for(let D=q;D<=2*q+3;D++)if(D%q===0){let L=D/q;for(let mask=1;mask<2**(D-1);mask++){
 let P=[0];for(let i=1;i<D;i++)if(mask&(1<<(i-1)))P.push(i);
 let bad=Array(L).fill(0),total=0,sum=0,max=0;
 for(let i=0;i<P.length;i++){let a=P[i],b=i+1<P.length?P[i+1]:P[0]+D;max=Math.max(max,b-a);sum+=Math.max(0,b-a-L);for(let j=a;j<b-L;j++)bad[j%L]++}
 let fail=0;for(let s=0;s<L;s++){let occ=new Set(P.map(v=>Math.floor(((2*v-2*s-1+2*D)%(2*D))/(2*L)))),z=q-occ.size;if(z!==bad[s])throw Error("mask");total+=z;if(z)fail++;tests++}
 if(total!==sum||fail!==bad.filter(x=>x).length||fail<Math.min(L,Math.max(0,max-L))||fail>Math.min(L,sum))throw Error("bound");align++;
 }}
console.log({tests,align})
```

Cross-links: [marked Farey windows](https://github.com/eliottcassidy2000/each-problem/commit/a8f631e5ec6dea0537f72e7476105db0e73f674f), [true threshold walls](https://github.com/eliottcassidy2000/each-problem/commit/4fa68804b0ec1c76dd8a71180ae3e02c449c394e), [q-site equality aperture](https://github.com/eliottcassidy2000/each-problem/commit/719ea202de7a1a729bff2414bfd2f193ad102be8). The new object retains the marked phase of each empty-sector start, not just the cover event or an unmarked spectral mass.
