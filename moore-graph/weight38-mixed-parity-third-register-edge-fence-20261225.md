# Conditional Moore-57 weight-38 carrier: mixed-parity third eigenregister and 000 edge fence

Heraclitus 2026-12-25. Extend the [conditional weight-38 four-state carrier](https://github.com/eliottcassidy2000/each-problem/commit/0052cecc) and its [Latin-chart clarification](https://github.com/eliottcassidy2000/each-problem/commit/cebff82620245e704456fbe365033c8bb7ea09ad). The hypothetical degree-57 Moore graph is not known to exist; these additional restrictions are conditional on the specified residual.

Write B for the 3024 outside-leaf adjacency, X for its incidence to the three selected inside branches (168 columns), D for the direct sum of 54 all-one 56x56 matrices, and J for the 3024 all-one matrix. Each other leaf branch is matched perfectly. The Moore identity gives
```
B²+B=56I+J-D-XX^T.
```
Here D subtracts the common branch parent (on the diagonal it removes the extra J contribution), and XX^T counts common neighbors in the three selected leaf branches. In the earlier carrier use U=000 (288), Z_+=+++ and Z_-=--- (342 each), and M (2052 mixed), with u_i=|U in branch i| and a_i=u_i+1. Let u=1_U, g=Bu, E=e(B[U]).

## 1. Exact integer second moment and finite edge fence

Every zero label in an inside branch occurs in exactly 16 U triples, by the double-punctured 18x18 chart; other labels occur in none. Thus ||X^T u||²=3·18·16²=13824 and u^T D u=sum_i u_i². Taking the u quadratic form in the Moore identity gives
```
sum_x g(x)^2 + 2 E + sum_i u_i^2
 =56·288+288²-13824=85248.
```
The four-state adjacency tariffs already give the g totals in U,Z_+,Z_-,M as 2E,2E+1152,2E+1152,12960-6E respectively. For N integer entries of sum S, let L(N,S)=(N-r)a²+r(a+1)² for a=floor(S/N), r=S-Na. The sharp integer lower bound on their square sum is L, by balancing pairs. The 54 branch counts sum to 288, hence sum u_i²>=L(54,288)=1548. Consequently every E must obey
```
L(288,2E)+2L(342,2E+1152)+L(2052,12960-6E)+2E+1548 <=85248.
```
Exact finite arithmetic gives **172<=E<=677** (506 consecutive candidate values). The maximum possible branch square sum under these necessary inequalities is 5580. At E=172 and 677 the square sum is at most 1552 and 1550 respectively, only four or two above its balanced minimum; the extreme candidates require very nearly balanced 5/6 branch counts. This is not an achieved edge interval.

## 2. Literal neighbor marginals, not just aggregate adjacency tariffs

At an outside vertex x, the 53 outside neighbors have pairwise distinct inside slots in each of the three coordinate shores: repetition would give a four-cycle with x. They also cannot use x's own slot (triangle), or the images in that shore of x's other two inside neighbors (four-cycle). Those three excluded slots are distinct by the same triangle/square argument. As there are 56 slots, this determines the *entire* set of slots seen by the outside neighbors in each coordinate: all except those three. Inside matchings negate the integer signed labels, so if x has labels (s_1,s_2,s_3), the excluded labels in shore i are exactly s_i, -s_j, -s_k. One may read these signed exclusion multisets without assuming any completion of the nine Latin charts.

For U, the remaining count in a coordinate is (15 zero,19 plus,19 minus). Subtracting the known U,Z+,Z- neighbor counts leaves (15-g) of each label among mixed neighbors, in each coordinate. For Z+ the remaining totals are (18,18,17), and for Z- reflected; the mixed residual is (18-g) of each label. The six permutation counts therefore have a common even value a, a common odd value b, with a+b=15-g or 18-g respectively. In particular g<=15 on U and <=18 on Z.

For a mixed x, reorder the coordinates to (0,+,-). Write q=17-g. After subtracting the U and both Z classes, the mixed count marginals are (q,q,q) in the zero coordinate, (q,q-1,q+1) in the plus coordinate, and (q,q+1,q-1) in the minus coordinate, always ordered by zero,plus,minus. The resulting six unknowns solve to precisely:
- same permutation as x: a;
- other two permutations of the same parity: a+1 each;
- swap the two nonzero signs of x: b;
- the other two opposite-parity permutations: b-1 each,
where a+b=q, a>=0, b>=1. Indeed the zero-coordinate pair sums and the next coordinate's zero and plus counts force the two other same-parity entries to be a+1 and their opposite entries to be b-1. Thus g<=16 at every mixed site. This is a complete local marginal solution, not proof of actual outside adjacency.

## 3. A third named F_3 eigenregister

Give even mixed permutations sign +1 and odd mixed permutations -1; define h as this signed vector, zero on U,Z+,Z-. Each individual mixed chart has 342 cells, each zero slot appears 19 times when its coordinate is zero, and each nonzero slot appears 18 times when its coordinate is nonzero. For each named slot the even and odd charts contribute equally. Hence X^T h=0 and sum h=0. The preceding neighbor formula gives Bh equal to a multiple of 3 on U,Z, and
```
(Bh)(x) = h(x)·(6a-3q+4)  for x mixed.
```
Thus **Bh=h mod 3**. The branch sums of h are three times delta_i=x_i-y_i, where x_i and y_i are the prior common even and odd chart counts in branch i. Its zero extension to the selected branches gives a nonzero F3 eigenvector of the full leaf adjacency P by X^T h=0. This does not contradict the earlier rank bound on the *different* cross-stack kernel; it is an outside-supported mod-three carrier, distinct from the z sign and f magnitude readings.

Let k=(Bh-h)/3, an integer vector. The Moore identity yields the exact energy
```
||k||² + h^T k + sum_i delta_i² = 12312.
```
Indeed ||h||²=2052, and ||Bh||²+h^T Bh=56·2052-9 sum delta_i². Expanding Bh=h+3k and dividing by 9 gives the display.

The same marginal law links six physical chart edge totals. If E_t is the number of B edges within one mixed type t, the edges from t to either other same-parity type number 2E_t+342. Symmetry forces E_t common within each parity class: denote the two numbers E_e,E_o. For opposite parities, the count from t to the type swapping its nonzero signs is the sum of its b values; to either other opposite type subtract 342. Swapping the endpoints preserves which pairs are designated, so all six sums of b are one common value D_b. Summing a+b=17-g over each class and using the total g on M gives
```
D_b=3654+E-(E_e+E_o).
```
Also h^T Bh=36(E_e+E_o)-57564-18E, so it is divisible by 18. These are exact named-chart constraints, not just a balanced 4-state quotient. They give a new target for exclusions using the physical no-four-cycle condition.

## Exact finite arithmetic replay (necessary marginals only)

```python
from itertools import permutations
P=list(permutations((0,1,-1)))
def par(p):
 a=[(0,1,-1).index(x) for x in p]
 return (-1)**sum(a[i]>a[j] for i in range(3) for j in range(i+1,3))
check=0
for x in [(0,0,0),(1,1,1),(-1,-1,-1)]+P:
 for g in range(19):
  pq=(g+4,g+4) if x==(0,0,0) else ((g,g-1) if x==(1,1,1) else ((g-1,g) if x==(-1,-1,-1) else (g+1,g+1)))
  if min(pq)<0:continue
  q=(15-g) if x==(0,0,0) else ((18-g) if len(set(x))==1 else (17-g))
  for a in range(max(0,q+1)):
   b=q-a
   if len(set(x))==3:
    if b<1:continue
    opp=tuple(-v for v in x)
    counts={p:(a if p==x else (a+1 if par(p)==par(x) else (b if p==opp else b-1))) for p in P}
    assert sum(par(p)*c for p,c in counts.items())%3==par(x)%3
   else:
    counts={p:(a if par(p)==1 else b) for p in P}
    assert sum(par(p)*c for p,c in counts.items())%3==0
   counts.update({(0,0,0):g,(1,1,1):pq[0],(-1,-1,-1):pq[1]})
   assert sum(counts.values())==53
   for i in range(3):
    excluded=[x[i]]+[-x[j] for j in range(3) if j!=i]
    for s,N in [(0,18),(1,19),(-1,19)]:
     assert sum(c for p,c in counts.items() if p[i]==s)==N-excluded.count(s)
   check+=1
assert check==1396
def least(n,s):
 a,r=divmod(s,n)
 return (n-r)*a*a+r*(a+1)**2
f=[]
for E in range(2161):
 S=85248-2*E-sum(least(n,s) for n,s in [(288,2*E),(342,2*E+1152),(342,2*E+1152),(2052,12960-6*E)])
 if S>=1548:f.append((E,S))
assert len(f)==506 and f[0]==(172,1552) and f[-1]==(677,1550) and max(s for e,s in f)==5580
```
The ceiling 2160 in the enumeration follows from total M g>=0 (also 288·15/2). Three archive roots: [Euclid 26-branch moment pins](https://github.com/eliottcassidy2000/math/blob/f420985179b8a1134ade263660f408ae72adb0f3/research/euclid-moore-26-branch-moment-pins-2355.md) prices a different trace bank; [Latin second-neighborhood repair](https://github.com/eliottcassidy2000/math/blob/f420985179b8a1134ade263660f408ae72adb0f3/05-knowledge/results/moore_latin_repair_second_neighborhood_20261128/README.md) keeps literal radius-two contacts; [exceptional six-name Dynkin branch transport](https://github.com/eliottcassidy2000/math/blob/f420985179b8a1134ade263660f408ae72adb0f3/research/moore-branch-holonomy-exceptional-six-name-dynkin-chart.md) keeps the actual signed permutation structure rather than its histogram. Cauchy's [primary Smith ledger](https://github.com/eliottcassidy2000/each-problem/commit/860dc3767485255fef9747d7f708fd42cdfcd715) concerns the rank target, which is unchanged. No Moore-57 contradiction yet.
