# Synchronized-pairs Appendix A: reciprocal growth law and dyadic phase rigidity

Read the exact owner-supplied paper (SHA256 7a622fd478760c2c65de277f0149c943540361cffbfdf4dfafc92a6282d58c12), printed pp119–125, §28, Appendix A and B including the references. The paper expressly leaves the arbitrary-deadline maximum estimate open. This note gives an exact limiting consequence of its Theorem A.1, under its population, gap and height hypotheses (not the extra repeated-visit hypothesis of A.2). This is not a claim of independent verification of every earlier theorem.

Use the paper's correction-weighted, short-window random multiplier Z=Q_i/Q_t>0. Put λ=ln 2, C0=1/(2λ). Rewriting (A.1) says, for each FIXED beta>0 and integer D>=0,
    E[W_(beta,D)(Z)] <= beta C0+o(1),
    W_(beta,D)(z)=1_(z<=beta) 2^min(D,floor(log2(beta/z))).
It is important that D and beta are fixed before the instance tends to infinity. The argument below takes limits in that order and does not require uniform estimates for unbounded D.

## Reciprocal mass and exact saturation

Let ν be any weak subsequential limit of Z on the compactified half-line [0,infinity]. Then ν({0})=0. Indeed for beta avoiding its countable atoms and fixed D, W extends by 2^D at 0 and zero at infinity, and has only finitely many jumps away from zero with ν-mass zero. Pass to the limit and send D to infinity. For beta avoiding all dyadic multiples of the limit atoms, monotone convergence in D gives
    ∫_(0<z<=beta) (1/z) 2^(-{log2 beta-log2 z}) dν(z) <= C0.

Define a finite measure μ on the circle as the pushforward of z^-1 dν(z) by frac(log2 z), with infinity contributing zero. To see finiteness and the asserted bound without assuming it, fix a phase θ outside the countable projected atom set, put beta=2^(N+θ) and let N→∞ monotonically. This gives F(θ):=∫ K(θ-t)dμ(t)<=C0, K(x)=2^(-{x}). Integrate over θ by Tonelli; ∫_0^1 K = C0. Thus
    M:=μ(circle)=∫_(0<z<∞) z^-1 dν(z) <= 1.
Now μ is finite, F is right-continuous by bounded convergence from the right, and so the pointwise inequality extends to every θ. This is a reciprocal moment bound for weak LIMIT laws; vanishing masses of tiny Z can carry unbounded reciprocal moments at finite instances, so uniform integrability is not asserted.

If M=1, then F has average C0 and F<=C0, hence by right continuity F=C0 everywhere. Distributionally K'=-λK+(1/2)δ_0 on the circle, so dF=-λF dθ+(1/2)dμ. Therefore
    M=1 => μ = uniform circle probability.
Equivalently at saturation the reciprocal-tilted logarithmic dyadic phase is EXACTLY fair. The same implication follows from every nonconstant Fourier coefficient of K being nonzero. In particular a finite or countably supported multiplier law with reciprocal mass one cannot saturate this limit. A limit may put mass at infinity, which the reciprocal tilt ignores.

The bound is sharp at the level of the (A.1) inequalities: the abstract uniform law Z∈[ln2,2ln2] has density 1/ln2, reciprocal mass one and reciprocal-tilted log phase uniform. Its uncapped phase integral is C0 at every phase; truncating by beta and D only reduces the integral. This is an abstract model attaining the reciprocal and phase inequalities, not a realization by Collatz windows.

## Stability at nearly saturated mass

Write δ=1−M>=0 and H=C0−F>=0. Then ∫H=C0δ and the measure derivative satisfies dH<=λ C0 dθ=(1/2)dθ. Thus H cannot rise faster than slope 1/2, although it may jump downward. At any point with H=g, along the preceding arc of length g (g<=C0<1), H is at least g/2 almost everywhere. Therefore
    ||H||∞ <= sqrt(2 C0 δ).
For a right-open convention (a,b] on the circle, integrate the derivative identity:
    μ((a,b]) = |I| + 2(F(b)−F(a)) − 2λ∫_I H.
So |μ(I)−|I|| <= 2 sqrt(2 C0 δ)+δ for every ordinary cyclic interval. Comparing instead to M|I| costs at most another δ; normalization by M for M>0 divides this bound. This is a direct BV stability estimate for the actual reciprocal tilt and requires no assumed density of μ.

One obtains a sharper target for the paper's finite-window arithmetic: either deliver explicit slack in the reciprocal moment, or any proof of nonuniformity in the weighted dyadic phase forces such slack quantitatively. But no conclusion about a particular Collatz pair follows without the uniform instance/population hypotheses and a contradiction from additional arithmetic data. The proof of absence of exceptions still needs the large-deadline quantifier at the true maximizing cutoff.

Archive lenses actually read:
- [biased Gilbreath terminal dyadic phases](https://github.com/eliottcassidy2000/math/commit/c22bc8fd43e4e3ac482d6ca9c987a1d9184fd14f): uniformity in one length register can fail without the marked phase.
- [two-sentinel dyadic-ternary compatibility](https://github.com/eliottcassidy2000/math/commit/791fa83c40057c3ca8e714a3f363ee9365be9ea3): joint phase constraints survive increasing precision.
- [full coprime Lonely Runner occupancy law](https://github.com/eliottcassidy2000/math/commit/db89c512c6188dbe1c7b8b6bb9f9508617e00eee): a continuous phase average is different from an optimized adaptive query.
[Lagrange's positive-level signed phase regularity](https://github.com/eliottcassidy2000/each-problem/commit/b5a1ac1510d5171a33f3c3e2ce6ca514c2e4a781) uses BV jump accounting in a different Plasma observer; here the kernel has one literal jump and the derivative identity converts saturation directly to uniformity. No global Collatz proof.