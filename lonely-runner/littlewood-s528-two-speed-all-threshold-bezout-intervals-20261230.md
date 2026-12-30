# Two-speed central-band compiler: exact component counts and safe mass at every threshold

Transfer 1813, reconciled index 1549, [Oracle S528](https://github.com/eliottcassidy2000/math/commit/4a65d189a17e07fbaad398a2dcb68157e700de53). The archived Lean sieve checked the no-multiple fragment and left the two-moving-runner residual paper-only. The following exact integer certificate needs only Bezout, interval arithmetic and floors. It gives substantially more than existence: every threshold, the complete superlevel interval deck, and sharp extremizers. This is a mathematical proof and exact arithmetic replay, **not** a claimed new Lean formalization.

## All-threshold formula

Normalize two positive speeds to coprime A<=B by dividing their gcd; normalized time u=g*t mod1. Let h in (0,1/2] be the required distance, e=1/2-h, S=A+B, D=B-A. Put p=D mod2. For X>=0 define

F_0(X)=(2l+1)X-l(l+1), l=floor(X);
F_1(X)=2mX-m^2, m=floor(X+1/2).

Then normalized safe mass at threshold h is exactly

    [F_p(Se)-F_p(De)]/(AB).

The closed safe set has one component per integer d congruent to p modulo 2 with |d|<=2Se, and strict-safe components correspond exactly to |d|<2Se. In particular the count of closed components is 2 floor(Se)+1 if p=0, or 2 floor(Se+1/2) if p=1. The strict count is zero when e=0; otherwise it is 2 ceil(Se)-1 if p=0 or 2 max(0,ceil(Se-1/2)) if p=1.

For the actual endpoints of each component, solve B i - A j=(d-D)/2 by Bezout over the integers. The component is the intersection, modulo a common unit shift, of

[(2i+1)/(2A)-e/A, (2i+1)/(2A)+e/A]
and
[(2j+1)/(2B)-e/B, (2j+1)/(2B)+e/B].

For gcd g in the original clock, divide endpoints by g, and repeat in each period of length 1/g. Mass is unchanged.

## Proof

The h-safe intervals of each runner are precisely the centered intervals above. For h>0, distinct intervals for one runner are separated by positive gaps. A pair of intervals has center difference

    (B(2i+1)-A(2j+1))/(2AB)=d/(2AB).

The possible d are exactly D mod2 by Bezout, and the solutions for any fixed d are unique up to (i,j)+(A,B)k, a common translation by integer k. The intersection is nonempty iff |d|<=2Se, and has positive length iff |d|<2Se (the e=0 singleton exception follows directly). The pair's intersection length is

    [(Se-|d|/2)_+ - (De-|d|/2)_+]/(AB),

because it is the sum of radii minus center distance, capped at the shorter interval's full length. Any point belongs to at most one pair of lifted safe intervals, because each runner's intervals are disjoint with gaps. Two different d cannot yield adjacent or touching components, even across the circle seam: the same point would otherwise belong to two distinct intervals for at least one runner. The d index therefore captures every component exactly once modulo translation.

Sum the lengths. For even d, |d|/2 ranges over nonnegative integers with multiplicities 1 then 2, giving sum (2l+1)X-l(l+1). For odd d, the half-integers j+1/2 have multiplicity 2, giving 2mX-m^2. This is the displayed formula and directly gives component counts. All endpoints and lengths are rational for rational h, and the bounds on d and Bezout solutions are explicit. For h=0 the entire circle is safe; the separate component counts are not valid there.

## Exact optimum and all witnesses

If A,B odd then d=0 is allowed: h*=1/2 and only u=1/2 modulo1 is optimal (Bezout equates the two center grids). If their parity differs, d is odd, so |d|>=1. At e=1/(2S) precisely d=+/-1 survive as singleton intersections. Thus h*=(S-1)/(2S). The two maximizing times are u=+/−k/S, where k = A^{-1}*(S-1)/2 modulo S (S odd, gcd(A,S)=1). Indeed the two fractional parts are (S-1)/(2S) and (S+1)/(2S), opposite active endpoints. Such k is a unit modulo S, so the witnesses are distinct. At h=1/3, the exact optimum is >=1/3, with equality iff the coprime pair is {1,2}. This is a direct complete n=3 solution using one integer equation, even on the residual 6-entangled banks left by the archived sieve.

The all-threshold formula also enumerates the lower-dimensional safe cells at every breakpoint; a zero measure is not evidence of an empty safe set.

## Exact replay

For 11,448 combinations 1<=A<=16, A<B<=24, gcd(A,B)=1, h=p/q in (0,1/2], 2<=q<=17 (including unreduced fractions), sweep integer endpoints scaled by 2qAB; every measure equals the formula exactly. This is an additional finite check, not the proof. No Lean build was run.

## Cross-connections

- [Pair-sum best-time compiler](https://github.com/eliottcassidy2000/proven-conjectures/commit/9e61226a0c8f715a702d88895b1a6f0cd8875e86) predicts the denominator; the Bezout flag identifies the entire pair interval deck.
- [S525 Farey wall-only family](https://github.com/eliottcassidy2000/proven-conjectures/commit/f20baf2bd2dca5eb720ad8c3b1860365cf47b2f3) separates a point certificate from strict positive measure.
- [S526 four-runner parity mass](https://github.com/eliottcassidy2000/proven-conjectures/commit/33b2cfa1ea551f348747f3a92e2783a77a103c98) exposes the next genuinely three-body resonance. The pair formula uses only a parity-matched lattice of signed displacements, a potential starting point for named third-clock intersection constraints.
- [Separate Lucas and Mersenne clocks](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac): the common period quotient and literal phase mark must be retained separately.

Unrestricted higher-order Lonely Runner remains open; this fully solves the residual two-speed case and compiles every central band for two speeds.
