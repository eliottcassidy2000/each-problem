# A singly exponential point-height bound for plane cubics conditional on full BSD alone

Dec 30, 2026. CONDITIONAL, not a proof of BSD or unconditional rational solubility. This sharpens the [audited conditional bound](https://github.com/eliottcassidy2000/each-problem/commit/b8703dbb765f698eab265d8cb4896ffe88130d3d) and [linear conductor regulator budget](https://github.com/eliottcassidy2000/each-problem/commit/faa37bb70f468aa9da582ce4675ab3f200f3d520). Full BSD implies a bound of the form H_point <= exp(H^O(1)) for every soluble smooth integral plane cubic of coefficient height H. The previous proof gave log H_point <= exp(O(log² H)). No GRH or Szpiro conjecture is added. The key is to KEEP the conductor and minimal-discriminant ratio coupled inside the rank-dependent lattice estimate, rather than replacing them by separate worst-case budgets.

## Primary unconditional input

Clayton Petsche, *Small rational points on elliptic curves over number fields*, NYJM 12 (2006), 257–268, [Theorem 2](https://nyjm.albany.edu/j/2006/12-16p.pdf), proves for non-torsion points over Q
  hat h(P) >= D/[10^15 sigma^6 log²(104613 sigma²)],
where D=log |Delta_min| and sigma=D/log N (N=conductor). This is a polynomial dependence on the Szpiro ratio, not an assumed uniform Lang bound. For elliptic curves over Q, N>=2 by modularity (no weight-two level-one cusp form); sigma>=1 by Ogg's conductor formula. Let
  delta = D/[10^15 sigma^6 log²(104613 sigma²)].
The quadratic form q(P)=lim 4^-j h(x(2^j P)) satisfies q(P)>=delta for non-torsion points, using the conservative factor if needed. In particular delta<=D.

## The coupled rank/systole envelope

Hardy's independent analytic audit gave, conditional on the BSD rank equality and leading-term formula,
  r<=14+ceil(log_2 N / 2) <=24 log N =24 D/sigma,
  R_q * |Sha| <=12544 M N,
where R_q is the covolume squared for the q-height form, M=1+|b2|+2|b4|+|b6| on any integral Weierstrass equation. The upper rank bound uses the completed-L-function disk plus Euler lower bound, not GRH.

For r>=1, Minkowski's second theorem and the volume lower bound for the Euclidean ball give
  lambda_r² <= r^r R_q delta^(-(r-1))
             = delta R_q (r/delta)^r.
Keep sigma in the ratio rather than replacing delta by a function of H alone. We have
  r/delta <= 24*10^15 sigma^5 log²(104613 sigma²).
Write u=log sigma>=0. Since log(24*10^15)<38 and log(104613)<12,
  log(r/delta) <=38+5u+2log(12+2u) <=44+7u.
Thus
  r log(r/delta) <= 24D e^(-u)(44+7u) <= 1224D <1300D,
using e^-u<=1 and u e^-u<=1. This removes the apparent log H*log log H loss WITHOUT a GRH rank bound: in the region of poor systole sigma is large, but the allowed rank shrinks proportionally.

Put N0=max(1,|Delta_E|) on the supplied integral Jacobian equation; N, |Delta_min| <= N0. It follows that
  lambda_r² <= D R_q |Delta_min|^1300
              <= 12544 M N0^1302.
The same exact lower volume bound R_q >= (delta/r)^r yields, under BSD,
  |Sha| <= 12544 M N0^1301.
For rank zero use R_q=1 and the original linear-conductor bound.

## Physical point compiler

Use any independent free vectors of lengths <=lambda_r (no integral saturation necessary). Centered reduction modulo their 3-scaled sublattice, or nearest-plane reduction in reverse Gram-Schmidt order, gives every mod-3 coset an actual representative Q with q(Q)<=(9/4) r lambda_r²; torsion contributes zero. It suffices to take the integer budget
  T=903168 M N0^1303,
since (9/4)<3 and r<=24 log N<=24 N0. At rank zero all heights q vanish. The [earlier Cramer height transfer](https://github.com/eliottcassidy2000/each-problem/commit/b8703dbb765f698eab265d8cb4896ffe88130d3d) gives h(x(Q))<=q(Q)+(log C0)/3, with C0=8*7!*L^7 from the doubling quartics. Therefore every coset has a representative at rational x-height <=3^(T+1)C0 or O.

Use the fixed integral Fisher–Sills covariants for the Jacobian E and the degree-six pair F3,G3 giving the covering x-coordinate. If C is soluble, the covering image is one coset, so it contains one bounded representative. Its fiber equation is bG3-aF3=0 for x=a/b, or F3=0 at O. The [marked Chow–Mahler finite-fiber bound](https://github.com/eliottcassidy2000/each-problem/commit/cca4a1e224d63904268271588435fd9a4964ad43) is polynomial in the coefficient heights of F and this fiber equation; the elementary separate coordinate resultants from the first proof also suffice. Since M,N0,L and all covering coefficient heights are bounded by fixed polynomials in H, T=H^O(1), so
  log H_point <= H^O(1).
Equivalently H_point<=exp(H^O(1)). All constants in the constructive budget can be taken from the displayed formulas (no computation of analytic rank or actual regulator needed).

The affine variant can use [Euler's three-translate guard](https://github.com/eliottcassidy2000/each-problem/commit/ad074973c1c79371fb40fd7f05ca150a4db7e178) enlarging the canonical height budget only by an absolute constant. Scope here remains conditional on full BSD and projective plane cubics. This is a quantitative implication using established Petsche, not a proof of the BSD formula.

Three archive analogies: [same-frame integer height](https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd) keeps shared numerator/denominator; [signed 100 Frobenius clock](https://github.com/eliottcassidy2000/math/blob/e4f525b06f56a2c90d7f681918ace1e81e349663/05-knowledge/results/hardy_signed_100_frobenius_clocks_all_23_89_digits_20261212.md) separates clocks before charging their coupling; [height gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) distinguishes a finite residue screen and a physical witness. The mathematical bridge is the coupled conductor/systole profile, rather than a numerical coincidence.
