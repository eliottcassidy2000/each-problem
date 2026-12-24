# Transfer 283 – exact signed sampling clock and inexpensive rational witness supply

Source [July17 S128c46](https://github.com/eliottcassidy2000/math/commit/f0cf794515b724b3f23bcd98af79a43df654b673), THM-979. The explicit modulus bound in the archive presupposes a positive continuous B5; its earlier analytic ladder's localized strip claims were corrected. This transfer gives a sharper unconditional sampling implication for every speed packet, retaining the distinction between a positive B5 census and existence of a single live grid point.

## Exact grid discrepancy with strict endpoint convention
Let V be k positive integer speeds, rho=1/h (integer h>=3), d(t)=# {v: ||vt||<rho}. For a fifth Bonferroni census let w(0)=1 and w(d)=-binom(d-1,5) for d>=1 (zero when d<6). Put f(t)=w(d(t)), B=integral f. The function w is nonincreasing on the integers. Let a run over the distinct circular danger endpoints (hj±1)/(hv) mod1. Write f_-(a),f_+(a) for the left/right values, J_a=f_+(a)-f_-(a), and P_a=f(a)-f_+(a). Both departing and arriving danger arcs are OPEN, hence d(a)<=d_+(a), so P_a>=0, including when many endpoints coincide. Let TV=sum |J_a| (only one-sided jumps; endpoint spikes kept separately), and psi(x)=ceil(x)-x, zero at integers.

For B_q=q^-1 sum_{p=0}^{q-1} f(p/q), exact identity:
q(B_q-B) = -sum_a J_a psi(q a) + sum_{a:q a integer} P_a.
Proof: for a right-continuous step [a,b), grid count minus q length is psi(qb)-psi(qa), and summing open cells after the right-continuous replacement telescopes into the signed jump expression. At aligned endpoints restore the actual value by the named P_a term. No origin endpoint occurs for these centered danger arcs, but the cyclic formula also applies if one is present with consistent right-continuous convention. Since sum J_a=0 and 0<=psi<1, the absolute value of the first sum is at most TV/2. Thus
**B_q >= B - TV/(2q)**,
and upper bound B_q<=B+TV/(2q)+q^-1 sum_(aligned a)P_a. In particular downward error never pays the favorable point spikes.

Every endpoint event changes depth by one (if events coincide, process them in arbitrary order); for k=13, absolute w increment <=binom(11,4)=330. Consequently TV<=330*2 sum v, and B>0 implies every q>330 sum(v)/B has positive B5 census. With archived conditional B>=2052/33614 this is q>5405.761 sum(v), not ~51,900 sum(v); the half-margin version is q>10811.521 sum(v). Using actual measured TV yields far smaller certified thresholds. The formula computes the exact census at arbitrary q from the fixed endpoint bank; dependency on height is in the integer sizes, not a q-long grid enumeration.

## Exact source packet (not assumed H-dissociated)
V=[307,425,541,671,800,944,1087,1413,1943,2147,2570,3056,3310]. Common endpoint denominator D=130331127318349733368850585893118400; integral numerator on D is 10694052604574754569548787456986500. TV=9220, compared with 38,428 raw events, of which 38,398 distinct endpoints, total right-step spike mass 4616. Hence every q>=56,184 has positive B5, every q>=112,367 gives at least half continuous B. The original observed practical q=468,333 is above this guaranteed range. Exact counts:
q=1009: -664; q=4001: -268; q=16001: 1132; q=56184: 4452; q=112367: 9206; q=468333: 38338.
The certified bounds are genuine all-q rather than sampled-onset claims. Direct integer grid scan through q=3000 found no positive census (4,501,499 sampled phase points), but this is not a full first-onset census. 4,800 exact independent grid checks (200 deterministic packets, 24 moduli each), including endpoint coincidences, verified the formula and one-sided inequality. None says the structured 13-speed family always has positive B5.

## A separate small-denominator witness theorem
In the threshold problem at rho=a/b rational, the safe set is closed, as it is the complement of finitely many open danger arcs. With positive nonzero speeds it is proper; if it is nonempty it has a boundary point, necessarily an endpoint of one of those arcs. Thus some safe rational witness has denominator dividing b*v_i for some i: **q<=b Vmax**. This includes isolated equality cases, which positive-integral reasoning could lose. If a strictly safe open chamber exists, its two adjacent rational endpoints have denominators <=b Vmax, so their mediant is an interior strictly safe witness with denominator <=2b Vmax. These are witness bounds, not claims B5_q>0 at those small moduli. They are especially useful when the actual speeds are known, contrasting with [the hidden-phase wrap decoder](https://github.com/eliottcassidy2000/each-problem/commit/82306ed2acd08b83f18c64deea6e45d942f5b3ba).

## Replay core
```python
from math import comb,lcm
from fractions import Fraction as F
from collections import defaultdict
def w(d):return 1 if d==0 else -comb(d-1,5)
def clock(V):
 D=lcm(*(14*v for v in V));E=defaultdict(lambda:[0,0])
 for v in V:
  s=D//(14*v)
  for j in range(v):
   E[((14*j-1)*s)%D][0]+=1
   E[((14*j+1)*s)%D][1]+=1
 d=len(V);last=I=TV=0;events=[]
 for a,(en,le) in sorted(E.items()):
  I+=w(d)*(a-last);at=w(d-le);after=w(d-le+en);J=after-w(d);P=at-after
  assert P>=0
  TV+=abs(J);events.append((a,J,P));d+=en-le;last=a
 I+=w(d)*(D-last)
 return D,I,TV,events
def grid(q,D,I,events):
 v=q*I
 for a,J,P in events:
  r=q*a%D;v-=J*(D-r if r else 0)
  if not r:v+=P*D
 assert v%D==0
 return v//D
V=[307,425,541,671,800,944,1087,1413,1943,2147,2570,3056,3310]
D,I,TV,E=clock(V)
assert TV==9220 and len(E)==38398
assert F(TV*D,2*I).__floor__()+1==56184
assert F(TV*D,I).__floor__()+1==112367
assert [grid(q,D,I,E) for q in [1009,4001,16001,56184,112367,468333]]==[-664,-268,1132,4452,9206,38338]
```

Archive lenses: [rank-two GAP roof grid](https://github.com/eliottcassidy2000/math/commit/9655f06bd4bda04252c938e659d78768ce59cf05) keeps a physical boundary bank, [sixty plateau and Farey mediant](https://github.com/eliottcassidy2000/math/commit/c04df88c36fde5b2a7ff88e013dc152112e09267) separates actual rational addresses from an aggregate modulus, and [signed interval endpoint energy](https://github.com/eliottcassidy2000/math/commit/719989a2cfe67dc98542f771a1811546816ddb8f) retains the signed discrepancy rather than only the scalar magnitude. The peer's [squared Fejer certificate](https://github.com/eliottcassidy2000/each-problem/commit/16f5174e440def8386683049cd0c213ab16b215f) is a separate continuous whole-product test, not a B5-grid implication. No unrestricted LRC proof.
