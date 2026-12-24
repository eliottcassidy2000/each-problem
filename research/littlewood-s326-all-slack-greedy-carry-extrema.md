# S326: all-slack simultaneous extrema of the slot carry cone

Source [SLOT_CARRY_INVERSE](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session326_exact_source_profiles_20261114/SLOT_CARRY_INVERSE.md). Pass 235, actual manifest index 5384, Dec 24, 2026.

The source describes every nonnegative relaxed slot polynomial at fixed order n, H and Q(2), and proves total order at one split of slack. At arbitrary slack the profiles need not be totally ordered. Nevertheless there are simultaneously maximal and minimal profiles for ALL higher optional AND ordered-nonempty slot counts, computable by two elementary greedy algorithms. This is a theorem about the exact arithmetic relaxation, not a guarantee that the extremizers are tournaments.

Recall Q(z)=z^n+2 z^delta sum_(j=0)^r c_j z^(2j). The bounded greedy base-four expansion a_j of W=(Q(2)-2^n)/2^(delta+1) has coin count G. With S=(H-1)/2 the slack t=(S-G)/3 is the exact number of splits. Splitting one level-j coin replaces it by four level-(j-1) coins; the counts u_j of such operations satisfy 0≤u_j≤a_j+4u_(j+1) and sum u_j=t.

Define LOW to always split an available coin of smallest positive level; HIGH always splits a largest available level coin. For every feasible u and every threshold k≥1:
`sum_(j≥k) LOW_j ≤ sum_(j≥k) u_j ≤ sum_(j≥k) HIGH_j.`
Consequently LOW maximizes Q(z) for EVERY real z>2 and every nonempty ordered slot count F_m, m≥3; HIGH minimizes all simultaneously. At m=1,2 all profiles coincide. Extremal split-count vectors are unique for Q(3). Equivalently, no hidden optimization is necessary to obtain the sharp relaxed extremal values, even though determining physical realization remains open.

## Proof of threshold dominance

Model splitting a level-j coin as choosing the root of a complete 4-ary tree of height j, unlocking its four children (unit leaves cannot split). The initial a_j coins give independent trees. A legal split set is a prefix-closed node selection of size t. HIGH fills every possible split of level ≥k before any lower level, so achieves the upper bound min(t,total possible high splits) independently for all k.

For LOW we prove the lower-bound claim by induction on maximum tree height r. Threshold k=1 is trivial. For k≥2 project to the forest of nodes of level ≥k, shifting levels down by k−1. Restricting the LOW sequence to these nodes gives exactly the LOW rule on the projected forest. This has smaller height; by induction, among any b chosen high nodes it minimizes the number at levels ≥k+1, hence maximizes the number at level k. Let P be the full capacity of split nodes in the initially present coins of levels <k. Each split at level k unlocks exactly L_k=4+4²+…+4^(k−1)=(4^k−4)/3 lower split nodes. No higher split unlocks lower nodes directly. Thus after b high splits, the maximum number of possible total splits given those high choices is b+P+L_k*u_k. By the induction result this quantity is maximized by the first b projected LOW choices. Furthermore actual LOW exhausts all available lower splits before taking the next high split, so it attains that maximum before the next high choice. The least number of high splits needed for t total is therefore precisely the number used by LOW. That proves the threshold inequality at k, and induction closes.

## All ordered-cover coordinates

A level-j split changes Q by D_j(z)=−2 z^(delta+2j−2)(z²−4). For j≥1, D_j−D_(j+1)=2 z^(delta+2j−2)(z²−4)(z²−1), exactly the single-split order difference of the source. It factors as z(z−1)(z−2) times a polynomial with nonnegative coefficients after translating z by 2. Inclusion-exclusion as in S326 shows every ordered-nonempty m-slot difference is nonnegative for m≥3. Also D_j−D_(j+1)>0 at real z>2.

For any two split vectors with equal total t, telescoping the polynomial difference gives a sum over thresholds k≥2 of (upper-tail count difference) times D_(k−1)−D_k. The threshold inequalities thus prove all simultaneous extrema. If two distinct split vectors tied in Q(3) with an extremizer, at least one tail inequality would be strict and all coefficient differences at 3 strictly positive, contradiction. This does not say all intermediate vectors are comparable.

## Efficient exact implementation

HIGH can be computed top-down, taking min(remaining t, available coins at level j) and adding four children per chosen coin. LOW processes initial roots in increasing level. A complete split tree of height j contains T_j=(4^j−1)/3 nodes; a full tree contributes 4^(j−k) splits at level k. Consume as many whole trees of each initial height as t permits, then descend the first partial tree. In that tree consume its root, full child subtrees, then at most one partial child recursively. Once the first partial tree is reached t is exhausted inside it; no larger initial roots are needed. This gives O(r²) arithmetic operations (with exact integer arithmetic), not t individual operations. Ties among equal-level roots do not affect the vector.

## Finite exact control

Exhaustively checked all a_1..a_r in {0,1,2,3}, r≤4, and feasible t≤40, for every threshold: 45,594 comparisons against enumeration of all feasible u. The lower test reproducer below, and the corresponding higher algorithm, do not assume any tournament realizability.

```python
from itertools import product
checks=0
for r in range(1,5):
 for A in product(range(4),repeat=r):
  a=[0]+list(A); by=[[] for _ in range(41)]; u=[0]*(r+2)
  def enum(j,t):
   if t>40: return
   if not j: by[t].append(tuple(u)); return
   for k in range(min(a[j]+4*u[j+1],40-t)+1):
    u[j]=k; enum(j-1,t+k)
  enum(r,0)
  for t,V in enumerate(by):
   if not V: continue
   def greedy(low):
    v=a[:]; w=[0]*(r+2)
    for _ in range(t):
     q=[j for j in range(1,r+1) if v[j]]
     j=min(q) if low else max(q)
     v[j]-=1; v[j-1]+=4; w[j]+=1
    return w
   L,H=greedy(True),greedy(False)
   for k in range(1,r+1):
    vals=[sum(x[k:]) for x in V]
    assert sum(L[k:])==min(vals)
    assert sum(H[k:])==max(vals)
    checks+=1
assert checks==45594
```

Three archival routes: S326 base-four carry and first-slack order, S313 prefix occupation/Zeckendorf marks, S303 tower inverse count gluing. The user's larger anti-aligned shore problem distinguishes cycle existence from primitive parent normalization; here arithmetic existence is likewise distinct from a physical extremizer. A COMMON homogeneous context is constrained between the two greedy profiles because its visit-polynomial coefficients are nonnegative. No all-fibre dominance, Chan–Pak solution, or homology implication claimed.
