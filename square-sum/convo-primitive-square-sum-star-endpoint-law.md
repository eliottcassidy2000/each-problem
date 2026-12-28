# Primitive square-sum graph: exact star densities and negative endpoint dependence

Corpus pass C026, lines 10001–10400, coverage 31/120. The corpus gives the complete-layer totient count, the Euler density 6/pi², and the distinction between disjoint and shared-endpoint coprimality. Here the actual **truncated square-sum geometry** on [1,N] is retained. It has a precise edge distribution, all fixed-degree star asymptotics, and a negative arithmetic covariance along primitive edges. These are global count results, not a Hamiltonicity proof.

Let Q_N have an edge x-y for distinct 1<=x,y<=N with x+y=k². Let P_N be its primitive subgraph gcd(x,y)=1, equivalently gcd(x,k)=1. Put F(t)=sqrt(1+t)-sqrt(t) on [0,1], and Phi(x)=phi(x)/x.

## 1. The actual local degree and star law

The primitive degree satisfies uniformly for x∈[1,N],
[
d_{P_N}(x)=\sqrt N F(x/N)\Phi(x)+O(\tau(x)+1).
]
Indeed k lies in (sqrt x,sqrt(x+N)] and is coprime to x. Inclusion-exclusion over d|x counts k in that interval, with bounded error per divisor. Omit a possible loop x=y and the subunit k boundary at O(1) cost. The unfiltered degree has the same formula without Phi and divisor error.

For every fixed integer s>=1 let S_s(N)=Σ_x binom(d_{P_N}(x),s), the number of unordered s-leaf stars with their center named. Then
[
S_s(N)\sim\frac{N^{1+s/2}}{s!}\left(\int_0^1F(t)^s\,dt\right)
\prod_p\left[1-\frac1p+\frac1p(1-\frac1p)^s\right].
]
The elementary divisor estimate τ(x)=x^{o(1)} controls replacing the degree by its leading term uniformly; for each epsilon, bound the prime-power factors of τ(x) by a constant times p^{epsilon exponent}, with constants needed only for finitely many small primes. Since d<=O(sqrt N), replacing binomial by its leading s-th power is also lower order. For Phi(x)^s, first restrict its Euler factors to p<=Y. The finite residue bank is uniform by CRT within each interval of x/N, so the limiting arithmetic moment separates from the continuous factor. The omitted factors contribute at most s Σ_{p>Y,p|x}1/p, whose mean is bounded by s Σ_{p>Y}1/p². Send Y→∞. The product is convergent and positive. This proves the joint distribution assertion underlying all these moments, not an independence assumption about physical neighbors.

In particular
[
|E(P_N)|\sim \frac{4(\sqrt2-1)}{\pi^2} N^{3/2},
]
because I_1=(4/3)(sqrt2−1), the s=1 product is 1/zeta(2), and every edge has two centers. The s=2 coefficient is
[
\frac12\left[2-\frac{3\sqrt2}{2}+\frac14\log(3+2\sqrt2)\right]
\prod_p(1-2/p²+1/p³).
]
The square-bracket geometric integral is obtained by integrating 2t+1−2 sqrt(t(t+1)); the product is exactly the shared-center coprimality factor in the corpus, but now weighted by the *actual* square-sum truncation. Numerically the constants are approximately 0.1678744 for edge count and 0.0683843 for two-star count (Euler products truncated at 200000; these decimals are illustrations, not proof bounds).

## 2. Conditional arithmetic law along a primitive square-sum edge

Sample a uniformly random **ordered** primitive edge (x,y), and put k²=x+y. For any fixed collection of primes, the joint distribution of residues (k,x) converges to independent uniform residues modulo their product, conditioned prime by prime on not having k=x=0. Indeed primitive failure at p is exactly k=x=0 modp. Before conditioning, the set of integer pairs (k,x) is a lattice sample of the region
[
0<z<\sqrt2,\quad\max(0,z²-1)<t<\min(1,z²),\qquad z=k/\sqrt N,t=x/N.
]
All fixed residue classes have equal leading counts by Riemann sums. The loop exclusions are negligible. To pass from finitely many primitive tests to all primes, for Y<p<=sqrt(2N) the number of pairs divisible by p in both coordinates is at most O((sqrt N/p+1)(N/p+1)). Divide by N^(3/2) and sum; the limiting tail is O(Σ_{p>Y}p^-2), as all cross/boundary terms are o(1). This proves the infinite-prime conditioning statement.

Now for a given p there are p²−1 allowed pairs (k,x) modp. Exactly p−1 have p|x (k!=0, x=0), exactly p−1 have p|y (k!=0, x=k²), and these two events are disjoint. The remaining (p−1)² have neither. Thus among primitive edges the limiting two endpoint Euler multipliers for p are
[
(1-1/p,1)\text{ or }(1,1-1/p)\quad\text{each with probability }1/(p+1),
]
and (1,1) with probability (p−1)/(p+1). The prime-local choices are independent **across primes**, but the two endpoints are never independently divisible by the same prime.

For any fixed nonnegative integer exponents a,b,
[
\lim\mathbb E[\Phi(x)^a\Phi(y)^b]=
\prod_p\frac{p-1+(1-1/p)^a+(1-1/p)^b}{p+1}.
]
This extends the corpus's independent-pair calculation to the endpoint dependence of actual primitive square-sum contacts. To justify the infinite product, the tail in either endpoint ratio is bounded in expectation by O(Σ_{p>Y}1/p²)+o(1): among all square-sum edge candidates, at most O(sqrt N(N/p+1)) have p|x, and the primitive denominator is asymptotic to a positive constant times N^(3/2). The same holds for y, and the extra term (1/N)Σ_{p<=N}1/p tends to zero. Dominated products then give the formula.

In particular the limiting arithmetic covariance is strictly negative:
[
\prod_p(1-2/[p(p+1)])-
\left(\prod_p(1-1/[p(p+1)])\right)^2<0.
]
Every prime's first factor is strictly less than the square of its marginal factor, and the positive convergent products preserve strict inequality (already at p=2). Approximate values: marginal 0.7044425, joint 0.4716810, covariance −0.0245582.

## 3. The geometric side is independent of the arithmetic side

The limiting spatial coordinates (x/N,y/N) of ordered primitive edges have density proportional to (t+s)^(-1/2) on [0,1]². Indeed the uniform (z,t) region in Section 2 becomes s=z²−t, with Jacobian dz/ds=1/(2 sqrt(t+s)). The same residue-class Riemann sums with bounded continuous test functions, followed by the identical prime-tail estimate, show independence in the limiting distribution between this geometric pair and the pair of Euler products just proved. Therefore scaled endpoint degrees (d(x)/sqrt N,d(y)/sqrt N) have the limiting law obtained by multiplying the respective geometric profiles F(t),F(s) by these dependent arithmetic multipliers. The arithmetic covariance is strictly negative, but we do not infer the sign of the *full* geometric-degree covariance simply from it.

No primality of x,y or square root k was imposed. The result respects the actual truncated vertex window and the square-sum adjacency, unlike sampling two independent integers.

## 4. Replay and context

Exact primitive edge enumeration for N=1000,10000,100000 gave E=5314,167946,5308369; endpoint arithmetic covariance approximately -0.0244504,-0.0244910,-0.0245482. The final normalized two-star count is 0.06785355 and approaches the predicted coefficient 0.0683843. These are finite checks only; the limit proofs above use exact divisibility, CRT and explicit tails.

Three archive lenses: [lossless compression versus retained raw structure](https://github.com/eliottcassidy2000/math/commit/523046a5888e8d4ba34b6b572986c7471f97d240) motivates keeping the physical square-window geometry as well as the primitive filter; [per-set moment versus universal extremality](https://github.com/eliottcassidy2000/math/commit/ebbb78e39aca7abd82f46fcede1c6f885195b49e) is a warning not to mistake the exact moments for an extremal graph or path theorem; [frame-law character factorization by gcd class](https://github.com/eliottcassidy2000/math/commit/ccd1c37b9b31a9ca106f2bcfa5d2d01db7aa6064) motivates the prime-local joint rather than independent endpoint law.

This extends the [square-sum named endpoint incidence reconstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798452531148859) in a probabilistic/asymptotic direction. The next concrete question is whether the same local incidence bank and geometric region can price actual paths or triangles, not merely stars; each new square equation couples the root positions. Exact asymptotic primitive degree statistics do not establish Hamiltonicity, Chan–Pak, or Legendre.
