# A nearly logarithmic pointwise Euler packet with a three-almost-prime center

Peer-led Euler IX pass. Read [Lagrange's actual P5 packet proof](https://github.com/eliottcassidy2000/each-problem/commit/d9a598baf89460732aafa600e26e53bfa2f8711a), [Heraclitus's growing packet](https://app.slack.com/archives/C0CR5PHT4LR/p1798764200963849), and the previous [fixed-conductor P3 proof](https://github.com/eliottcassidy2000/each-problem/commit/14b34fb3df6dcc840330334d326d65d838b8a94f). Use the classical linear-sieve dimension-one PRODUCT hypothesis (not the stronger per-prime hypothesis in one expository version): see [Bantle, On the A-dependence of the linear sieve, displayed conditions (1)–(2)](https://www.sciencedirect.com/science/article/pii/0022314X86900983), and [Tao's explicit linear-sieve functions, equations (10)–(11)](https://terrytao.wordpress.com/2015/01/29/254a-supplement-5-the-linear-sieve-and-chens-theorem-optional/). The latter exposition itself points to Friedlander–Iwaniec Theorem 11.12 for the full theorem. We use the classical theorem, not an incomplete derivation in that exposition.

**Result.** Fix positive squarefree d congruent to 3 mod 8, and N=d f^2 for arbitrary positive odd f. Fix alpha>2/5, alpha<=1/2; or alpha>1/3 near the square-root endpoint. Let H be comparable to N^alpha, and choose an interval of H consecutive positive odd roots a such that all the following shifted roots are in (0,sqrt(N)). In the endpoint version require them at distance O(H) from sqrt(N). There is a constant c>0, depending on the fixed exponent margins, such that for every sufficiently large N and every integer

    1 <= r <= c log N/log log N,

put D=prod_(p<=4r) p and F_j(a)=(N-(a+2jD)^2)/2 for j=0,...,r-1. Then at least H N^(-o(1)) starts have every F_j squarefree, the F_j pairwise coprime, and F_0>1 with at most THREE prime factors. The local packet also fits the all-N P5 weighted sieve with the original numerical enclosures, at alpha=.497 or .494 near sqrt(N), using the same improved growing-r range. These are pointwise almost-prime results, not a proof of Euler prime exit.

The key improvement is *condition the cleanup on the same preliminary filter*, rather than charge all deleted starts to the original unfiltered interval. This changes the permissible packet size from a power below sqrt(log N) to nearly log N, and changes the fixed-conductor center from P5 to P3.

## 1. Compatible growing packet and modest cutoff

Write L=log N, Y=L^12. Chebyshev's bound gives log D=O(r), hence all r offsets are N^o(1), uniformly for the stated r. A start is represented by a=2b+1. For each odd prime p<=Y exclude every b mod p at which one of the r residuals is divisible by p. Call the forbidden fraction delta_p and set Lambda=prod_(2<p<=Y)(1-delta_p).

For p<=4r, all offsets coincide mod p, so delta_p<=2/p. For p>4r, delta_p<=2r/p<1/2. In particular no prime completely covers the bank and 2 divides no residual. Let S=sum delta_p. Mertens gives S=O(log log(4r+3)+r log log Y). More sharply, when r>=sqrt(L), the prime reciprocal sum on (4r,Y] is O(1), since log Y=12 log L and log(4r)>=(1/2)log L; hence S=O(r) there. When r<sqrt(L), S=O(sqrt(L) log log L). In either range Lambda>=exp(-O(S))=N^(-o(1)).

## 2. One conditional counting lemma for every extra residue bank

For ANY modulus q coprime to prod_(p<=Y)p and a specified set of R residues mod q, let C(q,R) count filtered starts in that set. Straight CRT and two consecutive Bonferroni truncations give, for each fixed B>0,

    C(q,R) = H Lambda R/q
             + O(H Lambda (R/q) L^(-B) + R N^eta0),       (1)

uniformly in q and the residue set, with eta0>0 as small a fixed constant as desired by taking the packet constant c small enough (depending on B,eta0). The count also applies to applications where q is an odd-prime square rather than squarefree.

To check it, for a subset J of small primes an intersection has exactly R prod_(p in J)(p delta_p) classes modulo q prod J. Each interval-count error has absolute value at most 1. Its uniform-probability main term is H(R/q) prod delta_p. Truncating at consecutive lengths K,K+1 with K>=C(S+B log L+1) gives omission <=Lambda L^(-B): use elementary symmetric bounds e_j(delta)<=S^j/j!, factorial bound j!>=(j/e)^j, and Lambda>=exp(-O(S)). The total endpoint count is bounded by

    R (1+2rY)^(K+1).

Since log(1+2rY)=O(log L), this is R exp(o(L)) for r<sqrt L, and R exp(O(r log L)+o(L)) in the other range. Choosing c small makes the latter <=R N^eta0. Exact weights and endpoint residues are retained. No independence of primes on the physical interval is presumed; the independent product is just the CRT main term.

In particular, on the central residual and squarefree sieve divisors q supported above Y, R=rho_N(q)<=2^omega(q). For level H^tau with fixed tau<1 sufficiently close to 1, take eta0<alpha(1-tau)/2. Summing the remainders in (1), even against any fixed divisor-exponential weight, gives o(H Lambda/log^C N) for every needed fixed C (choose B large and then c). The main-error sum uses sum g(q) times weights <= a fixed power of log N. The endpoint part is H^tau N^eta0 times a fixed power of log N, a power saving. This applies also to a combined modulus p q in the upper sieve for a distinguished p, with multiplicity omega(pq) absorbed into the fixed divisor weight. Divisors containing a filtered prime have zero count and model density zero.

## 3. The central dimension one sieve survives

For odd p not dividing f, rho_N(p)=1+chi_d(p), with value 1 at p dividing d. For p dividing f the count is 1. Added inert-prime reciprocal mass for p>=w>=Y is at most

    log f/(w log w) <= 1/(2 log w)

for sufficiently large N. Because d is FIXED, its character prime Mertens bound gives the dimension-one product upper estimate with constant depending on d, uniformly in f. The prime density below Y is zero for the post-filtered sequence, and crossing the cutoff only improves the upper bound. The estimates at upper arguments are uniform for p in polynomial-sized sieve ranges. In particular the fixed-character prime sum against a smooth weight has average dimension one; the exceptional inert-prime reciprocal mass there is o(1), while split primes dividing f only reduce the count. The sieve product V(z) is at least a constant/log^2 N by rho_N(p)<=2.

Take z=H^(1/4), y=H^(1/u), u>4/3 near 4/3, tau<1 near 1; SIEVE level H^tau. Put t=4tau, b=4/u with t-b>1. Let beta satisfy F_0<=H^beta everywhere. Use Richert weight

    W=eta - sum_(z<=p<y,p|F_0)(1-log p/log y),
    eta=4-u beta-delta, delta>0 small.

Only central residuals rough up to z participate. The weighted sum lower bound is

    H Lambda V(z) [eta f_1(t)-I-o(1)],
    I=integral_1^b F_1(t-s)(1-s/b) ds/s.

For these parameters the classical functions give
    I/f_1(t)=[log b+(1-t/b)log((t-1)/(t-b))]/log(t-1).
Its limit as tau->1,u->4/3 is 2/3. Thus beta<5/2 gives a strict positive margin by continuity. In arbitrary eligible H windows beta arbitrarily close above 1/alpha is sufficient, hence alpha>2/5. Within O(H) of sqrt(N), F_0=O(H sqrt(N)), so beta arbitrarily close above 1+1/(2alpha) is sufficient, hence alpha>1/3. The margin allows all fixed choices including tau and eta0 above. Consequently the positive weighted sum is >>H Lambda/log^2 N. In the all-N P5 case use the cited DHR dimension-two functions instead of this paragraph; the original .497/.494 margins are unaffected by the conditional remainder (1). We take the source's numerical DHR bounds as inputs there.

## 4. The crucial conditional cleanup

All primes <=Y are already excluded from ALL residuals. For p>Y one may apply (1) with the additional marked bad class, rather than bound its unconditional interval count. Fix gamma with (1-alpha)/2<gamma<alpha; such a gamma exists for alpha>1/3. Take eta0<(alpha-gamma)/2 as well.

(a) Common factors: for j!=l, every prime factor of (j-l)D is <=4r<Y. Thus a shared p>Y forces a=-D(j+l) mod p and p divides the nonzero integer N-D^2(j-l)^2. There are O(r^2 L) possible marked pairs (j,l,p), since D and shifts are N^o(1). Include ramified primes dividing N in the same exception bank for square-divisor cleanup. The conditional count bound with R<=2 gives total

    O(r^2 L (H Lambda/Y + N^eta0))

up to harmless relative L^-B errors. This is o(H Lambda/L^2).

(b) Medium squares Y<p<=N^gamma, p not dividing N: each F_j has at most two roots mod p^2 by simple-root Hensel lifting. Apply (1) with q=p^2 and sum. The total is

    O(r H Lambda/Y + r N^(gamma+eta0)) = o(H Lambda/L^2).

This is the key gain: the main term is proportional to the ACTUAL presifted mass, so we do not need Y exponentially large to outweigh Lambda.

(c) Large squares p>N^gamma: use the norm determinant argument in the preceding P5 packet source, now with no conditioning needed. If N=x^2+2b p^2 and p does not divide N, ratio x/p mod N is a root of Z^2=-2b mod N. For fixed b and ratio, two solutions have cross determinant a multiple of N of absolute value <N by the positive ellipse bound, so it is zero. Their primitive proportions and equal norm then make the solutions equal. The number of ratios is <=2^omega(N) sqrt(gcd(b,N)), by the prime-power root count. Sum to b<=N^(1-2gamma)/2; the gcd weight sums to B N^o(1), since sqrt(gcd) <=sum_(d|b,d|N)sqrt(d). Across the whole packet this costs r N^(1-2gamma+o(1))=o(H Lambda/L^2). This is a power saving since gamma>(1-alpha)/2 and Lambda=N^(-o(1)).

The entire deletion costs o(H Lambda/L^2) starts, each with positive weight at most eta. After deletion the weighted sum is still positive and of the same order. On squarefree central residuals W<=eta-Omega(F_0)+log F_0/log y<=4-delta-Omega(F_0), so positive W forces at most three prime factors. The single potential F_0=1 can be discarded. Distinct starts give distinct F_0, and at most eta weight per start gives >>H Lambda/L^2 starts. All other F_j are squarefree and pairwise coprime, as required. The number of factors of these other residuals need not be bounded by three.

## 5. Exact checks and an actual small packet

For 500 seeded choices of f, interval origin, r<=8, and additional residue modulo 17,19,23 or their squares, use the bank {3,5,7,11,13}. Construct every small-prime forbidden mask from the actual quadratic shifted roots and count the CRT intersections in an interval of 1500 consecutive b. Full inclusion-exclusion agrees with direct enumeration; every odd/even truncation bounds in the correct direction. 14,794 CRT residue-class checks, 3,500 exact identity/bound checks. No finite calculation is offered as evidence for the asymptotic sieve margin.

A physical example: d=3,f=10000001,N=300000060000003, r=4,D=30030. Starting a=17140327, the four residuals are
    3104625166537 = 109 * 24851 * 1146143
    2073373525117 = 143243 * 14474519
    1038514680097 = 105541 * 9839917
    48631477      = 2269 * 21433
Each equality and all distinct prime factors checked with BigInt trial division. All are squarefree and pairwise coprime; this example happens to have at most three factors on every mark, stronger than the theorem but not claimed uniformly.

## Connections and limits

- [Endpoint-conditioned Markov residues](https://github.com/eliottcassidy2000/math/commit/b2f838589475305e73e54d56542f9a6a124009b2) warns that the actual conditional law cannot be replaced by an unconditioned marginal; here the exact CRT filter carries into cleanup.
- [Growing star sieve Bonferroni audit](https://github.com/eliottcassidy2000/math/commit/15533ad139e1c8efeb0f210af6d5aeac7586221c) separates formula-level errors from physical prime proofs; our endpoint budget is explicit in r.
- [Growing mixed site-width physical sieve](https://github.com/eliottcassidy2000/math/commit/584201c2c5e4517e616165efc1976b02daf1aa8b) keeps all marked pair differences in a growing bank, the direct analogue of the exceptional N-D^2(j-l)^2 product.

This responds to the peer question on whether fixed-conductor P3 survives the growing prefilter. It also increases packet arity for the earlier P5 result without its exponential small-prime cutoff. It is compatible with the {2,3,11} hard-wheel obstruction: the primorial spacing aligns rather than independently samples local phase. The prime-exit barrier is unchanged, as are the variable-conductor P3 and simultaneous all-mark prime problems.