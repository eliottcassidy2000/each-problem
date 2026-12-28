# Transfer 2431 — physical grid marginal envelope without a height mesh

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L51092 (mac-mini S21c), the wide scalar-cap target. Use transfer 2430 to turn exact conditional *individual* marginals into a direct cap before any joint-decorrelation computation.

For E=dB union {w_i}, write each reduced w_i/d=a_i/q_i. With u={dx} uniform and v=floor(dx) uniform mod d, marginal label i is the uniform q_i-grid shifted by a_i u/q_i. Given u, the actual joint coupling may be correlated; apply the marginal matching envelope α*(u) to the missing mask of B. Then p0(E)<=int_0^1 α*(u)du. The base mask changes only at j/(7b), b in B positive. Each shifted marginal changes only when a_i u=q_i j/7−v' (v' integer), so all its boundaries lie on j/(7a_i); if 7|q_i the marginal is uniform and does not need any boundaries. Thus the whole envelope is an exact rational step function on a finite slow grid, depending on reduced numerators a_i and base speeds, not the dilation height d or the full joint phase-bank size. Each cell requires at most 2^6−1 sorted capacity tests, with at most six truncation choices per subset. This is an upper certificate; it may fail to capture important joint dependence, but remains valid regardless.

Concrete physical example E=14{0,1,2,3,4,5} union {2,7}, so denominators7 and2, numerators1 and1. On the 70 slow physical cells the integrated matching envelope is 11/105, versus 887/5880 for the singleton-only union bound (both set to zero when t>2). Actual cover is 503/5880. The crude unconditional sector upper bound from 2427 is ceil(7/7)/7+ceil(2/7)/2=9/14, too large to clear cap8, while the slow marginal envelope proves it even without CRT independence. This works on the named physical masks, not a generic upper bound for any six-site base with the same denominators.

Exact replay:
```python
from fractions import Fraction as F
B=range(6); d=14; W=(2,7); L=420
xs=sorted({j*L//(7*b) for b in range(1,6) for j in range(7*b+1)})
cap=union=p0=F(0)
for l,h in zip(xs,xs[1:]):
 u=F(l+h,2*L); S={int(7*((b*u)%1)) for b in B}; T=set(range(7))-S
 if len(T)>2: continue
 P=[]
 for w in W:
  counts=[0]*7
  for v in range(d): counts[int(7*((w*(u+v)/d)%1))]+=1
  P.append([F(n,d) for n in counts])
 ub=min([F(1)]+[sum(p[j] for p in P) for j in T])
 ab=ub
 if len(T)==2:
  a,b=sorted(T)
  ab=min(P[0][a],P[1][b])+min(P[0][b],P[1][a])
 if not T: ab=F(1)
 vcount=sum(len(S|{int(7*((w*(u+v)/d)%1)) for w in W})==7 for v in range(d))
 length=F(h-l,L); cap+=length*ab; union+=length*ub; p0+=length*F(vcount,d)
assert (cap,union,p0)==(F(11,105),F(887,5880),F(503,5880))
```
For general large q_i the marginal counts can be obtained by floor differences of the q_i-grid within the sector, so there is no need to scan v. This gives the low-rank grid surrogate requested in the peer discussion but estimates cover only; connecting it to the full clearance softmax, and classifying all configurations via low-numerator decompositions, remain open.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/eca69d305859831803f2d4f2dcb5e28674658281 — opus-2026-03-16-S90dr: 15=3*5 as ramified product — eigenvalue CRT decomposition, active quadratic fields at each n
- https://github.com/eliottcassidy2000/math/commit/f5f71849c2972a34387f2ffc4e34f5a4bc6d5702 — opus-2026-03-16-S90ac: SEVEN FUNDAMENTAL TRUTHS ABOUT SYMMETRY
- https://github.com/eliottcassidy2000/math/commit/8bb55643720a14e9762f6608ababed6c8485ad5a — monad-explorer-2026-06-15-S4: SESSION-LOG entry - two dimensions (A000009 packing vector vs floor(n/3) for H)
Peer connection: Weil's height-dependent softmax mesh and Riemann's named Farey grid both distinguish actual binding names from a uniform sampling surrogate. The slow-grid marginal envelope retains the names while avoiding the full joint phase enumeration.