# A heptagon Moore-cover clock, physical ternary subtrees, and one-step payment

The three distinct objects in the old [nested bucket / Moore / Berggren atlas](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/nested_bucket_ternary_moore_cover_berggren_20261208.md) now arise in a single literal construction: the odd cyclic cover, the ternary precision tree, and the actual inverse Collatz tree. The construction gives a genuine first-power payment for a specified part of the physical forest. It does not show that every positive integer is in the basin of one.

## 1. The odd degree-two Moore tower is an exact exponent clock

Fix an odd positive target y with 3∤y. Let k_par be 1 or 2, chosen so 2^(k_par)y≡1 mod 3. Every odd accelerated predecessor is

    x(j)=(2^(k_par+2j)y−1)/3,   j≥0.

For j≠j', LTE for 4 gives

    v3(x(j)−x(j'))=v3(j−j').

Thus j mod 3^h ↔ x mod 3^h is a bijective precision chart, not a random trit analogy. Mark also the inverse-credit phase ω=4k−7 mod 7, k=k_par+2j. Its coefficient of j is 8≡1 mod7, so the joint map

    j mod (7·3^h) ↔ (ω mod7, x mod3^h)

is bijective. Put the cyclic successor j→j+1 on each finite clock. Reduction gives the literal covers C_(7·3^(h+1))→C_(7·3^h); each is a three-sheet connected cover of odd degree-two Moore cycles. The first rungs 7,21,63 have diameters 3,10,31, giving the archived successive pairs (3,4),(10,11),(31,32). The cyclic successor here is an **exponent-clock edge**, not a physical Collatz edge. Both parity lanes together contribute the 42 initial marked cells (two parities × three first trits × seven windings), and one parity lane is selected by the actual target.

For h≥1 the actual child residue x mod7 is also fixed by these marks: 2^k mod7 has period 3, so depends only on j mod3. Among the three first-trit classes exactly one gives x≡0 mod3, a terminal leaf for further odd inverse steps. The other two give units. Unlike the parity of k, the choice of which class is terminal depends on the target's literal mod9 address.

For the {7,3} tiling, the regular heptagon has interior angle 2π/3 and hyperbolic area (7−2)π−7·2π/3=π/3. Its boundary C7 is the initial degree-two Moore graph, while the trivalent tiling skeleton has degree three. One should not identify their graph degrees or the clock-cover projection with the tiling adjacency.

## 2. A physical infinite ternary tree WITH BOTH heptagon marks

At any positive odd unit y≥5, choose one legal unit predecessor residue k0 mod42, taking its representative in [2,43]. Choose the three physical children

    x_i=(2^(k0+42i)y−1)/3, i=0,1,2.

They have T(x_i)=y and exact valuation k0+42i, all exceed y, and all remain units. They preserve both the physical residue x_i mod7 and the inverse debt phase 4k−7 mod7. Moreover for every i≠j (even arbitrary integer lift indices j≥0),

    v3(x_i−x_j)=1+v3(i−j),

because v3(2^42−1)=2. Thus the three children have one shared unit first trit and three distinct second trits. Recurse at each child; the actual integers are all distinct because T gives a unique parent and the height grows strictly at every edge. This constructs a genuine infinite ternary subtree of every positive odd unit basin, with every edge a completed one-odd-step 7/4 paid return (k≥2). It can be identified with the rooted ternary address tree of the Berggren construction, but neither integer values nor the group actions are asserted identical.

For any fixed legal sector k0 mod42 and real s>0 the full repeated gain sum is exactly

    Σ_(j≥0) (3·2^(−k0−42j))^s = (3·2^(−k0))^s/(1−2^(−42s)).

Thus the winding lift has a literal geometric price; it is not a new physical cycle at each repetition.

## 3. An exact first-power payment for the entire one-odd-step live forest

Retain ALL legal k≥2 with unit predecessor x. These are exactly two residue classes modulo 6. If the parity is even their smallest representatives are two of 2,4,6; if odd, two of 3,5,7. Their total inverse gain is bounded by

    even: (3/4+3/16)/(1−1/64)=20/21,
    odd:  (3/8+3/32)/(1−1/64)=10/21.

The first maximum is attained at y≡1 mod9 (excluded class k≡0 mod6). This bound holds for every physical odd unit target, with the true infinite arithmetic progression of exponents retained.

It pays literal reciprocal HEIGHT, not merely an abstract moment. Since y=Gx+2^(−k), G=3·2^(−k), for k≥2

    y−1 ≤ G(x−1).

Hence (x−1)^(-1)≤G(y−1)^(-1). All strictly growing unit descendants connected by only these one-step paid returns cost at most 21/(y−1), including the root. If one also counts nonunit terminal leaves, the total is at most 22/(y−1): the live row r≤20/21 and dead row d satisfy r+d≤1, so 1+22r+d≤22. This is a first-power bound with named physical integer sources, without Principia's D2/D3/A7 formal-count assumptions. It does not apply to multi-odd-step paid return blocks containing a k=1 ascent.

The same proof identifies a small positive part of the full inverse-return operator that can be summed exactly: (I−R_single)^(-1) has uniform first-weight norm ≤21 on unit targets. Any remaining argument must pay the multi-odd block insertions after this resolvent, rather than count all geometric one-step repetitions again. The known first-power conservation for the full first-return operator does not contradict this strict contraction on its proper subset.

## 4. Hyperbolic isometries do not automatically faithfully realize the tree metric

Each inverse map P_k(z)=(2^k z−1)/3 is an isometry of the upper half-plane with its usual hyperbolic metric. Develop the physical ternary subtree above from z_root=y+i, applying P_k at each child. Write z=x+iH. Along a path with m odd edges and total K, H=2^K/3^m and real part is the actual integer x. The Busemann height log H is exactly the accumulated logarithmic inverse gain, independent of the heptagon voltage. Because k≥2,

    x_child/H_child = x/H−1/(2^k H),
    H_child≥(4/3)H.

It follows that all x/H lie in [y−1,y], by summing the geometric decrement. Every developed infinite ray tends to the same ideal boundary point ∞, even though the ternary address boundary has uncountably many points. This already prevents a faithful geometric identification of ideal ends.

Quantitatively, all k in this bounded-branch tree are between 2 and 127. At depth n there are 3^n actual distinct vertices and at most 125n+1 values of K. One common-K class contains ≥3^n/(125n+1) leaves, with identical H. Their horizontal separation is ≤H, so their hyperbolic distance is at most 2 asinh(1/2), regardless of n. Such a class contains two leaves with common-prefix length ≤log_3(125n+1), since a longer common prefix supports fewer leaves. Their tree distance tends to infinity. Thus this lossless marked affine development is NOT a quasi-isometric embedding of the tree. The sevenfold phase and the extra ternary address cannot be replaced by one hyperbolic point or one visual endpoint.

This is a specific reason to retain the arithmetic address along with the geometric Busemann coordinate. It is consistent with the affine group fixing ∞ rather than giving the full (2,3,7) reflection group. It also makes clear why constructing a large ternary subtree is insufficient: even a hypothetical nonconvergent unit has the same strictly descending-to-its-root subtree and finite branch cost. One still has to exclude the additional roots or pay the k=1 multi-step returns.

## 5. Replay

Exact JS arithmetic checked y=5,7,…,199 with 3∤y. For k=2,…,43 retain (2^k y−1) divisible by3. The pairs (child mod3,4k−7 mod7) cover all 21 pairs once per target, giving 1,386 marked checks. For each live k, ten lifts k+42j give 41,580 pairwise LTE and physical mod7 checks, and the first three lifts give 2,772 literal parent/valuation checks. The proofs above give all-depth statements.

Archive mechanisms:
- [Coxeter S120](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/coxeter_hyperbolic_s120.py): 1/2+1/3+1/7=41/42; the local (2,3,7) chart and finite Klein-quartic quotient should not be confused with the infinite triangle group.
- [Nested-bucket Moore covers](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/nested_bucket_ternary_moore_cover_berggren_20261208.md): odd connected cyclic covers, three-child address and seam sum are distinct. Here all three have explicit maps.
- [Pythagorean ternary-tree rational components and Moore veto](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/pythagorean-ternary-tree-rational-unit-components-and-moore-veto.md): an infinite generating tree can carry exact arithmetic geometry yet fail to realize a finite odd cycle. Here the obstruction is metric boundary collapse, not the rational unit-distance veto.
- [Heptagon/ternary inverse chart](https://github.com/eliottcassidy2000/each-problem/commit/719bcb6e592475c37046c701d0a0cdd213d26d1d) constructs arbitrary-phase physical subtrees and explains local cylinder ambiguity. The present strict full one-step row bound and explicit visual-boundary collapse retain the actual affine price. No proof of Collatz follows.
