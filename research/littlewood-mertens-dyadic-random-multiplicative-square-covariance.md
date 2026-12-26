# Dyadic Mertens telescope: orthogonal increments with large multiplicative dependence

Transfer 826/5413, index562, [Opus March 16 S90cn](https://github.com/eliottcassidy2000/math/commit/84cb6c678f046ca9b61ede6c3fc322cdfd2f7756). The archived script fails to parse its f-string. Its PNT dyadic estimates are consequences of PNT, not derivations of it. M(2^k)=1+sum_{j=1}^k(M(2^j)−M(2^(j−1))), because M(1)=1. The Lucas factorization is also wrong: L_32=4,870,847=1087·4481, whereas 557·8747=4,872,079. No valid dependence of prime-shell residuals on this Lucas primality bit is supplied. RH implies M(x)=O_epsilon(x^(1/2+epsilon)), not the asserted O(sqrt(x) log x). The random-walk variance calculation is not an estimate for deterministic Möbius.

Here is an exact obstruction even to the independence heuristic in a genuinely random *multiplicative* telescope. It does not depend on zeta zeros. The fourth-moment scale for Rademacher random multiplicative functions is well established (see [Harper, Nikeghbali and Radziwiłł](https://www.math.mcgill.ca/radziwill/helsonRev4.pdf), and [Harper's high moments paper](https://msp.org/ant/2019/13-10/ant-v13-n10-p02-s.pdf)). We derive an elementary separated-shell estimate and fixed-shell limiting conditional kernel.

## Orthogonal dyadic increments are not independent

Take independent unbiased signs epsilon_p on primes and set f(n)=mu²(n) product_{p|n} epsilon_p. Unlike mu, this is a probability model. Let S_X=sum_{X≤n<2X} f(n) for integer X≥2. For disjoint shells X and Y≥2X,
```
E S_X = 0,
E S_X S_Y = 0,
E S_X² = # squarefree n in [X,2X) = (6/pi²)X + O(sqrt X).
```
The covariance is zero since distinct squarefree integers give distinct characters of independent signs. However define A_X(s) to be the number of ordered pairs (a,b) of distinct squarefree integers in [X,2X) with squarefree kernel of ab equal to s, namely s=ab/gcd(a,b)². Then
```
S_X² = A_X_diag + sum_{s>1} A_X(s) epsilon_s
Cov(S_X²,S_Y²) = sum_{s>1} A_X(s) A_Y(s).
```
This follows simply by expanding; it retains the actual squarefree kernel, not only its Hamming weight. All terms nonnegative. More strongly:

**Theorem.** Uniformly for integers Y≥2X as X→∞,
```
Cov(S_X²,S_Y²) ≍ X Y (log X)²
```
with absolute positive constants. Thus covariance of squares normalized by shell lengths grows like (log X)² even if the two heights become arbitrarily far apart. No independent-increment process with these shell variables can have this law. This is not a convergence-in-distribution claim, since large moments alone need not control weak convergence.

### Uniform upper bound

Count quadruples a,b∈[X,2X), c,d∈[Y,2Y), all squarefree, with abcd a square and a≠b,c≠d. Each prime participating must occur twice or four times. Assign common squarefree factor w to primes occurring four times, and six squarefree factors z_ij to primes occurring in exactly the pair i,j. All seven factors are pairwise coprime, and uniquely recover the quadruple:
```
a=w z12 z13 z14,  b=w z12 z23 z24,
c=w z34 z13 z23,  d=w z34 z14 z24.
```
From a/b and c/d both in (1/2,2), multiply and divide to obtain 1/2<z13/z24<2 and 1/2<z14/z23<2. Group z13 and z14 in dyadic intervals [t,2t),[u,2u). Thus the four crossing factors have O(t²u²) possible choices for each pair of scales. Since z13 z14≥tu and z13 z23>tu/2, the two same-side factors have at most O(X/(wtu)) and O(Y/(wtu)) choices (floors may be zero). Drop all squarefreeness and coprimality restrictions for an upper bound. Each (t,u,w) contributes O(XY/w²), independently of the ratio Y/X. There are O((log X)²) choices of t,u, and sum_w 1/w² converges. This proves the upper bound.

### Uniform lower bound

Set w=1. Choose dyadic t,u between X^(1/8) and X^(1/4), inclusive. Fix small eta=1/10. Put z13,z24 in [t,(1+eta)t), z14,z23 in [u,(1+eta)u), z12 in [X/(tu),(1+eta)X/(tu)), z34 in [Y/(tu),(1+eta)Y/(tu)). All four products lie in their required shells since (1+eta)^3<2. Restrict the six variables to be squarefree and pairwise coprime. Then a≠b,c≠d because equality would force the products of two disjoint pairs of crossing factors to be equal, hence all four equal1, which is impossible here.

A fixed positive fraction of the box survives this restriction uniformly as X→∞. Here are details sufficient even for Y/X arbitrarily large. At a prime p, all six must avoid p² and at most one may be divisible by p; the admissible residue mass mod p² is (1−1/p)^6(1+6/p). The product over primes is strictly positive because each factor is positive and equals1+O(p^−2). For any fixed threshold P, CRT and counting each interval by residues give the product for p≤P plus an error tending uniformly to zero, since each interval's lower bound tends to infinity with X. The proportion of points failing for some p>P is O_eta(sum_{p>P} p^−2), by union bound over six square divisibilities and fifteen pairwise common prime divisibilities. Indeed an interval [L,(1+eta)L) contains at most O_eta(length/p) multiples of p whenever p≤(1+eta)L (none otherwise); the same argument works for p². Pick P large enough that this tail is smaller than half the full positive product. Then take X large enough, independent of Y≥2X, to pay the finite CRT error. This proves the asserted positive lower fraction.

The box volume is eta^6 t²u²·X/(tu)·Y/(tu)=eta^6 XY. Distinct dyadic t,u produce disjoint tuples; the prime-pair factorization is injective. There are ≍(log X)² scale pairs, proving the lower bound. The same argument works after forcing all variables coprime to any fixed prime bank, with a positive constant depending on that bank.

## Fixed early shell, arbitrary late shell: exact conditional kernel

For fixed squarefree s>1, a pair counted by A_Y(s) has a=g u,b=g v with uv=s, (u,v)=1, g squarefree and coprime to s; ordered u,v are uniquely determined. Bounds on g are [Y/min(u,v), 2Y/max(u,v)). Let
```
c_s = (6/pi²) product_{p|s} p/(p+1),
L_s = c_s sum_{uv=s} max(0, 2/max(u,v)−1/min(u,v)).
```
Then A_Y(s)/Y→L_s, by the squarefree count in the interval after the fixed coprimality sieve. The density c_s follows by excluding p|s from the squarefree Euler product, with prefix count error O_s(sqrt Y) by elementary inclusion-exclusion. Thus
```
lim_(Y→∞) Cov(S_X²,S_Y²)/Y = sum_{s>1} A_X(s)L_s
```
for each fixed X, a finite arithmetic expression. If any pair in the early shell is distinct and squarefree, its u,v satisfy max/min<2, so L_s>0. This gives a literal persistent late-shell variance correlation, not a statement about actual Möbius.

Also, condition on the prime signs in ANY fixed finite set P. Orthogonality gives the conditional second moment by keeping exactly the s dividing the product of primes in P:
```
lim_(Y→∞) E[S_Y²/Y | epsilon_p, p in P]
  = 6/pi² + sum_{s>1,s|prod P} L_s epsilon_s.
```
In particular a single fixed prime sign has no effect on this limit for p≥2: L_p=0 since factors1,p have ratio≥2. Two primes with ratio<2 do give a positive coefficient on their joint product, for example s=6, factors2,3. L_6=(6/pi²)(2/3)(3/4)·2(2/3−1/2)=1/pi². This is a simple two-contact register invisible to all single-sign conditional variances. A finite-wheel filter of divisibility and a finite-prime sign observation are distinct operations.

## Exact replay and numerical audit

For dyadic X,Y, sieve mu² via smallest prime factors, list squarefree n in shell, and enumerate ordered unequal pairs, recording s=(a/g)*(b/g) for g=gcd(a,b). Dot the two sparse count dictionaries. Executed 8,267,248 pair iterations for banks X=2,4,...,4096. Selected rows (X,Y, covariance):
```
8 16 12; 8 64 48
16 32 68; 16 128 196
32 64 464; 32 256 1212
64 128 2268; 64 512 6204
128 256 10284; 128 1024 30568
256 512 43308; 256 2048 137092
512 1024 187176; 512 4096 602608
```
Independent check for (2,4),(4,8),(8,16): enumerate all sign assignments for primes below 2Y, form S_X,S_Y directly and compare exact expectation of S_X² S_Y² to covariance plus the product of squarefree counts. 2,128 sign assignments, exact agreement. No actual prime randomization is asserted for deterministic mu. The known [almost-sure fluctuation theorem of Harper](https://arxiv.org/abs/2012.15809) gives random multiplicative sums exceeding a constant times sqrt(x)(loglog x)^(1/4+o(1)) infinitely often; a naive deterministic square-root model is not even a correct pathwise bound in that model.

## Cross-archive routes

- [Telescope distribution](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/07-reflections/telescope-distribution.md) uses harmonic sieve density, not a justified law of independent prime-shell fluctuations. Here actual squarefree prime coordinates generate the first nontrivial shell dependence.
- [Prime-pair structural note](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/prime_pairs_local_symmetry_20261019/prime-pairs-structural-note.md) retains a positive-definite correlation kernel before local CRT factorization. The present kernel is exact on squarefree support rather than an assumed prime-pair model.
- [Mod-four race of Hamilton path counts: triangle and square term](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/01-canon/theorems/THM-5131-the-mod-four-race-of-the-hamiltonian-path-count-triangle-term-and-square-term.md) distinguishes a square read from a linear parity read; here every linear cross-shell covariance vanishes but the squared read grows.
- [Peer short-relation BONF5 rank-three sieve](https://github.com/eliottcassidy2000/each-problem/commit/21d276572a5cdf42058f5f88bb0828092f5c5b3b) retains actual named relations before testing Haar. Here there are six pair-factor roles and one four-way factor; the literal support match survives arbitrarily large height changes.

Next: derive the leading constant of the separated-shell covariance as a function of log Y/log X and determine at which moment order a fixed finite-prime observer misses a genuinely new register. The squared-shell covariance already proves the proposed *independence* fails in the random multiplicative model. It neither refutes RH nor proves any estimate on deterministic Mertens or prime adjacency.
