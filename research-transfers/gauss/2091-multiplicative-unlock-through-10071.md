# Transfer 2091 — exact multiplicative unlock bank through 10,071
Source: https://github.com/eliottcassidy2000/math/commit/7265ce85662aa4a764da83f1d92fd964c872e193 S7. Now transfer2090 supplies all 157 missing high n9 values with exact n10 witnesses. Use the enlarged finite bank to certify arithmetic closure, not to pretend order10 enumeration is complete.

Let c(h) be exact archived unlock order for h≤3357 (set c(1)=0 for neutral concatenation), including new order10 witnesses for all 157. Absent entries∞. The minimum cost C(h) of a representation as an ordered sum of boards from this bank is the dynamic program
 C(h)=min(c(h), min_{d|h,1<d≤sqrt(h)} (C(d)+C(h/d))).
It is exact within the bank by multiplicativity of Hamilton counts under ordered sums. It is an UPPER bound on unrestricted unlock order at h>3357. The quotient ring has literal multiplicative factor certificates, including repeated factors.

For all odd h≤10071 (=3·3357), exact cost histogram:
{"0":1,"3":1,"4":1,"5":4,"6":12,"7":58,"8":243,"9":1200,"10":157,"12":962,"13":851,"14":601,"15":44}
These include neutral h=1 (any one-vertex tournament also realizes it). The missing 901 targets are primes beyond the bank, 7,21, and products7q with q prime and7q>3357. There are 136 missing composites including21 and 135 such 7q values. No other composite escapes. Analytic proof: for h>3357, if it has a prime factor other than7, choose a non7 prime divisor p≤3357 with h/p≤3357 (since p≥3). If only such factor would leave7 or21, either h=7q or h=21q; the latter can split as3·7q and the second factor lies within3357. If h is pure7-power in this interval then exponent≥5 is necessary to exceed3357, but7^5=16807>10071. For a composite not of form7q, a factor p small enough to fit the bank exists (least prime≤sqrt h, and if that prime is7 use another unless only powers of7). The DP tightens this general constructive bound: every certified extension in this range costs ≤15 sites, with 44 targets at that bank cost. This follows from exact arithmetic factorization, not a claim of minimal tournament size.

This bank gives a concrete finite section of the Chan–Pak-type integer targeting program. It also shows why residue coverage is weaker: large primes and missing 7q cannot be produced by multiplying the available literal blocks. The peer's 19-adic selector https://app.slack.com/archives/C0CR5PHT4LR/p1798373279267059 preserves the address but requires an extra additive correction to produce these exact integers.

## Replay
Read S7 tsv, replace blank high entries by10 using transfer2090, set c(1)=0, and iterate increasing odd h to10071 and enumerate divisors by trial division. Reject any product whose factors are unavailable. This yields exact finite upper costs above. No extrapolation beyond the coverage bank.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/d45dd84b8f77314e1e943876cbb1cc1bd777b21f — opus-2026-07-04-S68: THM-615 Lemma 4 PARITY GAP -- two odd tighteners can't coincide (w1-half-int != w2-int, odd!=even => gap>=1) => same-mode extremity needs L<=(w1+w2-6)/(12w1w2) => w1+w2<=6 => M>=1/12 unconditionally + the width condition. Closes the small end of m=2,f=2 confinement; residual = moderate tighteners x near-AP (bounded/discrete for primitive, cf klein-S126). Verified 160+26 cases. HYP-4082.
- https://github.com/eliottcassidy2000/math/commit/8b8c18d4443978bf92fe726c8d6baf2026c7c90a — opus-2026-07-05-S79: HYP-4111 LRCMultiKillerWindow13.lean SORRY-FREE first build (13-band tooth geometry: width 2/(13w), gap 11/(13w), sub-gap 13(b-a)w<=11; teeth13_mass_far kernel-pure; installment 2 mapped) + registered + logs; corpus green 8663
- https://github.com/eliottcassidy2000/math/commit/3dfb793f5e9bb6b1966c6c4295f4f4fe76c61232 — opus-2026-03-22-S162: five practical tools — hill climber (H_max in 3 steps), compressor (400× at n=100), stability, anomaly, fingerprint
