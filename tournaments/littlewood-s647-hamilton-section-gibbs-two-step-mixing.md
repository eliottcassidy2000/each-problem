# S647: two-step mixing of the planted Hamilton-section Gibbs sampler

Status: unconditional scoped theorem, with exact overlap and sign formulas and first-order asymptotics. Independently audited by arithmetic_bridges. No unrestricted Hamilton-count spectrum or Chan–Pak claim.

## Source and prior results

Read [S647](https://github.com/eliottcassidy2000/math/commit/6e133307857a88dc335528ee3c6159d9fe6a37d2), HYP-2223, reflection, fixed-path source and output. A planted labeled Hamilton path P leaves M=binom(n−1,2) free bits in a tournament. A uniformly sampled chart has H-size-biased Hamilton-count law, and at n=8 its dimension 21 is not a value H=21.

The exact unsigned joint run expansion already appears in [transfer 740–742](https://github.com/eliottcassidy2000/each-problem/commit/5c6852afb715f1990d701279425f9fe3ff1239e1). [Gauss transfer 578](https://github.com/eliottcassidy2000/each-problem/commit/0cd5a214b0e03bd095a85306851b06feed316501) proves fixed-r Poisson overlap laws for actual sampled paths; our [C067 transfer](https://github.com/eliottcassidy2000/each-problem/commit/ea0c25c86a39f4814a90fd545e8dfedd2d0a7fa6) has a related first-order moment curve. [Transfer 1411](https://github.com/eliottcassidy2000/each-problem/commit/601c01c3ca0b16e12267846adb2b077d6b212772) repairs the quotient cube walk by path resampling then one-bit flipping. The new focus is a different walk, on the n! labeled Hamilton orders: an exact normalized cube-overlap graph, a signed representation register, and the true two-step path↔tournament Gibbs sampler.

## 1. Full two-variable first-order expansion

Fix P=(1,…,n) and let Q be a uniform permutation. Let F,B be the numbers of P-edges appearing in Q in the same and the opposite direction. Set
    Z_n(x,y)=E_Q[x^F y^B], a=x−1, b=y−1, λ=a+b.
For 0 exponents use the convention 0^0=1. The known exact expansion is
    Z_n=Σ_{S⊆[n−1]} ((n−|S|)!/n!)∏_{runs r of S}(a^r+b^r).
Indeed selecting edge requirements gives contiguous runs which must be oriented consistently (otherwise a vertex would have two predecessors/successors). Contracting s selected edges leaves n−s blocks and (n−s)! orders per consistent run orientation.

Uniformly for x,y in any fixed compact subset of C²,
    Z_n(x,y)=e^λ [1−(λ+2ab)/n]+O(n^−2).
Here is direct control of the error. Treat every subset with s selected edges as if all were isolated: its weight would be λ^s. This baseline sum is Σ_{s=0}^{n−1}(1−s/n)λ^s/s!, hence e^λ(1−λ/n)+O(n^−2). For a subset with exactly one selected adjacency bond (two consecutive selected edges), the weight correction is (a²+b²−λ²)λ^(s−2)=−2ab λ^(s−2). Summing all single-bond occurrences gives normalized multiplicity
    (n−2) binom(n−3,s−2)(n−s)!/n!
      =(n−s)/(n(n−1)(s−2)!)
      =1/[n(s−2)!]+O(s/[n²(s−2)!]).
Overcounts only occur when a subset has at least two bonds. Two bonds require either a triple of consecutive edges (O(n) choices) or four edges in disjoint adjacent pairs (O(n²) choices). For r prescribed distinct edges, the normalized number of s-subsets is
    binom(n−1−r,s−r)(n−s)!/n! ≤ 1/[(n)_r (s−r)!].
All run weights and isolated weights are bounded in magnitude by C^s with C=max(1,|a|+|b|) bounded on the compact set. For a subset with k≥2 bonds, k≤2 binom(k,2), so the extra correction multiplicities are bounded by the same pair-of-bonds count. Summing the two witness types with factorial weights gives O(n^−2), uniformly. Summing the one-bond correction gives −2ab e^λ/n. This proves the expansion and uniform error, without assuming independent adjacencies.

## 2. The cube-overlap chain on paths

Let A_P be the set of tournaments containing directed Hamilton order P. Each |A_P|=2^M, M=binom(n−1,2). Define
    R(P,Q)=2^F 1_{B=0},     K(P,Q)=R(P,Q)/(n! Z_n(2,0)).
This is the row-normalized intersection Gram: for compatible paths |A_P∩A_Q|=2^[binom(n,2)−2(n−1)+F], and zero otherwise. Hence K is symmetric, positive semidefinite, stochastic, and invariant under all relabelings. It acts by convolution on S_n, with uniform stationary law.

Under K the overlap F has PGF
    Z_n(2z,0)/Z_n(2,0)
       = e^{2(z−1)} [1+2(z−1)/n+O(n^−2)].
This is the Poisson(2) law with its first-order correction, uniformly on compact z sets. B is identically zero. Also the exact normalized trace is
    tr K² = Z_n(4,0)/Z_n(2,0)^2 = e²+O(n^−2),
since the two evaluations are e²(1+4/n+O(n^−2)) and 1+2/n+O(n^−2).

### Signed register (exact)

For the sign Fourier mode, expand the same selected-edge subsets at x=2,y=0. If the contracted block composition has two odd-size blocks, swapping two specified odd blocks cancels the signed sum over orders. Indeed the sign of that swap is negative even with intermediate blocks, because their crossed lengths contribute an even exponent. With at most one odd block, every block reordering has positive sign; an internal reversed block of length l contributes (−1)^{l(l−1)/2} times the coefficient (−1)^{l−1}. The forward contribution is 1. Thus nonsingleton blocks have weight 2 for l≡1,2 mod4 and weight 0 otherwise, while singleton blocks have weight 1 (only one orientation).

Let E(z)=2z²/(1−z⁴), O(z)=z+2z⁵/(1−z⁴). The exact signed numerator n! E_Q[sgn(Q)R(P,Q)] for P the identity is:
    n even: [z^n] Σ_{j≥0} j! E(z)^j,
    n odd:  [z^n] Σ_{j≥0} (j+1)(j+1)! E(z)^j O(z).
These are formal series, not analytic convergence claims. The odd position among the j even blocks gives j+1; each allowed composition has (j+1)! block orders. In every noncancelling term, s selected edges ≥floor(n/2): after contraction at most one block is odd. Consequently by absolute weights
    |E[sgn(Q)R]| ≤ Σ_{s≥floor(n/2)} 2^s/s!,
a superfactorially decaying bound, with mean normalization Z_n(2,0)→1.

### Fast mixing (two steps, not one)

Every eigenvalue in a nontrivial non-sign representation of the left regular action has multiplicity at least n−1 for n≥5. This standard representation dimension bound follows from the Young-tableau hook formula and branching rule: check n=5,6 by hook lengths; for n≥7 a nonrectangle has ≥2 removable corners, at least one nontrivial at size n−1, so its dimension is ≥(n−2)+1. A nontrivial rectangle has one corner; after removing it there are two corner removals yielding nontrivial size n−2 shapes, giving ≥2(n−3)≥n−1. The only one-dimensional representations are trivial and sign. Because K commutes with left relabeling, eigenvalues in these other subspaces occur with the stated multiplicity. Since tr K²=e²+O(n^−2) and the sign coefficient is negligible,
    ||K−Π||₂→₂ = O(n^−1/2)
for Π uniform averaging. In particular its spectral gap tends to one. The centered density of a single row has L²(uniform) norm²=tr K²−1=e²−1+O(n^−2), by transitivity. A second step therefore gives
    sup_P TV(K²(P,·),uniform)=O(n^−1/2).
But one step is genuinely far: for large n, 1<Z=Z_n(2,0)<2, the deficit sites have R=0 or1. Thus exactly
    TV(K(P,·),uniform)=Pr(B>0)+(1−1/Z)Pr(F=B=0)
      =1−e^−1 + (−e^−1+2e^−2)/n + O(n^−2).
So the mixing occurs between steps one and two, not at a slowly growing time.

## 3. Actual planted-path Gibbs sampler has the same two-step phenomenon

Now define the true sampler G(P,Q): choose a uniformly random tournament T in A_P, then a uniformly random Hamilton order Q of T. This is not exactly K, because the path count H(T) varies. In fact K chooses T in A_P weighted by H(T), then chooses Q uniformly. Both kernels are symmetric PSD (G is a weighted incidence Gram with weight 1/H(T)), and both have uniform stationary law on labeled paths.

Let X=H/E_unif H on fair labeled tournaments and M₂=E_unif X²=Z_n(2,0). Under uniform sampling from A_P the distribution of X is X-size-biased, by summing over every possible labeled path and relabeling; hence E_{A_P}X=M₂. Data processing for the two tournament sampling laws gives
    TV(G(P,·),K(P,·))
       ≤ E_unif[X|X−M₂|]/(2 M₂)
       ≤ √(M₂−1)/2 = O(n^−1/2).
The inequality is Cauchy–Schwarz: E[X²]=M₂ and E[(X−M₂)²]=M₂(M₂−1). No higher moments or Hamilton concentration hypothesis needed.

As both kernels symmetric, the Schur bound on the signed difference is ||G−K||₂→₂≤2 sup_P TV(G(P,·),K(P,·))=O(n^−1/2). Therefore
    ||G−Π||₂→₂=O(n^−1/2),
and telescoping their two-step transition laws gives
    sup_P TV(G²(P,·),uniform)=O(n^−1/2),
    TV(G(P,·),uniform)→1−e^−1.
The latter does NOT inherit the first-order coefficient of K (only the O(n^−1/2) comparison is asserted). Thus the actual path↔tournament Gibbs sampler has a genuine two-step asymptotic total-variation mixing threshold for any fixed tolerance smaller than 1−e^−1. This is a mixing statement on labeled Hamilton orders, not the original isomorphism-class chart projection nor a claim about the worst Hamilton count.

## Exact finite permutation replay

All permutations at n=2..9 checked signed generating coefficients by ordered block compositions and direct permutation weights. At n=8 the exact sums over Q are ∑R=49752, ∑R²=356398, ∑sgn(Q)R=400; hence E_{A_P}H=49752/128=388.6875 precisely matching S647. Also #compatible orders=16687, #F=B=0 orders=5242. At n9 the sums are 439670,3274086,9890 respectively. The sign series gives the same numbers independently.

## Three archive lenses

- [HYP-2202 geometric unit-spine vs tiling-order flop](https://github.com/eliottcassidy2000/math/blob/6e133307857a88dc335528ee3c6159d9fe6a37d2/05-knowledge/hypotheses/HYP-2202-unit-distance-tournament-hampath-flop.md): actual section resampling is different from a fixed ordering gauge.
- [HYP-2203 Moser spine-gauge separation](https://github.com/eliottcassidy2000/math/blob/6e133307857a88dc335528ee3c6159d9fe6a37d2/05-knowledge/hypotheses/HYP-2203-unit-distance-moser-unit-spine-gauge-separation.md): retaining a literal path rather than only its existence yields a controlled transport.
- [H=21 finite-window closure](https://github.com/eliottcassidy2000/math/blob/6e133307857a88dc335528ee3c6159d9fe6a37d2/07-reflections/h21-finite-window-exhausted-s4.md): mixing of typical planted paths/boards does not resolve forbidden integer H-values.

Independent review verified the two-variable expansion and uniform errors, sign formula, Gram structure, representation multiplicity and true Gibbs comparison. Prior overlap laws and chart-resampling work are credited; the new result is the explicit two-step spectral/TV mixing theorem for the actual path↔tournament sampler. Neither fast mixing nor the size-bias relationship proves Chan–Pak, and the underlying path-cover statistics can still conceal rare boards.
