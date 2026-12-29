# S7065 — minimal positive Collatz repeat lifts have two independent significand clocks

2026-12-29. Archive rotation 7065, base 2363. Read both complete files in [schanuel_ramanujan_phase_selector_20261207](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/schanuel_ramanujan_phase_selector_20261207): README and DIVISOR-WALLS (9,035 and 5,300 source bytes). They distinguish modular return, leading digit equidistribution and exact Pell landing; weighted divisor-wall clearance is conditional under Schanuel for algebraic weights, with rational-weight two-wall bound unconditional. Here is a physically realized Collatz counterpart of the Pell phase selector.

## Exact smallest source and endpoint

Let W be a length-l shortcut Collatz parity word with a>0 ones, A=3^a>N=2^l and B=sum_j 3^(a-j)2^(i_j) as in [C082](https://github.com/eliottcassidy2000/each-problem/commit/50d77244fb4c37d4427469650a6d67029164e89f). Set K=A-N>0, g=gcd(B,K); N and A are coprime to K. For every r with N^r>B let k_r be the representative in {1,...,K} of B N^(-r) mod K. Then the smallest positive seed of W^r and its actual endpoint are

x_r=(k_r N^r−B)/K,   z_r=(k_r A^r−B)/K.

Their common normalized amplitude k_r/K is purely periodic, with **exact minimal period** ord_(K/g)(N) (period 1 when K/g=1). In particular x_r grows between positive constant multiples of 2^(lr), z_r between constant multiples of 3^(ar), and no fixed seed realizes W^r for unbounded r.

Proof: W^r is the affine map with slope A^r/N^r and rational fixed point -B/K. Its single seed residue modulo N^r is characterized by Kx+B≡0 mod N^r (K odd, and the constant intercept follows by geometric sum). Thus x=(k N^r−B)/K for precisely the admissible k≡B N^(-r) mod K. For N^r>B, positive x means k>=1; k_r yields 0<x_r<=N^r. The other positive seeds add N^r and their endpoints add A^r. The affine equation then gives z_r; all intermediate states are positive, and the single seed residue enforces the entire parity word. Repetition of k_r means K | B(N^d−1), equivalently K/g | N^d−1, proving exact period, including g=K.

## Joint phase law on actual minimal pairs

For any finite bank of integer modulus tests on x_r and z_r, their state is eventually periodic: the powers N^r,A^r are eventually periodic modulo each modulus times K, even at ramified primes. Restrict r to any arithmetic progression on which k_r and the marks are fixed after the finite transient (all recurring states split into finitely many such progressions).

On a progression r=r0+dj, with k_r=k, we have

log x_r = r log N+log(k/K)+O(N^-r),
log z_r = r log A+log(k/K)+O(A^-r).

The source read in base 3 and endpoint read in base 2 are jointly Benford, **unconditionally and simultaneously with every specified recurring modular phase**. The two torus frequencies are l log2/log3 and a log3/log2. The ratio t=log2/log3 is transcendental: if rational it contradicts unique factorization, if algebraic irrational then 3^t=2 contradicts Gelfond–Schneider. Any rational dependence on 1,lt,a/t would give a nonzero quadratic in t. Multiplication by d does not change the rank. The Weyl criterion and vanishing errors imply joint Haar measure. E.g. for leading significands in [u,v]⊂[1,3) and [s,t']⊂[1,2), relative frequency log_3(v/u) log_2(t'/s). This is a genuine deterministic integer family, not a stochastic Collatz assumption.

Also, for ANY one fixed external prime p>=5, reading BOTH source and endpoint in base p has the joint Benford law: 1,l log2/log p,a log3/log p are rationally independent by unique factorization. In contrast the source's own base 2 and endpoint's own base 3 phases converge to the finite common-amplitude clock on each progression, not Haar.

Under Schanuel the result extends to arbitrary finite lists of distinct prime bases for each source/endpoint, excluding source base 2 and endpoint base 3. The prime logs are algebraically independent under Schanuel since they are Q-linearly independent and their exponentials algebraic. A nonzero rational relation on the frequencies and 1 would be a nonzero Laurent polynomial in prime logs: terms x2/xp, x3/xq and 1 are distinct monomials. Thus on the same physical modular phase progressions all of these leading-significand reads have product Haar distribution. This conditional assertion is an implication of Schanuel, not a proof of Schanuel or of either open Collatz/Chan–Pak conjecture.

## Exact checks and bridge

3702 positive minimal pairs through length 10, repeat depths 1..10 when N^r>B, were replayed step by step, checking starting bound, every chronological bit and final integer. 1810 period checks with K/g<=3000 test k_(r+period)=k_r for r=1..5; largest tested period 965. Reproduce by binary scan B←3B+2^i at each one, a←a+1; compute k using modular inverse; test the formulas and exact shortcut steps. Example W=111100, A=81,N=64,B=65,K=17, r=2, k=3, (x,z)=(719,1154). Complement [Gauss's two-ended modular density](https://github.com/eliottcassidy2000/each-problem/commit/95dc043667f52d5831108c99bec4105b4a0bcc5c): there the two ends constrain one endpoint class, here the smallest physical seed within each class realizes an entire exact leading-phase ladder across depth.

Three historical lenses: [Ky Fan parity edge invariance and Paley shore doubling](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L36700-L36709) distinguish finite phase from a changed carrier; [unit-distance Hamilton-spine flop](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L56312-L56323) distinguishes actual geometry from numerical echoes of forbidden H values; [primitive block-gluing loss](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L7050-L7061) keeps the size of physical lift separate from a coarse recurrence.

Open: a common source for unbounded nonperiodic depths. The independent real phases on this changing-source ladder cannot establish a visit to a smaller integer along one chosen orbit. This is the Collatz counterpart of the archived Pell gate: even simultaneous modular and leading-phase occupancy leaves the exact fixed-source transition problem unresolved.
