# Shifted opposite tetrahedral pairs are almost injective at fixed center

This treats the paired-line branch left open by the [edited Clebsch height note](https://github.com/eliottcassidy2000/each-problem/commit/a3729fac04efedb784335ad2c095369b774cf244). It is an unconditional count for one construction, not the five-tetrahedral conjecture or a global density theorem.

## Fixed-center count

Use F(n)=(n³−n)/6 for positive indices, including the zero tetrahedron F(1). Fix a nonzero integer shift j and an integer center c sufficiently large that S=2c+j≥2. Use the five indices

    (S+x)/2, (S−x)/2, c+v, c−v, c

with 0≤x≤S−2, x≡S mod 2, and 0≤v<c. All are positive integers; x≥0 and v≥0 remove only the order within their respective pairs. There are c floor(S/2) addresses. The target N satisfies

    24N = 72F(c) + S³ − 4S + 3Sx² + 24cv².

For every fixed j≠0 and every ε>0 the number of distinct targets is

    c floor(S/2) − O_{j,ε}(c^(1+ε)).

Indeed a collision between different addresses must have both squared differences nonzero. Put g=gcd(S,8c)=gcd(S,4j)≤4|j|. The equation S(x²−x'²)+8c(v²−v'²)=0 gives

    x²−x'²=(8c/g)t,    v²−v'²=−(S/g)t

for an integer t≠0. The coordinate bounds give |t|=O_j(c). For each t, factor both differences as (x−x')(x+x') and (v−v')(v+v'). Each factorization determines at most one ordered pair, subject to signs and parity. The divisor bound with exponent ε/4 on each integer of size O_j(c²) gives O_{j,ε}(c^ε) choices for the collision. Hence the total ordered nondiagonal collision count is O_{j,ε}(c^(1+ε)). A target of multiplicity m contributes m−1 lost addresses and m(m−1) ordered collisions, proving the count. No primality assumption on c is needed.

At j=0, in contrast, the variable part is proportional to the sum of two squares. It is the unequal pair sums that split the representation fibers.

## Injective, separated short packets for j=1

Take odd 1≤x≤floor(sqrt(c)) and 0≤v≤floor(sqrt(c)), for c large enough for positive indices. Here g=1, so a nondiagonal collision would give |x²−x'²|≥8c, impossible. Thus this subpacket has Θ(c) distinct targets.

Its lowest target is B_c=F(c+1)+4F(c), obtained at (x,v)=(1,0). Formula above gives

    0≤N−B_c≤(5/4)c²+c/8,
    B_(c+1)−B_c=(c+1)(5c+2)/2.

The intervals are disjoint at consecutive centers. Hence for H≤c≤2H there are Θ(H²) explicitly distinct represented integers in separated O(H²)-width packets at scale H³. This is a location statement, not an improvement in the overall X^(2/3) counting exponent from one full center.

## Replay and remaining cross-center estimate

An independent exact-integer replay checked 3,398,568 full identities over 4≤c≤119, 1≤|j|≤3, and verified the j=1 separated subpackets over 64≤c≤1000. At c=800 the j=1 full packet has 640,000 distinct targets from 640,000 addresses, versus 194,612 distinct when j=0; c=100, j=1 has 56 lost addresses, so full injectivity is not asserted.

The full H≤c≤2H family has Θ(H³) addresses and targets O(H³). An O(H³) bound on the entire ordered collision count would imply Ω(H³) distinct targets by Cauchy–Schwarz. The same-center portion, including its diagonal, meets this bound; the different-center term remains open.

Archive comparisons: [Golay diagonal fibers](https://github.com/eliottcassidy2000/math/commit/d60cff1b231e203939c2e9c1f4c347ca2a361d37) distinguish conditioned fibers from mixing across centers; [Pascal carry budgets](https://github.com/eliottcassidy2000/math/commit/56ff9c08132d44645792a1cb6d4333eaf0564675) suggest preserving the parity sheet; [tournament transpose collisions](https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138) distinguish equality of targets from equality of physical witnesses. The [conditional prime tetrahedral chart](https://github.com/eliottcassidy2000/each-problem/commit/c88a5c2c656cdee76c20646e047558f773dc106a) concerns another route and supplies no cross-center estimate here.
