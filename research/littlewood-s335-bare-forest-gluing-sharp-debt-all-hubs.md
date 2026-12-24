# S335: complete two-hub gluing debt and the sharp all-hub maximal-gluing host

Source [FOREST_SWITCH_CHART](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session335_three_slot_forests_pythagorean_addresses_20261114/FOREST_SWITCH_CHART.md). Pass 244, actual index 5393, Dec 24, 2026.

The source proves sharp H≥23 for a bare forest with seven two-hub gluings. We extend this to all gluing values and an arbitrary-h theorem for the maximal gluing value.

## Theorem 1: exact entire two-hub debt table

Use the source's digit labels 2[x→v]+[y→v], x→y; J is the number of gluings of one bare increasing spine forest with at most three nonempty components. Only J=0,1,2,3,4,5,6,7,8,10,12 occur. For these, the minimum ordinary H over all two-hub hosts is respectively:
1,1,3,3,5,9,13,23,111,29,197.
In particular 9 and 11 gluings are impossible even if the host grows indefinitely; eight gluings require more ordinary paths than ten. For strong hosts the corresponding minima are 9,5,5,3,5,9,13,23,111,29,197.

For any forest compress each nonsingleton component to its two endpoints, leaving singleton components intact. This preserves J by the exact two-permanent formula and leaves at most six spine vertices. Hamilton path insertion gives H(original)≥H(induced endpoint footprint). Thus a finite exhaustive assay of every word of length 0..6 and its partitions into ≤3 pieces of size≤2 proves the unrestricted minima and every impossible J for all orders. 79,397 word/forest incidences in the assay. Witnesses below (spine sites zero-based):
* J0: 00, the two singleton pieces; H1.
* J1: empty spine; H1.
* J2: 20, pair 01; H3.
* J3: 1, singleton; H3.
* J4: 30, pair 01; H5.
* J5: 201, pair 01 and singleton2; H9.
* J6: 130, singleton0 and pair12; H13.
* J7: 1030, pairs01 and23; H23.
* J8: 203030, pairs01,23,45; H111.
* J10: 3030, pairs01,23; H29.
* J12: 303030, pairs01,23,45; H197.

All witnesses from J3 onward are strong. For strong J0, no strong host through order4 permits it, and Busch's floor guarantees H≥9 at order≥5; word100 with all singleton pieces is the sharp nine-count strong witness. For J1,2 no directed triangle permits those gluing values, and strong order≥4 has H≥5; words30 and10 with two singleton pieces attain H5. Thus the strong minima also hold all-order, despite endpoint compression not necessarily preserving strongness.

## Theorem 2: maximal bare gluing debt for every number of hubs

Take h≥1 hubs and h+1 nonempty increasing forest components. The maximal possible number of gluings is h!·(h+1)!, since all h! hub orders and all (h+1)! slot orders can be legal. Suppose the maximum is attained. Then the minimum ordinary Hamilton count among all such tournaments is achieved by the explicit strong host:
* 2(h+1) spine vertices labelled alternately 1,0,1,0,...,1,0, where a 1 loses to ALL hubs and a 0 beats ALL hubs;
* h hubs themselves forming a transitive tournament.
Call its ordinary count G_h. This is independent of which edge the forest initially used; each adjacent 10 pair is one prescribed component and all hub/slot orders are indeed legal.

**Proof.** Full gluing legality forces each component's minimum to lose to every hub (put it just after any given hub), and its maximum to beat every hub (put it just before any given hub). A component cannot be singleton. Compress to these endpoints. All now have the common binary labels 1 for starts and 0 for ends. Since each designated first endpoint precedes its designated last, the compressed word is a Dyck word: every prefix has at least as many 1s as 0s.

First show moving a neighboring 10 to 01 cannot increase H. Identify the vertices across the edit by their labels: the only changed arc is between the two adjacent spine sites a (1) and b (0). Compare the 10 host (a→b) and 01 host (b→a). Paths avoiding the changed pair are identical. Any Hamilton path in 01 using b→a can replace that segment by a→b: the predecessor of b cannot be a hub (all hubs lose to b), and the successor of a cannot be a hub (a loses to all hubs). They are either spine neighbors or the absent endpoints. Every other spine vertex sees a,b identically, since they are adjacent. Thus reversal of the segment is valid and injective into paths in 10 using a→b. This proves monotonicity. A nonalternating Dyck word has a peak 10 at height at least two; swapping that peak to 01 keeps the Dyck condition and lowers its inversion count. Repeat until (10)^(h+1). The gluing condition is still physically realizable there with adjacent pairs.

Second, for this or any fixed common-label spine word, partition a full Hamilton path into its maximal consecutive hub chunks, c nonempty chunks in a specified order. Choose disjoint nonempty hub sets to fill these chunks. Since exterior incidence to a hub is uniform for all hubs, the number of choices of internal order is exactly the product of H of the induced hub sets, independently of the spine slots. Each H≥1 by tournament path existence; a transitive hub tournament makes all those counts 1 simultaneously. Hence transitive hubs minimize H. Combined with insertion this gives the global lower bound achieved by the canonical host. Strongness follows from the spanning directed cycle through the transitive hubs and spine: the first spine label loses to all hubs and its last beats all hubs.

## Exact formula by a small positive recurrence

For c chunks write T(h,c)=c! S(h,c), the number of surjective assignments of labelled hubs to ordered chunks. Define F(t,c), t=h+1, as the allocations of the 2t alternating spine positions among c+1 ordered runs, with first run empty or ending 0, last empty or starting 1, and each of c−1 interior runs nonempty starting 1 and ending 0. Then
`G_h = sum_(c=1..h) T(h,c) F(h+1,c).`

Compute F with aggregate state (f,l,e,a): f is 0 if first run empty or ends0, 1 otherwise; l indicates last started; e and a are #interior empty and #interior ending1; remaining b=c−1−e−a end0. Initial (0,0,c−1,0). At input bit 1 or0: always put in first run (set f to bit); in last iff bit1 or already started (set l=1). On bit1, the interior actions E→A, A→A, B→A carry multiplicities e,a,b respectively. On bit0, A→B or B→B carry multiplicities a,b; empty interior forbidden. Accept f=e=a=0 with either l. This yields the exact values G_1=9, G_2=197, G_3=9669, G_4=900609, G_5=141529465, G_6=34675552897, G_7=12499963901277, G_8=6341685587185873. The first four independently verified by literal path subset DP on 5,8,11,14-vertex hosts.

The minimum cannot be just the full-gluing number h!·(h+1)!; the other paths are a compulsory absolute debt. This strengthens the general many-hub multiplicity theme without claiming how to erase those paths.

## Replay for the two-hub table

```python
from itertools import product,permutations
from math import factorial
P=list(permutations(range(3))); best={}
def parts(n):
 def gen(i,L):
  if i==n: yield tuple(tuple(x) for x in L);return
  for p in L:
   if len(p)<2:
    p.append(i);yield from gen(i+1,L);p.pop()
  if len(L)<3:
   L.append([i]);yield from gen(i+1,L);L.pop()
 yield from gen(0,[])
def J(w,L):
 ans=0
 for flip in (0,1):
  A=[]
  for p in L:
   a,b=w[p[0]],w[p[-1]]
   A.append((1-((b>>(1-flip))&1),((a>>(1-flip))&1)*(1-((b>>flip)&1)),(a>>flip)&1))
  A += [(1,1-flip,1)]*(3-len(L))
  ans+=sum(A[i][0]*A[j][1]*A[k][2] for i,j,k in P)
 return ans//factorial(3-len(L))
def H(w):
 m=len(w); n=m+2; R=[0]*n;R[m]=1<<(m+1)
 for i,v in enumerate(w):
  for j in range(i+1,m):R[i]|=1<<j
  for k,bit in [(m,2),(m+1,1)]:
   if v&bit:R[k]|=1<<i
   else:R[i]|=1<<k
 F=[[0]*n for _ in range(1<<n)]
 for i in range(n):F[1<<i][i]=1
 for S in range(1,1<<n):
  for i in range(n):
   if F[S][i]:
    for j in range(n):
     if not S>>j&1 and R[i]>>j&1:F[S|1<<j][j]+=F[S][i]
 return sum(F[-1])
checks=0
for n in range(7):
 L=list(parts(n))
 for w in product(range(4),repeat=n):
  h=H(w)
  for p in L:
   j=J(w,p);best[j]=min(best.get(j,h),h);checks+=1
assert checks==79397
assert best==dict(zip([0,1,2,3,4,5,6,7,8,10,12],[1,1,3,3,5,9,13,23,111,29,197]))
```

Three roots: S335 bare-forest permanents, S333 many-hub debt, S334 switch compass's exact orientation-sensitive local exchanges. S328 seam rearrangement supplies a complementary case where sorting named moves yields a true global minimum. The old trijection motivation is respected: retain each component's actual endpoints rather than counting arbitrary parent assignments. No claim of ordinary target universality or solution of Chan–Pak.
