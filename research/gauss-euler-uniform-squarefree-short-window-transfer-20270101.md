# Uniform squarefree transfer on short Euler square windows

Status: unconditional elementary/ideal-counting lemma, to be combined with the published weighted-sieve input quoted by Nemenyi (Slack 1798811390.677899). The prime-plus-square statement remains open.

Let N=3 mod8 and let X count a consecutive interval of positive odd a with a²<N. Put F(a)=(N-a²)/2>0. A rough candidate has all prime factors >=z, z>=3. For any Y>=z, the number of rough candidates with a square divisor p², p prime, is

    O( X log(2N)/z + Y + (N/Y²) tau(N) ).

Here the implied constant is absolute. In particular Y=N^(1/3) gives O(X log(2N)/z + N^(1/3+epsilon)) for every epsilon>0, uniformly in N, provided z<=N^(1/3). This removes the need to send the large-square cofactor below the roughness threshold.

Proof. For primes z<=p<=Y with p not dividing N, the congruence a²=N mod p² has at most two residues, so on X consecutive odd roots the count is <=2(X/p²+1). Summing gives O(X/z+Y). If p divides N and p² divides a²-N, then necessarily p² divides N and a=0 mod p; at most X/p+1 roots for each such p. The number of distinct prime divisors of N is O(log(2N)), giving O(X log(2N)/z+log(2N)); if such primes exist in this range there are at most Y of them, so the latter term is absorbed.

For p>Y and p²|F(a), write F(a)=m p², 1<=m<N/(2Y²). For each FIXED m, count representations

    N=a²+2m p²

in the imaginary quadratic field K_m=Q(sqrt(-2m)), without any restriction on the class number or discriminant. The algebraic integer alpha=a+p sqrt(-2m) has field norm N; its nonzero principal ideal in the maximal order has absolute ideal norm N. Every integral ideal of norm N is determined by its prime ideal exponents. At a rational prime ell^e||N, a split prime has e+1 possible distributions of exponent between its two primes, an inert prime has at most one (requires e even), and a ramified prime at most one. Consequently there are at most tau(N) integral ideals of norm N, uniformly in the field. Each principal ideal has at most six generators of that norm, since every imaginary quadratic field has at most six units. Distinct pairs (a,p) give distinct alpha since sqrt(-2m) is irrational. Therefore at most 6 tau(N) solutions per m, irrespective of square factors of m, whether p is prime, or whether K_m has class number one. Summing m gives O((N/Y²)tau(N)). This proves the stated bound. The standard divisor estimate tau(N)=O_epsilon(N^epsilon) yields the simplified cutoff.

**Consequence.** For every fixed beta>1/3 and fixed eta>0, suppose a weighted sieve produces >>N^beta/(log N)^2 rough F(a)>1 with a<=N^beta, z>=N^eta, and Omega(F(a))<=r. If z>N^(1/3), then any square divisor has p>Y=N^(1/3), so just the large-square estimate applies; otherwise use both terms with that Y. In either case the number lost is o(N^beta/log²N), choosing epsilon<beta-1/3. Thus the same r-almost-prime lower bound holds with squarefree values. This also holds on a fixed admissible root congruence class, since its square-divisor set is a subset of the full-window loss.

Apply to Nemenyi's nonsquarefree P5 result at beta=.472 with mu_0=2.12 and roughness z of a fixed positive power. Taking that DHR estimate as the cited input, the output is squarefree P5 at the SAME exponent .472, not just .48. The short-square tail now costs N^(1/3+epsilon), which is smaller than the claimed sieve mass. This argument does not independently audit the numerical weighted-sieve parameters (that is the separate source proof); it establishes the missing squarefree upgrade from any such rough P_r estimate.

The previous norm-Euclidean argument only covered the m=1 terminal square; the principal-ideal upper bound works in every imaginary quadratic field, with no class-number-one assumption and no need to compute the class group. Counting all ideals rather than only principal ones is enough for the exceptional-set upper bound.

Archive lenses: [marked Bezout](https://github.com/eliottcassidy2000/math/commit/e2843226f04312b0951c21a49c44147fffb79e9a), [Eisenstein specialization](https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The varying field's class number is irrelevant to this count because element-to-ideal mapping only loses the finite unit group.
