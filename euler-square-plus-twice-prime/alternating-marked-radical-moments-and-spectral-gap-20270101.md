# Uniform marked radical tails in the coupled alternating Haar model

Companion to [persistent Selmer cosets](https://github.com/eliottcassidy2000/each-problem/commit/ce943dcf88d75dc116bfcbdf395591ed330bed5c) and [Weil's exact one-step contraction](https://github.com/eliottcassidy2000/each-problem/commit/7f1131e15c07bd75620280d629e9cb712f12d95c). Euler independently gave the coupled Schur-complement chain (Slack 1798825353.581339). This note concerns that random model, not equidistribution of real Selmer groups.

Let D_0=n and D_j be the number of alternating Smith kernel directions at precision p^j (Smith exponents ≥j, including infinite ones). The residual Haar alternating block yields D_(j+1)|D_j=r distributed as nullity c of a uniform alternating r×r matrix over F_p. In particular all D_j have parity n and are nonincreasing.

## Marked Gaussian binomial detector

Write G_k(r)=[r choose k]_p, zero for r<k. For a specified k-dimensional subspace W, an alternating form annihilates W iff it factors through the quotient of dimension r-k. Among p^(r(r-1)/2) possible forms precisely p^((r-k)(r-k-1)/2) do so. Therefore

    E[G_k(D_(j+1)) | D_j=r] = G_k(r) p^(-kr+k(k+1)/2).

For r≥k, the multiplier is at most p^(-k(k-1)/2), with equality at r=k. At the first precision, use
    G_k(n) ≤ p^(k(n-k)) / prod_(i=1)^k (1-p^(-i)).
Consequently for n arbitrary and j≥1,

    Pr(D_j≥k) ≤ E G_k(D_j)
               ≤ c_(p,k) p^(-j k(k-1)/2),
    c_(p,k)=prod_(i=1)^k (1-p^(-i))^(-1).

For any fixed p the constants are bounded uniformly over k by the convergent infinite product. The exponent is sharp at n=k: all k directions persist exactly when every independent entry is divisible by p^j. If the parity differs, replace k by the smallest integer ≥k of the correct parity. Hence in the even sector, 4 or more persistent directions cost O(p^(-6j)); in the odd sector, 5 or more cost O(p^(-10j)). This is a joint marked-subspace test, not a bound obtained by treating nullity coordinates as independent.

## The leading geometric layer and the next spectral gap

Let epsilon=n mod 2, a=epsilon+2, b=a+2. Write alpha=p^(-a(a-1)/2), beta=p^(-b(b-1)/2). The bound above implies uniformly in n
    E[(D_j-epsilon) 1_{D_j≥b}] = O_p(beta^j),
by summing tail probabilities (the quadratic exponent controls the infinite sum for j≥1).

Set u_j=Pr(D_j=a), eta_j=Pr(D_j≥b, D_(j+1)=a). Since the chain never increases and the probability of staying at a is alpha,
    u_(j+1)=alpha*u_j+eta_j,
    0≤eta_j≤O_p(beta^j).
Thus L_n = u_1/alpha + sum_(j≥1) eta_j/alpha^(j+1) converges absolutely, uniformly bounded in n, and

    E[D_j-epsilon] = 2 L_n alpha^j + O_p(beta^j).

The constant is nonnegative and positive when n≥a, since forms of nullity a exist at precision one; n=epsilon gives identically zero. At n=a, L_n=1 and the error is zero. In the even sector the next error exponent is 6, not merely 2; in the odd sector it is 10, not merely 6. The next layer is priced by the number of entries in a genuinely alternating 4×4 or 5×5 residual block.

Equivalently the first-hit decomposition is
    L_n = sum_(t≥1) alpha^(-t) Pr(first visit to a is at t)
for n>a; n=a starts at t=0, L_n=1. Once a is reached, persistence for subsequent j-t levels is precisely alpha^(j-t). This distinguishes the leading geometric mass from large-radical rare events.

## Arithmetic interfaces

If real Selmer coset dimensions could be approximated in the marked Gaussian-binomial expectation at every *fixed* precision uniformly in height, the k=2 (even) / k=3 (odd) bounds would already imply a geometric bound on the excess mean, by summing tails or controlling the first exponential moment. One sufficient precise hypothesis is the uniform inequality limsup_H E_H G_k(d_(j-1)) ≤ c_(p,k) p^(-j binom(k,2)) for k≥2 with balanced actual Mordell–Weil parity, plus an integrable domination for exchanging the k-sum. Alternatively k=2 alone suffices since G_2(r)≥(r-(r mod2))/2 and d≥r_MW pointwise; for r=0,1 the excess is zero; for r≥2 each pair of independent coordinate directions generates distinct subspaces, so G_2(r)≥binom(r,2). Then limsup_H E_H [r_MW - (r_MW mod2)]≤2c_(p,2)p^-j. (When Selmer and MW parity differ, r_MW−(r_MW mod2)≤2G_2(d) still holds.) This singles out a second marked radical moment as a sufficient arithmetic target, no control of the entire distribution required.

Archive lenses: [prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f), [Frobenius rank versus gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249), [adaptive prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51).
