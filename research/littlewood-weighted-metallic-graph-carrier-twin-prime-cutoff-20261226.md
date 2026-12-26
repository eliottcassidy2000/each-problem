# The weighted metallic eigenvalue has a physical prime/twin-semiprime carrier cutoff (archive pass 686)

Source [Opus S90o](https://github.com/eliottcassidy2000/math/commit/11fb0a68acd502aa8038eaeedf61e06007204e81). Let g(n)=(n-2+sqrt(n²+4))/2 for integer n>=2. The correct relation is g²=(n-2)g+n, and g+1 is the ordinary metallic mean of parameter n. The claimed interpolation by a tournament Perron root is false. Instead we construct an actual simple undirected graph carrying g and characterize its smallest exact two-cell realization. This yields a literal arithmetic twin-prime rule, not a numerical analogy.

## 1. Audit and the genuine graph realization

For any n-tournament adjacency A, choose a nonnegative right Perron vector v. A+A^T=J-I gives rho(A)||v||²=((sum v)²-||v||²)/2 <= (n-1)||v||²/2. Equality forces v constant and the tournament regular. Thus for n>=3, rho(A)<M_(n-2)<g(n), where M_k is the usual weight-one metallic mean. At n=3 rho<=1<phi; at n>=4, (n-1)/2<=n-2<M_(n-2). In particular the proposed spectral ordering is reversed at the lower end. Also g(4)=1+sqrt(5)=2phi, not phi². The inverse n=g(g+2)/(g+1) correctly places phi at sqrt(5) and sqrt(2) at n=2.

Define a restricted physical carrier: a finite simple undirected graph with a named equitable partition into nonempty A and B, where A induces an (n-2)-regular graph and B is independent. Every A vertex sees p B vertices, every B vertex sees q A vertices, p,q positive. Its equitable matrix is [[n-2,p],[q,0]]. To have eigenvalue g(n), we need and suffice pq=n, because the characteristic polynomial is lambda²-(n-2)lambda-pq. A positive quotient eigenvector lifts to a positive full eigenvector, so this eigenvalue is the actual graph spectral radius, not just a formal compression.

Write a=|A|, b=|B|, d=gcd(p,q), p'=p/d,q'=q/d. Matching cross-edge counts gives a=q't, b=p't. Necessary and sufficient conditions on the positive integer t:
 q't>=n-1, t>=d, and (n-2)q't is even.
Necessity is degree feasibility and the handshake lemma. For sufficiency build the A-regular circulant on a vertices (take opposite pairs if its degree is odd, and symmetric nearest offsets for the rest). For the cross edges take A index i to B indices ip+j mod b for j=0,...,p-1. Because p<=b and ap=bq, edges are simple and each B has degree q. This is a literal graph. We may minimize over t exactly; no graph search is necessary.

## 2. Even order: a cone over the cocktail-party graph

If n is even, the smallest carrier has n+1 vertices, since g(n)>n-1 and the spectral radius of an N-vertex simple graph is <=N-1. Take A of size n with all edges except a perfect matching, B one vertex adjacent to all A. The graph has the required quotient (p,q)=(1,n). Within this named-carrier model it is unique up to isomorphism. Indeed a>=n-1, b>=1. If a=n-1,b=2, the equation ap=bq and pq=n imply p²(n-1)=2n, with p<=2; p=1 impossible, p=2 only n=2, which again gives the same three-site star. Otherwise a=n,b=1 and the described graph is forced.

This is not a tournament. It connects the weighted metallic mean to a literal cocktail-party graph and its apex, rather than calling the order parameter a memory depth without a carrier.

## 3. Odd order: exact minimum and twin-prime criterion

For odd n>=3, p,q,p',q' odd, so t must be even. For fixed p,q the least t is the least even integer >= max(d,ceil((n-1)/q')). If q'=1, this is n-1 (since n-1>=d; in the case p=q it is immediate, and more generally d<=sqrt(n)). Thus size N=(n-1)(1+p'). If q'>1, n/q'=dp is odd and (n-1)/q' lies between dp-1 and dp; the least even integer is dp+1, which also exceeds d. Therefore
 N(p,q)=(p'+q')(dp+1)  if q'>1,
 N(p,q)=(n-1)(1+p')    if q'=1.
The exact smallest carrier is the minimum of these values over the divisors pq=n.

The following sharp threshold now comes for free:
 **N_min(n)=2(n+1) if and only if n is an odd prime or the product of two distinct twin primes.**
 For all other odd composite n the minimum is strictly smaller.

Proof: the factor pair (1,n) gives N=2(n+1) for every odd n. For p<=q and p<q, q'>1, so the difference to this baseline is
 (p'+q')(dp+1)-2(pq+1) = p²-pq+(p+q)/d-2
 <= (p-1)(p+2-q).
For p>1 and q>p, their oddness implies q>=p+2. Equality holds exactly if d=1 and q=p+2: consecutive odd factors have gcd1. A square n=p² instead gives p'=q'=1 and N=2(n-1), strictly below baseline. If n is an odd composite with at least three prime factors counted with multiplicity, take its least prime p and q=n/p>=p², so q>=p+4 and the difference is strict. If n is a two-prime product, the only unordered nontrivial pair is p,q, and equality occurs exactly for twins.

It remains to show a reversed factor pair cannot upset the equality cases. If both reduced factors exceed one, reversing the pair increases the factor dp+1 to dq+1. If the reversed pair has q'=1, its p' is at least 3 unless p=q, and the size >=4(n-1)>=2(n+1) for n>=3. For a prime, the reversed (n,1) likewise has size (n-1)(n+1)>=2(n+1), with equality only n=3. This completes the iff.

All minimal graphs in this theorem may be chosen connected. For odd n>=5 the circulant A graph contains nearest-neighbor edges and is connected; every B sees q>=1. For n=3 the A-graph is a matching; at p=1,q=3,a=6,b=2 use opposite pairs of the 6-cycle as the matching, which connect the two B stars. For n=2 the carrier is a star.

Examples:
|n|3|5|7|9|11|15|21|25|27|33|35|39|
|--|--|--|--|--|--|--|--|--|--|--|--|--|
|min N|8|12|16|16|24|32|40|48|40|56|72|64|

At 15 and 35 the twin factors 3·5 and 5·7 tie the one-by-n carrier, while 21 and 33 beat it. This is an exact simultaneous realization of the p, p² and pq / p^2qr distinctions at a physical equitable contact. It does not prove infinitude of twins or provide a primality algorithm faster than factoring. No assertion about optimality among ALL undirected graphs with g(n) as spectral radius is made: the independent-shore model is explicit and restrictive.

## 4. Exact replay

A divisor census for all 5,000 odd n from 3 to 10001 matched the classification: 1,236 equality cases, consisting of 1,228 odd primes and eight twin-semiprime products. Computed by minimizing t for every ordered divisor pair, not by assuming the inequality. Reproducible:

```python
from math import gcd,isqrt
def prime(p):
    return p>=2 and all(p%d for d in range(2,isqrt(p)+1))
for n in range(3,10002,2):
    sizes=[]
    for p in range(1,n+1):
        if n%p: continue
        q=n//p; d=gcd(p,q); P=p//d; Q=q//d
        t=max(d,(n-2+Q)//Q)
        t+=t%2
        sizes.append(t*(P+Q))
    twin=any(p*(p+2)==n and prime(p) and prime(p+2)
             for p in range(3,isqrt(n)+1,2))
    assert (min(sizes)==2*(n+1)) == (prime(n) or twin)
```

For even n uniqueness was proved by the degree count, not inferred from the census. For odd n the degree and handshake restrictions are sufficient by the explicit graph construction.

## Archive cross-read

- [Weighted metallic spine Smith compiler](https://github.com/eliottcassidy2000/math/blob/9b4e1d914b0c90a34822b44105ba7215e0e34c90/research/nemenyi-weighted-metallic-spine-smith-and-copy-gluing-threshold.md) keeps an integral gluing cut; the present exact equation a p=b q is a physical contact size, not an arbitrary transfer weight.
- [2,4,6,8 twin-sandwich tetrahedral gate](https://github.com/eliottcassidy2000/math/blob/9b4e1d914b0c90a34822b44105ba7215e0e34c90/05-knowledge/results/twin_sandwich_2468_tetrahedral_gate_20261209.md) retains separate marked factor flanks. Our minimum equality is literally q-p=2; gap >=4 produces a strict gain, and the common divisor has its own discount. This is stronger than a resemblance in constants.
- [Boolean incomparability equitable spectral projection](https://github.com/eliottcassidy2000/math/blob/9b4e1d914b0c90a34822b44105ba7215e0e34c90/research/hardy-crypto-206-incomparability-spectral-projection-bound.md) distinguishes an exact equitable quotient from an aggregate bound. Here the lifted positive vector proves the actual spectral radius.
- [Peer's marked transitive flip census](https://github.com/eliottcassidy2000/each-problem/commit/dadaa0ee34921eb16de778e889daff2b30796f7a) counts actual physical intervals. The present construction likewise refuses to interpret a two-by-two transfer eigenvalue as a tournament invariant without first constructing a named physical carrier.

Next: does permitting two non-independent regular shores or a non-equitable graph reduce the odd prime/twin baseline? Existing theorem only concerns the specified two-cell carrier; if a broader model fails the distinction, retain the exact restricted characterization rather than extending it unjustifiably.
