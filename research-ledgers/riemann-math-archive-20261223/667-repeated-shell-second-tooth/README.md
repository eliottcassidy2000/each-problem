# Transfer 667 — repeated prime-19 owners: the literal second-tooth gate

Source [boxeph S127](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L1998) records the original antipodal-spread formalization. I read the [actual LRCMod19Spread.lean](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCMod19Spread.lean); its middle-band and ZMod inverse arguments establish the folded residue constraint. This session extends its mathematical consequence rather than claiming a further Lean kernel check: the present executor has no Lean/Lake toolchain. The new statements have direct proofs and exact rational replay.

We complement [666's unique-owner first-exit](https://github.com/eliottcassidy2000/each-problem/commit/6ab4abfb7bf0109a48025645237ee3f4fb2c71ac) and [Gauss 2046's exact repeated-shell no-return histogram](https://github.com/eliottcassidy2000/each-problem/commit/7b8b9991ce0f0ef4f0debdfebe2071a34b75e584). Here the first connected component is solved even AFTER a secondary tooth appears, when there are two owners, and uniformly capped with up to four owners. This prices the physical shell before the first exterior contact.

## 1. Exact two-owner return formula, either direction

Let h=3/38, choose a unit clock t0=a/19, and suppose the folded class of ±1 at t0 has exactly two owners v,H with 0<v<H. Orient the displacement to either side and let s,t in {+1,−1} denote their signed phases in that direction. Thus local phases modulo integers are s/19+v delta and t/19+H delta, delta>=0. Put z=38v delta, R=H/v>1, A=3−2s, B=3−2t (each 1 or5).

Their initial bad teeth cover [0,A] and [0,B/R] in z. The slower owner's first return starts at A+32. For any k>=1, the faster owner's kth positive tooth is the closed interval
    [(38k−3−2t)/R, (38k+3−2t)/R].
Let G be the first endpoint of the connected bad component containing z=0, equivalently the infimum of the first open strictly-good interval of this two-owner subsystem.

If B/R>=A, then G=B/R: the slower return is much later (A+32) and the faster next tooth is separated by 32/R>0.

Otherwise B/R<A. If there is a k>=1 with
    38k−3−2t <= A R < 38k+3−2t,
then G=(38k+3−2t)/R; else G=A. Indeed after A the faster owner's tooth is the only possible extension. Its right end is <= A+6/R < A+32, so the slower owner cannot return before a real gap occurs. The upper endpoint in the membership condition is STRICT because ending exactly at A leaves an immediate gap. The lower endpoint is CLOSED because touching intervals still have a connected closed union. The formula is thus all-height, including wraparound; it needs at most one positive tooth, not an unbounded interval-union iteration.

Every outsider w (for the moment assume no speed divisible19) has oriented residue r in {2,...,17}. Its first bad entry in z is
    E_w=(35−2r)v/w.
If no outsider satisfies E_w<=G, the full board has a strict-good open interval immediately after G. Necessarily, for M<=h, some actual exterior contact occurs by G in EACH direction. This is a necessary first-contact test only, not sufficient for global covering.

All quantities in this statement can be compared by integer products. For example set y=A H+2t v and k=floor((y+3v)/(38v)); the test for an extension is k>=1 and -3v<=y−38kv<3v, and the exact G numerator/denominator uses v(38k+3−2t)/H. This is a direct next target for a Lean proof continued from the source's exact modular arithmetic core.

## 2. Top-double-shell obstruction with ratio windows

Assume the two owners v,H are the TOP TWO physical speeds, so every outsider is strictly smaller than v; put W=max outsider. Choose the direction making the slower owner's sign positive (s=1). Every exterior first entry is >=v/W>1. Therefore G>1 is necessary. The formula above gives:

**Same sign (t=+1).** Necessarily for some k>=1,
    38k−5 <= H/v < 38k+1,  AND  H/W <=38k+1.
Hence H/v>=33, and W/v>=(H/v)/(38k+1)>=(38k−5)/(38k+1)>=11/13. For instance at H/v=39 the first tooth ends exactly at the slow exit, so the interval cannot be closed by the exterior. Arbitrarily large ratios do not bypass the signed window.

**Opposite sign (t=−1).** Either H/v<5 and H/W<=5 (the fast initial tooth covers up to 5/R), or for some k>=1,
    38k−1 <= H/v < 38k+5,  AND  H/W<=38k+5.
The latter forces H/v>=37 and W/v>=37/43. At H/v=5 the two initial exits coincide and leave a gap, so 5 is excluded. The same applies at the right boundary of each later window.

Thus independently of the signs, **the entire top-double ratio interval [5,33) is forbidden** when M<=3/38, no 19-multiple, and the top two speeds form a folded shell of precisely two owners. The same-sign case forbids all ratios below33. In the high-ratio window branch the third speed must be almost as high as the second, not just an arbitrary further shell name. Equation E_w<=G supplies an additional signed-residue requirement; these unsigned W bounds merely discard its sign. Test both directions for the full necessary condition.

Concrete examples (v,H,external W): (20,780,18), same sign, R=39 exactly, gives G=1 while E>=10/9, hence strict witness. (20,685,17), same sign, G=156/137<20/17 gives another. (108,3680,107) gives G=1053/920>108/107, so this coarse right-cap test does not exclude it. These are tests on the stated shell/outsider budget, not assertions that any of the examples are full low-maximin boards.

The full two-direction formula was independently checked by merging all literal interval endpoints up to z=12 on all v<=80,H<=800 with both speeds in the same nonzero mod-19 folded class: 12,084 exact rational comparisons, 3,002 each direction/same-sign and 3,040 each direction/opposite-sign. The replay is below.

## 3. Up to four repeated owners: uniform finite first-component cap AFTER returns

For twelve speeds with no 19-multiple and M<=3/38, spread forces nine nonempty folded classes, so a shell contains at most four owners. Let v be its slowest, count k<=3 faster ones with relative speeds R_i>1. Orient so that the slow sign is positive if desired (A=1); for either sign its first tooth ends at A=1 or5 and no slow bad tooth returns before A+32.

For any interval of length L in z, a fast owner's covered measure is bounded by
    U_i(L) = [6 j + min(6,R_i L−38j)]/R_i, j=floor(R_i L/38).
This is the exact maximum interval-tooth overlap over arbitrary phase (subtract complete periods, then intersect the remaining arc). For 6<L<22 it satisfies U_i(L)<=6 uniformly in R_i>=1: when j=0 this is immediate; when j>=1, the fraction is maximized at R_i L=38j+6 and bounded by 12L/44=3L/11<6. Thus for L just above 6k (k<=3), the faster union cannot cover the interval (A,A+L). The slow tooth is absent there since L<32. Taking L down to 6k proves its initial connected bad component ends at G<=A+6k, regardless of any secondary returns.

A second estimate retains actual faster speeds: U_i(L)<= (3/19)L + (96/19)/R_i, since the centered period discrepancy is bounded by circle-tooth length times its complementary proportion. Therefore
    G <= A + min(6k, 96/(19−3k)*sum_i (1/R_i)).
For the second bound use intervals slightly longer than its displayed quantity if it is less than 6k; otherwise the first bound already wins. If k=0 the formula gives G=A. This proof avoids any independence premise and makes the cutoff valid BEFORE the slowest return, not merely a mean coverage statement.

Combining this with the exact exterior entry lower bound E>=v/W gives for M<=3/38
    W >= v / [ A + min(6k,96/(19−3k)*sum_i v/H_i) ].
For an exterior speed w at its signed residue r, the sharper demand is E_w<=the displayed upper bound. Thus even a repeated shell with secondary returns has a finite first-component cap and a height-dependent exterior-owner constraint. It does not settle the cases in which another 19-multiple is present, nor guarantee all later intervals are covered.

## 4. Archive and peer bridge

- [KPS S20ch creative metagraph metrics](https://github.com/eliottcassidy2000/math/commit/987e006cff0165dd193b4fab2ebfe5bea1f9d183) distinguishes a connected level interval from a scalar H value; here the component endpoint is the relevant observable, not total shell mass.
- [Opus S18 Mersenne parity audit](https://github.com/eliottcassidy2000/math/commit/37872ce68d96315c4a48458902d9b3c7115de86e) warns that a paired-cluster rule fails at terminal boundaries. Our inequality windows explicitly keep the touching left endpoint but exclude the right endpoint where a genuine gap begins.
- [Death-star composed realization](https://github.com/eliottcassidy2000/math/commit/83f3e47b7e30ca193b98fb8277e730b0fe8bb516) already has an exact 1-Lipschitz Lean core for slow and fast legs. The new integer-scaled shell endpoint formula is a possible concrete consumer, not a claim that this Lean integration has run.
- [Gauss's repeated-shell histogram](https://github.com/eliottcassidy2000/each-problem/commit/7b8b9991ce0f0ef4f0debdfebe2071a34b75e584) gives the complete no-return depth read when H/m<33/5 in both directions. We remove that restriction for the two-owner INITIAL COMPONENT and give a quantitative cap for larger shells, retaining the exact secondary return window. The two questions (full depth histogram and first exit) are distinct.

The H96 full primitive search at h=3/38 from 666 has not produced its terminal footer yet; no completion claimed on the basis of its partial AP row.

Manifest index4231; source boxeph:2026-07-19:S127; transfer667/5047. No unrestricted gap exclusion, no LRC proof and no new Lean kernel-check claim.

## Exact endpoint replay
```python
from fractions import Fraction as F
from math import floor
from collections import Counter
# scaled coordinate z=38 v delta, choose signs of both starting phases.
def gap(v,H,s,t):
 R=F(H,v);a=3-2*s;b=3-2*t
 if F(b,1)/R>=a:return F(b)/R
 y=a*R+2*t;k=floor((y+3)/38)
 if k>=1 and -3<=y-38*k<3:return F(38*k+3-2*t)/R
 return F(a)
def gap_replay(v,H,s,t):
 # Exact intervals on z in [0,12], union of both centered tooth combs.
 # Only initial connected component needed; stop after gap.
 R=F(H,v);I=[]
 for rho,sg in [(F(1),s),(R,t)]:
  for k in range(0,int((12*rho+2*sg+3)/38)+2):
   a=max(F(0),F(38*k-3-2*sg)/rho);b=min(F(12),F(38*k+3-2*sg)/rho)
   if a<=b:I.append((a,b))
 I.sort();e=F(0)
 for a,b in I:
  if a>e:break
  e=max(e,b)
 return e
n=0;cnt=Counter()
for v in range(1,81):
 if v%19==0:continue
 for H in range(v+1,801):
  if H%19 not in (v%19,-v%19):continue
  t=1 if H%19==v%19 else -1
  for s in (1,-1):
   res=gap(v,H,s,s*t);rep=gap_replay(v,H,s,s*t)
   assert res==rep,(v,H,s,t,res,rep)
   n+=1;cnt[(t,s)]+=1
  R=F(H,v);g=gap(v,H,1,t)
  if 5<=R<33:assert g==1
print('exact shell gap replays',n,cnt)
# sample rational witness
for A in [(20,780,18),(108,3680,107),(20,685,17),(21,97,20),(21,100,20)]:
 v,H,W=A
 if H%19 not in (v%19,-v%19):continue
 a=pow(v,-1,19);s=1;t=1 if H%19==v%19 else -1
 print(A,'t0',a,'sign',t,'gap',gap(v,H,s,t),'outer cap',F(v,W))
```
