# Transfer 317 / 5,047 — boxeph S43: the absolute 79 cap fails; an infinite primitive family has exactly one exceptional far speed

Source: [S43 band audit](https://github.com/eliottcassidy2000/math/commit/9071432b353cc1a2dc6e34fa556aaa37eea859d3). [THM-755](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-755-capped-envelope-H-band.md) proves the sufficient bound v>r/(pi mu), with r the actual number of components of the 1/14-good set G'_P and mu its measure. The archived S43 substitution r<=14 and mu>=14249/252252 does not follow from [THM-663](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-663-covering-case-of-lrc14-closed.md): its bounded-spread arc count concerns a different cluster-gap event, and the latter constant concerns a coupled reformulation. THM-755 itself even lists an r=278 core. We now demonstrate an unbounded primitive band and exactly one failure of its spectral (H) inequality at every height in an explicit family. That family is nevertheless lonely; this is not a counterexample to LRC(14), nor a claim that the family satisfies any additional covering-saturation restriction.

## Definitions and primitive family

For a set P of speeds, G(P)={x in R/Z: ||p x|| >=1/14 for all p in P}. Null endpoints do not affect measures. For positive v define the grid projection Q_v f(x)=(1/v) sum_{j=0}^{v-1} f(x+j/v). If f=1_G, its mean is mu and Parseval gives disc_v=E[(Q_v f)^2]-mu². Thus (H) is E[(Q_v f)^2]/mu²<7.

Take B={1,...,11} and P_g={1} union gB for positive multiples g of 14. It is primitive. Let A=G(B) and a=|A|. Exact endpoint integration gives a=10931/194040 and 14 components. Since the spectator speed 1 requires x in [1/14,13/14], exactly 6g/7 whole g-cells survive, each a copy of A. Therefore

    r(P_g)=12g; mu(P_g)=(6/7)a=10931/226380 < 14249/252252.
    v*(P_g)=12g/(pi mu(P_g)), ~79.106 g, while max P_g=11g.

Both universal premises used in S43 are false for these primitive cores. In particular the actual per-core band extends past every absolute cutoff, rather than being bounded by 79. The r growth is genuine component splitting; no interval touches a cell edge because 0 in A is excluded.

## The unique exceptional speed

For any v>11g define d=gcd(v,g), h=v/d, g'=g/d. Then h>11g' and h>=12. The y={gx} phase on the v-grid runs over h distinct equally spaced y values, each d times. Ignoring the spectator gives pointwise

    0 <= Q_v(1_G(P_g))(x) <= Q_h(1_A)(gx).

Write R_h=E[(Q_h 1_A)^2]/a². Thus E[(Q_v 1_G)^2]/mu² <= (49/36) R_h. If R_h<36/7 then (H) follows. The 67 exact h=12..79 except13 checks give maximum R_h=5880479220/1553327893 (h=26) <36/7. For h>=80, the original elementary Fourier envelope disc_h<=14²/(3h²) gives R_h<=503846044/119486761<36/7. This uses THM-755's valid crude bound, rather than the invalid transfer of r.

The only remaining h=13 forces g'=1 from 13>11g', hence v=13g. For this speed the d=g repeats of each y are spaced 1/g on the x-circle. As 14|g, exactly 6g/7 repeats pass the spectator for each y, outside a null set. Hence Q_(13g)1_G=(6/7)Q_13 1_A(gx) exactly. The 13-grid count histogram (coordinate t={13y}) is as follows:

    count 0: 1884/2695; 1: 426/2695; 2: 1/14;
    3: 1/42; 4: 1/84; 5: 1/140; 6: 1/210;
    7: 1/294; 8: 1/392; 9: 1/504; 10: 1/630;
    11: 1/770; 12: 1/77.

Consequently R_13=145907019720/20193262609>7, and

    disc_(13g)/mu² = 125713757111/20193262609 > 6.

Hence v=13g is the *unique* failure among every integer v>11g, for every g divisible by14. It is an actual spectral failure, not merely a large sufficient cutoff. The new bad speed exceeds 79 already at g=14. Yet adding it to P_g leaves maximum loneliness exactly 1/12: use x=1/2+1/(12g), so gx=1/12 mod1, each of g,2g,...,11g,13g and 1 passes 1/12. The first eleven multiples imply the upper bound by the 12-point circle pigeonhole argument. Thus the spectral sufficient condition cannot be necessary for loneliness. It may still work on additional genuinely restricted families, which need their own proof.

## Exact finite replay

The script sweeps rational endpoints p x = integers +/-1/14. Each mapped interval [h a,h b] contributes floor(h(b-a)) uniformly to its projected count and one residual circular interval of fractional length. Integrating the square of the resulting integer-valued step function computes R_h exactly. The spectral tail removes all h>=80. Independent sweeps on five concrete g give 30 additional marked v checks. No floating point is used for verdicts (diagnostic ratios printed as decimals only).

```python
from fractions import Fraction as F
from math import lcm,gcd
def intervals(P):
 D=14*lcm(*P)
 pts=sorted({0,D}|{j*D//(14*p) for p in P for k in range(p) for j in [14*k+1,14*k+13]})
 out=[]
 for a,b in zip(pts,pts[1:]):
  if all(2*D<=14*p*(a+b)%(28*D) <=26*D for p in P):
   if out and out[-1][1]==F(a,D):out[-1]=(out[-1][0],F(b,D))
   else:out.append((F(a,D),F(b,D)))
 return out
def measure(I):return sum(b-a for a,b in I)
# correction: phase( p*(a+b)/(2D)) threshold >=1/14 so use 14p(a+b) mod 28D >=2D
for k in range(2,13):
 I=intervals(list(range(1,k+1)));mu=measure(I)
 print(k,len(I),mu,float(len(I)/mu)/3.14159/k)
B=intervals(list(range(1,12)))
print(B)
def projmom(I,h):
 # h-grid projection, coordinate t={h x}; each interval contributes integer floor length + cyclic remainder
 events={F(0):0,F(1):0};const=0
 for a,b in I:
  A,B=h*a,h*b
  v=B-A;n=v.numerator//v.denominator;const+=n
  R=v-n;s=A%1;t=s+R
  if t<=1:events[s]=events.get(s,0)+1;events[t]=events.get(t,0)-1
  else:events[s]=events.get(s,0)+1;events[F(1)]-=1;events[F(0)]+=1;events[t-1]=events.get(t-1,0)-1
 count=const;mom=F(0);mx=0
 pts=sorted(events)
 for a,b in zip(pts,pts[1:]):
  count+=events[a];mom+=(b-a)*F(count*count,h*h);mx=max(mx,count)
 return mom,mx
mu=measure(B)
vs=[(projmom(B,h)[0]/mu**2,h,projmom(B,h)[1]) for h in range(12,100)]
print('projection ratios',sorted(vs,reverse=True)[:10])
print('tail check',F(14*14,3*100**2)/mu**2)
from collections import defaultdict
def count_hist(I,h):
 events=defaultdict(int);events[0]=events[1]=0;const=0
 for a,b in I:
  A,B=h*a,h*b;n=floor(B-A);const+=n;R=B-A-n;s=A%1;t=s+R
  events[s]+=1
  if t<=1:events[t]-=1
  else:events[1]-=1;events[0]+=1;events[t-1]-=1
 cnt=const;hist=defaultdict(F);xs=sorted(events)
 for a,b in zip(xs,xs[1:]):
  cnt+=events[a];hist[cnt]+=b-a
 return dict(sorted(hist.items()))
from math import floor
print('hist13',count_hist(B,13))
print('R13',projmom(B,13)[0]/mu**2,'disc13 factor',projmom(B,13)[0]/mu**2-1)
print('max except13',max((projmom(B,h)[0]/mu**2,h) for h in range(12,80) if h!=13))
print('tail',1+F(196,3*80**2)/mu**2,'target',F(36,7))
print('P mass',F(6,7)*mu,'target mass',F(14249,252252))
for g in [14,28,42,70,140]:
 P=[1]+[g*j for j in range(1,12)];I=intervals(P)
 assert len(I)==12*g and measure(I)==F(6,7)*mu
 for v in [11*g+1,12*g,13*g,13*g+1,26*g,40*g]:
  R=projmom(I,v)[0]/measure(I)**2
  assert (R>=7)==(v==13*g)
 print(g,len(I),measure(I),projmom(I,13*g)[0]/measure(I)**2)
assert measure(B)==F(10931,194040) and len(B)==14
assert count_hist(B,13)=={0:F(1884,2695),1:F(426,2695),2:F(1,14),3:F(1,42),4:F(1,84),5:F(1,140),6:F(1,210),7:F(1,294),8:F(1,392),9:F(1,504),10:F(1,630),11:F(1,770),12:F(1,77)}
assert projmom(B,13)[0]/mu**2>7
assert max(projmom(B,h)[0]/mu**2 for h in range(12,80) if h!=13)<F(36,7)
assert 1+F(196,3*80**2)/mu**2<F(36,7)

```

## Cross-archive lenses and active repository routing

* [Gilbreath doubling-collar wheel flatness](https://github.com/eliottcassidy2000/math/blob/main/research/ramanujan-gilbreath-doubling-collar-exact-wheel-flatness.md): exact residue flatness needs divisibility, not just a large wheel. Here 14|g gives literal uniform spectator removal and preserves the resonant 13-grid.
* [Project04 native modular sum versus cleanup pairing](https://github.com/eliottcassidy2000/math/blob/main/research/project04-native-pair-modular-sums-and-cleanup-pairing.md): a scalar distance can preserve worst-case behavior but lose marked fibers. Here the full histogram identifies the specific 13-grid failure; the arc-envelope alone cannot.
* [GRH primitive contrast denominators](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/grh_primitive_integer_contrast_denominators_20261210.md): quotient by exact reduction fibers before using a scalar energy. Our h=v/gcd(v,g) quotient likewise retains the named reduced clock, not a GRH conclusion.
* [Cyclic observer Jordan loss](https://github.com/eliottcassidy2000/abstract-structures/blob/main/phase-to-spectral-compression/cyclic-quadratic-jordan-loss-two-read-repair.md): distinguish support collision from actual invariant recovery. In this family, a bad spectral observer does not imply a bad physical lonely witness.
* [79 guard/Rule30 echoes](https://github.com/eliottcassidy2000/numerology/blob/main/79/guard-cutoff-and-rule30-diamond-coefficient.md): the sharp fractional guard cutoff 79 versus actual integer cutoff 89 clarifies why an absolute finite envelope cannot be silently upgraded to a physical witness. S43's 78.9 comes from substituting unproved bounds; here it grows linearly.
* [Quotient means to cyclic duals](https://github.com/eliottcassidy2000/translations/blob/main/weil-quotient-means-to-dual-cyclic-subgroups.md): subgroup averaging projects onto literal annihilator modes, giving precisely the gcd quotient used above. Peer [all-order two-feedback witness tree](https://app.slack.com/archives/C0CR5PHT4LR/p1798193664689589) likewise reduces unbounded size to a finite named exceptional register, but with an actual termination theorem rather than assumed finiteness.

Next: classify which geometrically admissible cores evade the spectral test through such exact resonance, and separate actual covering restrictions from mass/arc estimates.
