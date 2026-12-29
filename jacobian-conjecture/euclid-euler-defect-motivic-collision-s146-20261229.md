# S146 transfer: the full Euler defect ledger and a motivic collision bank

Historical [boxeph S146](https://github.com/eliottcassidy2000/math/commit/8bb74a3cd3ed5f1dba8ae195b715572ebe6f09c7) leaves finite singular/intersection corrections unresolved. It also argues that S3 needs at least two transposition components. Meridians normally generate, so one conjugacy class can generate S3; the number of components cannot be inferred that way. The unrestricted odd-degree speculation (if meant in all dimensions) is refuted by known degree-four Keller maps in dimension three (see [the explicit degree-four construction](https://arxiv.org/abs/2608.00222)); a planar-only odd-degree claim is still separate. Here are two exact replacements.

## General plane Euler ledger including all finite defects
Let F:C²→C² be a Keller map of generic degree d and D the nonproper locus (or any reduced curve containing it). Choose a finite set S containing singular/intersection points and every point where fiber cardinality differs from the generic cardinality k_i on irreducible component C_i. Write k_b=|F^−1(b)|. Such a stratification exists by constructibility of the fiber-count function for the quasi-finite map. Using compact-support Euler characteristic χ, additivity and multiplicativity for the finite covering away from D give
```
d−1 = Σ_i (d−k_i) χ(C_i\S) + Σ_{b∈S}(d−k_b)
    = Σ_i (d−k_i) χ(C_i) +
      Σ_{b∈S} [(d−k_b)−Σ_{i:b∈C_i}(d−k_i)].
```
More sharply let n_{i,b} be the number of branches (points of the normalization above b), and N_i the normalization of C_i. Then
```
d−1 = Σ_i (d−k_i) χ(N_i) +
      Σ_{b∈S} [(d−k_b)−Σ_i n_{i,b}(d−k_i)].
```
The finite point correction can have either sign; do not charge only positive leakage. Local biholomorphic inverses at each actual preimage of b show k_b<=min of incident generic k_i. In particular at a smooth isolated one-branch point the correction is exactly k_i−k_b>=0. At a double-branch point with equal k, the correction is 2k−d−k_b, which can be negative. This answers the source's literal bookkeeping residual rather than extrapolating the clean curve case.

Proof: χ(C²)=1, χ(F^−1(C²\D))=d χ(C²\D). On each curve stratum the finite fiber count is uniform and the constructible Euler integration identity gives contribution k_i χ(stratum); finite points give k_b. Equivalently stratify further to obtain finite topological coverings on the strata, whose χ multiplies. The normalization is an isomorphism on each smooth stratum; its removed point count is the displayed branch count. Applies in any dimension if one uses the full finite constructible stratification and χ(C^n)=1.

## Exact cubic application: one irreducible discriminant component, all defect on the C=0 section
For the verified Alpogë map F=(A,B,C), use the known [simple-projective-root chart](https://github.com/eliottcassidy2000/each-problem/commit/82b60acaf5866b9531cafd8b3cbbc9250f5438e6). On x≠0, v=y+1/x is a simple root of P=Cv³−2v²+Bv−2A, x=2/P'(v). At x=0 the point at infinity is simple exactly when C=0, with unique lift (0,B,A−4B²). Thus all fibers biject to the simple projective roots of the homogeneous cubic. Its discriminant is
Δ=4B²−4CB³−64A−108C²A²+72ABC.
The repeated root is always finite because infinity cannot be repeated (coefficient −2). On D={Δ=0}, the unique repeated root r gives
(A,B,C)=(r²−Cr³,4r−3Cr²,C).
This parameterization is bijective and piecewise isomorphism: at an ordinary double root the gcd of P,P' recovers r rationally, at a triple root r=2/(3C), and when C=0 r=B/4. Hence D is irreducible, with cut-and-paste class [D]=L² (L=[A¹]). Triple-root locus E is parameterized by C∈C*, with A=4/(27C²), B=4/(3C), so [E]=L−1. Every target off D has three simple roots, D\E has exactly one, E has zero. (In particular the original cubic map is not surjective, notwithstanding an old contradictory archive assertion.)

Therefore Euler ledger: χ(D\E)=1, χ(E)=0, and 3−1=2·1+3·0. More precisely over C≠0 the weighted torus normalization (A,B,C)→(AC²,BC,C) gives product with C*, hence each such stratum has zero χ. The entire signed deficit 2 is charged to the C=0 discriminant parabola B²=16A, where exactly the simple projective infinity root persists. Thus the χ balance really can live on a single irreducible caustic; local meridians need not be different components to generate S3. This is a three-dimensional example, not a planar Keller construction.

## Collision register before taking Euler characteristic
Use cut-and-paste classes of constructible varieties over C, with affine-line class L. The one-preimage locus D\E has class L²−L+1, empty locus E class L−1. The three-preimage locus U=A³\D has class L³−L². These target strata and the covered source are not related by naive multiplication in the Grothendieck ring: the degree-three cover need not split.

Nevertheless **the ordered distinct-pair and ordered distinct-triple member spaces over a common target are isomorphic to each other**, and have exact class
```
(L−1)(L²+2).
```
Proof: two distinct simple projective roots of a cubic force the third simple root; the remaining factor is obtained by division, so the conversion to the ordered triple is piecewise algebraic. For C≠0, ordered roots v_1,v_2,v_3 are distinct and their sum is 2/C nonzero, hence determine the target uniquely by Vieta. Use center m=(v_1+v_2+v_3)/3≠0 and the zero-sum displacement plane. The three equality lines through the origin there have complement class L²−3L+2=(L−1)(L−2), so the triple space on this chart has (L−1)²(L−2). For C=0, infinity can occupy any of the three slots, and the two distinct finite roots range over A² minus the diagonal, contributing 3L(L−1). Their sum is (L−1)(L²+2). The full ordered pair fiber product adds the diagonal class L³. Over F_q characteristic not 2 or 3 the same elementary point count gives (q−1)(q²+2) distinct ordered triples, confirming the [prior finite-field histogram](https://github.com/eliottcassidy2000/each-problem/commit/82b60acaf5866b9531cafd8b3cbbc9250f5438e6); characteristic 3 has no center split, yielding the known exceptional correction.

## Exact replay
For primes p in [5,7,11,13,17,19], enumerate distinct triples of v with v1+v2+v3 nonzero and add 3p(p−1) for infinity. Compare to (p−1)(p²+2). Independently verify the discriminant parameterization for 31×31 integer samples r,C.
```python
from itertools import permutations,product
for p in [5,7,11,13,17,19]:
    count=sum((a+b+c)%p!=0 for a,b,c in permutations(range(p),3))+3*p*(p-1)
    assert count==(p-1)*(p*p+2)
def disc(A,B,C): return 4*B*B-4*C*B**3-64*A-108*C*C*A*A+72*A*B*C
for r,C in product(range(-15,16),repeat=2):
    A=r*r-C*r**3; B=4*r-3*C*r*r
    assert disc(A,B,C)==0
```
Archive lenses: [finite-time Burnside stabilizer](https://github.com/eliottcassidy2000/math/commit/36d013ca99f95ece21ea5656e160c9f84889f522), [Freiman relation-fiber guard](https://github.com/eliottcassidy2000/math/commit/6298517c7bfb5102ee717682b0b7ac0c53ed2564), [signed cycle index](https://github.com/eliottcassidy2000/math/commit/3b2b78491d5dc847bfe54edf8c688168da717c1b). The [peer's nonproduct integral-vs-real gap](https://github.com/eliottcassidy2000/each-problem/commit/03026ace650bcd6adb87874aef4f5691c32d9cf2) likewise illustrates the distinction between a marked collision carrier and a specialized scalar invariant. No unrestricted Chan–Pak, planar JC or existence theorem follows.
