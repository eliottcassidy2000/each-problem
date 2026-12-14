# Aligned Type II factor lanes: a thin blind core, but no finite lane bank suffices under Dickson

This concerns a concrete family of Erdős–Straus (#242) denominators. The [4p+1 filter](https://github.com/chasebryan/centl/blob/main/research/erdos-straus/FOUR-P-PLUS-ONE-FILTER.md) is the t=1 case; the [divisor companion family](https://github.com/eliottcassidy2000/math/blob/41420dddbd49be3e805914fbed171dd1daf2f1c2/research/erdos242_composite_divisor_companion_family_20261214.md) is the separate (p+1)/2 filter. The new comparison is between a many-lane unconditional dimension bound and an exact conditional obstruction to any **fixed finite** bank. Neither concerns every Type II factorization or proves #242.

## The exact divisor graph

Let p be an odd prime. Fix t≥1, and in the divisor graph of 4tp+1 join each divisor R to its complementary divisor S. Keep an edge if R≡S≡−1 (mod 4t); since their product is 1 mod 4t, either endpoint alone suffices. Put a=(R+1)/(4t), b=(S+1)/(4t). The corresponding decomposition is

    x=tab,  y=ptb,  z=pta,   p=4tab−a−b.

Conversely a Type II representation (x,y,z) in which the positive integers a=px/y and b=px/z both exist is in this graph for one t. Indeed a+b=4x−p implies any common divisor of a,b divides p (it also divides x: p divides y,z and hence a,b divide x). Neither can be ≥p with p as a divisor, since that would imply p|x, excluded in Type II. Thus gcd(a,b)=1, ab|x, and t=x/(ab). The smallest denominator is x since p=4tab−a−b>max(a,b). Here a,b can be recovered from the unordered denominators, up to swapping, so different t do not double count. A diagonal divisor edge R=S would have a=b; then gcd forces a=b=1 and p=4t−2, impossible for odd prime p.

## Unconditional fixed-bank sparsity

Let T≥1 be fixed. In addition to the companion filter using an odd prime divisor ℓ≡3 mod 4 of (p+1)/2, use the aligned lanes t=1,…,T. A prime ℓ≡−1 mod 4t with ℓ|4tp+1 supplies an edge of the divisor graph, irrespective of the other factor. For all sufficiently large auxiliary primes ℓ (depending on T and any fixed input progression modulus), the zero residue for input primality, the companion residue −1 if eligible, and the aligned residues −(4t)^(-1) if eligible are distinct. The exception set is finite: inversion is defined and a repeated residue requires ℓ to divide one of 4t−1 or a difference of two t's.

The number of p≤X passing input primality and missing all these filters satisfies

    O_T(X / (log X)^(3/2 + sum_(1≤t≤T) 1/phi(4t))).

For clarity, apply the usual fixed-dimension upper-bound sieve to the integers in the input progression (or the full integer interval). The forbidden residues just counted have bounded cardinality and, by Mertens in each fixed arithmetic progression, their reciprocal-prime sum through z is (3/2+Σ_t 1/phi(4t)) log log z + O_T(1). Its convergent quadratic tail gives a sieve product of the displayed log power. In the fundamental lemma take a fixed sufficiently large level-to-sieving exponent and z a sufficiently small fixed power of X, so the aggregated interval residue rounding errors are o(X/(log X)^A) for every fixed A; p≤z is separately negligible. The same bound holds for any fixed reduced input progression with the constant allowed to depend on it. This use of an elementary upper-bound sieve gives only a bound for the blind count, not its asymptotic and not a global improvement over Vaughan's different covering sieve; see [Bloom–Elsholtz's survey of the Erdős–Straus sieve](https://www.math.tugraz.at/~elsholtz/WWW/papers/bloom-elsholtz-naw5-2022-23-4-237.pdf). Since 1/phi(4t)≥1/(4t), a sufficiently large but fixed bank gives any requested inverse power of log X.

## Conditional blind inputs survive the entire divisor graph, not just the prime probes

Assume Dickson's conjecture for admissible systems of linear polynomials. For every fixed T there are infinitely many primes p≡1 mod 840 missed by all T full divisor graphs and by the companion family. Take a fixed finite set of frozen primes containing all primes ≤T+2 and those dividing 840. Choose M supported on this set, divisible by 840 and 8, with each exponent strictly exceeding all the valuations of 4t+1 for 1≤t≤T. Write p=1+Mn. For each t freeze the exact small-prime part C_t of 4tp+1. Because of the chosen valuations, C_t divides 4t+1 and the residual linear form U_t=(4tp+1)/C_t is a unit at each frozen prime. Likewise the form (p+1)/2 is odd, 1 mod 4, and a unit at every frozen odd prime. The T+2 forms p, (p+1)/2, and U_t are thus admissible at frozen primes, and elsewhere have at most T+2 roots in a field with more than T+2 elements. They are nonproportional by the distinct underlying roots in p. By Dickson all are simultaneously prime infinitely often. Choose them large enough that each U_t exceeds C_t.

When U_t is prime, a complement pair in its lane has one member dividing C_t. That is impossible for an edge of the graph: the only candidate R≡−1 mod 4t between 1 and 4t+1 is 4t−1, and it does not divide 4t+1. The companion also misses because its sole prime factor (p+1)/2 is 1 mod 4. Thus a fixed bank can be quantitatively ample without becoming a uniform proof, even if each lane is tested with its **full** divisor set instead of the particular prime probes used by the sieve.

## Exact checks and the arithmetic mark

For p=2521, (p+1)/2=13·97 misses the companion, and the first ten aligned lanes miss as well. At t=11 the factors 87 and 1275 of 4tp+1 are both −1 mod 44. They give a=2, b=29 and denominators (638, 55462, 804199). Enumerating the 3,426 primes p≡1 mod 840 up to 10^7, the numbers missing the companion and the first 1,…,8 full lanes were respectively (1029,580,436,362,200,140,131,105). This is just an exact bounded replay. The transferable mark is the frozen factor complement, not the availability of a prime probe: once the unmarked remainder is prime, every edge must touch the frozen side, which is small enough to exclude the entire lane.
