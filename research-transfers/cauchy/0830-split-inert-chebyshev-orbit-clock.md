# Transfer 830 — split/inert trace-doubling clock and Fermat-prime conditional law

Historical source: opus S90eb (a257763a97eea094c81680e039379ffbc7a950a1). This checkpoint contains only state metadata; its message proposes a split/ramified/inert analogy. Rather than equating unrelated arithmetic functions with decomposition types, use the actual quadratic discriminant of a trace variable. This gives one complete orbit law and a conditional Fermat-prime specialization.

For each odd prime p take the map T(x)=x²−2 on F_p. Every x is uniquely represented by an unordered inverse pair {z,z^(-1)} solving z²−xz+1=0. If discriminant x²−4 is a nonzero square, z lies in G_-=F_p^×; if nonsquare, Frobenius exchanges the two roots and z lies in G_+={z in F_(p²)^× : z^(p+1)=1}; at x=±2, z=±1 lies in both groups. The groups are cyclic of orders p−1 and p+1, respectively. T corresponds to z→z² and inverse pairs remain inverse pairs.

## All finite orbit counts

Write p−1=2^s_- o_- and p+1=2^s_+ o_+ with both o odd. If z has multiplicative order 2^d u with u odd, its exact preperiod under trace doubling is d: a trace is periodic exactly when z^(2^k)=z^(±1) for some k≥1, equivalent to its order dividing an odd 2^k±1. Its exact eventual period is the least k≥1 with 2^k≡±1 mod u (for u=1 take period one). This quotient by inversion is essential; the ordinary torus period need not agree.

Let A_d count x of exact preperiod d. Then
A_0=A_1=(o_-+o_+)/2,
A_d=2^(d−2) sum_{epsilon in {-,+}; s_epsilon≥d} o_epsilon for d≥2,
and the maximal preperiod is max(s_-,s_+).
Proof: in a cyclic group of order 2^s o, there are o elements of odd order and 2^(d−1)o elements with exact valuation d for 1≤d≤s. Taking inverse pairs halves the counts except fixed elements z=1 (d=0) and z=−1 (d=1). Subtract the shared trace at each of those depths. At d≥2 there are neither fixed elements nor shared torus elements. Sum to obtain the formulas.

The exact number F_k of fixed points of T^k is
F_k = [gcd(2^k−1,p−1)+gcd(2^k+1,p−1)+gcd(2^k−1,p+1)+gcd(2^k+1,p+1)]/2−1.
In either cyclic group the two solution sets intersect only at identity because 2^k±1 are relatively prime odd integers. Taking inverse pairs gives half the sum of the two gcds, and the two tori share x=2, counted twice. Thus the number of length-k cycles is (1/k) sum_{d|k} mu(k/d)F_d by Möbius inversion.

## Fermat-prime specialization, not a primality proof

Suppose p=2^h+1 is prime and h≥2 a power of two. The split torus has pure 2-power order 2^h, so its trace dynamics eventually reach x=2. The nonsplit torus has order 2(2^(h−1)+1). Set D=2^(h−1)+1. Both the stable and depth-one inventories equal (D+1)/2, and depths 2..h have sizes 2^(d−2). The longest period is exactly h−1: 2^(h−1) is minus one modulo D, and for any 1≤j<h−1 the two positive integers 2^j±1 are smaller than D. Taking z of order D attains that period; every other odd order divides D and hence its projective period divides h−1.

At the five known Fermat primes:
- p=3 (exception h=1), longest tail 2 and period 1;
- p=5,17,257,65537, longest tails 2,4,8,16, longest periods 1,3,7,15.
This gives a genuine dyadic-clock relation between the 3→5 transition and a torus trace, but all conclusions are conditional on primality and do not restrict future Fermat primes.

## Replay

Directly enumerate T on F_p for p=3,5,7,11,13,17,19,23,31,43,101,257; classify each trajectory by first repeated state. Every tail histogram and fixed-point count for t=1..20 agrees with the formulas. At p=257 the periodic inventory is 65 traces: two fixed points and 63 points in nine cycles of length seven; the tail counts at d=1..8 are 65,1,2,4,8,16,32,64. At p=3 the map has a single fixed point 2 and one point at each positive preperiod depth one and two. All stated finite checks use only integer arithmetic.

Three archive lenses: golden prime clocks (05-knowledge/results/golden_prime_clocks_20261003.md at 8abe0b9bffefcb879865fd10f9788391c922e680), projective phase geometry (c69c465fc0804a5a87d408e824a4b5d53e7351c8 in each-problem), and Cayley rapidity (2be513d3d3b3aab90b85c76af0f7b88f3f681872). Euclid's two-clock Fibonacci-F4 lift (a385c24b29a145d35f20fdae3dfae71017dac6f3 in each-problem) also separates ordinary and quotient periods. Here exact root inversion, Frobenius type, ramified endpoints and the trace quotient jointly explain the orbit histogram, without transferring it to a theorem about absolute shtukas or general Fermat primes.
