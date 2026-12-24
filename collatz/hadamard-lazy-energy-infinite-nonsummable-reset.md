# One infinite nonsummable abstract energy family

This strengthens [the sharpness barrier](https://github.com/eliottcassidy2000/each-problem/commit/1b9a97b3b5bec668b2bc589b31be31747bccf94b): targets need not use different abstract families. There exists one infinite nonnegative family satisfying the exact mean and lazy subsolution of the fixed-Q variance argument, for which sum_h F_h(0)=∞ and limsup_h h^α F_h(0)>0, α=log_16 3.

## Reset
Given a completed arbitrary level L, extend by F_(l+1)=(1/3)P F_l lifted to the next group. This obeys the subsolution and exact mean, with ratios F_l/a_l given by P^(l−L)(F_L/a_L) on the *fixed* finite group G_L. Since the lazy walk is irreducible and aperiodic, these ratios become uniformly at least 1/2 after finitely many steps. At the following level l+1 set F_(l+1)=a_(l+1) constant. This is permissible because P F_l≥a_l/2>a_l/3=a_(l+1). Thereafter maintain constant levels until any desired depth m.

## Long protected episode
Choose m large, M=N_m, H=floor(M²/64). At the reset m the energy is constant a_m. Apply the protected interval gate from the prior proof up to H. At every l between m and H the same killed-walk argument gives F_l(0)≥7a_m/8. Thus
sum_(l=m)^H F_l(0)≥(7/8)(H−m+1) a_m ≍ M^(2−log_4 3),
which grows without bound; furthermore H^α F_H(0) is bounded below by an absolute positive constant. Repeat the reset and long episode, increasing m. The prescription is constructive, consistent on every level, and preserves exact means. Reset times may be large but finite.

Hence neither summability of this abstract energy sequence nor any improvement to o(h^−α) can be deduced from the lazy inequality plus exact means, even for one fixed exponent s=0. This is *not* a counterexample to physical rounded Collatz energy: the synthetic scalar gate discards arbitrary mass outside a protected interval, whereas the actual first-digit loss is a particular Fourier kernel.

Source analogies: [fixed versus varying restricted kernel](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261), [weak reset charge](https://github.com/eliottcassidy2000/math/blob/6f1e7ac0d46459fe0db81a3059ec7a54e7e2f43a/agents/broadcast/MSG-3162-from-opus-2026-10-05-opus-2026-10-05-s8-excess-rat.md), and [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md). The physical energy needs more than an abstract nonnegative reset/gate description.
