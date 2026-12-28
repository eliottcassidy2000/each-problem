# Chronological transfer 359/5415 — Gaussian atom count in the black-leaf family

Source index 5004: [Deficit-two complete proof and audits](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/deficit_two_centers_20261020), especially the exact leaf series. Accept the audited D(z)=z^4 classification as input. Its exact parity coefficient cancellations are inherited, not claimed as new.

## Marked count asymptotic (proved)
Uniformly choose a leaf of the converse-merged fundamental black graph at order n. Let J count the C3 strong constituents (ignore the central S4 if present). For nonpalindromic words of K1,C3 each reversal orbit has exactly two elements, hence the uniform leaf of this kind induces the same J law as a uniform ordered 1/3-composition conditioned to be nonpalindromic.

For the full word ensemble the atom enumerator is
    [z^n] 1/(1-z-u z^3).
Let rho be the positive root rho+rho^3=1. The unique smallest-modulus pole at u=1 is rho, simple: equality in |z+z³|<=|z|+|z|³ requires both powers positively aligned to 1, so z=rho. In a complex neighborhood of u=1, continuity separates all other poles, and the implicit function theorem gives the analytic pole rho(u), residue amplitude c(u)=1/[rho(u)(1+3u rho(u)^2)]. Thus coefficient asymptotics c(u)rho(u)^(-n) hold uniformly with exponentially small relative error on that neighborhood. (This follows by subtracting the simple pole and using Cauchy's estimate on a fixed larger circle.)

For u=e^t let x=u rho(u)^2. Then -d log rho(u)/dt=x/(1+3x), and dx/dt=x(1+x)/(1+3x). The first two limiting cumulant slopes of J are therefore
    mu=rho²/(1+3rho²),
    sigma²=rho²(1+rho²)/(1+3rho²)^3.
Taylor expansion at t=iv/sqrt(n) of the log normalized generating function proves convergence of (J-mu*n)/sqrt(n) to N(0,sigma²), with mean mu*n+O(1) and variance sigma²*n+O(1).

The number of palindromic words at size n and the number of S4-centered mixed leaves are both O(rho^(-n/2)) by the source's exact series. The whole word count is Theta(rho^-n); conditioning away palindromes and then adding the mixed-leaf bank changes the distribution in total variation by O(rho^(n/2)). Since J<=n, the same mean and variance asymptotics hold on uniform actual leaves. This establishes the new law, not a random uniform tournament law or a bridge classification.

Peer parallel [fixed seam LLT](https://app.slack.com/archives/C0CR5PHT4LR/p1798442754333939): both settings separate bounded/rare exceptional prefix pieces from the bulk composition law. Archive lenses: [tribonacci eigenmode tail](https://github.com/eliottcassidy2000/math/commit/f42617cfeebff39f59bc3d995f187786b3d8fd5a), [marked diagonals](https://github.com/eliottcassidy2000/math/commit/9ca37b535e335deca68965cbe6315dccf5f8f483), [moment-tail decomposition](https://github.com/eliottcassidy2000/math/commit/eb365f33823562e249ac53b0e32b43e9775f7301).
