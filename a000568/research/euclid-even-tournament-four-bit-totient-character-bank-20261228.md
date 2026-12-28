# Four normalized bits of the even tournament Burnside tape

Conversation pass 33, chunk 51. The earlier archive gives the first normalized even bit via Euler phi, and prior work discusses higher-bit sector corrections. Here we derive a short closed arithmetic formula modulo 16 for the FULL even count, rather than enumerating partitions. This is a finite residue computation, not an analytic EGF congruence or general Chan–Pak proof.

Let t_n=A000568(n), n even, n≥6, U_n=t_n/2^(n/2), C(n)=φ(n)/2. Set
Q_4(n)=Π_(p|n,p odd)(1−χ_4(p)), χ_4(p)=(-1/p).
Q_8(n)=Π_(p|n,p odd)(1−χ_(-2)(p)), χ_(-2)(p)=+1 on p≡1,3 mod8 and −1 otherwise.
Define S(n) by the following seven-row table, modulo16:

| n mod 16 | S(n) |
|---|---|
| 0 or 8 | (n+3)C(n) |
| 2 | 3C(n)−Q_4(n) |
| 4 | 7C(n)+4Q_8(n) |
| 6 | 11C(n)+Q_4(n) |
| 10 | 11C(n)−Q_4(n) |
| 12 | 7C(n)−4Q_8(n) |
| 14 | 3C(n)+Q_4(n) |

**Theorem.**
U_n ≡ S(n)+4·1_(3|n,n≥12)(n/3−1) C(n/3)+8 C(n−2)+2·1_(n=6)+8·1_(n=10) (mod16).
The n=4 base is U_4=1. In the term with indicator, C(n/3) is evaluated only when the indicator is true.

## 1. Complete four-bit shell elimination

For an odd-part partition of even n into k cycles (k necessarily even), the normalized term has valuation E=Σ gcd(ℓ_i,ℓ_j)−k/2−Σ v2(m_a!), where m_a are multiplicities. Odd denominators do not change this exponent. For k≥6, E≥k(k−2)/2−(k−1)≥7, hence invisible mod16.

For k=2, distinct odd a,b with gcd g contribute 2^(g−1)/(ab). Only g=1 and g=3 enter; the first is the coprime sum S(n). The second is 4/9 times the corresponding coprime sum at m=n/3 (even ≥4), and all denominators ab there have residue m−1 mod4, so its contribution is 4(m−1)C(m) mod16. Equal parts a=a=n/2 contribute 2^(a−2)/a², entering only at a=3 and a=5 (n=6,10), with residues 2 and 8.

For k=4 and n≥6 the gcd sum G≥6, even. The multiplicity discount is ≤2 unless all four parts equal or three equal. All four equal at n>4 gives G≥18. Three equal contributes discount1 (unless all four equal). If G>6 then G≥8, making E≥4 for at most two discount bits; thus no such term survives. At G=6 only ones can repeat. Exponent 3 occurs exactly for (1,1,1,n−3) or (1,1,a,b), with a,b distinct odd ≥3 and coprime. Each gives 8 modulo16. Their total number is C(n−2): it is all unordered coprime positive odd pairs summing to n−2, with (1,n−3) supplying the first type. Thus the whole four-cycle contribution is 8C(n−2).

## 2. Collapse the coprime two-cycle sum into two characters

Let S_raw(n)=Σ_(1≤a<n/2,gcd(a,n)=1) [a(n−a)]^(-1) modulo16. There are C(n) terms. Each summand depends only on a mod8 and n mod16; direct odd-residue inversion gives the displayed table after the following identities.

If n≡2 mod4, the summand has constant part 3 or 11 and signed term ±2χ_4(a), with signs as in the table. Since χ_4(n−a)=χ_4(a), the sum over pairs is half the sum over all units. Inclusion-exclusion over the odd part of n gives Σ_(1≤a<n,gcd(a,n)=1)χ_4(a)=Q_4(n): for n/d twice an odd number, the sum of χ_4 over odd residues in that interval is 1. Hence the signed piece ±Q_4.

If n≡4 mod8 the values are 7±4χ_(-2)(a) (plus when n≡4 mod16, minus at 12). The character is invariant under a↔n−a. For each odd divisor d, n/d is four times an odd number, so the odd character sum in the interval is 2. Inclusion-exclusion yields full sum 2Q_8(n), hence paired sum Q_8(n). This gives the signed piece ±4Q_8.

If 8|n, the summand is n−1 plus 8 times the indicator that a≡3,5 mod8. Each odd residue modulo8 occurs equally often among all units (CRT), and the paired mark is invariant under a↔n−a. Exactly C(n)/2 pairs have the extra8: contribution 4C(n).

This proves the table S_raw=S and the theorem.

## 3. Sharp boundary through the third valuation

Let v=v2(C(n)). Then for all even n≥6 with v≤2,
v2(U_n)=v.
If v≥3, then
U_n ≡ 8·(1_[v=3] + 1_[C(n−2) odd]) mod16.
Thus v2(U_n)=3 exactly when those two indicators are different; otherwise v2(U_n)≥4. In particular the first ordinary totient valuation failures occur at n=40 and 48 (extra cancellation); n=64 has v=4 but drops to v2(U_n)=3. These are finite consequences of the all-n congruence, not a conjecture extrapolated from the first several counts.

Proof of the boundary: the gcd-three term has valuation strictly greater than v, because C(n/3) either equals C(n)/3 or C(n)/2, so multiplying by 4 adds at least one valuation bit. If Q4 is nonzero every odd prime dividing n is 3 mod4. In that branch v=ω(n_odd)−1; Q4 has valuation v+1. If Q8 is nonzero for n≡4 mod8, every odd prime is 5 or7 mod8, so its contribution 4Q8 has valuation ≥3 and, if v≥3, must be divisible by16: one odd prime of those types alone would give v≤2. In all cases v≤2 is preserved by the character corrections (n=6,10 equal-part exceptions follow directly), while for v≥3 the character corrections vanish mod16. This yields the indicator law.

## 4. Verification and archive bridges

Exact reduction of Burnside terms from all 968921 even partitions into two or four odd parts for n=4,6,…,300 agrees with the formula. Higher shells are proved absent above. Examples:
| n | U_n mod16 | C(n) |
|---:|---:|---:|
|4|1|1|
|6|7|1|
|8|14|2|
|10|14|2|
|32|8|8|
|40|0|8|
|48|0|8|
|64|8|16|
|80|0|16|

- [Every even cycle-sector first two bits](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/euclid-a000568-every-even-cycle-sector-first-two-bits.md) supplies the prior normalized even-sector background. This computation treats the total four-bit residue rather than an individual sector.
- [Formal transcendence of the first even bit](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/shannon-a000568-even-bit-formal-transcendence-pascal-invariance.md) explains why even the first bit contains arithmetic not captured by a finite reset. The next bit bank includes two literal real characters and a shifted totient.
- [Burnside kernel and Gaussian field](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/sequence_gf_20261110/burnside/README.md) separates fixed-cycle sector arithmetic from the full generating series.
- Peer [real-versus-dyadic convergence split](https://github.com/eliottcassidy2000/each-problem/commit/951c8f4f61d3bcd639ffe837c0579ef5f85e64da): an exact residue at a finite bit is not an evaluation at real π; odd-entry shells and even-entry character banks have different normalization.

The shifted totient C(n−2) comes from the FOUR-cycle partition, not a numerical echo of Euler phi; omitting it gives the wrong prediction on 40 and 64. This is not a closed all-bit formula, a recursive tournament isomorphism construction, or proof of a Hamilton-path coverage conjecture.
