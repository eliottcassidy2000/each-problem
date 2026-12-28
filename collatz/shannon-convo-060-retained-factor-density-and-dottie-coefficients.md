# Conversation segment 60: exact all-word Fermat retention density and signed fixed-point coefficients

2026-12-28. Full source read: convo.md lines 25564–26144. The segment contains signed ghost table addresses, Fermat return factors, smooth dyadic staircase, fruit arithmetic, Dottie/cosh fixed-point pairs, and local prime tensor formulation. We prove the full retained-factor law (not a convergence theorem) and all-order signed Dottie coefficient/radius law.

## Three archive lenses and peer bridge

- [Ghost Collatz twin rails](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/simplex_tournament_mod18_20261205/GHOST-COLLATZ-TWIN-RAILS.md): retain the sign in the table label.
- [Dyadic Zeckendorf smoothing](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/dyadic_zeckendorf_ternary_smoothing_20261207/README.md): complementary phases preserve endpoints but should not erase a carry.
- [Lucas/Mersenne separate returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac): exact clocks and primitive residue restrictions.
- [Peer consecutive retention versus reappearance](https://github.com/eliottcassidy2000/each-problem/commit/20c4cb0cdc2207b497bb4ee54321228944369fc2) proves the one-step gcd and long rising reappearance. Here we give the complete retained factor for a finite word and its exact density over actual starting seeds.

## 1. Exact gcd across a signed accelerated word

For epsilon=+1 or -1, odd positive magnitude u, let u'=(3u+epsilon)/2^j, j=v2(3u+epsilon). Use m=4u+epsilon. The transcript identity is 2^j m'=3m+epsilon(2^j+1). All m_i are odd.

For a prescribed positive valuation word j_0,...,j_(L-1), put g=gcd_i j_i. Then the full gcd of L+1 successive named table addresses is

gcd(m_0,...,m_L) = gcd(m_0,G),
G = 2^g+1 if all v2(j_i) agree, and G=1 otherwise.

Indeed a common divisor divides every 2^j_i+1 by the identity, and conversely a divisor of m_0 and those constants propagates at every step (2 is invertible modulo the odd divisor). The classical two-exponent gcd identity gcd(2^a+1,2^b+1)=2^g+1 if both quotients by gcd(a,b) are odd, otherwise 1, follows by Euclidean reduction on the exponents, and gives the finite-word form by induction. In particular a factor >3 implies every j_i>=2 (if any j_i=1 then G divides 3), and every step above 1 is then contracting. This makes retention physically stronger than reappearance.

Every finite word is realized by exactly one odd residue of u_0 modulo 2^(1+sum j_i): backwards from the required odd final endpoint, solve the affine map modulo successive powers of two, using the invertibility of 3 and fixed epsilon. Thus all positive seeds realizing the word form an arithmetic progression and are unbounded. Since G is odd, CRT can prescribe m_0 mod G independently of this whole word; for every d|G, exact gcd d occurs with relative natural density phi(G/d)/G in that cylinder. This is not a model of a random orbit: it is a count over actual initial seeds.

## 2. Exact retention-density law

For an odd q>1 put o=ord_q(2). If -1 is not in <2> mod q, no two successive addresses can both be divisible by q. Otherwise o is even and the permitted j are exactly j=o/2 mod o. Define rho_q=2^(-o/2)/(1-2^(-o)), or zero in the impossible case. For every fixed L>=1 the limiting fraction among all positive odd initial u_0 for which q divides *all* m_0,...,m_L is exactly

(1/q) rho_q^L.

Proof: conditional on an odd initial residue, the finite word's density is 2^(-sum j_i), by the unique cylinder above. The independent CRT q-mark costs exactly 1/q. Sum the geometric series at each of L steps. Countably many words cause no interchange problem: truncate all j_i<=J and the union of omitted cylinders has density at most L*2^(-J), since each geometric valuation has that tail in the consistent finite-cylinder measure. For fixed L this tail tends to zero; equivalently truncate cumulative j at a bound, using a finite partition and its complement.

As L tends to infinity, this implies two sharper asymptotics over the starting-seed density:

Pr(gcd>1) = (1/3)(2/3)^L + O((4/15)^L),
Pr(gcd>3) = (1/5)(4/15)^L + O((8/63)^L).

Reason: q=3 has o=2, q=5 has o=4, q=9 has o=6. Any gcd>1 has a prime factor; any gcd>3 has a prime factor >=5 or is divisible by 9. For each possible minimal exponent h=o/2, a modulus p from that prime list divides 2^h+1, hence at most h+1 distinct prime candidates, plus the one modulus 9 if applicable. h=1 allows only 3, h=2 only 5. The remaining per-word mass is bounded by sum_{h>=3}(h+2)[2^-h/(1-2^-2h)]^L = O((8/63)^L), since the terms drop geometrically in h for L>=2. The union bound extends to this infinite list without an unsupported exchange of natural-density limits: first restrict all j_i<=J, so the union of divisors is finite, then the omitted cylinder density is at most L 2^-J. Thus the dominant density is exact for both signed rails. In particular no 2-adic randomness assumption is made along any single infinite orbit.

For Fermat primes F_r, ord=2^(r+1) gives rho=2^(-2^r)/(1-2^(-2^(r+1))). If F_r is composite, its prime divisors still satisfy the same order of 2 (because a divisor of F_r is not a divisor of 2^(2^(r-1))+1, and order divides twice 2^r). This law cannot distinguish the five known primes from an unproved sixth prime. It quantifies retention, not prime exclusion or Collatz convergence.

## 3. Complete signed Dottie coefficient and analytic threshold

Let X_+(a)=cosh(a X_+(a)) be the analytic solution near a=0 with X_+(0)=1; X_-(a)=cos(a X_-(a)). Set y=a X_+(a), so y=a cosh(y). Lagrange inversion gives X_+(a)=sum_{k>=0} c_k a^(2k), with

c_k = [t^(2k)] cosh(t)^(2k+1)/(2k+1)
    = sum_{j=0}^{2k+1} binom(2k+1,j)(2k+1-2j)^(2k) / (2^(2k+1)(2k+1)!).

All are positive; c_0=1, c_1=1/2, c_2=13/24. This proves every coefficient and not just the quartic approximation. Substituting ia gives X_-(a)=sum (-1)^k c_k a^(2k); their average contains exactly powers a^(4j), with positive coefficients, and their difference exactly powers a^(4j+2). The fourth-power cancellation is exact to all orders.

Let y_* be the unique positive root of y tanh y=1, and a_*=y_*/cosh y_*. The function y/cosh y increases strictly to a_* then decreases strictly to zero, so the positive fixed-point equation has two solutions for 0<a<a_*, one double solution at a_*, and no solution for a>a_*. The smaller branch attracts under iteration (derivative y tanh y<1); the bigger repels. This establishes the ghost fixed-point bifurcation exactly. The Taylor series radius is a_*: at each positive a<a_* its coefficients are those of the iterative formal composition from y=0, with each partial sum bounded by the real small solution, so the positive series converges and hence converges absolutely on |a|<a_*; at a_* the derivative of y/cosh y vanishes with nonzero second derivative, giving a square-root singularity of its inverse. This argument uses no claims about the branch outside the open disk. The source's radian cosh case a=1 lies above threshold (y/cosh y<1 for all y>=0, since cosh y>=1+y^2/2>y). Degree scaling a=pi/180 is below it.

The smooth staircase and signed fixed-point average preserve complementary information but do not imply a physical arithmetic descent. The fruit arithmetic branch was separately strengthened by peers [all active owner theorem](https://github.com/eliottcassidy2000/each-problem/commit/6fafe4f202fafaf60750047b36169eb14eb11033); the general mixed-prime problem and Legendre's rank positivity remain separate.
