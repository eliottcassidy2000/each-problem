# Transfer 750 — three of the seven determinant-one denominators are impossible: exact signed-grid dual certificates

Source [opus S391 THM-1210](https://github.com/eliottcassidy2000/math/commit/ea7bf3ab05c59dbe4b0e75914ecbba3134e23b59) identifies the classical sieve as the D=1 peak, but its eight-family hard-stratum sample is not a proof. Indeed assuming LRC14 on the hard stratum in order to rule out its low peak would be circular. [749](https://github.com/eliottcassidy2000/each-problem/commit/871df0cbfc474b302d71c5b593e82abe66c89383) reduced any D=1 failure to q∈{15,16,18,20,22,24,30} by a necessary signed stationary grid and proved that finite denominator banks avoiding strict multiples of q do not suffice. We now exclude q=20,24,30 **at all heights** by finitely many explicitly weighted signed contacts on those multiples. Only 15,16,18,22 remain in the D=1 branch; larger determinants are not covered.

## 1. Signed contact clauses at arbitrary test denominators

Assume a 13-speed V has global M(V)=1/q, with a D=1 active pair (p,q−p), gcd(p,q)=1, p≤q/2. No speed can be divisible by q. For r<q, some speed must be divisible by r (else t=1/r has larger gap). For r=kq and a primitive time j/r, if no runner has signed distance strictly below k/r=1/q, then the peak must have both signs of equality contact: otherwise it can increase in the direction shared by all active runners. Thus every one of the following two rows must be hit by at least one speed:

    C_(r,j,+) = {v : vj mod r has a representative in [−k+1,k]}
    C_(r,j,−) = {v : vj mod r has a representative in [−k,k−1]}.

The intervals contain both strict-contact signs and one equality endpoint each. The signed rows are stronger than merely requiring a runner at distance ≤1/q at sampled times. At equality this is the global local-maximum condition, not an assertion that a finite sample proves the continuous maximum.

Take a common modulus L divisible by all the row moduli. Every possible nonzero residue v mod L with q∤v is one column; arbitrary heights and repetitions of the same residue are allowed. If nonnegative weights on these rows have total W, and the sum of weights of all rows hit by any single column is ≤1, then n≥W by summing the required hits. If two active speeds are pinned, delete all rows hit by either actual speed and bound the remaining 11 speeds instead. These are ordinary exact weighted hitting-set inequalities, with no solver assumptions.

## 2. Two concise symmetric duals

For q=24 take L=96. Put weight 1 on the divisibility rows r=12,16. Put weight 1/4 on each signed row at r=24, and 1/8 on each at r=96, for every primitive numerator. Total weight

    1+1+(2φ(24))/4+(2φ(96))/8 = 14.

The total load of each column depends only on gcd(v,96). In the order g=1,2,3,4,6,8,12,16,32 it is 1,1,1,1,0,0,1,1,1. (Multiples of 24 are forbidden.) So 13 speeds cannot satisfy these necessary conditions, excluding q=24 without pinning a particular actual active pair.

For q=30 take L=90. Put weight 1 on divisibility rows r=10,15,18. Put weight 1/6 on each signed row at r=30 and90. Total

    3+(2φ(30))/6+(2φ(90))/6 = 41/3 >13.

For g=gcd(v,90) in order 1,2,3,5,6,9,10,15,18,45 the column load is 1,2/3,1,0,0,0,1,1,1,1. This excludes q=30. Both finite tables follow either by literal modular multiplication or the orbit formula: for k=r/q, g=gcd(v,r), primitive j runs over each residue of gcd g exactly φ(r)/φ(r/g) times. The two signed rows together give weight four per positive strict residue less than k and weight two for k, multiplied by that orbit factor. No bound on speed magnitude was invoked.

## 3. q=20: pin the actual pair before using the dual

There are exactly four possible unordered D=1 pairs with sum20: (1,19),(3,17),(7,13),(9,11). We pin both literal speeds, not merely their residues modulo20. This extra information matters: the relaxed unpinned modular cover has fractional feasible solutions. The following exact nonnegative integer-weight certificates (common denominator 10^6) leave no room for the remaining 11 speeds. The first, second, fourth use L=160; the third uses L=480.

| actual pair | nonzero residual rows | lower bound for total n |
|---|---:|---:|
|1,19|54|13.046959|
|3,17|55|13.046955|
|7,13|127|13.027775|
|9,11|54|13.046958|

Each certificate was discovered by an LP heuristic, then weights rounded down to integer millionths and rechecked entirely with exact integer arithmetic. The data below contain tuples (r,j,left,right,weight numerator). Every row is either a divisibility row of modulus r<q or one of the two permitted signed rows at a strict or non-strict q-multiple divisor of L. Both pinned speeds miss every positive-weight row, and every allowed residue modulo L hits rows of total weight at most 10^6. Therefore each pinned-pair case requires strictly more than 11 remaining speeds, irrespective of height. Nothing about the floating LP optimum is needed for the proof.

## 4. What is not excluded by this certificate

The four remaining denominators 15,16,18,22 have actual finite residue banks passing every divisor grid of 6q in the same format (including the active pair 1,q−1). For example:

- q=15: 1,2,14,34,38,46,56,58,72,80,82
- q=16: 1,9,15,21,27,33,39,51,72,93
- q=18: 1,15,17,29,31,39,59,70,94,96,97,99
- q=22: 1,21,35,47,49,59,61,95,107,109,119,120,121.

Where needed add unused positive residues outside the multiples of q to reach 13; adding a speed does not invalidate any of these covering rows. This is **only** a signed modular test at the stated grids (not an actual low continuous maximum; divisors not in the chosen row set are not asserted). It shows the proof must interrogate additional denominators or stronger structural constraints. We do not extrapolate infeasibility or feasibility from the heuristic search of other moduli.

## 5. Archive connections and replay

Three separate historical lenses:
- [Rule 126 transport path dual](https://github.com/eliottcassidy2000/math/commit/c817fc41edde86521a0ea4967df21c515753ca62) extracts a literal inequality without trusting an optimizer. The signed-grid certificates have the same distinction between finding and checking a dual.
- [Gilbreath raw101 weighted overlap guard](https://github.com/eliottcassidy2000/math/commit/a4707d32b8497c717796cc97135e6821bc57ac3d) tracks the union of covered sites, not separately optimized endpoints. Here the per-residue total load enforces exactly that joint accounting.
- [Exact integer prime-fence duals](https://github.com/eliottcassidy2000/math/commit/ff4a190fa6b4cb413edb6838dc528f42b83a1fc7) use rational verification of integer weight arrays. The pinned pair is the extra structural mark which makes our narrow margins rigorous.

[Abstract-structures' dual tight-pair projective-plane cover](https://github.com/eliottcassidy2000/abstract-structures/commit/48cb9bddabec9341f0cd186bc0e72c469e1cd79b) is a different incidence problem where a fractional certificate forces exact obstruction; [translations' randomized syndrome dual](https://github.com/eliottcassidy2000/translations/commit/86b2e4342ac0a65ddfd2b61ce50c2318b94a3387) also keeps the full support. Numerology search for 24/30 returned no indexed hit; no numerical coincidence is used. Peer [adjacent triple progression cap](https://github.com/eliottcassidy2000/each-problem/commit/d185824fb898aa8af254bbc3afaf78071464005e) similarly proves every integer in a progression with a finite exact certificate rather than an observed sample. The present argument counts actual signed contacts, not that different stochastic cover event.

All 1,091 residue columns were checked exactly. The following is the full certificate and stand-alone verifier. It uses only Python standard library, no LP package.

```python
D = {"20,1,8":[[10,9,0,0,999999],[16,15,0,0,999999],[20,17,-1,0,277489],[20,17,0,1,277489],[20,13,-1,0,179119],[20,13,0,1,179119],[20,11,-1,0,341561],[20,11,0,1,341561],[40,37,-2,1,4937],[40,37,-1,2,4937],[40,33,-1,2,53876],[40,31,-1,2,6554],[40,29,-2,1,10184],[40,27,-2,1,37716],[40,27,-1,2,91592],[80,67,-4,3,1529],[80,67,-3,4,1529],[80,61,-3,4,143906],[80,57,-4,3,101553],[80,57,-3,4,17371],[80,51,-4,3,32006],[80,51,-3,4,9382],[80,49,-4,3,22624],[80,43,-4,3,84181],[80,41,-4,3,186259],[80,41,-3,4,42353],[160,151,-8,7,2418],[160,149,-7,8,117051],[160,147,-7,8,71482],[160,141,-8,7,60993],[160,141,-7,8,115201],[160,139,-7,8,512962],[160,137,-7,8,300675],[160,133,-8,7,306333],[160,131,-8,7,153344],[160,129,-8,7,371559],[160,127,-7,8,158540],[160,123,-8,7,1073],[160,123,-7,8,226131],[160,121,-7,8,184646],[160,119,-7,8,301460],[160,117,-8,7,58075],[160,113,-8,7,444484],[160,111,-8,7,254041],[160,109,-8,7,379661],[160,107,-8,7,311910],[160,103,-8,7,254640],[160,99,-7,8,124583],[160,97,-8,7,343131],[160,91,-7,8,203769],[160,89,-7,8,339973],[160,87,-8,7,395445],[160,83,-7,8,372661],[160,81,-7,8,231893]],"20,3,8":[[10,9,0,0,999999],[16,15,0,0,999999],[20,19,-1,0,277489],[20,19,0,1,277489],[20,17,-1,0,333191],[20,17,0,1,333191],[20,11,-1,0,224915],[20,11,0,1,224915],[40,37,-2,1,1814],[40,37,-1,2,16739],[40,31,-1,2,8079],[40,29,-2,1,83512],[40,23,-1,2,14924],[40,21,-2,1,4937],[40,21,-1,2,4937],[80,77,-4,3,9382],[80,77,-3,4,32006],[80,73,-4,3,186259],[80,73,-3,4,42353],[80,67,-4,3,143906],[80,63,-3,4,22624],[80,59,-4,3,84181],[80,51,-4,3,1529],[80,51,-3,4,1529],[80,41,-4,3,101553],[80,41,-3,4,17371],[160,157,-7,8,379661],[160,153,-7,8,301460],[160,149,-7,8,306333],[160,147,-8,7,45633],[160,147,-7,8,78949],[160,143,-7,8,371559],[160,139,-7,8,227204],[160,137,-8,7,339973],[160,133,-8,7,512962],[160,131,-7,8,71482],[160,129,-7,8,444484],[160,127,-7,8,231893],[160,123,-7,8,117051],[160,121,-7,8,300675],[160,119,-8,7,254640],[160,117,-7,8,203769],[160,111,-7,8,158540],[160,103,-8,7,2418],[160,101,-8,7,58075],[160,99,-8,7,101553],[160,99,-7,8,271108],[160,97,-7,8,254041],[160,93,-8,7,176194],[160,91,-7,8,311910],[160,89,-8,7,146262],[160,89,-7,8,249182],[160,87,-8,7,184646],[160,83,-7,8,153344],[160,81,-7,8,343131]],"20,7,24":[[10,9,0,0,641715],[12,11,0,0,244190],[15,14,0,0,358284],[16,15,0,0,755809],[20,19,-1,0,267331],[20,19,0,1,267331],[20,13,-1,0,357503],[20,13,0,1,357503],[20,11,-1,0,240519],[20,11,0,1,240519],[40,33,-2,1,35442],[40,33,-1,2,35442],[40,21,-2,1,32299],[40,21,-1,2,32299],[60,59,-3,2,52960],[60,59,-2,3,15695],[60,53,-3,2,7143],[60,53,-2,3,3087],[60,49,-3,2,4651],[60,47,-3,2,4056],[60,41,-3,2,37265],[60,31,-3,2,8967],[60,31,-2,3,4316],[80,77,-3,4,6547],[80,71,-3,4,52315],[80,67,-4,3,51236],[80,67,-3,4,51236],[80,63,-4,3,1886],[80,63,-3,4,8433],[80,51,-4,3,132038],[80,51,-3,4,14918],[120,113,-6,5,59612],[120,109,-6,5,176702],[120,107,-5,6,19695],[120,97,-5,6,166520],[120,91,-5,6,81008],[120,89,-6,5,21503],[120,89,-5,6,168329],[120,79,-6,5,12403],[120,77,-6,5,168219],[120,77,-5,6,1699],[120,73,-6,5,24579],[120,73,-5,6,39756],[120,71,-6,5,110885],[120,67,-6,5,64131],[120,61,-6,5,31348],[160,157,-8,7,262581],[160,153,-7,8,135266],[160,151,-7,8,143540],[160,149,-8,7,78485],[160,147,-7,8,101325],[160,143,-8,7,126388],[160,141,-7,8,137968],[160,139,-7,8,106637],[160,133,-7,8,58745],[160,131,-8,7,106929],[160,129,-8,7,98379],[160,127,-7,8,219563],[160,121,-8,7,129682],[160,119,-8,7,208902],[160,117,-8,7,86064],[160,117,-7,8,112185],[160,113,-8,7,70317],[160,109,-8,7,186762],[160,107,-7,8,191648],[160,103,-8,7,181535],[160,101,-8,7,143516],[160,101,-7,8,122045],[160,97,-8,7,205050],[160,93,-7,8,61611],[160,89,-8,7,111452],[160,87,-7,8,7232],[160,83,-8,7,133587],[160,81,-8,7,246744],[240,233,-11,12,49855],[240,229,-11,12,38660],[240,227,-12,11,61856],[240,227,-11,12,36995],[240,223,-12,11,24708],[240,217,-12,11,9835],[240,209,-12,11,41228],[240,209,-11,12,2568],[240,199,-12,11,28315],[240,199,-11,12,7550],[240,193,-12,11,102130],[240,187,-12,11,67929],[240,181,-11,12,11608],[240,179,-11,12,10386],[240,161,-11,12,65366],[240,157,-12,11,42883],[240,157,-11,12,28009],[240,133,-12,11,33023],[240,127,-12,11,57311],[240,121,-12,11,87353],[480,473,-24,23,4135],[480,467,-24,23,18801],[480,463,-24,23,10519],[480,461,-24,23,37881],[480,457,-23,24,99762],[480,451,-23,24,35840],[480,449,-23,24,12966],[480,439,-23,24,2438],[480,437,-24,23,41988],[480,433,-24,23,28423],[480,431,-23,24,63562],[480,421,-23,24,18565],[480,419,-23,24,26922],[480,403,-23,24,17343],[480,397,-23,24,11109],[480,389,-23,24,113958],[480,383,-24,23,7837],[480,379,-23,24,50725],[480,377,-24,23,74804],[480,373,-23,24,9377],[480,367,-24,23,38939],[480,367,-23,24,7946],[480,359,-23,24,3132],[480,349,-23,24,6697],[480,323,-23,24,4388],[480,319,-23,24,11007],[480,317,-24,23,42931],[480,311,-23,24,9901],[480,307,-24,23,70070],[480,301,-24,23,2566],[480,299,-24,23,30239],[480,289,-24,23,25297],[480,251,-24,23,36677]],"20,9,8":[[10,9,0,0,999999],[16,15,0,0,999999],[20,19,-1,0,348116],[20,19,0,1,348116],[20,17,-1,0,179119],[20,17,0,1,179119],[20,13,-1,0,277489],[20,13,0,1,277489],[40,37,-2,1,37716],[40,37,-1,2,91592],[40,27,-2,1,4937],[40,27,-1,2,4937],[40,23,-1,2,53876],[40,21,-1,2,3629],[80,69,-3,4,143906],[80,67,-4,3,84181],[80,59,-4,3,32006],[80,59,-3,4,9382],[80,49,-4,3,186259],[80,49,-3,4,42353],[80,47,-4,3,17371],[80,47,-3,4,101553],[80,43,-4,3,1529],[80,43,-3,4,1529],[80,41,-4,3,22624],[160,159,-7,8,2418],[160,157,-8,7,304803],[160,157,-7,8,1529],[160,153,-7,8,343131],[160,151,-7,8,231893],[160,149,-7,8,124583],[160,147,-8,7,57002],[160,147,-7,8,1073],[160,141,-8,7,117051],[160,139,-8,7,153344],[160,137,-7,8,444484],[160,133,-7,8,372661],[160,129,-7,8,301460],[160,127,-7,8,300675],[160,123,-7,8,71482],[160,121,-8,7,371559],[160,119,-7,8,254041],[160,113,-8,7,254640],[160,111,-8,7,184646],[160,109,-8,7,512962],[160,103,-8,7,158540],[160,101,-8,7,76749],[160,101,-7,8,302911],[160,99,-8,7,203769],[160,97,-7,8,395445],[160,93,-7,8,227204],[160,91,-8,7,176194],[160,83,-7,8,311910],[160,81,-7,8,339973]]}
from fractions import Fraction as F
from math import gcd
import json
def hit(v,r,j,a,b):
 return a<=(v*j-a)%r+a<=b
cnt=0
for q,L,small,grid in [(24,96,[12,16],[(24,F(1,4)),(96,F(1,8))]),(30,90,[10,15,18],[(30,F(1,6)),(90,F(1,6))])]:
 C=[(r,1,0,0,F(1)) for r in small]
 for r,w in grid:
  h=r//q
  for j in range(1,r):
   if gcd(j,r)==1:C.extend([(r,j,-h+1,h,w),(r,j,-h,h-1,w)])
 for v in range(1,L):
  if v%q:
   assert sum(w for r,j,a,b,w in C if hit(v,r,j,a,b))<=1;cnt+=1
 value=sum(w for r,j,a,b,w in C);assert value>13
 print(q,'bound',value)
for key,rows in D.items():
 q,p,m=map(int,key.split(','));L=q*m
 for r,j,a,b,w in rows:
  assert L%r==0 and gcd(j,r)==1 and w>0
  h=r//q
  assert (r<q and (a,b)==(0,0)) or (r%q==0 and (a,b) in [(-h+1,h),(-h,h-1)])
  assert not hit(p,r,j,a,b) and not hit(q-p,r,j,a,b)
 for v in range(1,L):
  if v%q:
   assert sum(w for r,j,a,b,w in rows if hit(v,r,j,a,b))<=1000000;cnt+=1
 value=2+F(sum(w for r,j,a,b,w in rows),1000000);assert value>13
 print(q,p,m,'bound',value)
print('column checks',cnt)
# Check the smaller surviving banks against the identical grid rule.
banks={15:[1,2,14,34,38,46,56,58,72,80,82],
       16:[1,9,15,21,27,33,39,51,72,93],
       18:[1,15,17,29,31,39,59,70,94,96,97,99],
       22:[1,21,35,47,49,59,61,95,107,109,119,120,121]}
for q,V in banks.items():
 L=6*q
 for r in range(2,L+1):
  if L%r or (r>=q and r%q):continue
  if r<q:assert any(v%r==0 for v in V);continue
  h=r//q
  for j in range(1,r):
   if gcd(j,r)==1:
    for a,b in [(-h+1,h),(-h,h-1)]:
     assert any(hit(v,r,j,a,b) for v in V)
```
