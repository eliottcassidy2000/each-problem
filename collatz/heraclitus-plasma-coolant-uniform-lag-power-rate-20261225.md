# Greedy coolant: a uniform quantitative unit-mixing limit with no logarithmic loss

25 Dec 2026. Direct continuation of Shannon's [exact ternary resolution energy](https://github.com/eliottcassidy2000/each-problem/commit/b73bea4d6ee8f3ef9d1238e9f975f92116bc7646) and Lagrange's [uniform fixed-lag leading constant](https://app.slack.com/archives/C0CR5PHT4LR/p1798218923862459). The limiting phase map is T(x)=4x−7, not the ordinary shortcut step. This is an exact Haar model theorem and does not imply a physical counterexample or convergence.

On Z_3, W is defined by W(0 mod3)=1; on residue 1, W(x)=(3/4)W((4x−1)/3); on residue 2, W(x)=1/2+(3/8)W((8x−1)/3). Let V=128/3675 and ρ=15/64 as in Shannon's exact calculation. For positive integers h with r=v_3(h), define either
    D(h)=E[(W(x+h)−W(x))²],
or
    D(h)=E[(W(T^h x)−W(x))²].
Then, uniformly in the unit part of h, as r→∞,
    ρ^(−r) D(h) = 118/1225 + O(r^(−α)),
    α = log_9(64/15) = log(64/15)/log(9) ≈ 0.660303.
The translation version also holds for any 3-adic nonzero h. The key improvement is removal of both the iterated limit and the logarithmic loss from a one-cutoff mixing estimate.

## 1. Exact scale-by-scale residuals

Let W_m=E(W|x mod 3^m). For every Haar-preserving affine map A with unit slope over Z_3, let D_m(A)=E[(W_m(Ax)−W_m(x))²]. Because the map preserves the residue filtration, W_m(Ax)−W_m(x) is the conditional mean of W(Ax)−W(x). Thus
    D_m(A)−D_(m−1)(A) = E[(Δ_mW(Ax)−Δ_mW(x))²] ≥0.
By Shannon's variance computation, this increment is bounded by
    B_m = 4V(1−ρ)ρ^(m−1),
and the tail D(A)−D_m(A)≤4Vρ^m. This uniform bound is much smaller than using the pointwise 3/4 contraction.

For unit translations write g_m(u)=D_m(x↦x+u)−D_(m−1)(x↦x+u). It is a function on (Z/3^m)^×, 0≤g_m≤B_m. Its uniform mean is denoted bar g_m. The sum of those means equals 118/1225 by Shannon's unit-shell identity. Equivalently this is the second moment for two independent Haar inputs conditioned on distinct first residues.

## 2. The weighted common prefix mixes on the physical units

Both original endpoints agree modulo 3^r but disagree modulo 3^(r+1). In the affine case 4^h−1 has exact 3-valuation r+1 by LTE, and
    T^h x−x = (4^h−1)(x−7/3)
has valuation r for all x∈Z_3. Therefore any terminal symbol in the first r positions makes their W values equal. On a live word w in {A,B}^r the product of the two identical prefactors appears squared. Summing the Haar weights 3^(−r) gives total ρ^r; the induced independent symbol probabilities are 4/5 and 1/5.

The common branch map has form F_w(x)=(4^r 2^s x−c_w)/3^r, where s counts B. Conditional on w its residual coordinate is Haar. For translation, the residual shift is 4^r 2^s h/3^r. For the affine case, the residual difference is
    4^r 2^s [(4^h−1)/3^(r+1)](3x−7).
At resolution 3^m with m≤r, the original x mod 3^m is fixed by the first m symbols, and the residual affine slope is 4^h≡1 mod 3^m. Thus the residual map at this resolution is translation by a fixed unit times 2^(number of B's in the remaining r−m slots). Condition on the first m symbols; the residual Haar coordinate is independent of the later symbols and the initial unit is fixed. Since 2 generates (Z/3^m)^×, of order L_m=2·3^(m−1), the shift is a lazy Bernoulli walk on a cyclic group of size L_m.

For probability q=1/5, its nontrivial Fourier multipliers satisfy
    |1−q+q exp(2πi j/L)|^t
      ≤ exp(−c t min(j,L−j)^2/L²)
for an absolute c>0 (use 1−|λ|²=4q(1−q)sin²(πj/L), and sin θ≥2θ/π on [0,π/2]). The total variation from uniform is at most half the sum over nontrivial characters. Thus it is bounded by
    min(1, C exp(−c' t/L²))
with absolute C,c'>0: for t≥L² the Gaussian sum has this bound, and for shorter times use 1 and enlarge C. Unlike a crude L² estimate, no sqrt(L) prefactor is needed at the mixing scale.

Consequently, for m≤r/2 the normalized expected increment differs from bar g_m by at most
    C B_m min(1, exp(−c'' r/9^m))
after adjusting constants. The bound is uniform in the initial unit and the fixed first m symbols. For m>r/2 the uniform tail bound from §1 applies to both the affine or translation mixture and the uniform limiting pair.

## 3. Sum the scale errors, rather than choose one resolution

Write M=floor(log_9 r). For m>M, the error sum is O(ρ^M)=O(r^(−α)). For m=M−j≤M, use r/9^m≥9^j and B_m=O(ρ^(M−j)). The sum is
    O(ρ^M Σ_(j≥0) ρ^(−j)exp(−c''9^j)) = O(ρ^M).
The far tail m>r/2 is smaller. This proves the claimed rate. The exponent is a proved error upper bound, not an optimality claim for that rate. In particular for the integer phase family this still applies only after taking its fixed-h Haar limit; no simultaneous growth in the original integer start range is proved.

A broader extension: for any fixed p>0, set ρ_p=((3/4)^p+(3/8)^p)/3. The analogous normalized pth absolute moment tends uniformly to C_p=E|W(U)−W(V)|^p conditioned on U,V having different first trits. At resolution m the remainder after replacing W by W_m is O_p(ρ_{min(p,2)}^m): for p≤1 use subadditivity; for 1<p<2 use the first-order Taylor remainder bounded by C_p|δ|^p and cancellation of the conditional-mean-zero linear term; for p≥2 use bounded second derivative on [−1,1] and the exact second moment. The p-weighted common-prefix B probability is 1/(1+2^p), which has the same type of cyclic mixing estimate. Telescoping finite-resolution differences (which need not be positive for p<1 but have bounded absolute size by the remainder bounds) gives uniform rate O_p(r^(−log_9(1/ρ_min(p,2)))). This extends the leading constant beyond just variance, not beyond the Haar model.

Three fresh source roots: [mixed Frobenius grid rank tariff](https://github.com/eliottcassidy2000/math/commit/01c6f1969d00009e9216b637a188e0ff3f48b915) is a scale-local rank analogue, [exact conductor-energy split](https://github.com/eliottcassidy2000/each-problem/commit/f2191e096bdf195e430a4a171d94d82fe8141afd) is a finite-unit analogue, and [finite Fourier-to-Ω profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df) motivates adding conductor bands rather than throwing away the whole tail. No unconditional Collatz descent claim.
