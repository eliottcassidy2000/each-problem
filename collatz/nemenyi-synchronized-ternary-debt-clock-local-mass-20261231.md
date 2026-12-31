# Sharp synchronized ternary inverse clocks: uniform local cylinder mass, at every positive 3-unit

2026-12-31. This extends the [physical variable-length ternary tree](https://github.com/eliottcassidy2000/each-problem/commit/b1572d9cf2e897f1b3fb3b9bd5ac034b731149b0) to equal-time depth. Compare the assumptions of [Agreement.bump in the pinned GLn source](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L13241-L13440), where a uniform ball-mass lower bound is needed for a uniform cutoff. The displayed source contains sorry placeholders; no Lean verification is claimed here.

## Clock theorem

Use the shortcut map T(n)=n/2 for even n and (3n+1)/2 for odd n. In inverse chronological order E(n)=2n, O(n)=(2n-1)/3, the latter permitted only for n=2 mod 3. Call a positive target fertile if 3 does not divide it. Keep only paths with fertile endpoints (then every intermediate vertex is fertile, since from a multiple of three only E is permitted). The debt of a word of length l with o odd letters is D=7o-4l, charging +3 for O and -4 for E. A cap is required for every prefix including the empty one.

At every fertile target there are three distinct positive fertile predecessors at the same exact shortcut depth L, with nonpositive total debt, as follows:
* L=6, caps 3 in both directions;
* L=7, cap 0 in forward chronological order (cap 3 in reverse);
* L=8, cap 0 in both directions.
Each of these three universal synchronized depths is sharp, even if arbitrary legal multi-O paths are allowed.

Proof: 2 has order 6 mod 9. Exactly two k in any six consecutive integers satisfy 2^(k+1)n=4 or 7 mod 9. Then E^k O is integral and fertile, and can be padded to exactly L by E^(L-1-k). Choose k=0,...,5 for L=6 or 7, and k=1,...,6 for L=8. The other word is E^L. Each one-O word has total 7-4L<0 and prefix debt at most 3 from either end. A guard of zero is attained from any end at which there is at least one E before O. That gives the three clocks. Determinism of T makes the three endpoints distinct because the six/seven/eight chronological parity words differ. For every macro the endpoint is either 2^L n or (2^L n-2^(L-1-k))/3, strictly larger than n and at most 2^L n. This includes root 1; the macro itself never fixes the root.

Sharpness at L=5: n=7 has exactly the fertile inverse words EEEEE and EEEOE. At L=6, n=7 has only EEEEEE, EEEEEO, EEEOEE, EEEOEO; the second and fourth violate forward cap zero. At L=7, n=8 has only two words satisfying BOTH zero caps, EEEEEEE and EEEEOEE (full bank below). Appending E to a shorter admissible inverse word preserves both previously satisfied guards and fertility; hence failure one rung earlier also excludes every smaller L. These are arithmetic certificates, not an empirical extrapolation.

## Uniform physical branching and the exact local mass

Iterate any one of the clocks. Each vertex has three named successors; deterministic T^L recovers the parent, and different generations cannot coincide because all chosen macros increase height. Thus this is an actual embedded full ternary tree of positive integers above ANY fertile root n, not only above a vertex known to reach 1. Every descendant returns to its marked root under T^(Lh); at level h there are exactly 3^h distinct chosen endpoints no larger than 2^(Lh)n. All concatenations satisfy the corresponding directional guards because each completed block has nonpositive total debt. A root divisible by three has a single infinite even chain in the inverse graph, so a uniform ternary lower bound on ALL positive roots is false.

On the root-first binary inverse-word cylinder space with fair independent symbol measure, each completed named block has conditional cylinder mass 2^(-L). With geometric prefix survival factor rho per bit, replace it by x^L where x=rho/2. Thus every chosen macro has exactly the same phase price, independently of root and depth. At scale h a relative cylinder has mass x^(Lh); the total mass of the selected depth-h cylinders is (3x^L)^h. At rho=49846957/50000000 the one-block prices for L=6 and 8 are 0.01534023126... and 0.00381161659... . Normalizing *within the selected depth-h tree* gives uniform ternary mass 3^(-h), consistent under truncation. This is a literal root-first code measure, NOT a positive Haar mass of the set of physical integer ancestors of a fixed n; fixing an integer endpoint makes that latter assertion nonsensical. A nonzero local conditional price can coexist with exponentially vanishing total ambient mass.

The selected tree has an exact address-space identification with balanced-base-seven digits -1,0,1. For two rays first differing after h common letters, the address distance lies between (2/3)7^(-h-1) and (7/3)7^(-h-1), by bounding the remaining tail by 2 sum_{j>=h+2}7^(-j). The inverse-word metric 2^(-Lh) is therefore a snowflake-comparable metric. This is not an identification of actual chronological integer endpoints with a 7-adic limit. For a separate Banach metric on the integer macro vertices, give a parent-child edge into depth j length lambda^j, lambda>1. The root-fixing T^L parent map (declared absorbing at the marked root) contracts the path metric by at most 1/lambda because each noncollapsed edge goes to an edge of length lambda^(j-1). The discrete positive minimum edge distance makes this metric complete. Fixed point is the marked root by construction. Nothing asserts that all positive integers belong to its tree.

This supplies the precise analogue of a uniform positive local charge: at any fixed relative resolution h it is x^(Lh), or 3^(-h) for the normalized selected tree, across every fertile root. No bound independent of resolution, and no common physical root or absolute-height cap independent of n, follow. The global Collatz obstruction remains.

## Reproducible exact sharpness checks
```js
function leaves(n,L) {
  let a=[[n,""]];
  for(let i=0;i<L;i++) a=a.flatMap(([v,w])=>[
    [2*v,w+"E"], ...(v%3===2 && (2*v-1)/3%3!==0 ? [[(2*v-1)/3,w+"O"]] : [])
  ]);
  return a;
}
function guard(w,cap) {
  let d=0;
  for(const c of w){d+=c==="O"?3:-4;if(d>cap)return false;}
  return d<=0;
}
const rev=w=>[...w].reverse().join("");
for(const [L,n,f,b] of [[5,7,3,3],[6,7,0,3],[7,8,0,0]]) {
  const a=leaves(n,L).filter(([v,w])=>guard(rev(w),f)&&guard(w,b));
  if(a.length!==2)throw Error("sharpness");
  console.log(L,n,a);
}
for(const [L,f,b] of [[6,3,3],[7,0,3],[8,0,0]]) {
  for(let n=1;n<=3**(L+1);n++)if(n%3!==0) {
    let a=leaves(n,L).filter(([v,w])=>guard(rev(w),f)&&guard(w,b));
    if(a.length<3)throw Error("lower bound");
  }
}
```

The finite replay covers 1,458 + 4,374 + 13,122 = 18,954 unit residue addresses. The direct proof is global.

## Three archive lenses
- [Exact-time inverse stationary law](https://github.com/eliottcassidy2000/math/commit/196941527e9ebed8ead926a9cd2648b277678497) normalizes *average* branch density on ternary target cylinders. This uniform selected-tree lower subfamily does not supply the corresponding stationary density bound.
- [Adaptive irregular-tree port rank](https://github.com/eliottcassidy2000/math/commit/c5f8dc811cd8a42128a826b756fa6b2cb53bd85c) gives exact distance-query rank 2h for a full ternary tree with equal-depth leaves; the synchronized clock now literally supplies equal-depth physical macro addresses. This refers to intrinsic tree distances only.
- [Heptagonal cubic from guarded Hamming lifts](https://github.com/eliottcassidy2000/math/commit/2f0f329e6cc77dc6745266007d10dd554064f12d) distinguishes endpoint metric from intermediate paths. The new fixed-length code keeps the intermediate parity debt; even this does not identify the physical endpoint compactification with the heptagon.
