# A000568: exact low two-adic shells

Archive [S46f](https://github.com/eliottcassidy2000/math/commit/21f842a3672497f6fdab2d5aa89b1da3e7f4c6b5) develops CRT enumeration. Rather than reconstruct every digit, the low dyadic shell of the Burnside sum can be read from few partitions.

Only odd cycle-length partitions λ=(l_1,...,l_c) contribute. Their term is 2^t/z_λ with t=(n−c)/2+Σ_{i<j}gcd(l_i,l_j), and z_λ=∏ l^{m_l}m_l!. The exact 2-adic valuation of a term is t−Σ v2(m_l!). Always Σ v2(m_l!)≤c−1.

**Odd n≥3.** The single n-cycle has valuation b=(n−1)/2 and normalized unit 1/n. For c≥3 odd, the excess above b is at least (c−1)^2/2−(c−1), which excludes c≥5 at the first three levels. At c=3 the factorial loss is at most1 (m≤3), so valuation≥b+1. In particular the unique minimum is the single cycle and v2(a(n))=(n−1)/2. For n≥5 the unique b+1 term is (1,1,n−2): if a repeated odd length is ≥3 then a gcd≥3 further raises its exponent, and if all three lengths distinct factorial valuation zero. For n=3 the exceptional (1,1,1) also has b+1 with normalized contribution 2/3. Therefore for every odd n≥3,
a(n)/2^b ≡ n^(-1)+2 mod 4.
At n≥5 the b+2 terms are exactly the distinct pairwise coprime three-part odd partitions. Hence modulo8 the same normalized value is
n^(-1)+2/(n−2)+4·Q_3(n) mod8,
where Q_3 counts those unordered triples. All odd denominators are interpreted in the 2-adic ring. This is an exact low-bit formula, not an approximation.

**Even n≥6.** Put b=n/2. A two-cycle partition has valuation b−1+gcd(a,n−a) minus 1 if the two equal odd lengths coincide. The minimum b is attained exactly when the two parts are distinct and coprime; there are φ(n)/2 such unordered pairs. Their odd reciprocal denominators have the same residue mod4: −1 if n divisible by4, +1 if n≡2 mod4. Distinct noncoprime pairs have gcd≥3, hence valuation≥b+2. Equal pairs have valuation n−2, at least b+2 for n≥8 where they are possible (n≡2 mod4); at n=6 they contribute at b+1. For c≥6, the bound c(c−2)/2−(c−1) excludes b and b+1. For c=4, excess starts at4; factorial loss ≤2 unless all four equal (then all length≥3 for n≥6, increasing gcd sum), so again excess≥2. Consequently
a(n)/2^b ≡ ε φ(n)/2 + 2·1[n=6] mod4,
where ε=−1 for n≡0 mod4 and +1 otherwise.
In particular v2 a(n)=b when φ(n)/2 is odd; v2 a(n)=b+1 when φ(n)/2≡2 mod4; otherwise it is ≥b+2. The n6 exception does not affect these parity classifications. n2,4 can be handled directly.

This is the opposite end of the [near-identity Burnside expansion](https://github.com/eliottcassidy2000/each-problem/commit/39a2af9c8ebd8ba3f7eca08857a9557116726c62). Compare [A002854 odd staircase](https://github.com/eliottcassidy2000/each-problem/commit/fa69917dcd6ba912dc77ef907f200427c3045a84) and its even minimum shell, which have different cycle admissibility. The present formula is for A000568 only. Higher even cancellation strata remain open.

Replay: 38 exact integer Burnside sums through n=40, compared with the applicable low-bit formula; all match.
