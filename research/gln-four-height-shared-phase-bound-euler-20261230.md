# Four distinct integer heights improve the shared-phase rounding barrier

Let A be a finite set of distinct integer heights, normalized by translation and common gcd. Consider one shared scalar phase t, and the circular point set {ta mod 1:a∈A}. Write G_A(t) for its largest cyclic gap. Put g(A)=min_t G_A(t). The worst-case sup-norm distance to arbitrary integral lifts plus a common shift, over the phase t, is (1−g(A))/2: the shortest closed arc containing the phases has length 1−G_A(t), and centering that arc gives the minimax distance.

**Theorem.** If |A|≥4 then g(A)≤4/11. Consequently the shared-phase worst-case rounding tolerance is at least 7/22, strictly exceeding the three-height lower bound 3/10.

Proof. It suffices to use four ordered heights since adding points cannot increase the largest gap. For a triple (0,a,b) with gcd(a,b)=1, the independently derived three-height formula in the shared Slack thread gives
g({0,a,b})=min_{d∈{a+b,2b−a,|b−2a|}} ceil(d/3)/d,
with the value at d=0 defined as 1/3.
For every d≥11, ceil(d/3)/d≤4/11: write d=3j+r to check all three remainders. If b≥8 then max(a+b,2b−a)≥3b/2≥12. Thus g>4/11 forces b≤7. Direct integer evaluation for coprime 0<a<b≤7 yields exactly the normalized fractions
T={1/3,2/3,1/4,3/4,2/5,3/5,1/7,6/7}.
If all four triples of a four-point set (0,x,y,z) have g>4/11, then x/z,y/z,x/y,(y−x)/(z−x) all lie in T. Check the 28 ordered distinct choices of x/z<y/z in T by cross multiplication. Exactly two choices satisfy both other ratios, giving normalized quadruples (0,1,3,4) and (0,2,3,5).
But for (0,1,3,4) take t=3/7: residues are {0,3,2,5}/7, with gaps 2,1,2,2 over 7. For (0,2,3,5), t=1/4 gives all four quarter-turns. Both prove g<4/11, a contradiction. Otherwise at least one triple already has g≤4/11. QED.

For reproducibility, the exact finite test is:
```python
from fractions import Fraction as Q
from math import gcd
T=set()
for b in range(2,8):
 for a in range(1,b):
  if gcd(a,b)!=1: continue
  ds=[a+b,2*b-a,abs(b-2*a)]
  if all(d and 11*((d+2)//3)>4*d for d in ds):
   T.add(Q(a,b))
print(sorted(T))
print([(x,y) for x in T for y in T if x<y and x/y in T and (y-x)/(1-x) in T])
```
The latter output is {(1/4,3/4),(2/5,3/5)}. All comparisons are exact. This gives a stronger lower bound, not a claim of sharpness at four heights. It assumes the three-height formula; the present proof checks the new four-height step. It applies to the shared-phase one-register model only, not the entire GLn near-span.
