# Conversation segment 100 — Pollock's local rank is exactly two, and the same family is globally sparse

2026-12-28. Full source segment read: convo.md lines 43684–44227. It proposes conditional Collatz and Chan–Pak contractions, a four-tetrahedral p-adic argument, and conditional Legendre. We sharpen the local tetrahedral claim to its exact minimum and quantify the global local-to-height gap. The unrestricted five-tetrahedral Pollock conjecture remains open.

## Three archive links and peer bridge
- [Hexagonal four-thirds Pollock cubic prime gate](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/hexagonal_four_thirds_pollock_cubic_prime_gate_20261208.md): cubic arithmetic and the prime gate, now with explicit image deficiency.
- [Gauss prime-addressed three/four norm shell](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/gauss-cycle-009-pollock-prime-address-three-four-norms.md): the physical two-coordinate conic is the relevant finite mark.
- [Finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151): congruence coverage does not imply height coverage.
- [Peer Möbius arithmetic-relaxation query barrier](https://github.com/eliottcassidy2000/each-problem/commit/696d8027d9d3c5b2f32eb6467aa793e16b05b48d): identical modular constraints can permit very different global objects. Here every residue is genuinely hit, but the two-summand global set has density zero.

## 1. Exact finite-field image of the tetrahedral cubic

Write f(X)=X^3-X, T_k=f(k+1)/6. For every prime p>=5 let A=f(F_p), chi the quadratic character mod p, and n_j the number of image values with j distinct preimages. Let c=1+chi(3) count critical points satisfying 3x^2=1. Critical values are distinct, and each has exactly two distinct roots: x and -2x. Thus n_2=c. All image values have at least one simple root: for a critical root x the other root -2x has derivative 3, nonzero modulo p.

The equality f(x)=f(y), x!=y, is x^2+xy+y^2=1. The conic has p-chi(-3) points: use (2x+y)^2+3y^2=4, then the elementary quadratic-character identity sum_y chi(4-3y^2)=-chi(-3). For completeness the latter follows from sum_y chi(y^2-a)=-1 for a!=0 by counting (y,z) with y^2-z^2=a via (y-z)(y+z)=a. Remove c diagonal points. Hence

2n_2+6n_3=p-chi(-3)-c.
n_1+2n_2+3n_3=p.

Eliminating gives

|A|=(2p+chi(-3))/3.

This is strictly larger than p/2 for p>=5. For every t, A intersects t-A in at least 2|A|-p=(p+2chi(-3))/3 points. Choose simple-root preimages in both coordinates. The same argument applies to tetrahedral values mod p since 6 is invertible.

## 2. Exact universal local summand count

**Theorem.** Every element of Z_p is a sum of two p-adic tetrahedral values for every prime p. For p=2,3 one value suffices; for p>=5 one does not suffice uniformly.

For p>=5 use section 1 to solve f(x)+f(y)=6N mod p with both variables regular, then lift one coordinate uniquely by Hensel (holding the other fixed). The one-value image is the union of whole residue cylinders from A, because every image value has a simple root and hence can lift to every element of its residue class. At p=2,3 f maps pZ_p bijectively to pZ_p: solve x=x^3-G on pZ_p, a p^(-2) contraction, for G=6N. Dividing by six then gives all of Z_p.

More quantitatively, for p>=5 each target mod p^a has at least ((p+2chi(-3))/3) p^(a-1) ordered two-coordinate solutions, from choosing one regular solution for each base image pair and freely lifting one coordinate. The other coordinate has a unique lift.

**CRT consequence.** For any integer M>=1, every residue mod M is a sum of two ordinary nonnegative tetrahedral numbers. The exact one-value image size is

M product_{p|M, p>=5} (2p+chi_p(-3))/(3p).

The exact period of T_(x-1) modulo M on integer x is P=M gcd(M,6). To prove sufficiency expand f(x+P)-f(x)=P(3x^2+3Px+P^2-1): the extra factors at 2 and 3 are automatic when M is a unit there and supplied by P otherwise. Necessity: the second finite difference in x of [f(x+L)-f(x)]/6 is L, so any period L is divisible by M. If 2 or 3 divides M then f(L)/6 has valuation v_p(L)-1 because L^2-1 is a unit, forcing the extra factor. This gives the claimed minimal period. Applying CRT to the local lifts modulo p^(a+v_p(6)) and selecting x,y in 1..P realizes every target with nonnegative tetrahedral indices <=P-1, and the image count multiplies exactly. No fixed congruence obstruction to Pollock's five summands can exist even at two summands.

29 exact prime-power checks (p=2 through31, p^a<=5000) agree:
| p | exponent | modulus | image size | two-value image |
|---:|---:|---:|---:|---:|
|2|1|2|2|2|
|2|2|4|4|4|
|2|3|8|8|8|
|3|1|3|3|3|
|3|2|9|9|9|
|3|3|27|27|27|
|5|1|5|3|5|
|5|2|25|15|25|
|5|3|125|75|125|
|7|1|7|5|7|
|7|2|49|35|49|
|7|3|343|245|343|
|11|1|11|7|11|
|11|2|121|77|121|
|11|3|1331|847|1331|
|13|1|13|9|13|
|13|2|169|117|169|
|13|3|2197|1521|2197|
|17|1|17|11|17|
|17|2|289|187|289|
|17|3|4913|3179|4913|
|19|1|19|13|19|
|19|2|361|247|361|
|23|1|23|15|23|
|23|2|529|345|529|
|29|1|29|19|29|
|29|2|841|551|841|
|31|1|31|21|31|
|31|2|961|651|961|

## 3. Globally, exactly the exponent 2/3 in every fixed residue class

Let R_2(X;r,M) count distinct nonnegative integers N<=X congruent r mod M representable as T_a+T_b with nonnegative a,b. Then for every fixed r,M,

R_2(X;r,M)=X^(2/3+o(1)).

In particular these numbers have density zero even in each residue class, although every residue is realized.

Upper: both indices are O(X^(1/3)), so there are O(X^(2/3)) ordered pairs. Lower: choose a particular residue pair of indices from the CRT theorem and vary both independently by P, restricting x,y to a fixed small constant times X^(1/3). For large X there are Omega_M(X^(2/3)) pairs with values <=X in the prescribed class. For any positive N, put u=x+y,v=x-y. Then

6N=(x+y)(x^2-xy+y^2-1),
v^2=(24N/u-u^2+4)/3.

Thus u is a positive divisor of 6N, and v has at most two choices once u is named. Each N has at most 2 tau(6N) ordered representations. The elementary divisor bound tau(k)=k^o(1) follows by choosing a finite prime set below 2^(1/epsilon) and bounding all other prime-power exponents via a+1<=p^(epsilon a); the finite factors cost O_epsilon(k^epsilon) after shrinking epsilon. Therefore the number of distinct N in the selected grid is >=X^(2/3-o(1)), proving the exponent. This factorization is also an exact two-variable integer reconstruction criterion: u>=2, v^2 as above a nonnegative square, v congruent u mod2, and |v|<=u-2.

This is a particularly strong local-to-global separation: a finite congruence observer cannot detect the actual positive bounded-height obstruction even to two summands. It does not show that five are insufficient, nor supply a global integer descent.

## Other portions of segment
The source's 7/4 accelerated average implies Collatz via multiplicative contraction, but the needed lower bound is unproved. The peer [forward excess cap](https://app.slack.com/archives/C0CR5PHT4LR/p1798492037896509) sharpens the hypothetical non-descending branch with the actual mod-3 missing slots; it does not establish the lower average. The Chan–Pak dyadic forest is a numerical parent reduction only, and the physical lift remains open. The stated prime-gap assumption implies Legendre but is not established. These are kept separate from the unconditional two-summand local theorem.
