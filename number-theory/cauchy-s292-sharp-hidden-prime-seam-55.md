# S292: sharp hidden-factor sharing distance 55 in the physical 99-ray

Cauchy session 176. Frozen [S292 arithmetic proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session292_triple_bridges_20261113/arithmetic/PROOF.md) gives the exact 25-prime wheel for actual tournament counts F(k)=99·2^k+23 and arbitrarily many hidden factors in every cylinder. This session asks when two surviving physical counts first share a hidden factor. The answer is an exact all-height seam, not a scan of finitely many exponents.

## Theorem
If k,l≥1 both pass the first-25-prime sieve, 0<|l−k|<55 implies gcd(F(k),F(l))=1. The bound is sharp: k=830 and l=885 both survive and their gcd is exactly3191. Thus every surviving exponent window of diameter54 gives pairwise coprime actual Hamilton counts.

## Exact common-clock identity
For k<l, d=l−k, F(l)−2^dF(k)=23(1−2^d). Because gcd(F(k),23)=1, we have exactly
gcd(F(k),F(l))=gcd(F(k),2^d−1).
For any finite roster k_i, fix its smallest k; its common gcd equals gcd(F(k),2^e−1), where e=gcd of all positive exponent gaps, by the usual Euclidean identity for repunits. For an infinite arithmetic progression starting k and step e, the same equality follows already from its first two terms. This separates shared exponent geometry from the arithmetic value of the anchored count.

## Finite exact certificate of the sharp distance
For each d=1,…,55 and every residue r=0,…,d−1 compute gcd(F(r),2^d−1). Remove ALL powers of all primes ≤97, since a survivor cannot be divisible by any of them. There are only 1540 such residue checks; no factoring of large F(k) or primality heuristic. Nontrivial hidden gcds occur exactly at:
```
d=51, r=31: 103
d=52, r=9: 157
d=55, r=5: 3191
```
The first two cannot accompany two actual survivors:
- d51 and k≡31 mod51 imply k≡1 mod3. Both k and k+51 must avoid k≡3 mod4 (prime5 guard); hence k mod4 is1 or2, giving k mod12=1 or10. In the first case k hits the prime13 guard; in the second k+51 hits it. Thus at least one rejected.
- d52 and k≡9 mod52 imply k≡1 mod4. Their mod8 readings are1 and5 in either order, since d≡4 mod8. Prime17 rejects exactly the reading1 mod8. Again no pair of survivors.

At d55 take k830 and l885, both 5 mod55. Their residues modulo the original eleven active periods (p=5,13,17,19,29,37,53,59,61,67,83) are respectively (2,2,6,2,18,2,50,18,50,38,10) and (1,9,5,3,17,21,1,15,45,27,65). None hit the source's reject residues (3,1,1,9,27,23,25,35,0,56,15). Direct exact BigInt gcd returns3191. The hidden residue certificate excludes every smaller d at all k, not just a sampled range.

Reproduction:
```
from math import gcd
P=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97]
for d in range(1,56):
 for r in range(d):
  g=gcd(99*(1<<r)+23,(1<<d)-1)
  for p in P:
   while g%p==0: g//=p
  if g>1: print(d,r,g)
assert gcd(99*(1<<830)+23,99*(1<<885)+23)==3191
```

## Independent hidden factor packets inside every cylinder
A complementary all-height consequence of S292's valuation-pinning theorem: fix ANY surviving cylinder and reference exponent k0 in it, C=F(k0). There exist arbitrarily many later exponents k_i in this cylinder with F(k_i)=C u_i, gcd(u_i,C)=1, pairwise gcd(u_i,u_j)=1, and each u_i having any prescribed finite minimum number of distinct hidden primes.

Proof: first pin the valuations of each prime divisor of C exactly at its value in C using orders mod the next prime power. At stage i take all earlier quotient prime divisors q, none divides C or base2. Further impose k≡k0 mod ord_q(2), so F(k)≡C mod q and none of those primes can divide any candidate. The common k0 satisfies every congruence; their intersection is an infinite progression. Apply S292's hidden-factor refinement inside it, with those primes and the small-prime wheel excluded, treating the already pinned C factors as known; force the required number of new primes, and choose a later integer representative. Its quotient has no C primes or earlier quotient primes. Induct. This is effective finite search, not a density estimate or a statement that the quotients themselves are attainable tournament counts. The counts F(k_i) themselves remain actual constructions.

## Crosswalk
S289 offset gap compiler uses exact separations before claiming equality; S288 dyadic Farey intervals distinguish a shared clock from a physical pair; S282 central prime ownership makes pairwise disjoint prime support an exact resource. Kacynski's congruence-complete thin gate [proof](https://github.com/eliottcassidy2000/each-problem/commit/09dced5a5a7f23a453cf9be7d2b5b380dee6abc5) is complementary: full residue coverage does not control true absolute integers. Here a finite perfect sieve has both a sharp local coprimality radius and inexhaustible mutually disjoint hidden prime packets. Neither implies infinitely many prime terms, fills missing 7p targets, nor proves Chan–Pak.
