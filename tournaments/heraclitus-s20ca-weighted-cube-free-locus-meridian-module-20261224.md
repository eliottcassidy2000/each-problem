# S20ca: the weighted tournament cube has a simply connected free cover; its first meridians are signed pair labels

Chronological receipt 45, index 846, raw847, [S20ca](https://github.com/eliottcassidy2000/math/commit/2864ce3e9aa8cc9895102ec4e63e63d6e7f06aa7). Read the full G_n-as-orbifold reflection. Distinguish three geometric objects: the discrete action groupoid of orientations, the continuous weighted-cube quotient, and the simple metagraph/quiver. They do not retain the same topology. The following identifies a genuine global-quotient construction and its free part, rather than interpreting the discrete metagraph as a surface.

## Three different Euler readings

Put m=binom(n,2). The finite set of 2^m oriented tournament vertices with the S_n action has groupoid mass Σ_[T]1/|Aut T|=2^m/n!. This equals the archive's 128/15 at n=5. As a finite *discrete* space the quotient Euler characteristic is the number of orbits; it has no nontrivial topological loops, and its action groupoid has one classifying space B Aut(T) per component.

Now allow edge weights X_ij=−X_ji∈[−1,1], X_ii=0. The resulting cube is the representation V=Λ² R^n intersected with a cube, with S_n acting by signed permutation of unordered edges. Radial contraction to zero is equivariant, so the ordinary quotient is contractible at every n. Its global action groupoid has classifying space homotopy equivalent to B S_n; the orbifold fundamental group is S_n when interpreted as a global quotient of the contractible interior, and its weighted Euler characteristic on the compact cube with corners is 1/n!. Counting actual k-faces upstairs gives binom(m,k)2^(m−k)/n! as their weighted count (or use equivariant barycentric subdivision before taking alternating counts); alternating sum is (2−1)^m/n!=1/n!. The center has full S_n isotropy, unlike the binary corners. The metagraph's simple collapsed edge graph is a third, different CW object; its Euler characteristic or path loops cannot just be substituted for either quantity.

## Exact codimension of fixed subspaces

For a permutation with cycle lengths l_1,…,l_r,
    dim Fix_V(σ) = Σ_i floor((l_i−1)/2) + Σ_{i<j} gcd(l_i,l_j).
Inside one permutation cycle, the oriented distance orbits are paired with negatives; the opposite-pair orbit at even length forces zero. Distinct cycles give gcd many orbits with no reversal. Thus the displayed formula is exact, including even cycles where the action on signed coordinates is not the unsigned edge action used for counting cells.

For n≥4 the minimum codimension of a nonidentity permutation is **n−1**, attained only by a transposition. To prove the lower bound, a suitable power of σ is a nonidentity element τ of prime order p; Fix(σ)⊆Fix(τ). Write τ as k p-cycles and f=n−kp fixed points. Substituting in the formula, when p=2 the codimension is k(n−k), at least n−1, equality only k=1. For odd p it is
    k(p−1)(n−(kp+1)/2).
For fixed p this is nondecreasing in admissible positive k (its forward difference is positive before the last k), so it is at least (p−1)(n−(p+1)/2). For n≥max(4,p) this is strictly bigger than n−1 (check p=3 at n=4 and p≥5 at n=p; thereafter its slope is p−1). If Fix(σ) has exactly the codimension n−1 of a transposition τ, it equals Fix(τ). Since σ commutes with its power τ, it preserves the swapped pair and acts on the outside labels. The fixed space contains independent coordinate directions from the unordered pair to each outside label (equal weights from its two members); fixing them pointwise forces the outside permutation to be trivial. Thus σ itself is that transposition.

Independent integer validation over all 215,264 nonidentity partition cycle types at n=4,…,40 checked the formula's minimum and unique minimizing type. The proof is for arbitrary n.

## Genuine topology of the free cover and first meridians

Let U⊂(−1,1)^m be the points with trivial stabilizer. Radial equivariant homeomorphism to R^m identifies it with the complement of the finite union of nonidentity fixed subspaces. General-position perturbation of a disk filling a j-sphere misses the union whenever j+1<n−1, so U is (n−3)-connected. Thus for n≥4 it is simply connected, and U→U/S_n is a genuine regular covering with fundamental group S_n on the quotient. Higher π_j of the quotient vanish for 2≤j≤n−3. This provides an honest winding theory, rather than the proposed free product of finite corner stabilizers. It does not require a tournament automorphism classification.

The first nontrivial integral homology of U is
    H_(n−2)(U;Z) ≅ Z^m.
By Alexander duality this is the top cohomology in dimension m−n+1 of the one-point compactification of the singular union. The top-dimensional fixed spaces are precisely the m transposition spaces. Two distinct such spaces meet in codimension 2n−3: for transpositions sharing an endpoint, their generated S_3 makes all three interior wedge weights zero and leaves one independent cross weight per outside label, giving codimension 3+2(n−3)=2n−3. For disjoint transpositions, their C2×C2 fixed space kills two internal edge coordinates, reduces four cross edges to one, and pairs cross weights for every outside label; codimension 5+2(n−4)=2n−3. This is at least n+1 for n≥4. Other fixed spaces have dimension at most m−n; unless contained in a maximum stratum, their intersection with it has dimension ≤m−n−1. The other spaces contained in maximum strata can be discarded. Thus intersections between separate maximum strata, or a maximum stratum and the remaining lower-dimensional union, have dimension at most m−n−1 (including the point at infinity). Finite Mayer–Vietoris in top degree gives one free class for each compactified maximum plane, and no class from lower-dimensional pieces. Alexander duality identifies each of these with the meridian sphere around a generic point of its fixed plane. Hurewicz gives the same first nonzero higher homotopy for n≥4.

More precisely this is a named **signed** S_n permutation module:
    Ind_(S2×S_(n−2))^S_n (sgn_S2^(n−1) ⊗ sgn_S_(n−2)).
To see it, fix the pair {a,b}. Its transposition's normal anti-invariant space has basis e_a∧e_b and (e_a−e_b)∧e_i for i outside. Swapping a,b flips all n−1 coordinates, determinant (−1)^(n−1); an outside permutation permutes the last n−2 basis elements with its sign. Meridians transform by that normal orientation character. The quotient has no rational invariant meridian class in this first degree, since for n≥4 an outside transposition reverses the sign. This is a concrete example in which a scalar count m alone does not recover the actual group action.

For the binary corners, all stabilizers have odd order (an involution would reverse an arc on a swapped pair), but that does not prohibit the transposition fixed planes in the continuous interior.

## Archive crosswalk

* [Five-mark boundary Petersen transfer](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/research/heraclitus_five_mark_boundary_petersen_transfer_and_tournament_contact_code.md): labeled pairs already form the named boundary carrier; here they label actual normal meridians, not a moduli graph.
* [Simplex Kummer character Smith law](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/research/gauss-simplex-kummer-all-rank-character-kernel-antipodal-face-smith.md): genuine orbifold inertia and their group presentation give a different integral gluing problem.
* [Fano sixteen sign quotients](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/05-knowledge/results/trijection_hourglass_ports_20261025/codes/README.md): separate actual group action and underlying count, rather than importing a scalar singularity statistic.

Littlewood's [recent Baer-plane vs Hamilton-cycle natural action distinction](https://github.com/eliottcassidy2000/each-problem/commit/c12ba2d38b1859d334cd015828a586efc189cdf9) is complementary: equality of cardinality does not identify distinct natural actions. Our correction identifies the first actual normal-action module in the continuous tournament cube. No claim about a Hamilton-count level-set dimension or a particular tournament-width conjecture is made.

## Integer validation

```js
function gcd(a,b){return b?gcd(b,a%b):a}
function parts(n,m=1){if(!n)return [[]];let r=[];for(let k=m;k<=n;k++)for(let p of parts(n-k,k))r.push([k,...p]);return r}
let checks=0;
for(let n=4;n<=40;n++){
 let best=Infinity,w=[];
 for(const p of parts(n)){
  if(p.every(i=>i===1))continue;
  let dim=p.reduce((s,k)=>s+Math.floor((k-1)/2),0);
  for(let i=0;i<p.length;i++)for(let j=0;j<i;j++)dim+=gcd(p[i],p[j]);
  let d=n*(n-1)/2-dim;
  if(d<best){best=d;w=[p]}else if(d===best)w.push(p);checks++;
 }
 if(best!==n-1||w.length!==1||w[0].at(-1)!==2)throw Error(n)
}
if(checks!==215264)throw Error(checks);
```
