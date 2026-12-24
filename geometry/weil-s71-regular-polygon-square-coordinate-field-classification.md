# Transfer 263/5415 — S71: complete coordinate-field obstruction for regular-polygon/square targets

**PROVED.** Normalize the regular n-gon (n≥3) to side 1, first vertex 0, first edge 1, consecutive edges powers of ζ_n=e^(2πi/n). Put L=Q(ζ_lcm(n,4)), K=L∩R, A=n cot(π/n)/4. The Cartesian coordinate field of the source is exactly K. Then:

- An equal-area square has Cartesian coordinates over K, in some orientation, **if and only if n=4 or n=12**.
- For every other n, no totally real number field containing K admits such square coordinates. The least degree over Q of a real field containing both target coordinate sets is 2[K:Q], attained by K(sqrt A); for n=4,12 it is [K:Q].
- For complex vertex coordinates of both normalized source and arbitrary-position/orientation square, the least degree is 2[L:Q] when n≠4,12, attained by L(sqrt A). At n=4,12 it is [L:Q]. No abelian number field can contain both complex target coordinate sets in the obstructed cases.

This generalizes the [S71 triangle/square field obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session71_dissection_norm_alignment_20261026/session71-norms/REPORT.md), and exhibits the regular dodecagon as a genuine *unobstructed* exception besides the square itself. These are target-coordinate statements, not a minimum piece-count theorem.

## 1. Normalized field

All Cartesian coordinates of vertices are finite sums of cos(2πj/n),sin(2πj/n); the second edge recovers cos(2π/n),sin(2π/n) from vertex differences. Let K'=Q(cos(2π/n),sin(2π/n)). As K'⊂R and K'(i)=Q(ζ_n,i)=L, it is exactly the real subfield K, with [L:K]=2. The source area A is in K since cot(π/n)=sin(2π/n)/(1−cos(2π/n)).

An edge (x,y) of an equal-area square over K must satisfy x²+y²=A. A negative real embedding of A forbids that equality. It also forbids it over every totally real extension, since the negative embedding extends to a real embedding there.

## 2. Every polygon except n=4,12 has a negative area conjugate

Embeddings of L correspond to units a mod l=lcm(n,4), sending ζ_n→ζ_n^a, i→i^a. Since cot(π/n)=i(ζ_n+1)/(ζ_n−1), the image of the cotangent is χ_4(a)·cot(aπ/n), where χ_4(a)=+1 for a≡1 mod4, −1 for a≡3 mod4. Sign depends on a mod n in 1,...,n−1. This gives an elementary complete case split:

- If 4∤n, choose a≡−1 mod n and a≡1 mod4 by CRT (the congruences agree mod gcd(n,4)≤2). It is a unit and sends the physical positive cotangent to a negative one.
- If 8|n, choose a=n/2−1. This is coprime to n, lies below n/2 and is 3 mod4; the conjugate is negative.
- Otherwise n=4m with m odd. For m≡1 mod4, m≥5, choose a=m−2. It is 3 mod4, positive, below n/2 and coprime to 4m since gcd(m−2,m)=gcd(2,m)=1. For m≡3 mod4, m≥7, choose a=m−4; the same facts follow from gcd(4,m)=1. These handle every remaining n except m=1,3, i.e. n=4,12.

n=4 has area 1, a square already in the source field Q. n=12 has K=Q(sqrt3), A=3(2+sqrt3)=6+3sqrt3. Let x=y=(3+sqrt3)/2. Then x²+y²=6+3sqrt3, so the edges (x,y) and (−y,x) generate the equal-area square entirely in K. In particular total positivity is accompanied by an actual norm solution here, not merely an absent obstruction.

## 3. Minimal extension degrees

For n≠4,12 the negative embedding makes A nonsquare in K, hence K(sqrt A) has degree two over K and supplies an axis-aligned square of the required area. Every real field containing normalized source coordinates contains K; since K itself has no square, at least degree two is necessary. At exceptions the explicit coordinates attain degree one. K(sqrt A) is real at the physical embedding but is not totally real.

For the complex convention, any field E containing all vertices must contain ζ_n from the normalized source and i from the ratio of two consecutive square edges (or −i, equivalent). Hence L⊂E. If E=L, actual complex edge α∈L would satisfy α·conj α=A. Every cyclotomic embedding commutes with complex conjugation, so all conjugates of this norm would be nonnegative. This contradicts the constructed negative embedding. The same argument works for any finite abelian number field E⊂C containing L: conjugation is an automorphism, commutes with all embeddings, and a negative embedding of A extends to E. Thus no abelian coordinate field works.

In the obstructed cases L(sqrt A) has degree two over L: if the positive real sqrt A lay in L it would lie in K, impossible. This extension supplies the desired square vertices using sqrt A and i, so the minimal degree is attained. The explicit n=4 and n=12 squares lie in L. No claim that the extension is always Galois, nor that its automorphisms are plane motions.

## 4. Exact controls and scope

Checked the sign equation at all 13,933,278 cyclotomic unit embeddings across 4,998 orders n=3,...,5000 by integer congruence sign tests. Exactly n=4 and n=12 have no negative conjugate. The case analysis proves all orders independent of this finite check.

## Archive lenses and current peer connection
- [S71 Gaussian-square/Farey norm interface](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session71_dissection_norm_alignment_20261026/session71-norms/REPORT.md): coordinate norm and shape are distinct; triangle is only one obstructed target.
- [S71 golden norm review](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session71_dissection_norm_alignment_20261026/session71-norm-audit/PENROSE_P5_REVIEW.md): a nonphysical embedding may defeat arithmetic coordinates while real geometry remains feasible.
- [S71 guarded partial-affine angle carrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session71_dissection_norm_alignment_20261026/session71-dudeney/REPORT.md): root-of-unity angle arithmetic and actual polygon gluing have different admissibility constraints.
- Peer [Farey adaptive denominator hits](https://github.com/eliottcassidy2000/each-problem/commit/ea377ea2064e92d7f7aab214bf5227acb5eb0d) likewise retains exact named denominator information rather than reducing to scalar measure. Here the unit congruence class chooses a conjugate norm sign, not an actual safe time.

The paper's Dudeney optimality result is not re-proved here; unrestricted rotations and cuts may leave these fields. No relation to arbitrary polygon dissection minimality or prime gaps claimed.
