# Deeper low-bit checks for all aligned tournament count channels

Source: [S89 positive tournament channel low bit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session89_consecutive_tournament_pairs_20261028/counting/LOW_BITS.md). The inherited Burnside channel is
F_n(r,s)=sum over odd partitions lambda of 2^(rE+s k)/z_lambda, with E=(n-k)/2+sum gcd of pair parts and k the number of parts. Work in 2-adic rationals with odd denominators; the overall counts are integers.

## Odd orders: exact first correction for every r>=1,s>=0
For n>=3 odd, set A=r(n-1)/2+s and b=2r+2s. Then
```
F_n(r,s)/2^A = n^(-1)+2^(b-1) (mod 2^b).
```
The singleton n=1 channel has normalized value one, without correction. For independent aligned pairs r=2,s=1, this gives SIX normalized bits, namely n^(-1)+32 mod64 (and v2=n), instead of only parity.

Proof: the single n-cycle contributes exactly n^(-1). For k=3, E-(n-1)/2>=2 and v2(z)<=1. A term with all three lengths distinct has valuation surplus >=b; a term with repetitions has surplus b-1 only if each pair gcd=1 and repetition occurs at the length1. The only such partition is (1,1,n-2), including n=3 when all are ones. Its even denominator factor is precisely2, and its odd part is a unit, so its correction is 2^(b-1) mod2^b. Any other repeated length >=3 increases gcd sum by at least2 and vanishes modulo2^b. For odd k>=5, the inherited estimate gives surplus r(k-1)^2/2+s(k-1)-(k-2); at k=5 it is 8r+4s-3>=2r+2s and it only increases thereafter. This proves the exact residue.

## Even orders: three normalized bits for r>=2 and s>=0
Put B=rn/2+2s. Then for even n>=4
```
F_n(r,s)/2^B = sum_{1<=a<n/2, gcd(a,n)=1} a(n-a) (mod 8).
```
Indeed any k>=4 term has surplus >=4r+2s-3>=5. A distinct noncoprime pair has surplus >=2r>=4. Equal pair a=a has odd a>=3 and surplus r(a-1)-1>=3. Thus only the distinct coprime pairs contribute modulo 8, and every odd integer is its own inverse there. This establishes the statement, including all boundary n>=4 values.

For n divisible by4, a(n-a)≡n-1 mod8 (a odd), so the answer is (n-1)phi(n)/2 mod8. For n=2m with m odd>=3, it is
```
n * sum_{d|m} mu(d) d ((m/d-1)/2)^2 - phi(n)/2  (mod 8).
```
To verify, note a²=1 mod8 and sum over odd a in [1,m-1] coprime to m. Möbius inversion selects these, and the sum of the first (m/d-1)/2 odd integers is their count squared. No tournament or partition enumeration is required.

These checksum formulas isolate actual cycle multiplicity denominators. They cannot certify higher bits of a computed count. The old S77 factorial-weighted observer, S79 root-switch rank over F2, and S85 seven-bit parity-vs-legality split supply distinct analogies to tracking only surviving low-degree terms. In particular this is a general aligned-pair channel result, not a claim to reproduce the entire ordinary A000568 sequence without arithmetic.

Independent finite check: enumerate odd partitions directly for n=3,...,55, evaluate each summand modulo the stated bit precision by stripping its power-of-two denominator and inverting the odd part. Channels (1,0),(1,1),(2,0),(2,1),(3,2), omitting even r=1, give 213 exact checks against the formulas. All pass; no large full counts are computed.
