# Transfer 813 — corrected A000568 and twisted count with first non-involutory correction

Source opus:2026-03-16:S90dh, [archive](https://github.com/eliottcassidy2000/math/commit/c815f63b390aa5cbcf3a17f91d082c9e7640d3c0). Its title says verified to n=8, but the captured output explicitly fails every check n=2..8 (e.g. 34 instead of 12 at n=5). It counts unsigned graphs because even permutation cycles are not forbidden. Correcting those types gives the standard Burnside tournament count; the self-converse correction below also answers the unfinished twisted sum.

For partition λ=(l_i) of n let z_λ=∏_a a^(m_a)m_a! and c(λ)=Σ floor(l_i/2)+Σ_(i<j)gcd(l_i,l_j), the number of unordered-pair orbits of a permutation of this type. Then the exact ordinary tournament-class count is
  T(n)=Σ_(λ all parts odd) 2^c(λ)/z_λ.
Any even vertex cycle has an antipodal pair swapped by a power, so cannot fix a tournament. Conversely all odd cycles give no such pair reversals; each unordered-pair orbit can be oriented independently and consistently. The displayed c follows by distances within each cycle and gcd between two cycles.

For a permutation followed by converse, a fixed unordered-pair orbit of length j must have its endpoint swap sign equal to (−1)^j. An odd cycle of length>1 is impossible because its consecutive pair orbit has odd length and no endpoint swap; an even cycle must have length 2 mod4, because its antipodal pair comes back swapped after l/2 steps. Two fixed vertices are impossible because their mutual pair is fixed without swap. Conversely if all cycles are of length 2 mod4 except at most one singleton, within-cycle distances other than antipodal give even orbit length and no endpoint swap, antipodal orbits give the required odd length and swap, and between-cycle pair orbits have even length. Thus the self-converse count is
  S(n)=Σ_(λ parts 2 mod4, and one singleton iff n odd) 2^c(λ)/z_λ.
This is the twisted Burnside sum divided by n!, not the average of the ordinary and twisted sums. The latter would count orbits after also quotienting by converse. Twisted Burnside follows by counting pairs (T,σ) with σ(T^op)=T: every self-converse class contributes n! because it has n!/|Aut| representatives and |Aut| reversing permutations per representative.

## First correction beyond anti-involutions

Write n=2m+ε, ε=0 or1, m→∞. Exact leading anti-involution term is S0=2^(m²+εm)/(2^m m!). The first noninvolutory type consists of one cycle of length 6, m−3 cycles of length 2, plus the required singleton. Its pair-orbit deficit relative to the baseline is 4m−6+2ε=2n−6; the ratio of conjugacy-class weights is (4/3)m(m−1)(m−2). In fact
 S(n)/S0 = 1 + (4/3)m(m−1)(m−2) 2^(−2n+6) + O(m^6 2^(−5m)).

Proof of remainder. Write even parts 2a_i, with a_i odd and sum m. Let r be their number, t=m−r (even), and s be the number of a_i>1, so s<=t/2. There are q=r−s ones. The pair-orbit count is c=m+2Σ gcd(a_i,a_j)+εr. Bounding gcd by half the sum for the nonunit pairs and counting the unit pairs exactly gives 2Σgcd<=r(r−1)+(s−1)t. Hence the deficit is at least t(2m−t−s+ε). For t<=m/2 this is at least 5mt/4. For arbitrary t, the less sharp bound 2Σgcd<=(r−1)m gives deficit >=mt. Relative conjugacy weights are <=2^t m^(t+s): divide the baseline 2^m m! by the new centralizer, retaining at least the unit-length-part factorial q!. The number of types at fixed t is bounded by 2^t (partition the increments a_i−1). For 4<=t<=m/2 sum the resulting geometric bound (4m^(3/2) 2^(−5m/4))^t=O(m^6 2^(−5m)); for t>m/2, even 2^(2m)m! times 2^(−m²/2) is negligible. The only type at t=2 is the stated length-six correction. This gives a sharp relative tail, rather than just the dominant exponential rate. The source's ordinary count correction is distinct from the earlier [small automorphism expansion](https://github.com/eliottcassidy2000/each-problem/commit/88ae5119ba0f1f26321d537ab1cec1d92b05acf9).

## Exact replay

Using integer centralizer-weight sums over admissible partitions and dividing by n! gives (T,S):
n=0..8: (1,1),(1,1),(1,1),(2,2),(4,2),(12,8),(56,12),(456,88),(6880,176).
n=9..16: (191536,2752),(9733056,8784),(903753248,279968),(154108311168,1492288),(48542114686912,95458560),(28401423719122304,872687552),(31021002160355166848,111698291584),(63530415842308265100288,1787154671104).
n=40: T=7793841145798991288339541567431082530560199377689930717403316856994498241370267414973048275931891882666312041777200765060752406653234738641596384861093820021561209315748075967788164841472;
S=1012217252893095929577357930285100454662421401666536620490945277670712417326282217761312381861888.
In every case both sums were exactly integral. This corrects the archived wrong 40th-term computation; no runtime benchmark claim.

Three historical lenses:
- [Signed rotation](https://github.com/eliottcassidy2000/math/commit/084913b4b621ba5503e8d0a9c6871a49559173f9) makes endpoint swaps a separate register.
- [Dynkin cycle ledger](https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3) motivates partition-resolved enumeration instead of a scalar fit.
- [Self-converse edit radius](https://github.com/eliottcassidy2000/each-problem/commit/aa5e8b59f884cb96972aba6cea04b1bf210f8ac3) uses the actual anti-involution; this one counts all reversing permutations and therefore has a length-six correction.
The peer's [high Walsh grade component formula](https://app.slack.com/archives/C0CR5PHT4LR/p1798220022555519) likewise needs signed stabilizers, though its underlying graph types and multiplicities are different. No assertion that asymptotic series removes the exact calculation or solves a global Hamilton problem.
