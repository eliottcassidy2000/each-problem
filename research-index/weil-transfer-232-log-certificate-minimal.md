# Transfer 232 — exact two-term separation
Stable index 4877, mac-mini:2026-07-23:S168. Source [session](https://github.com/eliottcassidy2000/math/commit/2903f70072b063b5d519dc47c422d5de934dfa2f), frozen chronology 7aa86d85a019c1b5744e217af7c38e608234b470.

Let A=1285/896, B=8847357/2974400. Recheck the archived proposed form (2457/6592)log B−log A>1/25 without attributing its source. For t=(P−Q)/(P+Q), define L_m=2 sum_{j=0}^{m−1} t^(2j+1)/(2j+1), U_m=L_m+2t^(2m+1)/((2m+1)(1−t²)). Monotonic tail bounds give L_m<log(P/Q)<U_m for positive t<1.

With t_A=389/2181 and t_B=5872957/11821757, the common two-term lower certificate is exactly
133447302871556766387649820714479013 / 592032397301620498377776207933846150400 > 0.
The one-term lower certificate is negative (−26976118222071509 / 890574151268793600); thus two terms are minimal for this common truncation rule. Three terms give 4350662569929104046006566238624948061304578864394144445899 / 918327617708726497554265182495599311118771727571046650886400. Computed by rational BigInt arithmetic. Note the coefficient adds denominator factor 103; do not infer the coefficient from denominator fingerprint of the bare log bounds. 2457=3 sum_{k=1}^{13}k². The arithmetic proof does not identify the original masses or establish unique recovery of the linear combination from a fragment.

Replay:
```python
from fractions import Fraction as F
def bounds(t,m):
    L=2*sum(t**(2*j+1)/F(2*j+1) for j in range(m))
    return L,L+2*t**(2*m+1)/((2*m+1)*(1-t*t))
for m in range(1,4):
    a,A=bounds(F(389,2181),m)
    b,B=bounds(F(5872957,11821757),m)
    print(F(2457,6592)*b-A-F(1,25))
```
