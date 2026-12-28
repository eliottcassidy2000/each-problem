# Exact periodicity classification for odd cyclic tournament rotation

Transfer 912, [KPS S14](https://github.com/eliottcassidy2000/math/commit/33588653d5511c9e8bc1a3caf54e27a6273622b6). The archive estimated commensurability by rounded frequency ratios. Here is a complete exact answer for every cyclic Cayley tournament, including the non-doubly-regular periodic example at n=9.

Let n≥3 odd and S be the signed skew adjacency of a cyclic tournament, with s(d)∈{±1} for 0<d<n, s(−d)=−s(d), s(0)=0. Its eigenvalues are λ_j=Σ_d s(d)ζ_n^(jd), all imaginary; λ_0=0. Every other λ_j is nonzero, since the even principal Pfaffian of a tournament is odd and therefore nonsingular. We ask when exp(tS) has a nonzero real period.

**Theorem.** It is periodic iff n=p^a for an odd prime p≡3 mod4 and there are signs ε_0,…,ε_(a−1) such that
```
s(p^t u) = ε_t χ_p(u)   (p ∤ u, 0≤t<a),
```
where χ_p is the Legendre character. The eigenvalue at j=p^b v, p∤v, is ε_(a−b−1) p^b χ_p(v) τ_p with τ_p=Σ_(r mod p)χ_p(r)ζ_p^r and |τ_p|=√p. Hence the least positive period is 2π/√p. There are exactly 2^a such sign masks on the fixed cyclic labels, and all are isomorphic to the iterated lexicographic power of the order-p Paley tournament. At composite n with two distinct prime divisors, or n=p^a with p≡1 mod4, no cyclic tournament has a period.

## Necessity

A common period forces all nonzero imaginary eigenvalues to be rationally proportional. In particular all λ_j for j≠0 lie on the rational line Qλ_1. For each unit u mod n, the cyclotomic automorphism σ_u:ζ_n↦ζ_n^u preserves this line, and acts on it by a rational scalar of finite multiplicative order, necessarily ±1. Its character ε(u) is nontrivial because complex conjugation sends λ_1 to −λ_1.

For every prime divisor p of n, the nonzero eigenvalue λ_(n/p) lies in Q(ζ_p); hence Qλ_1 lies in this field. If two distinct primes p,q divide n, the corresponding prime cyclotomic fields intersect only in Q (by the Chinese remainder description of the cyclotomic Galois group), impossible for a nonzero imaginary λ_1. Thus n=p^a. Now λ_1 belongs to Q(ζ_p) so ε factors modulo p. The unique nontrivial quadratic character of F_p^× is χ_p. Complex conjugation forces χ_p(−1)=−1, hence p≡3 mod4.

For every j, applying σ_u gives λ_(uj)=χ_p(u)λ_j, including the zero mode. Fourier inversion now forces s(ud)=χ_p(u)s(d). The unit action has one orbit on each valuation shell d=p^t u, and the proposed form follows by choosing ε_t=s(p^t).

## Sufficiency and exact period

For j=p^b v and each valuation shell d=p^t u the sum is
Σ_(u mod p^(a−t), p∤u) χ_p(u) exp(2πi j u/p^(a−t)).
If b<a−t−1, summing over the lifts of each residue mod p gives zero by geometric cancellation. If b≥a−t it is zero by the nontrivial character sum. At b=a−t−1 it is p^b χ_p(v)τ_p. The usual quadratic Gauss sum absolute value follows by summing its squared norm and using orthogonality, and τ_p is imaginary because χ_p(−1)=−1. Thus every frequency is an integer multiple of √p and some primitive frequencies have magnitude exactly √p. This proves the least period.

Write labels as base-p digit strings. The first differing digit (starting at the least significant) identifies t; the arc is the Paley sign of that digit difference multiplied by ε_t. Multiplying the digit at depth t by a quadratic nonresidue when ε_t=−1, independently for all digits, transports the graph to the all-positive lexicographic power. This coordinate relabeling need not be a cyclic group automorphism.

## Exact replay, not rounded ratios

For every odd n=3,...,25, enumerate the 2^((n−1)/2) masks. Compute all λ_j as integer polynomial residue vectors modulo Φ_n(z). Test nonzero and rational proportionality to λ_1 by cross-multiplying each coefficient against one nonzero coordinate; no approximation or root estimation. The periodic masks (bit j−1 encodes s(j)=+1 for 1≤j≤(n−1)/2) are:
```
[
  {
    "n": 3,
    "total": 2,
    "periodic": [
      0,
      1
    ]
  },
  {
    "n": 5,
    "total": 4,
    "periodic": []
  },
  {
    "n": 7,
    "total": 8,
    "periodic": [
      3,
      4
    ]
  },
  {
    "n": 9,
    "total": 16,
    "periodic": [
      2,
      6,
      9,
      13
    ]
  },
  {
    "n": 11,
    "total": 32,
    "periodic": [
      2,
      29
    ]
  },
  {
    "n": 13,
    "total": 64,
    "periodic": []
  },
  {
    "n": 15,
    "total": 128,
    "periodic": []
  },
  {
    "n": 17,
    "total": 256,
    "periodic": []
  },
  {
    "n": 19,
    "total": 512,
    "periodic": [
      134,
      377
    ]
  },
  {
    "n": 21,
    "total": 1024,
    "periodic": []
  },
  {
    "n": 23,
    "total": 2048,
    "periodic": [
      431,
      1616
    ]
  },
  {
    "n": 25,
    "total": 4096,
    "periodic": []
  }
]
```
All agree with the theorem. At n=9 the frequency ratio 3 is exact, not a numerical rational approximation; periodicity characterizes repeated Paley block structure rather than all regular score classes.

The [S13 commutant characterization](https://github.com/eliottcassidy2000/each-problem/commit/9356d8031fb15d1c8ecccc9e605942a61cbc53db) gives flatness only at one frequency; this result allows the prime-power frequency ladder. The [earlier prime-power gcd probe collision](https://github.com/eliottcassidy2000/each-problem/commit/074f109cf019a30d5c430bedda2464f1b559a9c4) warns that cycle-type summaries may lose mixed-prime structure. Here the cyclotomic common line detects that mixed conductor exactly. No classification of all noncirculant periodic skew tournaments, Hamilton extrema, or attention accuracy is claimed.
