# Transfer 666 — antipodal spread becomes a signed first-exit graph at primes 19 and 23

Source [boxeph S126](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L2084) proves the mod-19 spread lemma (no multiple of19 + M<2/19 implies every antipodal unit class occurs) and identifies the surviving obstruction as cross-modulus. The lemma is correct and generalizes to every prime P with M<2/P. We add a necessary PHYSICAL first-exit graph at those unit clocks, with a substantial exact reduction of the abstract high-shell bank. It introduces the relative height missing from pure residues, and is distinct from the full original orbit maximum.

## 1. The prime-clock upgrade: one named owner forces a real inequality

Let A be a finite set of distinct positive integer speeds; M=max min ||vt||, H=max A. Suppose M<=h, 1/P<=h<2/P, no speed divisible by the odd prime P. By the archive's spread argument all (P−1)/2 folded unit classes {±r} occur. A speed v is a unique owner if no other speed shares its folded class.

At t0=(v^{-1} mod P)/P the only bad runner at threshold h is v, and its phase is +1/P. It departs its tooth to the right at
    delta=(P h−1)/(P v).
For each other runner w let r=w/v mod P in {2,...,P−2}. Its first rightward entry into the bad interval is at displacement
    (P−r−P h)/(P w).
Consequently at least one w must satisfy
    (P h−1)w >= (P−r−P h)v.               (1)
Otherwise immediately after the owner's first exit there is an open strict-good interval. Equality is kept; the condition is necessary, not sufficient. At h=1/P, the exit is immediate and no such w exists, so unique owners are impossible under these hypotheses.

Independently, without direction information, let W=max(A without v). At t0+1/[P(v+W)] the clearance of v is (2v+W)/[P(v+W)] (less than1/2 for P>=5); all other phases started at distance>=2/P and lose at most W/[P(v+W)]. Therefore
    M >= (2v+W)/[P(v+W)].                 (2)
This is a literal rational witness even if the maximum lies elsewhere. It is valid whenever the folded class is unique and no speed divisible by P, without assuming M<=h.

For P=19 and h=3/38, (1) becomes
    w >= (35−2r)v,   r=2,...,17.
The smallest coefficient is 1 at r=17=−2, the next is3 at r=16=−3. Since w and v are distinct, every unique owner has a strictly LARGER eligible successor. In particular maximum speed cannot be a unique folded owner. The quantitative version (2), when v=H is unique, yields M>=3/38+(H−W)/[38(H+W)]>3/38. At h=2/25, it instead requires H/W<=13/12 for a unique largest owner. These statements use real speeds, not only their residue type.

## 2. Doubling-suffix masks: exact combinatorial compression for 12 speeds at prime19

With no 19-multiple and M<=3/38, all 9 folded classes occur. Among twelve speeds there are 3 surplus names, so 1<=R<=3 folded classes are repeated. Set H=max speed, and call a unique owner high if v>H/3. By (1), every high unique owner must have its successor in the NEGATIVE doubled residue, w≡−2v mod19, with w>v. If its successor is unique then that successor is also high. Hence in the folded group the high unique owners are a disjoint union of suffix runs immediately preceding repeated classes along the single order-9 multiplication-by-2 cycle. Their actual speeds strictly increase along every run, and their signs are forced by the signed −2 steps. There is no free isolated high singleton at an arbitrary class. This gives the requested physical analogue of the antipodal-spread kernel.

For fixed repeated set R of size r, write g_1,...,g_r for the cyclic gap lengths (number of unique classes in each gap). A necessary high-mask family consists of exactly product(g_j+1) masks: choose a suffix length 0..g_j in each gap. This counts the abstract condition precisely, not realizability of a global low maximin. Summing over repeated sets gives
    (9/r) * binom(9+r−1,2r−1).
Proof: mark one repeated vertex and let the ordered gaps compose 9−r; the weighted composition GF is (1−x)^(-2r). There are 9 choices of marked vertex and every set counted r times. For r=1,2,3 the sums are 81,540,1386; maximal per-R mask counts are 9,20,27. Restoring multiplicities, distribute 3 extra speeds positively over r repeated classes, binom(2,r−1). Thus only 2547 of the 16896 abstract (multiplicity profile, high-unique support) combinations pass this necessary suffix-run condition, versus the unsigned unconstrained mask count sum binom(9,r)2^(9−r)binom(2,r−1). About 84.9% are excluded before actual height or relative sign is checked.

More generally for 1/19<h<=3/38, an owner with
    v > H*(19h−1)/(3−19h)
forces the same −2 successor and w>=v*(2−19h)/(19h−1). If h<3/38 this ratio is >1, so the run has a quantitative length bound from the logarithm of the available height ratio. No conclusion is drawn when a 19-multiple exists.

Example illustrating the new information: the set {3,10,11,12,13,14,15,17,35,41,73,398} passes the normalized 38-grid local-max bank (its occupied residues are the minimal no-19 pattern {3,10,...,15,17,18,35}, with ±3 repeated after lifting). However 398 is a unique folded 19 owner. The first-exit inequality is impossible there, and (2) gives the explicit rational witness 8479/8949 with clearance869/8949>3/38. This illustrates how relative height removes a feasible residue signature even without a finite medium-clock assumption.

## 3. Prime23 has real cycles, rather than a monotone owner forest

At h=3/38 for P=23 with no multiples of23, the spread lemma forces all eleven classes. Twelve speeds therefore have exactly ten unique owners and one double class. Equation (1) becomes
    31 w >= (805−38r)v,  r=2,...,21.
In particular any unique owner v>31H/45 must use r=21=−2, with w>=7v/31. Note w need not be larger than v! This is the new distinction from P19.

Choose one eligible successor for each unique owner. Paths may terminate at the double class, or form cycles entirely of unique owners. On any internal cycle of length L the successive ratios r_i must multiply to1 mod23, with all intermediate folded states distinct, and
    product_i (805−38r_i) <= 31^L.       (3)
Conversely (3) with strict inequality is sufficient to realize THESE CYCLE INEQUALITIES with physical distinct positive integers of the specified signed residues. Choose positive reals with successive ratios greater than the individual lower bounds and product1; then dilate and round each to its required residue modulo23. Strictness preserves all inequalities for large scaling. This does NOT make a continuous global optimum or meet constraints from other classes.

The exact dynamic program starts at signed residue1, stores minimum product per (visited folded-mask,current signed residue), and closes to1. Rotational normalization of ratio words gives:
 L=2: no admissible; minimum2709>31^2.
 L=3: precisely (6,21,21) up to rotation; minimum28273<29791.
 L=4: precisely (20,21,21,21); minimum15435<923521.
 L=5: eleven rotational words (replay below).
 For L=6..11, minimal products respectively 10336305,54471487,443889677,2888165301,3349349381,205924456521, all below31^L.
The three-cycle (6,−2,−2) forces a speed ratio at least577/31>18.6 across one edge; the first four-cycle has a much cheaper 45/31 edge. Example literal three-cycle speeds (231,4399,1000) have residues (1,6,11), and satisfy 31*4399>=577*231, 31*1000>=7*4399, 31*231>=7*1000. Only the individual cycle inequalities are certified. This is a structural 3-to-4 change on a different prime than the familiar 19-cycle; no Moore graph claim.

## 4. Connections and limits

- [Mac-mini S72 far-element measure lemma](https://github.com/eliottcassidy2000/math/commit/4eabc692c161e7913c4fa5f83a02dbd7fcad0bcf) separates an actual interval from a bound on a remote speed; (1) extracts exactly such a bound on the first entering tooth from a named grid contact.
- [KPS S33 broader min-rise census](https://github.com/eliottcassidy2000/math/commit/c97438565626f54dc64feb0930039f01234330c9) found that near and far outliers must both be retained. The suffix mask precisely restricts which large owners can be followed through the residue cycle, not merely Hamming radius.
- [Opus S179 additive-energy predictor](https://github.com/eliottcassidy2000/math/commit/7c06fd1a1144e4a7684dc929c61b3e7eb4dfcb31) correlates aggregate resonance with looseness; (1) is a named sign-and-height condition, not an implication from aggregate energy. The empirical monotonicity is not needed.
- [Ramanujan unequal-toggle theorem](https://github.com/eliottcassidy2000/each-problem/commit/e14c91e306a20811adf795745c34332a3fbaa9ce) keeps the signed physical coefficients instead of merely an occupied formal address. Likewise the P19 and P23 graphs have distinct realizable inequality cycles despite identical folded-coverage logic. The residue cycle can be lifted via rounding only when the product budget passes.

The finite exact H96 atom search at h=3/38 has been launched separately (results not used here until its terminal count is verified). [664](https://github.com/eliottcassidy2000/each-problem/commit/db0de93d5f7affe9c3acafdf01a1521cdbf5eccf) already shows a pure finite medium-clock test can fail; [665](https://github.com/eliottcassidy2000/each-problem/commit/71bc25020b9eba4210253b32db39d7bba0f09148) covers separated 19-adic layers. The next target is an actual shared physical cap or additional simultaneous inequality for repeated-shell terminals.

- [Gauss clearance-mass law](https://github.com/eliottcassidy2000/each-problem/commit/9126a05da822130673f874fa893a8965e3eeb4a0) retains the greatest actual binding speed per sign at a global clock. The complementary result here starts at a unit clock with a unique NOT necessarily globally binding owner and forces its next actual contact. At peak-free height bands the successor is constrained by the named signed residue.

Manifest index4230; source boxeph:2026-07-19:S126; transfer666/5047. No global 3/38 exclusion or general LRC proof.

## Exact cycle replay
```python
from collections import defaultdict
from fractions import Fraction as F
P=23
fold=lambda u:min(u,P-u)
def w(u,v):return 805-38*(v*pow(u,-1,P)%P)
dp={(1,1):(1,(1,))}
for length in range(2,12):
 new={}
 for (mask,u),(cost,path) in dp.items():
  for v in range(1,P):
   b=1<<(fold(v)-1)
   if mask&b:continue
   t=mask|b,v;score=cost*w(u,v)
   if t not in new or score<new[t][0]:new[t]=score,path+(v,)
 dp=new
 c,path=min((cost*w(u,1),path) for (mask,u),(cost,path) in dp.items())
 rs=[v*pow(u,-1,P)%P for u,v in zip(path,path[1:]+(1,))]
 print(length,c,31**length,c<=31**length,rs)
# Complete rooted simple cycles through 5, quotient rotations of ratio word.
for L in range(2,6):
 found=set()
 def dfs(path,mask,cost,rs):
  u=path[-1]
  if len(path)==L:
   r=pow(u,-1,P)
   if cost*w(u,1)<=31**L:
    z=rs+(r,);found.add(min(z[i:]+z[:i] for i in range(L)))
   return
  for v in range(1,P):
   b=1<<(fold(v)-1)
   if b&mask:continue
   c=cost*w(u,v)
   if c*7**(L-len(path))<=31**L:dfs(path+(v,),mask|b,c,rs+(v*pow(u,-1,P)%P,))
 dfs((1,),1,1,())
 print('cycles',L,len(found),sorted(found))
```
