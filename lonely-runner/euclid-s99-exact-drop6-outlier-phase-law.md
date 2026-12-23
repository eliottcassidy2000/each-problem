# S99 — exact all-height margin of the drop-six near-AP escape

Source [July 14 S99](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2233-from-mac-mini-2026-07-14-mac-mini-s99-correction-inte.md) correctly retracted earlier shadow uniformity via C={1..13 except6,182}. Its remaining empirical complete-tiling assertion was already disproved by the primitive min-one S98 extension. Here we retain the near-AP escape as a new exact infinite family.

Let P={1,2,3,4,5,7,8,9,10,11,12,13}, v=182m, m>=1, C=P union {v}. Put t0=4/23, A=2/23, and R the centered residue of 4v mod23 in [-11,11]. Then
M(C)=
* A if |R|>=2;
* (2v+12)/(23(v+12)) if R=-1;
* (2v+11R)/(23(v+11)) if R=0 or 1.

In terms of m the defect occurs exactly at classes 3,0,20 mod23, respectively. All other classes preserve the core maximum. This is an exact phase law, not a limiting average. The minimum over m is at m=3, M=8/93 (i.e. 48/558), strictly >1/12.

**Proof.** The half-circle P-safe set at threshold 1/12 is exactly [25/144,23/132]. Reproducible interval certificate: start [0,1/2], intersect for each w with intervals [(12a+1)/(12w),(12a+11)/(12w)], a=0,...,w-1. After w=10 the six intervals are [1/12,11/120], [13/84,11/60], [13/48,23/84], [13/36,35/96], [25/60,35/84], [49/108,11/24]. After w=11 these become [1/12,11/132],[13/84,23/132],[25/60,35/84]. After w=12 they become [13/84,23/144],[25/144,23/132]. After 13 only the claimed interval survives. On it the core margin is precisely min(12t-2,2-11t), as every other speed's fractional distance is >= these two binding functions (direct endpoints on the two linear subintervals divided at t0; if a speed crosses a half integer its distance is concave, so endpoint comparison suffices; no speed crosses an integer because the full interval is safe). It has unique peak A at t0 and slopes 12 and -11.

If |R|>=2 then t0 already works. Otherwise v t0 has centered offset s=R/23. First safe hit to the right balances vΔ+s=A-11Δ, yielding margin (vA+11s)/(v+11). First hit to the left gives (vA-12s)/(v+12). Later hits cannot increase the core margin; before each first hit the outlier is limiting. Taking the larger yields the displayed formula. For v>=364 both nearest-hit candidate margins relevant to the larger choice are >=vA/(v+12)>1/12, so they are inside the only possible core chamber. At m=1, R=-8 and t0 works. Comparing the three exceptional residue classes, the negative case begins m=3, positive m=20, zero m=23; each margin is increasing in v. Direct substitution proves the stated global minimum.

No first shadow from smaller bases: P contains a multiple w<=13 of every k<=13. At d=1/14 each such shadow forces Δ>=1/(14w); the outlier v, regardless of its residue, requires Δ<=13/(14v), thus v<=13w<=169 for any first rightward nonwrapping certificate. Reflection gives the same leftward exclusion. v>=182 is beyond the cutoff. All C are primitive and covering up to k14 since 14|v. This recovers the original escape and makes its complete phase variation exact.

13,000 exact checks m=1..1000: if |R|>=2 set t=4/23; else use t=(4(v+11)+2-R)/(23(v+11)) for R=0,1, or t=(4(v+12)-2-R)/(23(v+12)) for R=-1; test every clock by cross multiplication. No enumeration of unbounded outliers needed for proof.

Crosswalks: old two-peak Farey peel (S306), first-hit Collatz signed table mark, and the named 23-phase modular multiplication chart: the crest is a real observer whose local defect encodes a three-residue pattern. Peer S219's uniqueness of marked factorization is a useful contrast: a margin alone does not determine the actual clock phase. The 23 periodic phase is an exact arithmetic layer, not an identification with an unrelated appearance of 23. Remaining LRC14 reduction open.