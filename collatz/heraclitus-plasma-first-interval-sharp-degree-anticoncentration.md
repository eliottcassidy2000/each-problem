# Quantitative first-interval polynomial sampling: sharp degree exponent

Source read: Plasma pinned commit [356812b5](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p02_two_starts/polynomial_samples.tex#L521-L780), lines 521–780. The passage completes the separated-phase estimate, Fejér smoothing and boundary preservation; introduces delayed comparisons and composition; proves the first-interval truncation bound with c_alpha and alpha by Haar approximation and derivative-controlled inverse balls; starts the within-stage switching proof. We sharpen the first-interval input bound, independently of its Collatz comparison lemma.

## Sharp polynomial anti-concentration

Let Q ∈ Z_2[X_1,...,X_m] have total degree d≥1. Haar independent inputs X are uniform on Z_2^m. For every measurable A⊂Z_2 of Haar mass δ, 
    Pr(Q(X) ∈ A) ≤ C_Q δ^(1/d).
This includes *arbitrary* unions of residue classes (not only one target ball). The power 1/d cannot be improved uniformly over degree-d polynomials: Q=X_1^d and A=2^(dh) Z_2 give exactly δ^(1/d).

Proof. Write H for the nonzero homogeneous top form. Choose an integral vector v=(1,v_2,...,v_m) with H(v)≠0: H(1,...) is a nonzero polynomial, hence some integer evaluation is nonzero. The coordinate substitution X=v Z_1+Σ_{j≥2}e_j Z_j has determinant 1 and preserves Haar. Conditional on Z_2,...,Z_m, the univariate f(z)=Q(vz+Σ e_j Z_j) always has degree d with the *same* leading coefficient a=H(v). It suffices to bound such a univariate polynomial uniformly in its other coefficients.

For d=1, f is affine and its image density is ≤2^v2(a). For d≥2 put c=v2(da). The d−1 algebraic roots α_i of f' in a splitting field give, in the normalized extension valuation,
    v_2(f'(z))=c+Σ_i v_2(z−α_i).
If v_2(f'(z))≥h, one summand is ≥(h−c)/(d−1). The intersection of each such root-ball with Z_2 is empty or contained in a single Z_2 ball of that radius (take an actual integer-adic point as center and use the ultrametric). Consequently the bad derivative mass is at most (d−1)·2^{−(h−c)/(d−1)}; for h<c this upper bound is simply larger than one.

For the good derivative set v_2(f')<h, partition into sufficiently small disjoint balls, for example all balls modulo 2^h when h≥1. On a ball with valuation b<h, Taylor expansion after division by 2^(h+b) has odd linear coefficient and even higher terms; it is an isometry/permutation on Z_2, as in the source proof. Its pushforward density on the image ball equals 2^b. Crucially, at any given target y at most d distinct image balls contain y: each contributes a different genuine f(z)=y solution, and f(z)−y has degree d. Thus the sum of densities on the good set is bounded by d 2^h, rather than 2^(2h) from a worst individual conditional chart. Derivative-root points are contained in the bad set and need not be given a chart.

Hence
    Pr(f(z)∈A) ≤ d 2^h δ + (d−1)2^{−(h−c)/(d−1)}.
Take h=max(1,ceil(((d−1)log₂(1/δ)+c)/d)). Both terms are ≤ constants depending only on d,c times δ^(1/d). Fubini in the unit directional chart proves the theorem for multivariate Q. δ=0 follows by letting h→∞; δ=1 is trivial.

## Explicit sharp power observer

For Q=z^k, conditional on z=2^a u, u odd, the valuation of Q is ka, and u^k is Haar uniform in the kth-power image subgroup. Its index in Z_2^× is I_k=1 for odd k and 2^(v2(k)+1) for even k (Z_2^×≅C2×Z_2). Hence the density on the ka-th valuation stratum's power image is I_k 2^((k−1)a). For k>1 this increases with a, so the exact extremal sets of a fixed Haar size are upper-valuation image strata plus at most one partial boundary stratum. The full tail with a≥A has Haar measure
    2^(−kA)/(2 I_k (1−2^−k))
and Q-input probability 2^(−A). Thus a quantitative first-interval failure budget cannot use uniform raw powers in lieu of the sharp inverse exponent. At finite modulus, the same stratification uses the actual truncated unit-image index, with the terminal zero atom of mass 2^−ceil(r/k); no claim of uniformity across powers is made.

## Consequence for the source first-interval estimate

The uniform input lattice residue coupling costs O(Σ_j 2^r/X^w_j) by the source, equally valid after the unimodular Haar chart because this is a pushforward of the original *joint* residue law. Therefore its arbitrary-event residue bound strengthens to
    Pr(Q(n) mod 2^r ∈ A) ≤ C_Q (|A|/2^r)^(1/d)+O(Σ_j 2^r/X^w_j).
For the source's first-interval comparator with t=ξN/γ+O(1), r=floor(w_*N/8), fair-low-bit failure probability O((1+√t)/√r), and the same height margins, the first-interval label mismatch is bounded by
    O_Q((N^−1/2+√ξ)^(1/d)) + o(1)
for fixed ξ in its stated range. Its double-limit conclusion now has explicit limsup rate O_Q(ξ^(1/(2d))). This inference uses the source's own count-map comparison lemma, not independent validation of that lemma or of the asserted power-sampling Collatz implication. The new anti-concentration theorem itself is independent and sharp in its degree exponent. A polynomial input is not a random independent fair word at the start.

## Archived connections and next question

[Fueter–Pólya cusp valuation obstruction](https://github.com/eliottcassidy2000/math/blob/e839205abb8c66209b7273725ffae78f151e08e7/05-knowledge/results/fueter_polya_cusp_obstructions_20261209/README.md) likewise preserves primitive projective valuation strata; [switching 2-adic derivative law](https://github.com/eliottcassidy2000/math/blob/e839205abb8c66209b7273725ffae78f151e08e7/05-knowledge/hypotheses/HYP-9669-two-adic-derivative-law-of-the-hamiltonian-path-count-on-a-switching-class.md) uses derivatives to expose binary information (a different discrete derivative); [primitive LRC parity/unit obstruction](https://github.com/eliottcassidy2000/math/blob/e839205abb8c66209b7273725ffae78f151e08e7/07-reflections/lrc-isomorphic-reframe-atlas-s536.md) distinguishes unit occupancy from the full physical witness. Next: extend directional coarea density to simultaneous polynomial inputs where a multivariate Jacobian minor is nonzero, rather than force independence on the algebraically dependent powers n^k.
