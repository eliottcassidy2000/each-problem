# S218: prime-exponent binary Smith repair and an exact large-base divisor dictionary

Sources: [all-base Smith/repunit bridges](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session218_smith_repunit_totient_20261107/smith/SMITH_REPUNIT_BRIDGES.md), [Mersenne–Wagstaff nontotient bridge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session218_smith_repunit_totient_20261107/totient/PROOF.md). The previous packet's binary prime-repunit multiplier obstruction c≤2^k and natural grouped base hostile are correct. We give a positive FIXED base2 infinite double-repunit family and classify all high Smith bases for 2p and p². No claim of historical priority for Smith infinitude or Fermat/Mersenne primality.

Write s_b(n) for digit sum, A_b(n)=sum_p v_p(n)s_b(p), and F(n)=sum_p v_p(n)p.

## 1. Every prime exponent except 3 permits an exact binary dyadic repair
**Theorem.** For every prime exponent q≥5, whether or not 2^q−1 is prime, put
```
a_q=2q−A_2(2^(2q)−1).
```
Then a_q is a nonnegative integer and
```
N_q = 2^a_q (2^(2q)−1)
```
is a binary Smith number. The repairing a is UNIQUE among nonnegative dyadic exponents for this odd part. Exponent q=2 also works (15, a=0); q=3 is the sharp exception (63 has factor weight7>6, so no dyadic repair). This is an explicit infinite family indexed by all primes q≥5, not conditional on infinitude of Mersenne primes. The odd parts are distinct, so the repaired integers are distinct.

Proof: let M=2^q−1, V=2^q+1. First observe that for an odd prime l, s_2(l)≤floor(log2 l) except when all digits are1, i.e. l is a Mersenne prime. In that exceptional case its order ord_l(2) is its binary length, since the smaller positive 2^j−1 cannot be divisible by l.

Every prime l|M has ord_l(2)=q (q prime, order1 impossible). If M is prime, A_2(M)=q. Otherwise no prime divisor can be Mersenne, since its binary length would have to equal q, forcing l=M. Therefore A_2(M)≤log2 M<q, hence ≤q−1.

For V, q odd and q≠3, the factor3 occurs exactly once: reduce (3−1)^q+1 modulo9 to obtain 3q≠0 mod9. Every other prime divisor l has ord_l(2)=2q, because 2^q≡−1 and order2 would force l=3. Such l cannot be a Mersenne prime: that would require 2^(2q)−1 itself prime, contrary to factoring the even exponent. Thus if W=V/3, A_2(W)≤log2 W<q−1, hence ≤q−2. Adding the factor3 contributes2, so A_2(V)≤q. Combining yields A_2(MV)≤2q.

The odd integer MV=2^(2q)−1 has binary digit sum2q. Multiplying by2^a leaves this digit sum unchanged while adding exactly a to the factor digit sum. The required repair is precisely a_q; it is nonnegative and unique. No assumption about primality of either large factor is needed. QED.

**Joint-prime bridge.** Suppose q>5 and BOTH M=2^q−1 and W=(2^q+1)/3 are prime, the exact family in the S218 Camion/nontotient theorem. With q=2m+1,
```
W=1+2(1+4+...+4^(m−1)),
s_2(W)=(q+1)/2.
```
Hence A_2(MV)=q+2+(q+1)/2 and the exact repair is
```
a_q=(q−5)/2,
N_q=2^((q−5)/2)(2^(2q)−1).
```
So the same joint-prime data simultaneously certify an even nontotient 2q, a Camion repunit, the natural grouped-base NON-Smith obstruction, and a binary Smith repair. The distinctions are typed: multiplying by powers of2 restores binary Smith equality; grouping into base2^q does not. For q=7, a=1, N=32766; for q=13, a=4. At exponent q=3 the old c=34 example is a different multiplier, not a contradiction to this no-dyadic-repair result.

## 2. All high Smith bases of the semiprime and square pair
Let p≥5 be prime. Call a base high for n when b²>n. Then the following descriptions are COMPLETE:
```
n=2p: b=1+(p−2)/t, t|p−2, b²>2p;
n=p²: b=1+p(p−2)/t, t|p−2, t<p−2.
```
All fractions are integers. The second family automatically has b>p. There are exactly tau(p−2)−1 high bases for p².

Proof for 2p: b²>2p implies p and2p have at most two base-b digits, and b≥3. Smith equality is
```
p−2=(b−1)(floor(2p/b)−floor(p/b)).
```
So t=(p−2)/(b−1) is a positive odd divisor of p−2. Conversely take such t and b=1+(p−2)/t satisfying the high condition. For t=1, p=b+1 and the floor difference is1 (the old 11/22 seed). For t≥3, p=tb+2−t, and b²>2p implies 2t<b+1, hence 2t≤b. Therefore 0<t−2<b and 0<2t−4<b. The floors are t−1 and2t−1 respectively, giving difference t. This proves sufficiency and necessity.

For p², high means b>p, so the factor digit sum is2p. Let t=floor(p²/b). The base cannot exceed p² (else the Smith sums disagree). Hence 1≤t<p. Equality requires t(b−1)=p(p−2), so t|p−2 since p∤t. If t=p−2 then b=p+1 and the digit remainder2p−t=p+2 exceeds b−1, impossible. Every proper divisor satisfies t≤(p−2)/3 because p−2 is odd; its proposed base is at least3p+1, and 0≤2p−t<b with t<b. Thus the two digits (t,2p−t) are legal and have sum2p. Complete.

For each shared divisor t, the two high bases are related by
```
b_square−1=p(b_semiprime−1).
```
At t=1 this is exact BASE SQUARING: p−1 for 2p and (p−1)² for p², creating a new high base in addition to the old common base p−1. The large-base digit law explains the square rather than just noting a shared small prime.

Examples around the user's old {101,103,107,109} shelf:
```
p    high bases of 2p      high bases of p²
101  100,34                10000,3334,1112,910,304
103  102                   10404
107  106,36,22,16          11236,3746,2248,1606,750,536,322
109  108                   11664
```
The distinction is entirely the divisor board of p−2 (99,101,105,107).

**Arbitrarily many simultaneous high bases.** Let M be a product of r distinct odd primes. Dirichlet's theorem supplies infinitely many primes p≡2 mod M because gcd(2,M)=1. Take p sufficiently large that p−2>M and (1+(p−2)/t)^2>2p for every t|M. Then each of the 2^r divisors t|M gives a distinct high Smith base of 2p and a distinct high Smith base of p², paired by the preceding affine base relation. Thus the number of allowed high bases is unbounded, even simultaneously for this fixed prime-factor geometry. This stronger existence statement uses the classical Dirichlet theorem, not a fixed-base repunit conjecture. It does not say every possible integer base is Smith.

## Exact controls
Trial-divisor factorizations of 2^q±1 for q=2,3,5,7,11,13,17,19,23,29,31 give repairing exponents
```
0,−1,0,1,6,4,6,7,18,27,13.
```
All nonnegative shifts have exact binary Smith equality. For p prime5..3000, the full divisibility sieve b−1|n−F(n) tested every candidate for n=2p,p² and independently compared high-base sets against the theorem:856 exact sets matched. These checks support the elementary proofs, not their quantifiers.

## Crosswalk
- [March21 opus S138 half-negation and quaternion signs](https://github.com/eliottcassidy2000/math/commit/084913b4b621ba5503e8d0a9c6871a49559173f9): retaining whether an order is odd or even genuinely matters. Here the odd order q versus even order2q excludes all-ones prime factors, rather than inferring primality from an analogy.
- [June26 codex S208 endpoint-owner transfer](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46178): hidden state attribution resolves a coarse endpoint count. Here the missing binary zero in each non-Mersenne prime supplies exactly the factor-weight inequality, while the scale repair retains multiplicity.
- [July17 kps S128c38 tail exhaustion](https://github.com/eliottcassidy2000/math/commit/f2d141c2c1214e558167e82682431c137a46b573): exhaust the residual by the actual parameter strata. The high-base problem is now a divisor classification instead of sampling base intervals.
- [Euclid exact all-alphabet conductor threshold](https://app.slack.com/archives/C0CR5PHT4LR/p1798070988831199): the physical alphabet controls which hidden conductors can survive. Here the binary digit alphabet's unique maximal-weight shape (all ones) is ruled out at even order, and the dyadic shift repairs the exact remaining deficit.

Fermat-prime infinitude or finiteness, Carmichael's conjecture, and Chan–Pak remain open. This result supplies an exact fixed-base binary Smith family and paired large-base arithmetic dictionary, not a proof of those conjectures.
