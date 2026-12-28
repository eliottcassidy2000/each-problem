# Transfer 2715 — exact exceptional residue classes of the mod-41 witness

Source https://github.com/eliottcassidy2000/math/commit/2bdf0265dd21556e3264343cdfc3caaee3f81251 mac-mini S62. For A_m={1,...,11,13,84m}, m positive, let D(A_m) be least denominator of a reduced rational t with ||s t||>=1/14 all speeds. The archived "D=41 apex-independent" fails already at m=6. Correct law: D=41 iff m mod41 not in {0,6,12,29,35}. If m is in these residues, D=53 iff m mod53 not in {0,8,15,23,30,38,45}. Otherwise D>53 (or absent). For the core {1,...,11,13}, only denominators through 53 are 12,14,41,53. Witness numerators at 12 are 1,5,7,11; at 14 are 1,3,5,9,11,13; at 41 are 17,24; at 53 are 22,31. Exact replay:
```python
from math import gcd
C=list(range(1,12))+[13]
def ok(v,j,q): return 14*min(v*j%q,(-v*j)%q)>=q
d={q:[j for j in range(1,q) if gcd(j,q)==1 and all(ok(v,j,q) for v in C)] for q in range(2,54)}
assert {q:a for q,a in d.items() if a}=={12:[1,5,7,11],14:[1,3,5,9,11,13],41:[17,24],53:[22,31]}
assert [m for m in range(41) if not ok(84*m,17,41)]==[0,6,12,29,35]
assert [m for m in range(53) if not ok(84*m,22,53)]==[0,8,15,23,30,38,45]
```
Both 12 and 14 divide 84. At the remaining denominators sign pairs have identical clearance, giving the criterion. CRT says exact density 36/41 for first rung and (5/41)(46/53) for second. More generally for ANY finite denominator budget Q, taking m divisible by lcm(1,...,Q) kills all q<=Q; thus no raw uniform denominator bound in this family even though the core is fixed. A normalized or adaptive observer is necessary. The actual lone mass need not vanish. This is a precise arithmetic correction to the tested family, not a universal LRC disproof. 
