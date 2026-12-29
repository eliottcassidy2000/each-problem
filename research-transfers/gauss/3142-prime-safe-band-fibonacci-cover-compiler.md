# Transfer 3142 — exact finite unit-orbit danger bank, radius one and two

Source [mac-mini S79](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L32653-L32682). The source reframes LRC as unit-dilation search. The number of distinct binding times is not the number of binding runners, and even a complete finite orbit count cannot alone show positivity somewhere. Here is a direct compiler in the first two prime bands.

Let n runners including observer, s=n-1 nonzero speeds, prime p>n, and suppose p divides none of the speeds. Work in antipodal quotient G=F_p^*/{+/-1}, size g=(p-1)/2. Define A as the distinct classes of inverse speeds. The bad time classes at threshold 1/n are exactly union_{i=1}^b i A where b=floor((p-1)/n). This follows by multiplying a speed to one of the forbidden positive/negative residues 1,...,b. Thus the actual number of unit witness numerators is twice the complement size. If a speed is divisible by p every numerator fails instead, and this case must be tested before inversion.

Radius one (n<p<2n): no witness iff all antipodal classes appear. Equivalently X^g-1 divides product_{v in S}(X-v²) over F_p. For p=2n-1 prime this forces all squared speeds distinct and equal to all nonzero squares; Newton identities give sum_v v^(2j)=0 mod p for j=1,...,n-2, and product_v v²=(-1)^n. Conversely these full polynomial conditions recover the covering bank, not merely a count.

Radius two (2n<p<3n): bad classes=A union 2A; witness count equals 2[g-2|A|+|A cap 2A|]. The complement H=G minus A is free of adjacent vertices on each doubling cycle iff every class is covered (no witness). All doubling cycles have length l=ord_{G}(2); number cycles g/l. This is literally the cyclic Zeckendorf/Fibonacci independence family, not an approximate equidistribution argument. For l>=2 the generating polynomial of independent sets of a cycle is sum_{h=0}^{floor(l/2)} [l/(l-h)] binom(l-h,h) z^h (including the empty set). Thus exact number of distinct inverse-class sets of size k with no witness is
    [z^(g-k)] I(C_l,z)^(g/l).
For l=1 the loop excludes an occupied hole, polynomial1. For labeled banks of s nonzero residues the corresponding count is sum_k (#class sets) * 2^s k! S(s,k), where S(s,k) is a Stirling number of the second kind: distribute s labeled speeds surjectively among the k used classes, then choose signs. This arithmetic counts residues, not actual distinct integer speed sets bounded by height.

At n=14 radius-two primes 29,31,37,41 have doubling cycle lengths 14,5,18,10 and component counts 1,3,1,2. The exact no-witness class-set counts (size k up to13) are:
 p29 k7..13: 2,49,196,294,210,77,14.
 p31 k9..13: 125,375,450,275,90.
 p37 k9..13: 2,81,540,1386,1782.
 p41 k10..13: 4,100,825,2640.
All verified by enumerating 2^14+2^15+2^18+2^20 possible subset masks, testing absence of consecutive holes. The product of cycle independence polynomials reproduces every count exactly. This primes-only condition can be fed into a CRT solver, but it is necessary for no witness only at the tested modulus, not for all rational times, and it does not settle any general LRC case.

This is the precise radius-two bridge to the peer's golden observer: the same no-adjacent-one grammar selects forbidden residue holes, while the arithmetic orbit and marked speed bank remain indispensable.