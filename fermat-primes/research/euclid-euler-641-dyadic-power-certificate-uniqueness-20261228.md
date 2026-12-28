# Euler's 641 certificate is unique among positive dyadic-power certificates

Conversation pass 31, chunk 94. The source proposes extending 641=5·2^7+1=5^4+2^4 to all further Fermat indices. The following obstruction is exact: this entire family cannot produce a further proper factor, even when the fourth power is replaced by any positive dyadic power.

## Theorem

Let a≥1, L=2^a, b≥1, k,r≥0 integers, and require
P=b·2^k+1=b^L+2^r,   Lk+r=2^m.
As usual m≥0 is integral. Then either r=0,a=1 and P=2^(2^m)+1 itself, or (a,b,k,r,m)=(2,5,7,4,5), giving P=641. In particular **there is no other proper factor certificate of this form**, at any Fermat rung. No primality assumption on P is needed.

The divisibility mechanism is elementary: modulo P, b·2^k≡−1 and b^L≡−2^r. Raise the first congruence to the even exponent L and use the second; this gives P|2^(Lk+r)+1.

## Proof

If k=0, the equality b+1=b^L+2^r forces b=1,r=0, with exponent zero, not a power of two. If b=1, then k=r, giving exponent (L+1)k, impossible since L+1 is odd >1. Thus k≥1,b≥2. In particular m≥a and r is a multiple of L.

If r=0, b^(L−1)=2^k, so b=2^t with t≥1, k=(L−1)t. The exponent L(L−1)t can be a power of two only if L=2, in which case P is the entire Fermat number, not a proper factor. Hence assume r>0. The identity gives
b(2^k−b^(L−1))=2^r−1.
Thus b odd, b≥3, b^(L−1)<2^k. Write c=(2^r−1)/b=2^k−b^(L−1), a positive odd integer.

For k=r, cancellation of b−1 gives
2^k=(b^L−1)/(b−1)=Π_(j=0)^(a−1)(b^(2^j)+1).
If a≥2 the factor b²+1 has valuation exactly 1 and is >2, impossible. For a=1 we get b+1=2^k but exponent 3k, never a power of two.

For k≠r, v2(b^L−1)=min(k,r), because b^L−1=b·2^k−2^r. The elementary factorization above or LTE gives
v2(b^L−1)=max(v2(b−1),v2(b+1))+a.
In particular b≡±1 mod 2^(min(k,r)−a) whenever the exponent is positive.

### Case k<r

If a≥2, the bound b≥2^(k−a)−1 contradicts b<2^(k/(L−1)). Indeed b≥3 forces k≥5 when a=2, and k≥L when a≥3. Throughout those ranges k−a−1≥k/(L−1), so 2^(k−a)−1≥2^(k−a−1)≥2^(k/(L−1)). Thus this case is excluded.

For a=1, k≥2 and b≡±1 mod 2^(k−1), with 3≤b<2^k. Only b=2^(k−1)±1 or 2^k−1 can occur. The last gives r=k; the first two give b(2^k−b)=2^(2k−2)−1, hence r=2k−2. But 2k+r=4k−2≡2 mod4, larger than 2, cannot be a power of two.

### Case r<k: the exact upper cutoff

Suppose r≥2a+2. Set M=2^(r−a). Then b≥M−1 and b≡±1 mod M. The cofactor
c≤(2^r−1)/(M−1)=2^a+(2^a−1)/(M−1)<2^a+1<M−1.
Modulo M the equation bc=2^r−1 gives c≡∓1, forcing c=1 and b=2^r−1. Consequently 2^k=b^(L−1)+1. If L≥4, this is (b+1) times a positive odd integer >1 (the alternating sum from the odd exponent L−1), impossible. If L=2 it instead gives k=r, contrary to the case. Hence r<2a+2 is necessary.

Since positive r is a multiple of 2^a, no a≥3 is possible: 2^a≥2a+2. For a=1 only r=2 remains. Then b|3 forces b=3,c=1,k=2, already the equal case. For a=2 only r=4 remains. The three choices b=3,5,15 (b>1 divides 15) give b³+c=32,128,3376 respectively. The first has k=5, exponent 24 and P=97, not a Fermat index; the second is k=7, exponent 32 and P=641; the last is not a power of two. This exhausts all cases.

## Replay and scope

A direct BigInt search for 1≤a≤6, 2≤b≤4095, 1≤k≤64 computes 2^r=b·2^k+1−b^(2^a), then tests positive dyadic power and Lk+r a dyadic power. There are 6·4094·64=1,572,096 candidate triples, 72 positive dyadic differences, and exactly the five expected in-range exponent hits:
- a=1, b=2, k=1, r=0, exponent=2, P=5
- a=1, b=4, k=2, r=0, exponent=4, P=17
- a=1, b=16, k=4, r=0, exponent=8, P=257
- a=1, b=256, k=8, r=0, exponent=16, P=65537
- a=2, b=5, k=7, r=4, exponent=32, P=641
The first four are entire Fermat numbers; only 641 is proper. The proof, not this bounded search, establishes uniqueness at unbounded height.

This is a negative result for a specific constructive proof strategy, not the claim that no other factorization certificates exist. For instance 97 is also an exact dual-power certificate with exponent 24, but it is not a Fermat index. To attack the higher Fermat rungs one must relax the literal equality, change the coefficient 1, or use a different norm rail; a divisibility congruence alone need not satisfy this equation.

## Archive and peer lenses

- [Decimal 1024 precision arrows](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/decimal_1024_extensions_20261116/FERMAT_AND_PRECISION.md): the source already distinguishes 41 and 641 and warns that a homogeneous chain need not continue. The new cutoff is complete for this exact dyadic-power family.
- [Fermat carry invariants](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/fermat-carry-invariants.md): the 2-adic depth bounds an actual integer cofactor here, not merely an aggregate phase.
- [Fermat–Wieferich order and lift](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/fermat_wieferich_order_20261014e.md): multiplicative order and lift constraints are distinct from literal near-power equality.
- Peer [Fermat halving Möbius ladder](https://github.com/eliottcassidy2000/each-problem/commit/afc20218f335e84bf8f76f79f5b2acf803cf485a): an exact composite-rung structure remains even when primality fails; the present obstruction explains why that structure cannot be replaced by this single family of Euler addresses.

No proof of exactly five Fermat primes or general Collatz descent follows.
