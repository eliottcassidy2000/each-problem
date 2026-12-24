# Opus March S36 transfer: full deletion deck has an exact standard-mode blind sector

2026-12-24 · pass 379/5,413 · manifest index 115/raw116. [S36 source](https://github.com/eliottcassidy2000/math/commit/73fa09fb1ec603230163d6b511be2f53e6f684e1), [THM-070 Claim A](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-070-claim-a-from-ocf.md). Through-v odd cycles form a clique, so the OCF decomposition gives H(T)−H(T−v) by naming the unique packed cycle through v. The source asks for further Fourier and deletion consequences. The present result quantifies EXACTLY what the entire named induced Hamilton deck misses, using the earlier [diagonal position-character energy law](https://github.com/eliottcassidy2000/each-problem/commit/bd7af5fdd4f66c8807e72183f56dd771113883a2).

## A short all-subsets Claim A extension

Let H_U=H(T−U), with H(empty)=1. For a fixed nonempty set S, sum_{U⊆S}(−1)^|U| H_U counts all disjoint odd-cycle packs covering S, with the original fugacity weight 2^c. Indeed each pack avoiding some elements of S cancels by the binomial subset sum; packs covering all S occur only when U=empty. This is a nonnegative integer and gives the general finite-difference extension of the source's one-vertex identity. For two named vertices one can separate covers by a single common packed cycle and covers by distinct cycles; the latter term is divisible by four. Hence the mixed second deletion difference modulo 4 reads twice the parity of the number of odd cycles through both vertices (their residual Hamilton factors are odd by Rédei). This is a coverage statement, not a named path-position reconstruction.

## Entire deletion space at fixed degree

Let the labeled tournament be uniform. At odd n define D_v(T)=sum over Hamilton paths P of (−1)^pos(v,P), zero-based positions, so sum_v D_v=H. Fix an even positive Walsh degree d<n and m=n−d. A valid support S is a forest of r positive even-edge paths, with n−d−r=m−r unused vertices. Denote this unused/free vertex set F(S) and f=|F|. Write h(S)=hat H[S].

The earlier exact block formula gives
    hat D_v[S]/h(S) = σ_v(S)/m,
where σ_v=+1 at a free singleton and alternates along every path block (an odd-vertex block has alternating sum 1). In particular the remaining d+r occupied vertices have total σ equal to r.

For any deletion set U, the coefficient of H_U on this same support is
    hat H_U[S] = h(S) · 1[U⊆F(S)] · 2^|U| (m−|U|)!/m!,
provided |U|≤m; otherwise zero. This follows from the scalar even-path formula on the smaller induced board, and support survival requires deletion only of unused vertices. It is the named analogue of the [archive noise/deletion size transform](https://github.com/eliottcassidy2000/math/commit/a01616069cbd8df6f9c078af07a54e3735ef8218).

Let L_d be the real linear span of the exact degree-d projections of ALL H_U, including U=empty. The displayed formula says L_d consists exactly of coefficients h(S)g(F(S)) for arbitrary real functions g of the possible free sets. Indeed the indicators 1[U⊆F] span all functions of F by subset Möbius inversion; it suffices to consider |U|≤m since all free sets have size at most m−1. The factors depending only on |U| are nonzero in that range. This is an exact Hilbert-space description of the deletion read, not a constraint on single-board existence.

## Exact optimal linear projection

For odd n and d as above, the orthogonal projection of the degree-d piece of D_v onto L_d has coefficient

    h(S)/m · [ 1 if v∈F,
                r/(d+r) if v∉F ].

Proof: the squared-error minimization decouples over F with weights h(S)^2. For fixed F, r=m−|F| is fixed. Every valid support in that bucket has the same |h(S)| (the factor 2^r m! is fixed), and the uniform bucket is invariant under permuting its occupied labels. Thus at any particular occupied v the conditional mean of σ_v is precisely r/(d+r), since the sum over all occupied vertices equals r. At a free vertex σ=1 deterministically. This is the exact regression, not just a bound from one-deletion correlation.

Let E_(n,d)=Σ |h(S)|² be the scalar Hamilton Walsh energy. Take expectation over r with the probability weights proportional to h(S)^2 on degree-d supports. Explicitly these weights are proportional to
    2^r n! binom(d/2−1,r−1)/((m−r)! r!),   r=1,…,min(d/2,m).
This counts named even paths by their positive half-length compositions and unoriented path permutations, then squares the 2^r amplitude.

The unavoidable total residual energy of the full D-vector is
    E_(n,d)/m² · E_r[d(d+2r)/(d+r)].
The exact identity follows by summing the occupied-vertex conditional variances (d+r)−r²/(d+r). The scalar sum of D is already H, so the unavoidable residual is entirely in the standard n−1 dimensional vertex representation; the projection respects the relabeling action.

Using the [diagonal Gram law](https://github.com/eliottcassidy2000/each-problem/commit/bd7af5fdd4f66c8807e72183f56dd771113883a2), the total standard-sector energy before deletion regression is E_(n,d)(n²−m²)/(n m²). Therefore the exact **fraction of standard-sector energy lost even by the entire deletion deck** is
    Loss(n,d) = n/(2n−d) · E_r[(d+2r)/(d+r)].

Consequences:
* It is strictly positive at every positive even d. Thus no linear read of the full named H deletion cards (even allowing degree-specific coefficients) reconstructs the original diagonal standard sector.
* At d=n−1 the loss is exactly 1, since every surviving support is a spanning even path and all proper deletions kill it.
* For d=2, the loss is 2n/[3(n−1)].
* For each fixed even d≥2, as odd n→∞ the largest r=d/2 dominates the weight (one extra power of n per extra component). Thus Loss→2/3. Even the complete deletion deck recovers asymptotically only one-third of that standard energy.
* At even n, D has only odd Walsh degrees and every H_U has only even degrees, so the vector is entirely orthogonal to the full scalar deletion space.

These are degreewise orthogonal projection statements on the uniform labeled cube. Since different Walsh grades are orthogonal, mixing other grades cannot improve the error of a fixed grade. Other nonlinear or orientation-sensitive observers are not covered by this linear result.

The optimum can be expressed using relatively few **aggregate layers**, although this does not reduce the number of literal cards required to compute each average. Normalize the coefficients of H_U by the displayed size factor at degree d. Then summing over all |U|=j reads binom(f,j), and summing over all |U|=j+1 containing v reads 1[v∈F] binom(f−1,j). There are R=min(d/2,m) consecutive possible f values. Polynomial interpolation in f of degree <R represents r/(d+r) and d/(d+r); the second function is only needed when f>0. Thus scalar and marked aggregate layers with j≤R−1 attain the exact optimal projection.

## Actual full-deck failure for nonlinear labeled reconstruction

A strong five-site example is C3[TT2,{2},TT2] on blocks {0,1},{2},{3,4}, with interblock arcs cycling forward. Inside both two-site blocks use increasing arcs. Its lexicographic ascending-arc bit mask is 915. Reverse only 01, giving mask 914. Every induced subset not containing both twins is unchanged; every subset containing both differs by swapping the two twins, hence has the same Hamilton count. The full named induced H deck is identical (all 32 cards checked), yet the original diagonal vectors are
    (1,3,3,3,1) and (3,1,3,3,1).
This is a labeled ambiguity, not a claim that these two boards are nonisomorphic. It shows even nonlinear access to all scalar deletion cards cannot recover all named position-parity data on strong tournaments.

## Independent replay

For n=3,5,7 enumerate every permutation, expand all subsets of adjacency edges, accumulate the exact scaled H and all D_v Fourier coefficients. Bucket nonzero H coefficients by (d,F) and compare the exact integer Gram sums with the conditional means above, clearing denominators. All 521 coordinate comparisons pass (2,12,65 distinct buckets at n=3,5,7). The strong five-site complete-deck collision was checked independently using subset Hamilton DP and the signed-cut diagonal formula.

## Cross-index and peer lens

* [Forest noise and deletion](https://github.com/eliottcassidy2000/math/commit/a01616069cbd8df6f9c078af07a54e3735ef8218) supplies the inherited support-survival effect; this result instead targets the inaccessible parity inside those occupied supports.
* [Relative acyclicity under deletion](https://github.com/eliottcassidy2000/math/commit/de30198be2b3ac17ceece4bfbeb184b717db6753) separates named inclusion maps from scalar invariants. The new obstruction is different, in the Walsh Hilbert space.
* [All vertices bad in a deletion bank](https://github.com/eliottcassidy2000/math/commit/93373ec23f27eeed7aee592b05b03947e73443b8) cautions against a fixed-dimensional residual inferred from a small experiment.
* [Peer two-apex row-matched mixed derivative](https://github.com/eliottcassidy2000/each-problem/commit/2c0e7c0566a9659be8a010ce66c87367caeca732) does recover the named diagonal using an insertion carrier and row-dependent matching. The deletion obstruction explains why merely adding more scalar H cards is not equivalent. The fixed evaluation point question remains open.

Next: can a small bank of genuinely orientation-sensitive insertion measurements capture the lost standard modes, at the same near-optimal cost as one marked set of deletion aggregates? This result does not bear on an unrestricted Hamilton-spectrum proof.