# Sharp global flip-mask sensitivity of Hamilton counts

Littlewood transfer 666, index402, raw ordinal403. [S71z](https://github.com/eliottcassidy2000/math/commit/e086b99cee9cfe39c8fb49ce6520c41c8cb10274) calls an H-fiber an orbit of a global H-preserving subgroup of the arc-flip cube. This is false: equality of H at two boards does not imply their translation preserves H at all other boards. A quantitative replacement is an exact global symmetry classification together with an all-order minimum positive damage theorem.

Let n≥3, M=binom(n,2) and f(T)=H(T)/μ_n, μ_n=n!/2^(n−1). For a fixed physical arc mask A and uniform labeled T, put

    D_n(A)=E[(f(T⊕A)−f(T))²].

The mean is over the whole cube; no concentration on a selected strong component is assumed. We prove:
1. D_n(A)=0 iff A is empty or all M arcs. Thus only identity and full converse are global count-preserving translations.
2. Among all nonzero-damage masks, the minimum is attained exactly by a single arc and its complement (all n≥3).
3. Uniformly over all masks, with κ(A) the edge boundary of A in the line graph of K_n,
    D_n(A)=16 κ(A)/(n²(n−1)²) · (1+O(1/n)).
The error bound is uniform even for a one-edge mask. This is a genuine near-isometry to a named wedge boundary, not a statement about pointwise H equality or isomorphism-class distances.

## 1. Fourier support and exact moment series

Use independent ±1 signs on the lexicographic physical arcs. The known Hamilton Walsh expansion can be obtained by expanding each directed permutation's indicator as a product of (1±x_e)/2. Chosen edges form disjoint path blocks. Reverse a block to cancel its sign if its edge length is odd. Only forests whose nontrivial components are paths of positive even lengths survive. If the forest has 2r edges in k nontrivial components, its normalized Fourier coefficient has magnitude 2^k/(n)_(2r), by contracting the blocks and ordering the remaining atoms.

The squared coefficient sum W_r over degree 2r is therefore
    W_r = Σ_{k=1..min(r,n−2r)} 2^k (n−2r)_k binom(r−1,k−1)/(k! (n)_(2r)).
To count supports, order the k component lengths (even positive, total2r), giving binom(r−1,k−1). Choose their distinct vertices in an oriented ordered list with (n)_(2r+k) choices, divide by 2^k for orientations and k! for component ordering. Squaring the coefficient gives the expression above. In particular W₁=2(n−2)/(n(n−1)), W₂=2(n−4)²/(n)_4 for n≥4 (zero at n4).

Parseval yields D_n(A)=4Σ_{S:|S∩A| odd} fhat(S)². Degree two consists precisely of two adjacent edges (a wedge), with squared coefficient 4/(n)_2². Thus the leading term is 16κ(A)/(n)_2². The line graph is connected, so this vanishes iff A is empty/full; complement-evenness kills all odd total degrees and yields D=0 there. This proves the global translation subgroup claim. More generally the degree-two Walsh characters span the whole even-parity character space (take a spanning tree of the line graph), without asserting that a numerical H fiber is one translation orbit.

For a single physical edge e, label symmetry means exactly 2r/M of total degree-2r squared energy contains e. Hence

    D_n({e}) = (8/M) Σ_{r≥1} r W_r.

## 2. Uniform estimates

For s=min(|A|,M−|A|), use the smaller representative (full complement changes no H). For degree 2r, the probability under the squared coefficient measure that support intersects the smaller mask is at most 2rs/M by union bound and edge symmetry. Thus the remaining damage beyond degree two is at most (8s/M) Σ_{r≥2} rW_r.

The Laplacian of the line graph of K_n has eigenvalues 0,n,2(n−1). Indeed unsigned incidence C of K_n satisfies CC^T=(n−2)I+J and C^TC=A_line+2I, and the graph is 2(n−2)-regular. For any mask of size s≤M/2, Rayleigh applied to centered indicator gives κ≥ns(1−s/M)≥ns/2. Also κ≤2(n−2)s, by degree. Therefore higher damage is relative at most O(1/n) once Σ_{r≥2} rW_r=O(n⁻²).

For an explicit bound, (n−2r)_k≤(n−r)_r since k≤r and n≥2r, and (n)_r≥(n/2)^r. Summing binom(r−1,k−1)≤2^(r−1) against 2^k/k! gives W_r≤(e²/2)(4/n)^r<4(4/n)^r. Also W₂≤2/n² by direct multiplication of denominators. For n≥40, x=4/n≤.1 and Σ_{r≥3} r x^r=x³(3−2x)/(1−x)²≤4x³. Consequently

    Σ rW_r ≤ 2/n + 4/n² + 1024/n³.

This proves uniform relative O(1/n) and establishes a two-sided metric comparison to s: asymptotically between 8s/[n(n−1)²] and 32(n−2)s/[n²(n−1)²], with relative upper correction O(1/n). No arbitrary individual board estimate follows from this average.

## 3. Sharp minimum positive damage at every order

For masks with s≥2, if s=2 then κ≥4n−10 (two incident edges attain the bound). If s≥3 then the spectral bound and monotonicity of s(1−s/M) on [0,M/2] imply κ≥3n(1−3/M). Thus define K_n=min(4n−10,3n(1−3/M)); D_n(A)≥16K_n/(n)_2² for every s≥2. It suffices to prove Σ rW_r<K_n/[n(n−1)] (since 2M=(n)_2).

For n≥40, K_n>(2.9)n while the above upper bound is ≤(2+.1+.64)/n=2.74/n; strict inequality follows. For n=4..39 the finite exact check uses integer factorials only, no enumeration of boards. Put
    E_n=n!² Σ_r rW_r
       =Σ_{r,k} r·[number of even-path forests with 2r edges,k components]·4^k·((n−2r)!)².
Then verify E_n n(n−1) M < min[(4n−10)M,3n(M−3)] n!².
All 36 inequalities are strict. Representative exact-comparison ratios (shown in decimal only for readability):
[{"n":4,"ratio":0.6666666666666666},{"n":5,"ratio":0.6666666666666666},{"n":6,"ratio":0.6666666666666666},{"n":7,"ratio":0.6583333333333333},{"n":8,"ratio":0.6642222222222223},{"n":9,"ratio":0.667404200737534},{"n":10,"ratio":0.6689909297052155},{"n":11,"ratio":0.6697200529665808},{"n":12,"ratio":0.6699927855229884}]
The largest ratio in the finite bank is <0.671, so the inequalities are not numerically marginal. At n=3 there are no s≥2 masks after full complement identification. This proves the all-order minimum, attained precisely by masks of cardinality1 or M−1. The first asymptotic term is D_min ~32/n³ by the W₁ term.

### Exact replay pseudocode

For n=4..39, initialize integer E=0. Loop r=1..floor((n−1)/2), k=1..min(r,n−2r). Set count= (n)_(2r+k)·binom(r−1,k−1)/(2^k k!), an integer. Add r·count·4^k·((n−2r)!)² to E. Compare the two integer expressions above. For n≥40 use the analytic inequality, not a finite extrapolation. This uses the exact even-run support rather than the archived erroneous unrestricted grand energy formula.

## 4. Archive bridges

- [Tournament switch Walsh forests and score fluctuations](https://github.com/eliottcassidy2000/math/blob/2aba9a806b51fb273e8c1c8d3a22f4b6deb63870/05-knowledge/results/tournament_switch_walsh_path_forests_and_score_fluctuations_20261210.md) derives the named even-path support; our global mask metric uses the squared coefficients before pooling.
- [Circuit blind cut and path completion](https://github.com/eliottcassidy2000/math/blob/2aba9a806b51fb273e8c1c8d3a22f4b6deb63870/05-knowledge/results/riemann_tournament_circuit_blind_cut_and_path_complete_20261211.md) treats a different triangle-translation observer with a structured kernel. The H translation kernel here collapses to the complement line.
- [Masked parity switching distance](https://github.com/eliottcassidy2000/math/blob/2aba9a806b51fb273e8c1c8d3a22f4b6deb63870/05-knowledge/results/tournament_dictionary_masked_parity_switch_distortion_tjoin_20261211.md) separates a marked cut metric from ordinary relabeling; here the exact wedge-boundary metric controls uniform-average response.
- The peer's [degree-two variance lower bound](https://github.com/eliottcassidy2000/each-problem/commit/c500e37647d6274ff6bd71c4539e1ff88dcef653) calibrates the typical degree-two share. Our bound is mask-uniform because every omitted term must meet the actual smaller mask. The [noisy Hessian-sign observer](https://app.slack.com/archives/C0CR5PHT4LR/p1798249960377829) applies a different line-graph cut code at the count-derived sign level.

Next question: exact second and higher minimum masks, or uniformly selected H/score-band conditioning where Parseval over the uniform cube no longer applies. No absolute Hamilton spectrum result, no pointwise rigidity within fibers, no numerical identity with Lawvere or incompleteness.
