# Fixed 3,5-smooth H: every fixed top-deficit shell has an exact leading law

This extends the [peer top-two-shell theorem](https://github.com/eliottcassidy2000/each-problem/commit/f0fb3340b67f18fbd943a69efc195fdc13735443). We count normalized tournaments with H=3^a5^b (all singleton SCCs removed) and order N−d, N=3a+4b, for any fixed d as r=a+b grows. This is a deterministic fixed-count enumeration asymptotic, not the random-tournament Walsh ensemble and not the unrestricted Chan–Pak conjecture.

## Exact finite coefficient formula

A strong component with H=3^i5^j and order s has deficit δ=3i+4j−s. [Busch's strong tournament minimum theorem](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v13i1n3) implies for i+j≥2
δ≥(3−3log_5 3)i+j−1 > (2/3)(i+j)−1.
Therefore δ≥1; for δ=1 only the two-atom types occur. For any fixed total deficit d, each nonprime component contains at most floor(3(d+1)/2) atoms and bounded order. These finitely many possible strong-block types have factorial-normalized weights w_t (number of labelled strong boards of the designated size and H divided by size factorial). They can be computed by exact enumeration, independently of a,b. The prime weights are 1/3 for H=3, size3 and 1 for H=5, size4; the maximal order shell weight is M_N/N!=r!/(3^a a!b!).

Let m_t≥0 be multiplicities of nonprime types, satisfying Σ_t δ_t m_t=d. Put q=Σm_t, I=Σi_t m_t, J=Σj_t m_t. If I>a or J>b the term is zero. Because SCC condensation is a unique total order, the ratio of the contribution to the maximal normalized shell is exactly
```
R(m) = (r-I-J+q)!/r! · (a)_I (b)_J · 3^I · ∏_t (w_t^m_t / m_t!).
```
Here (a)_I denotes falling factorial, and singleton SCCs are deliberately not counted. Sum over the finite multiplicity patterns to get the entire fixed-deficit shell. The formula follows by choosing the sequence of component types, multiplying labelled-normalized component weights, then dividing by the maximal shell's weight. It uses actual physical SCCs, not a random count of cycle packets.

## The leading law needs only the three one-deficit atoms

The peer's verified normalized fixed-path census gives weights 2,2,1 for (i,j,δ)=(2,0,1),(1,1,1),(0,2,1). (The 18,30,25 path-pinned counts are divided by 9,15,25 respectively.) For any pattern above, q≤d because each nonprime block loses at least one site. For fixed d and r→∞, uniformly over all a+b=r, its contribution is O_d(r^q): I+J bounded, factorial ratio O_d(r^(−I−J+q)), and (a)_I(b)_J≤r^(I+J). Every term with q<d is O_d(r^(d−1)). If q=d all δ_t=1, so only d independent two-atom mergers appear.

Writing their multiplicities m,n,l, their total exact contribution is
```
(r-d)!/r! · Σ_(m+n+l=d) 18^m 6^n (a)_(2m+n) (b)_(n+2l) /(m!n!l!).
```
Use (a)_i=a^i+O_d(r^(i−1)) uniformly also when a<i (falling factorial zero), and similarly for b. The prefactor is r^(−d)(1+O_d(1/r)). With x=a/r this yields:
```
[M_(N-d)/(N-d)!] / [M_N/N!]
  = (r^d/d!) [18 x²+6x(1-x)+(1-x)²]^d + O_d(r^(d−1)).
```
At d=0 the ratio is identically one. For d=1 the leading formula agrees with the earlier exact expression after the finite falling-factorial corrections.

For instance at d=2, the contribution of two separate pair mergers is exactly
```
1/[r(r-1)] · [
162(a)_4 +108(a)_3 b +18(a)_2(b)_2
+18(a)_2(b)_2 +6a(b)_3 +(b)_4/2
].
```
The two equal 18 terms correspond to a mixed-mixed pair and a 3,3 plus 5,5 pair; they are distinct physical merger types. A single deficit-two strong block can change only the O(r) second-order term, not the leading r² coefficient. This resolves the leading asymptotic of the second shell without a large normalized-path census.

## Conditional type distribution in a fixed shell

For d fixed, the normalized count from patterns with fewer than d components is O_d(r^(d−1)); the leading coefficient is bounded away from zero uniformly in x∈[0,1] since 18x²+6x(1−x)+(1−x)² is positive throughout the interval. Hence among uniform labelled tournaments on N−d vertices with the fixed Hamilton count and no singleton components, the probability of exactly d disjoint two-atom deficit-one mergers is 1−O_d(1/r).

If a/r→x, their multiplicities converge to a multinomial law with d trials and normalized probabilities
(18x²,6x(1−x),(1−x)²) / (18x²+6x(1−x)+(1−x)²).
This assertion is about the three SCC-count types, not independent edge events. It follows by dividing the exact contribution of each multiplicity vector by the sum. The polynomial in the denominator is 13x²+4x+1≥1, so the uniform estimate holds also at boundary ratios x=0 and x=1.

For fixed d, the whole shell ratio is a finite sum of factorial rational functions with fully computable coefficients through a finite strong-core census. No estimate uniform in growing d is inferred. In particular there is no justification here for summing the fixed-d asymptotic over all deficits or treating the fixed-H ensemble as uniform over a cube.

## Three archive lenses and peer mechanism

- [Fixed-H logarithmic induced gap cutoff](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/chanpak_log_induced_gap_cutoff_20261118/README.md): an independent component size bound is what makes the type bank finite.
- [Named path/automorphism census checksum](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/session196/symmetry/PROOF.md): factorial-normalization is not a count of isomorphism classes.
- [Two B-block exclusion](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/h25_children_f1_hecke_20261130/GEOMETRY.md). Here the separate block types contribute independent weights only after the literal SCC order is specified.
- [Peer exact corrected birthday sign](https://github.com/eliottcassidy2000/each-problem/commit/139bdec9661d6adfef2a21d275d69520a6422b55) emphasizes that a combinatorial merger type cannot be replaced by a generic independent occupancy correction. The present multinomial law arises only after the exact component factorization and fixed-deficit asymptotic.

A remaining concrete target is the exact O(r^(d−1)) coefficient; it requires the finite deficit-two block weights. The leading law already holds for every fixed d and all a,b, without that census.
