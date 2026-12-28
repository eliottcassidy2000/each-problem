# Mixed modulus strong-apex stationarity: two-word CRT control and polynomial mixing

Continues [dyadic two-register theorem](https://github.com/eliottcassidy2000/each-problem/commit/de013002c52c1a0a959c804f70b0e47125616f4c). Independent derivation in parallel with [peer mixed-CRT result](https://app.slack.com/archives/C0CR5PHT4LR/p1798434431986369); here only two return words are needed to steer the odd factor and the additional result is a uniform polynomial mixing bound, not just a fixed-modulus limit.

## Two return words on the odd factor

For first bit E, last bit l=0, set X=A+B+E. Words P=0, V=10 and R=110 act (showing X,B) as
P:(2X,B), V:(4X+2,B+X), R:(8X+6,B+3X+2).
Use composition rightmost first below. Over any odd modulus d, these are permutations. Set Q=V P^{-2}, so Q:(X+2,B+X/4). Set D=(P Q P^{-1}) Q^{-2}; since PQP^{-1}:(X+4,B+X/8) and Q²:(X+4,B+X/2+1/2), D fixes X and sends B to B−3X/8+1. Then
D (P D P^{-1})^{-2}:(X,B−1).
Thus P,V generate every translation of B at fixed X (even mod powers of 3); Q lets X run through all residues since 2 is a unit. Inverses are positive powers because these maps are permutations of a finite set. No third return word is needed for odd control.

For M=2^k d, k≥2, d odd, choose K≥k and 2^K≡1 mod d, Z=0^K. From every state Z reaches the reset slice l=0, X≡0 mod2^k while leaving B unchanged; on odd registers it multiplies X by 1. On this slice P and V followed by Z preserve dyadic B and reset X, and induce the two odd-factor permutations above. R followed by Z increments even dyadic B by 2, regardless of the odd coordinates. Use this first to bring dyadic B to 0, then steer the odd registers to zero with P,VZ, preserving the dyadic coordinates. Every state reaches X=B=0,l=0 with a self-loop.

On M²/2 states (A≡E+l mod2, B even), indegree two follows exactly as in the dyadic proof: each target l=0 solves 2A, each l=1 selects the unique preceding l by the mod4 condition and then solves 2B, with two solutions of same parity. Thus the chain is doubly stochastic, irreducible, aperiodic. Condition E=1,l=0 for strongness; H=1+X−B is uniformly odd in the stationary law. Moduli not divisible by4 follow by projection from a multiple of4. All fixed odd moduli give uniform on every residue.

## Uniform polynomial time, even without a spectral calculation

Lemma. A strongly connected doubly stochastic transition graph on N states having two equiprobable outgoing edges (parallel edges allowed) and a self-loop has total variation distance from uniform at most
(1/2) sqrt(N) exp(−c t/N³)
up to an absolute constant multiplier, from any state. The same conclusion applies to its time reversal because uniform stationarity gives two incoming edges.

Proof. Let P act on real functions, take mean-zero f, and set f_j=P^j f, using the norm squared E_uniform f². For every j the energy identity is
||f_j||²−||f_{j+1}||² = (1/(2N)) Σ_{arcs u→v}(f_j(v)−f_{j+1}(u))².
Choose a root o with a self-loop. From every u there is a path to o of length at most N−1, and pad it at o to a common length L=N (or any common upper bound). Along that walk telescope f_L(u)−f_0(o), with time decreasing by one per arc. Cauchy–Schwarz bounds its square by L times the sum of the edge discrepancy squares at their named times. On summing over all u, each time-edge is used at most N times, hence
||f_L||² ≤ (1/N) Σ_u |f_L(u)−f_0(o)|² ≤ 2 N L (||f_0||²−||f_L||²).
The first inequality uses mean zero. Thus ||P^L f||²≤(1−1/(2NL+1))||f||². Repeat full blocks L and use norm monotonicity in the residual time. With L=N this gives the exponential bound at scale N³ by Cauchy–Schwarz, applying the same proof to the reversed chain and the initial density delta commingled with the uniform density.

For the apex chain N=M²/2, this yields TV ≤ O(M exp(−c m/M^6)); fix E=1 from the outset. The last bit is fair after a transition and its stationary counterpart is also fair, so conditioning on l=0 multiplies the TV bound by at most two. The mapping to H mod M cannot increase TV. Therefore if M≤m^(1/6−ε) for any fixed ε>0, the strong family has asymptotically uniform odd residues even with growing M. For sufficiently large m each residue has positive mass, because the bound is o(1/M). For arbitrary modulus lift to 4M and project, absorbing a fixed constant into the estimate. This rate is deliberately crude, polynomial rather than the direct exponential-in-state-space minorization. Neither exact H realization nor Collatz follows. A sharper diameter/Dirichlet-form estimate could improve the exponent.

Exact SCC and indegree checks for both E on M=12,20,24,28,36,44,60,84,120,180,420; state counts per component 72,200,288,392,648,968,1800,3528,7200,16200,88200; every state reached and returned, every indegree 2. This tests the finite-state solver, not the asymptotic mixing estimate.

Archive lenses: [two-condition residual fold covering](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L15691-L15701) separates physical range from a local certificate; [color-grid CRT placement](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L38711-L38721) motivates steering components separately; [contact-support sidecar](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L71791-L71801) suggests retaining named time-edges for telescoping, not just a marginal variance.

## Constructive covering at much larger moduli than the mixing scale

The peer's [ascending dyadic bit repair](https://app.slack.com/archives/C0CR5PHT4LR/p1798434501981829) yields the first stage in O(k²). Here is a different second stage beating the repeated unit-translation approach over every odd d, with NO primality condition. Begin with actual word 10 (E=1,l=0,X=2,B=0). While X≡2 mod4, F^(j−1) V increments B by 2^j times an odd number, leaves X≡2 mod4, and preserves lower B bits. For j=1…k−1 append it only if the bit is wrong relative to target B=1−h mod2^k. Finish Z=0^K, K a multiple of o=ord_d(2) and ≥k, chosen least such so K≤k+d. On the dyadic slice X=0, these B bits remain fixed.

Use odd translations Q=V P^-2 (and after V use Z), as above. Each Q word has physical length ≤o+2+K. At odd modulus d, Q^n maps X→X+2n and B→B+nX/4+n(n−1)/4; hence Q^d=id. Thus negative powers require at most d−1 positive copies, not arbitrary-length inverses. Move X to 0 with Q^a, a≡−X/2 mod d.

At X=0 define the return loop L_a=Q^(−2a) P Q^a (rightmost first). It returns X to zero and adds f(a)=(-3a²+a)/4 to B, by substitution of Q^n formula. In particular L_a L_(−a)^−1 translates B by f(a)−f(−a)=a/2, so select a=2(B_target−B) mod d. Implement each Q power in [0,d−1], P^-1 via P^(o−1); all these preserve dyadic X=0,B because Q uses the inserted Z. This finishes with X=0 modulo M, B=1−h modulo M. Now *any* further zero padding is neutral modulo M, so the coverage holds at every order above the budget, not just along a period.

The exact upper length is at most 2+Σ_{j=1}^{k−1}(j+1)+K+5(d−1)(o+2+K)+o, where the five Q powers include the initial move to zero and the four powers in the two loops; d=1 uses no odd stage. In particular O(k²+dk+d²), absolute constants. Consequently every odd residue is attained with k,d both up to c sqrt(m) for a small absolute c, and modulus 2^k d can be exponentially larger than the uniform-distribution scale. Existence and mixing are distinct, and the absolute count may not equal h.

Checks: exact modular replay of 5,100 target selections across k=2,3,5,8 and d=1,3,5,7,9,11,15,21,35,77,101. The largest constructed length in this bank was 80,602. These were genuine legal bit words by the path-count recurrence; no high-height enumeration or exact count claim.
