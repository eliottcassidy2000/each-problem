# S329 transfer: the missing thirteenth residue, and a corrected positive both-clean construction

Pass 203, final-index 3914. Source [THM-900](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-900-guy-square-triangular-bothclean.md) and [literal search script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/bothclean_search_guy_weave_opus_S329.py).

## The exact diagnosis
The script asks for 13 speeds while prohibiting both residue zero mod13 AND all repeated residues:
```python
if cand % 13 == 0: ok = False
...
if ok and any(cand % 13 == s % 13 for s in S): ok = False
```
Those two requirements alone cap every accepted packet at 12. No search, whatever its running time, can return 13 under those constraints. The archived greedy failure below 25000 is not evidence of a Farey-packing obstruction. Moreover, the code only checks sums of different entries, not doubles; that narrower test is not the full Sidon condition. The theorem statement lists only Sidon, Y*>=40 and no multiples of13. The literal Y* uses q<=13 but no cap on p; we honor that stronger version.

## Corrected existence theorem
Remove the extraneous distinct-residue rule (retain no zero residues). The full Sidon and Y* conditions coexist at max2958:
```
V = 1730, 1840, 1895, 1935, 1986, 2063, 2195, 2282, 2352, 2619, 2725, 2800, 2958
residues modulo 13 = 1, 7, 10, 11, 10, 9, 11, 7, 12, 6, 8, 5, 7
```
All 91 unordered pair sums including doubles are distinct. For every a<b in V,
```
min_{1<=q<=13, p>=1} |qb-pa| >= 40,
```
and equality occurs at (a,b,p,q)=(1895,1935,1,1). Thus this is also a construction for the weaker printed p,q<=13 condition. The exact Bonferroni-5 bound over the whole circle at lambda=1/13 is
```
B5 = 4977477512409718023162202866676/113623794976205306010984910981200
   = 0.043806647308797284... > 0.
```
True uncovered mass 12631468692425977819714996635648/113623794976205306010984910981200 = 0.11116922027706622... . This directly refutes emptiness of the stated three-condition regime below25000. The literal four-condition regime is empty at every scale by pigeonhole. The conclusion that prefix decompositions are necessary does not follow for either.

## Exact replay
```python
from math import gcd,lcm,comb
from collections import defaultdict
V=[1730,1840,1895,1935,1986,2063,2195,2282,2352,2619,2725,2800,2958]
assert len({a+b for i,a in enumerate(V) for b in V[i:]})==91
assert all(v%13 for v in V)
def beat(a,b):
    return min(min(abs(q*b-p*a) for p in {max(1,q*b//a),max(1,q*b//a+1)}) for q in range(1,14))
assert min(beat(a,b) for i,a in enumerate(V) for b in V[i+1:])==40
L=lcm(*V); D=13*L
events=defaultdict(int)
for v in V:
    s=L//v
    for j in range(v):
        events[(13*j+1)*s]-=1
        events[(13*(j+1)-1)*s]+=1
h=[0]*14; N=13; left=0
for t,k in sorted(events.items()):
    h[N]+=t-left
    N+=k; left=t
h[N]+=D-left
assert sum(h)==D
B=h[0]-sum(comb(j-1,5)*h[j] for j in range(6,14))
assert B==4977477512409718023162202866676
assert h[0]==12631468692425977819714996635648
```
Arithmetic replay processed 58760 signed events. Search was greedy across randomized samples; caps1500,2000,2500 reached 8,10,12 slots in tested trials, cap3000 reached13. No optimal maximum-cap claim. The S328 smaller max1397 witness was only clean against exact small reduced pair ratios; its actual Y* equals1, so this is a genuinely stronger construction.

## Transfer dictionary
S329 Guy/Sidon quadruples are an analogy, not equality of invariants. In the cyclic crossing problem a four-tuple carries a drawing order; in the Sidon problem it carries one shared sum. S321 Farey mass supplies an arithmetic phase observer; S124 coordinatewise-nonresonance counterexample explains why low-order pair rules are not sufficient globally; S303 residue-saturation tight family shows how an overly strong finite residue condition can be an artifact of the model. Peer Klein S269 physical metric tariff similarly distinguishes an abstract completion from an actually realizable one. Here the finite residue budget is exactly the obstruction of the *script*, not of the global theorem.
