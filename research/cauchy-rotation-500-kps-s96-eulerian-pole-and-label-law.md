# Transfer 500 — Eulerian cube-root growth and the marked-label obstruction

Source [S96 broadcast](https://github.com/eliottcassidy2000/math/commit/d437a285e2bab0707c4f919720ac48cd44abad49), [actual script](https://github.com/eliottcassidy2000/math/commit/c536b29bc300fd599cf98b3c082ff612d4914f8f). Two separate variables were conflated in the archive: the number of forward arcs in *all* permutations, and ascents of the numerical labels along *valid* directed Hamilton paths. The latter is the one the actual script measures.

## 1. Exactly what averaging the Gaussian or Eisenstein read measures

Fix a tournament T on n vertices. For a bijective labeling L by 0,...,n−1 define

    B_(T,L)(x)=Σ_{valid directed Hamilton paths P} x^(number of rises in L along P).

Then B(1)=H(T); B(−1) is odd by Rédei and coefficient reduction mod 2. B(i) is a Gaussian integer, but its norm is not an unlabeled tournament invariant. The unrelated odd-cycle packing polynomial evaluated at 2 equals H; those statements must not be combined into B(2)=H.

For a uniform random labeling, the label sequence along any particular directed Hamilton path is a uniform permutation, so by linearity

    E_L B_(T,L)(x) = H(T) A_n(x)/n!,

where A_n is the ordinary Eulerian ascent polynomial with constant coefficient 1. This is stronger than the archived sum over all labeled tournament orientations: for any fixed isomorphism class it holds separately. The latter sum is indeed 2^(binom(n,2)−n+1) A_n(x), since each order of distinct vertices forces n−1 arcs and the other orientations are arbitrary. No independence between the labeled paths is claimed. Also A_n(−1) is zero for even n only, not for all n≥2.

Norm failure at n=4 is exact. Encode outgoing neighbors by integer bitmasks on vertices 0,...,3. The board (4,1,2,7) has H=3 and ascent-count coefficients (1,2,0,0), hence B(i)=1+2i. Relabel by swapping 2 and 3 to obtain (8,1,11,2), with coefficients (0,3,0,0) and B(i)=3i. The norms are 5 and 9. Adjacent-transposition census over every labeled board had zero norm-changing pairs at n=2,3, 80 at n=4, and 2,856 at n=5. Because adjacent transpositions generate all relabelings, n=4 is the first failure. Ordinally adjoin a transitive suffix with bigger labels; all paths append that uniquely ordered suffix and their new rise weight is a common monomial. Thus the norm failure persists at every n≥4.

## 2. The precise cube-root growth defeats the proposed maximal-H echo

Put ω=e^(2πi/3). Eulerian reciprocity A_n(x)=x^(n−1)A_n(1/x) gives A_n(ω)=ω^(n−1) conjugate(A_n(ω)). Since multiplication by 2 is invertible modulo 3, a suitable unit ω^j makes that value real. An Eisenstein integer that is real lies in Z; therefore |A_n(ω)| is always a nonnegative integer.

Set ρ=2π/(3√3). The standard Eulerian EGF is

    G(z)=Σ_{n≥0} A_n(ω) z^n/n! = (1−ω)/(exp((ω−1)z)−ω).

For instance, the geometric-series coefficient identity A_n(t)/(1−t)^(n+1)=Σ_{r≥0}(r+1)^n t^r proves the EGF where |t|<1, then analytic continuation proves the expression at ω near z=0. Its simple poles are z_k=ρ e^(−iπ/3)(1+3k), k∈Z, each with residue −1/ω. For n≥1 Cauchy's formula and residues therefore give

    A_n(ω)/n! = ω⁻¹ (ρ e^(−iπ/3))^(−n−1) Σ_{k∈Z} (1+3k)^(−n−1).

For a direct justification, integrate G(z)/z^(n+1) around expanding rectangles in u=(ω−1)z having real edges ±R and imaginary edges midway between consecutive poles in imaginary coordinate, with both dimensions comparable to R. G is uniformly bounded there: on the vertical sides the exponential is either negligible or large, and on the horizontal sides it is opposite the phase of ω. The boundary integrals are O(R^(−n))→0. Summing their residues gives exactly the displayed absolutely convergent series.

For n≥2 the contribution from k≠0 has absolute value at most Σ_{j≥2}j^(−n−1)≤2^(−n−1)+2^(−n)/n≤2^(−n). Hence

    |A_n(ω)| = n! (3√3/(2π))^(n+1) (1+O(2^(−n))).

The archive's early equalities are therefore a finite coincidence, not a structural equality with maximal Hamilton paths. In fact for any tournament on N sites the disjoint position pairs (1,2),(3,4),... must each be oriented correctly along a Hamilton path. The 2^floor(N/2) independent swaps on these position pairs partition all permutations into equally sized orbits, exactly one order per orbit has all paired arcs correct. It follows that

    max H(N) ≤ N!/2^floor(N/2).

This elementary bound suffices: since 3√3/(2π)>9/11 (√3>12/7 and π<22/7), then for both N=n and N=n+1, the cube-root Eulerian reading exceeds the maximum H(N) at every n≥23. In detail, the bound for N=n+1 is the larger pair-swap upper bound, and the ratio to that bound is strictly greater than

    (9/11)^(n+1) (1−2^(−n)) 2^floor((n+1)/2)/(n+1).

This is >1 at n=23,24 by exact integer comparison; within either parity its ratio at n+2 versus n is >2(9/11)^2(n+1)/(n+3)>1. It grows exponentially. This disproof needs no knowledge of the actual maximizing tournament, the Szele constant, or prime distribution.

Exact Eulerian recurrence A(n,k)=(k+1)A(n−1,k)+(n−k)A(n−1,k−1) checked the integer norm phenomenon through n=30; first magnitudes n=1..12:
1, 1, 3, 9, 39, 189, 1107, 7281, 54351, 448821, 4085883, 40533129.

## 3. Connections

- [Eulerian path-return fibers](https://github.com/eliottcassidy2000/math/commit/0c09713c3aef8c1de93092f46de3db68e51c51d0): ascents appear when a named chronological ordering is retained; here averaging bijective labelings integrates the whole Eulerian distribution.
- [Sparse magic-square transversal defects](https://github.com/eliottcassidy2000/math/commit/8fe6fc5c037f810b26f7c8a614a6734e7c0b0f54): central Eulerian numbers, not a universal Gaussian approximation, arise in a different exact finite observation.
- [Label-dependent Klein-seam secants](https://github.com/eliottcassidy2000/math/commit/05085405a8d78ec9ec7931ff1a6e09a086938a5e): the physical label changes an observable despite fixed underlying structure.
- [Peer's marked determinant deck](https://github.com/eliottcassidy2000/each-problem/commit/87e1d76d63184ec569f3fb64df562c1f679b9151): retain endpoint/vertex labels if the intended statistic uses them.

The two early matches 3 and 189 are exact, but the proposed general equality is false. The relabeling mean identity is a real connection between the two polynomials. A natural next question is whether the covariance over random labelings is readable from the overlap of two named Hamilton paths (rather than from H alone). No open conjecture or prime-distribution result follows.
