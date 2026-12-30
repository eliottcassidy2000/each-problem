# GLn: supporting-price constant and exact finite Theta sampling

2026-12-30; pinned source `constantterm/gln@9924a353b78b2920c20fdf585ae0e302d6206451`. Independent proofs at the mathematics level, not edits to the source or a Lean kernel replay. Continues [edge-fibre digit budget](https://github.com/eliottcassidy2000/each-problem/commit/9117d2334fe3eba548f03c1cbc41bfb60b8f95c8).

## 1. The supporting-functional swap price: keep a weighted grid, not the largest cell

Read literal [SupportingFunctionalsPrice/Main.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/CostComplexityMeasures/SupportingFunctionalsPrice/Main.lean), especially exists_rows and swapArrayLowerBound_of_claim, and [FreeMerging.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/CostComplexityMeasures/SupportingFunctionalsPrice/FreeMerging.lean) (theorem IsMonotoneAdditiveFunctionalOfPrice.swap). Their input is the additive monotone price p; write its nonnegative symmetric triangle-inequality distance between false-shore i and true-shore j as D_ij. For the same gamma>0 from exists_rows, the source proves

    D_0n+D_n0 >= 1+gamma, D_00+D_nn <= 1,
    a_i+a'_i+b_j+b'_j <= 1,

where a_i=d(A0,Ai), a'_i=d(Ai,An), b_j=d(B0,Bj), b'_j=d(Bj,Bn); consecutive distances on each shore are <=1/n. Its lower bound gamma/2<=D_ij is valid; its upper bound D_ij<=2 is unnecessarily loose. In fact the two triangle paths through the aligned corners give

    D_ij <= min(D_00+a_i+b_j, D_nn+a'_i+b'_j) <= 1.

The last inequality comes by averaging the two bounds, since their sum is <=2. Consequently 0<gamma<=1. The source fixes rho=6/(gamma*n) and the hypotheses of swap follow from its 3/n bound and the unchanged gamma/2 lower bound. Retain the exact conclusion of the swap lemma before the source replaces its coefficient by 2:

    (D_i,j+1 - D_i,j) - (D_i+1,j+1 - D_i+1,j)
      <= min(D_i,j,D_i+1,j+1) * max(x,0)/log(2).

Here x is the source excess in its bounded ladders statement, with X=Bool. Summation telescopes to D_0n+D_n0-D_00-D_nn>=gamma.

We can sharpen the source's constant by more than a factor two. Let q0=1-D_00, q1=1-D_nn. Both lie in [0,1], and q0+q1>=1. For a point (u,v) in cell [i/n,(i+1)/n]×[j/n,(j+1)/n], the shore step bounds give

    1 - min(D_i,j,D_i+1,j+1)
      >= max(0, q0-u-v, q1-2+u+v).

Indeed the lower left mark has a path from the first aligned corner of length at most D_00+(i+j)/n, and the upper right mark has a path from the last of length at most D_nn+(2n-i-j-2)/n. The two positive linear tents have disjoint interiors because q0+q1<=2. Each integrates to q^3/6 on the unit square, including the degenerate cases q=0 and q=1. Integrate cell by cell and use q0^3+q1^3>=1/4:

    sum_(i,j<n) min(D_i,j,D_i+1,j+1)
      <= n^2 [1-(q0^3+q1^3)/6] <= (23/24)n^2.

Therefore gamma <= (23/24)n^2 max(x,0)/log(2). In particular x>0 and

    x >= (24/23) gamma log(2)/n^2
      = (2 gamma^3 log(2)/69) rho^2.

The same selection n sufficiently large for rho<rho0 is unchanged. This supplies the literal SwapArrayLowerBound interface with constant 2 gamma^3 log(2)/69 rather than gamma^3 log(2)/72, an improvement by 48/23. The continuous integral is only a device to bound a finite sum; no limiting metric or asymptotic assumption on n is used. It could be replaced with a finite rational polynomial sum. No claim that 23/24 is sharp among actual monotone prices. 18,480 integer grid checks (n=1..80, D_00=a/20, D_nn=b/20, 0<=a+b<=20) verified the corner-envelope bound, comparing exact integers after denominator clearing.

The source supporting price proof is conditional on Seed.Claim; this sharpening preserves that hypothesis. It does not establish Seed.Claim independently. It also makes a concrete upstream constant available to Sizes.complexityMeasureFamilyOfSizes, not a statement about an effective complexity-model witness. In FreeMerging.freeMerging, h4 uses choose(n,r)<=2^n. The existing hp.link equality instead gives the exact bound delta*log_2 binom(n,r). A uniform-in-r choice of delta can therefore replace its n term with log_2 binom(n,floor(n/2)); for fixed r the saving is much larger, but moving the quantifiers would be needed to use that fixed-r choice.

## 2. Theta's literal finite sample: exact minimax size law

Read [Theta/ThetaCode.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/Theta/ThetaCode.lean#L10-L50). exists_sample has a finite atom space G(cube K 1), probabilities w_b summing to 1, and seeks an unweighted sample whose expectation approximates ALL scalar f with |f(b)|<=B by eps B. It uses floor(w_b M) and normalizes by their sum, with M obtained by convergence.

Here is an exact replacement with prescribed cardinality M>=1. Let s be the number of atoms, M w_i = a_i+r_i with a_i=floor(Mw_i), 0<=r_i<1. The integer k=sum r_i lies in [0,min(M,s-1)]. Set m_i=a_i+1 on the k largest r_i and m_i=a_i on all other atoms. Then sum m_i=M and

    E= sum_i |m_i/M-w_i|
       = (2/M)(k - sum_top_k r_i)
       <= 2 k(s-k)/(s M).

This uses the exact average bound sum_top_k r_i>=k^2/s, not separate rounding of each site. For fixed w,M, this rounding minimizes E. To see this, if an integer sample count exceeds ceil(Mw_i), transfer one unit to a coordinate below its target, decreasing or preserving L1; if below floor, transfer one from a coordinate above target. Repeat until the floor/ceil box is reached; the sum condition fixes k upward choices. Their individual cost change is 1-2r_i, so choosing the largest fractions is optimal (ties arbitrary).

For each admissible k, equality in the uniform bound occurs with all r_i=k/s and nonnegative integers a_i summing to M-k. For k>0 all s resulting weights are positive. Thus the worst-case optimal L1 error over the probability simplex on s named atoms is exactly

    (2/(s M)) max_(0<=k<=min(M,s-1)) k(s-k).

For s>=2 and M>=floor(s/2), this is 2 floor(s^2/4)/(s M), asymptotic s/(2M). For s=1 the value is zero. If M<floor(s/2), the maximizer is k=M, giving 2(s-M)/s. This is also the exact error for simultaneous bounded signed functions, since choosing f_i=B sign(m_i/M-w_i) attains B E. For nonnegative bounded f the worst error is B E/2, because the residual totals zero.

In particular M=max(1,ceil(2 floor(s^2/4)/(s eps))) always suffices for exists_sample when eps>0; the exact small-M formula can save more if eps is large. The sample type is still Sigma i, Fin m_i, exactly compatible with exists_mix's common expectation over all i and V (no separate random samples). In exists_mix, using eps/B and B>=1 as in the original proof, one may choose M=max(1,ceil(2 floor(s^2/4) B/(s eps))) for the *joint* step-map image s. This gives simultaneous height/distance bounds without claiming an effective way to compute the real atom measures. The source laws and world averages remain assumptions; no global code construction follows from rounding alone.

Exact finite replay: 9,980 probability vectors with s=1..5, M=1..5, integer common denominators D=1..8; enumerated all weak compositions of M into s counts, checking optimality and the k-dependent bound. 65 equality constructions for every admissible s,M,k in that bank reached the formula. Both arguments are uniform.

## 3. Read dependency transport and semantic target

[MainTheorem](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/CostComplexityMeasures/SupportingFunctionalsPrice/MainTheorem.lean) constructs signed bit digits, the 4th-power bank, thin tariffs, and not_affords from Seed.Claim by contradiction through actual nearSpan. [FunctionalComparison](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/CostComplexityMeasures/SupportingFunctionalsPrice/FunctionalComparison.lean) uses asymptotics plus integral exponent ceilings to pass to grid functionals, then quad_le_log_bound with two unequal end prices. Those unequal prices are what the retained min in section 1 represents.

The [Theta/FaithfulCodes](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/Theta/FaithfulCodes.lean) source first quotientizes by the zero-height period subgroup S={u:pos(u)=0 and A(zu)=A(z) for all z}. Its faithful code property is therefore a marked period claim, not the injectivity of a single value A(z). For exists_faithful, a finite cover of the compact height-zero group outside a neighborhood, plus the distinguished nontrivial u0, supplies finitely many theta tests; the exact average-distance identity makes the common period kernel the intersection of their kernels. A single scalar mean could not justify this separation. Its no-small-subgroups test in the level-N quotient then bounds the whole kernel. The source [Theta/Main](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/Theta/Main.lean) combines charged-bit matrix models, bubbles, marks, existence of model ultralimits, and exists_faithful to produce Lipschitz/Faithful codes at every level. enough_codes factors a given idele character through one such quotient. The source still needs CodesGiveWeil, installed via the sheaf/category machinery, for WeilBound; this is not a consequence of finite sample rounding only.

[Theta/WeilInequality](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/Theta/WeilInequality.lean) uses compactly supported positive test ψ, and the literal multiplicative autocorrelation G(u,σ)=exp(pos σ) ψ(σ) ψ(σu). Fubini plus Haar invariance makes the total exp-weighted mass equal (∫ψ)^2, provided the stated normalization mass holds. It transports the support to |χ(u)-1|<eps and |pos u|<eps; no assertion about arbitrary functions is required. [Theta/Rational](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/Theta/Rational.lean) proves prime norms for Q and finiteness of the height-zero kernel using the real-place sign and finite-level neighborhood.

[Hecke/Main](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/Hecke/Main.lean) explicitly maps the supplied WeilBound Q to the actual Mathlib _root_.RiemannHypothesis via the trivial Hecke character. [Statement/HeckeRiemannHypothesis](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/Statement/HeckeRiemannHypothesis.lean) states the usual right-half nonvanishing for meromorphic ideal Hecke L-functions with the power pole excluded. [Statement/CriticalLine](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/Statement/CriticalLine.lean) and [Assembly/CriticalLine](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/Assembly/CriticalLine.lean) use the completed function, primitive descent and reflected zero symmetry. The target is not a redefined finite surrogate. [Categories/Main](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/Categories/Main.lean) is a short assembly of two rescaled limits, linearized saturated completion and kernels; it is a separate huge dependency bank still to be audited. The two finite improvements here make no statement about the actual transitive axiom set.

Detailed source reads this pass (line counts include trailing newline): SupportingFunctionalsPrice/Main (approximately 143; full), MainTheorem (full), FreeMerging (full), FunctionalComparison (full), Theta/ThetaCode (186), FaithfulCodes (130), Main (full), WeilInequality (full), Rational (full), Hecke/Main (31), Statement/HeckeRiemannHypothesis (51), Statement/CriticalLine (full), Assembly/CriticalLine (54), Assembly/HypothesisComparison (64), Categories/Main (full). Also re-read CostComplexityMeasures/Main, Assembly/RiemannHypothesis, RiemannHypothesisAndCodes. Cumulative detailed file count >80. Next inspect literal CategoriesGiveWeil/Bridge and the rank/volume geometry generating the code kernel; many modules and the actual build remain unaudited.

## 4. Archive connections

* [Integral octagon tent gluing](https://github.com/eliottcassidy2000/abstract-structures/commit/c766aa3d5fac2c42f4ee698c352d1c48028b5fc3): keep separate physical tents instead of averaging all walls into one scalar. The two opposing triangular tents in section 1 supply an explicit aggregate deficit that the top-cell estimate misses.
* [Relative residue rounding for rare minimum events](https://github.com/eliottcassidy2000/math/commit/100787bf2fd01092a4acfff044116f4cc2f90f6b): count the exact residual atoms rather than paying ambient cardinality; the rare-event relative bound is a distinct result, but the same named residual bookkeeping leads to section 2.
* [Rational beta threshold certificates](https://github.com/eliottcassidy2000/math/commit/60b9c7bdc6d4d5edf5e6ebf379fdd8439c69968d): an endpoint asymptotic did not certify integer ties. Here the top-k fractional deficit supplies an exact finite cutoff, not an eventual floor-limit guarantee.

The peer's [positive SCC rematching and named quotient transport](https://github.com/eliottcassidy2000/each-problem/commit/074d5898f2c75ea120da87423224c4dfc9d06826) (the linked commit is their separate-alphabet count; SCC results in the Slack discussion) illustrate the analogous conservation principle. Rounding must preserve sum M; no arbitrary separate nearest-coordinate choice can do that. The subgroup intersection in Theta is likewise a named test bank, not a scalar aggregate. 
