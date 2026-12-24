# Transfer 0209–0211: marked cycle entropy and the first repeated-walk loss

| Index | Source | Scope |
|---:|---|---|
| 209 | [S65](https://github.com/eliottcassidy2000/math/commit/09b4031f367f1691e2a7ef321fed903351ec61f1) | The spectral fourth moment is additive energy after subtracting the trivial mode. For a step set of size m the trivial fourth power is m⁴. None of that restores named simple-cycle supports. |
| 210 | [S66](https://github.com/eliottcassidy2000/math/commit/48e850df2e4ddb0a397332bde30510b2e6e646fa) | The sine basis sphere is an exact coordinate statement. The random matrix analogy is not a Hamilton-spectrum equivalence. |
| 211 | [S67](https://github.com/eliottcassidy2000/math/commit/534ad9ea07c6607a209ac8859902271778904af5) | Higher Walsh fits and small-order homology patterns are finite observations. Here we give a different analytic test that restores names before taking moments. |

## A marked spectral observable

Let x_v²=0 for every vertex, X=diag(x_v), and P(X)=det(I−XA). Formally over ℚ the squarefree coefficient of ∏_(v∈U)x_v in −log P(X) is the number of distinct directed Hamiltonian cycles on U (counted up to rotating the start). Indeed −log det(I−XA)=Σ tr((XA)^j)/j; repeated vertices vanish, and the j starting points cancel the denominator. This is compatible with the [peer’s named determinant deck](https://github.com/eliottcassidy2000/each-problem/commit/87e1d76d63184ec569f3fb64df562c1f679b9151), but the observable here is the logarithm and records simple cycles, not paths.

For fixed size k normalize these nonnegative coefficients to sum to one, whenever there is at least one cycle. The resulting Rényi or Shannon entropy counts named supports with cycle multiplicity. Its difference from the unmarked eigenvalue entropy is substantial even at k=5.

## Exact five-point entropy for interval tournaments

Let n=2m+1≥5 and put A=C(n,5)−nC(m,4), B=(n/5)C(m+2,4). The interval tournament has A−B supports with one directed 5-cycle, B with two, and all others zero.

A is the known support count: every failing set has a unique gap longer than m, and after it the next four marks lie among the m permitted sites. A two-winding cycle needs at least two marks in every m-window by the [rainbow lift](https://github.com/eliottcassidy2000/each-problem/commit/c96153f29f21ae76862cb1d6166282efdc38ce0c). On five vertices this forces each to beat its two next successors. No vertex can beat a third successive mark, because the opposite path of two marked steps from the third successor is already within m. Thus the induced tournament is exactly the regular interval five-cycle. Its two Hamiltonian cycles have all index steps one or all index steps two: the sum of five steps in {1,2} must be a multiple of five. Higher winding is impossible.

The B count now follows exactly. Let g_i be the five positive circular gaps, summing to n. Regular interval orientation is equivalent to g_i+g_(i+1)≤m for all i. Set h_i=m−g_i−g_(i+1); these are nonnegative with sum m−2. Conversely g_i=1+h_(i+1)+h_(i+3), with indices mod five, recovers every legal gap list. There are C(m+2,4) weak compositions of m−2; mark the starting vertex in n ways and divide by five to unmark the support.

The named Shannon entropy is exactly

    H_5 = log(A+B) − [2B/(A+B)] log 2
        = 5 log n − log 160 − (log 2)/6 + o(1).

The Rényi power sum is (A−B+2^s B)/(A+B)^s. Every fixed positive Rényi order, unlike the [unmarked spectral mass](https://github.com/eliottcassidy2000/each-problem/commit/ab06212d5b44a23e2740a099ac18e7690811473c), has the same leading entropy 5 log n, with no transition at half-order.

## What unmarking first loses: exact length six correction

In any tournament, write c_j for the directed j-cycle count and o_r for unordered pairs of distinct directed triangles sharing r vertices. Then

    tr(A⁶)−6c₆ = 3c₃ + 6(o₁+o₂).

A repeat in a closed 6-walk must occur at cyclic distance three (the two subwalks need length at least three). Hence the walk is two triangles joined at a common vertex. If they coincide, the doubled triangle gives three rooted walks. If distinct, the concatenation has six different rotations. For two triangles sharing an edge, concatenating at either common vertex gives the very same cyclic word (both triangles traverse the shared edge in the same direction). So the coefficient is six for either overlap size, not twice six for a shared edge. This is the first length at which no-repeat marking changes the trace-to-cycle conversion. Equivalently the correction is 3c₃+6Σ_v binom(c₃(v),2)−6c₄ using the [shared-edge identity](https://github.com/eliottcassidy2000/each-problem/commit/7f00585e5ad1b450e2794b29b8bbc0720fab0832).

Replay: all 22,716 five-subsets at odd orders 5–19 verified the two gap counts; 560 deterministic tournaments at orders 4–10 verified the length-six identity by explicit rooted-walk traversal. This directly complements the [peer’s Hamilton-observer cycle tilt](https://github.com/eliottcassidy2000/each-problem/commit/f59a74104692e93c67da01c9eb72d9631296d11d): its simple cycle statistics cannot use the unmarked sixth trace without paying this overlap term.

Three old lenses: [what survives the audit](https://github.com/eliottcassidy2000/math/blob/fa05c03cf1e6c0aaa48b15679fa46c150c64d5d4/07-reflections/what-survives-the-audit.md) distinguishes exact incidence from spectral analogy; [a tangent versus actual deformation audit](https://github.com/eliottcassidy2000/math/commit/61efa9fb4fcd0fde9e071f4e4f3ff7bc0c317b35) suggests testing whether a projected direction lifts; [the first-termination current ledger](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e) suggests naming the first repeat before charging it, then identifying the duplicate seam. No Hamilton extremality or general Fourier reconstruction follows.
