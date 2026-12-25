# Transfer 361 — backward erosion rewrites the chain-dense residual as an inverse-speed cone

Source [death-star S33, THM-937](https://github.com/eliottcassidy2000/math/commit/6ad474d5efcedabea8a428afe91772fb3ee144b5), [pinned LRCChainDichotomy.lean](https://github.com/eliottcassidy2000/math/blob/6ad474d5efcedabea8a428afe91772fb3ee144b5/04-computation/lean/TournamentH7/TournamentH7/LRCChainDichotomy.lean). The source's searched ratio-3 tail is a genuine conditional shrink of ResidualObligation, with LRCUpTo13 cited and analytic floor/deep dispatch/B5 still parameters. Do not confuse it with the earlier false universal hfloor interface (transfer 360). This transfer uses mathematical proofs, not a new Lean build.

## 1. Exact erosion and a stronger chain certificate

Let beta=2/14=1/7 and s=1-beta=6/7. The safe intervals for speed w have length s/w and gaps beta/w. In an arbitrary interval of normalized length u=wL, the guaranteed longest safe subinterval has exact length (in phase units)
g(u)=min(s,max(0,(u-beta)/2)).
If the interval contains a complete safe arc the lower bound is immediate; otherwise it meets at most one intervening full bad gap and has length at most beta plus twice its largest safe piece. Centering a window on a bad gap realizes the lower bound up to the saturation point. At u=beta a nonstrict safe point is guaranteed: an open bad interval has length beta and cannot contain a closed interval of that length. This last boundary matters.

For a tail of sorted positive integer speeds w_m,...,w_12 define x_i=1/w_i and S_i=x_i+2S_(i+1), S_13=0. The backward required interval length is beta*S_i. To pass speed i while preserving a connected subinterval of length beta*S_(i+1), it suffices that
    S_(i+1) <= 6 x_i,
    L >= beta*S_i.
The first condition ensures the required piece does not exceed one full safe arc; the second is precisely the inverse of g. Successive applications preserve the required lengths until the final nonstrict point. This uses the exact connected-piece erosion (previous transfer 341), now wired into S33's entry split. For an empty base choose any sufficiently long interval; no citation needed.

For a nonempty cited base of m speeds (m<=12), let B=w_(m-1). A cited time with clearance >=1/(m+1) gives a safe closed interval of length (13-m)/(7(m+1)B), since every base speed is at most B and distance to an integer is 1-Lipschitz in phase. Thus the following exact rational inequalities certify loneliness:
    S_(i+1) <= 6 x_i for i>=m,
    S_m <= (13-m)/(m+1) x_(m-1).
The second is omitted for m=0. This is a sufficient certificate, not a necessary condition for actual physical clearance. Earlier S33 required all tail ratios>=3 and w_m L>=3/2; those imply the new certificate since S_m<=3/w_m and capacities hold. The new split may accept tails that contain several ratios less than 2, even a consecutive almost-equal pair far from the base.

Special ratio-2 corollary: in a tail all consecutive ratios>=2, w_i S_(i+1)<= (12-i)/2<=6, and w_m S_m <=13-m. Therefore any such tail with entry ratio w_m/B>=m+1 certifies, strictly improving the archived ratio-3 fee 21(m+1)/(2(13-m)). Pure ratio-2 families close without base. The remaining ratio-2 core has last ratio<2 at j; every further ratio is >=2 but <m+1 at the cut m, hence w12/w_j < 2*13!/(j+2)!.

## 2. New residual inverse-speed cone and binomial height cap

Let j be the LAST failed capacity, S_(j+1)>6x_j. If none fails the full-tail certificate at m=0 succeeds. Sorted speeds imply j<=9, since there are at most two future terms at indices >=10, whose weighted sum is at most 3x_j. All capacities above j hold. If all eligible entry splits fail, then for every i>=j with i<=11,
    x_i < (i+2)/(12-i) S_(i+1).
Hence for i=j+1,...,11,
    S_i < (26-i)/(12-i) S_(i+1).
This is an inverse-speed polyhedral residual, replacing the product of independent ratio bounds. Since S_12=x_12 and x_j<S_(j+1)/6,
    w_12/w_j = x_j/x_12 < binom(25-j,14)/6.
Values for j=0..9 are 742900,326876,408595/3,53295,19380,6460,1938,510,340/3,20. These are caps for a different, smaller residual certified by the erosion test, not direct estimates valid for every archived ChainDenseCore. At j=9 sorted x10,x11<=x9 and 6x9<S10=x10+2x11+4x12 imply the much sharper x9/x12<4/3.

At j=0 the binomial cap is a sharp SUPREMUM of the sufficient test's residual, not a non-loneliness extremum. Normalize x12=1 and define recursively x_i=(1-epsilon)(i+2)/(12-i)S_(i+1) for i=11,...,1, then x0=(1-epsilon)S1/6. For sufficiently small positive rational epsilon the profile is strictly decreasing, capacities at i>=1 hold, capacity 0 fails, every cited entry fails, and x0 approaches 742900. At epsilon=0 the consecutive ratios x_i/x_(i+1) for i>=1 are (i+2)(25-i)/[(12-i)(i+3)]>1 (last i=11 directly gives 13); x0/x1=25/18. All capacities above 0 are strict since (i+2)/(12-i)>1/6. These strict margins persist for small epsilon. Since reciprocal coordinates are rational, scale all corresponding speeds by a common denominator to obtain positive integers; then divide by gcd if desired. This demonstrates the limit of this certificate even under strict speed ordering. It does not ensure the other residual clauses (covering, dissociation etc.) or defeat LRC.

## 3. Exact independent replay

Single-window bound: 19,200 rational phase panels (beta in {1/7,2/13,1/3,1/2}, u=i/30, i=1..120, phase=k/40, k=0..39), plus centered equality for every u. 18,000 sorted speed banks, seed 361:
uniform 13-subsets of [1,10000], 6,000: old 0, ratio-2 sufficient corollary 0, full backward 0.
multiplicative ratios rounded from 1.0..4.5 with strict positive increment, 6,000: old 2, ratio-2 171, full backward 5,133.
small random core plus mixed tail with ratios 1.0..6.0, 6,000: old 17, ratio-2 178, full backward 3,281.
All old and ratio-2 certificates also passed the full test. These are certificate counts under named artificial distributions; no density estimate for all integer families. Example accepted without citation, but neither old nor ratio-2 test: (3,7,26,39,117,245,588,589,1884,3014,7836,22724,24996).

Replay:
```python
from fractions import Fraction as F
from random import Random
from collections import Counter
from math import floor
def old(V):
 for m in range(13):
  if any(V[i+1]<3*V[i] for i in range(m,12)):continue
  if m==0 or 2*(13-m)*V[m]>=21*(m+1)*V[m-1]:return m
 return None
def ratio2(V):
 for m in range(13):
  if any(V[i+1]<2*V[i] for i in range(m,12)):continue
  if m==0 or V[m]>=(m+1)*V[m-1]:return m
 return None
def new(V):
 S=[F(0)]*14
 for i in range(12,-1,-1):S[i]=F(1,V[i])+2*S[i+1]
 j=max([i for i in range(13) if V[i]*S[i+1]>6],default=-1)
 for m in range(j+1,13):
  if m==0 or S[m]*V[m-1]*(m+1)<=13-m:return m
 return None
rng=Random(361);C=Counter()
for typ in range(3):
 for _ in range(6000):
  if typ==0:V=sorted(rng.sample(range(1,10001),13))
  elif typ==1:
   V=[rng.randint(1,10)]
   for i in range(12):V.append(max(V[-1]+1,V[-1]*rng.randint(10,45)//10))
  else:
   V=sorted(rng.sample(range(1,100),13));m=rng.randint(1,12)
   V=V[:m]
   while len(V)<13:V.append(V[-1]*rng.randint(10,60)//10+1)
  a,b,c=old(V),ratio2(V),new(V)
  assert a is None or c is not None
  assert b is None or c is not None
  C[typ,'old']+=a is not None;C[typ,'ratio2']+=b is not None;C[typ,'new']+=c is not None
print(C)
def best(a,u,beta):
 R=F(0)
 for k in range(floor(a)-2,floor(a+u)+2):
  R=max(R,min(a+u,F(k+1)-beta/2)-max(a,F(k)+beta/2))
 return R
for beta in (F(1,7),F(2,13),F(1,3),F(1,2)):
 for i in range(1,121):
  u=F(i,30);g=min(1-beta,max(F(0),(u-beta)/2))
  assert best(-u/2,u,beta)==g
  for k in range(40):assert best(F(k,40),u,beta)>=g
```

## 4. Three archive lenses and peer connection

- [S116h2 cycle packing cascade](https://github.com/eliottcassidy2000/math/commit/f5e8ccd04864c784eb0b283dfb32e67f5332baab): the archive propagates constraints among cycle types; the present recursive inequalities are similarly a literal cascade, but independent of its Hamilton-count conclusion.
- [T(r)ienerments ternary eigenspaces](https://github.com/eliottcassidy2000/math/commit/e6b93311eeb95d9363292ccf8a17bfc0f620cf60): asks whether a three-outcome mark (full arc, two clipped pieces, no component) can encode the exact phase-sensitive rather than minimax erosion.
- [Hexagonal zeta-six line](https://github.com/eliottcassidy2000/math/commit/cfdf2752f5368d1d863080c358efdbfedeac44d4): the normalized capacity 6 is from safe/bad ratio, not evidence for a hexagonal covering optimum. Can one use the actual phase geometry to improve the worst-case connected piece?
- [Peer 173-representative affine minimum](https://github.com/eliottcassidy2000/math/commit/7822dda220f81592dac7a040b88496cfedb0b82b) prices the physical suffix rather than using a uniform length-r bound. Here the inverse-speed sum is an exact backward demand for the specific listed speeds; it loses phase data.
- Consulted [abstract-structures](https://github.com/eliottcassidy2000/abstract-structures), [numerology](https://github.com/eliottcassidy2000/numerology), [translations](https://github.com/eliottcassidy2000/translations). Inverse speed and S registers are mutually invertible via x_i=S_i-2S_(i+1), but the certificate is only sufficient for loneliness.

Next: substitute the new residual into the actual conditional grand assembly; combine the inverse-speed cone with the rho/Bonferroni analytic obligation OR actual marked multi-component erosion. The full theorem remains conditional; no fresh Lean verification.
