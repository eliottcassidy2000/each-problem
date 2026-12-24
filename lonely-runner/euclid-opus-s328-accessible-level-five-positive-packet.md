# S328 transfer: a positive accessible 13-comb level-five packet

Pass 202, final-index 3913. [Source THM-897](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-897-level5-wall-triple-beat.md) reported three negative full packets, and explicitly asked whether a jointly additive/multiplicative-clean full 13-packet exists at accessible scales. This answers that finite existence question.

Take
```
V = 92, 224, 284, 593, 706, 745, 749, 939, 987, 1185, 1212, 1389, 1397.
```
All 91 unordered sums (including doubles) are distinct, no speed is divisible by 13, and every reduced larger member of a speed pair is at least 56. This is a Sidon set and avoids every pair ratio with reduced numerator <=55. It is primitive, max 1397.

For danger sets D_v={t mod 1 : ||vt||<1/13}, N(t)=sum 1_{D_v}(t). The actual full, unprefixed level-five Bonferroni bound is
```
B5 = integral sum_{j=0}^5 (-1)^j binom(N(t),j) dt
   = 17229213002011632318880041211/1807325253497020624600901780112
   = 0.00953298968665... > 0.
```
Actual uncovered mass = 524820064335117325468990847893/4518313133742551561502254450280 = 0.1161539824267... . This gives a strict 1/13 clearance instance by exact integral, stronger than 1/14 for this speed tuple. It is not a proof for all 13 speeds or even all Sidon sets.

## Exact histogram certificate
Let L=lcm(V), D=13L=18073252534970206246009017801120. Count lengths, in units 1/D, with N=0,...,13:
```
0 2099280257340469301875963391572
1 4797299680846291032911588256758
2 5324943995752106849796467285198
3 3513032342831629561232672060680
4 1692944517776985678593827376888
5 522766133256400151607739962652
6 102603666081911551285880325210
7 15515709368901152605440784370
8 2049108726660493611556038752
9 470709157630711858734767232
10 52271595249945162530514768
11 292342099184058558381004720
12 11463422401063747506004480
13 1990336714384693160730027840
```
The numerator of B5 over D is 172292130020116323188800412110. There are 21004 signed events, no rounding. Boundary points have zero measure. The alternating partial sum at N=0 is 1; at N>=1 it equals -binom(N-1,5), so the exact histogram proves the bound. This also shows the deep-origin penalty explicitly: N=13 contributes -792 per unit length. The 13th occupancy is not itself the only obstruction (bins6..12 also matter).

## Executable Python replay
```python
from math import lcm, gcd, comb
from collections import defaultdict
V = [92,224,284,593,706,745,749,939,987,1185,1212,1389,1397]
assert len({a+b for i,a in enumerate(V) for b in V[i:]}) == 91
assert all(v%13 for v in V)
assert min(b//gcd(a,b) for i,a in enumerate(V) for b in V[i+1:]) == 56
L=lcm(*V); D=13*L
events=defaultdict(int)
for v in V:
    s=L//v
    for j in range(v):
        events[(13*j+1)*s]-=1
        events[(13*(j+1)-1)*s]+=1
h=[0]*14; N=13; left=0
for t,delta in sorted(events.items()):
    h[N]+=t-left
    N+=delta; left=t
h[N]+=D-left
assert sum(h)==D and N==13
B=h[0]-sum(comb(j-1,5)*h[j] for j in range(6,14))
assert B==172292130020116323188800412110
assert h[0]==2099280257340469301875963391572
```
Search heuristic: deterministic 32-bit LCG seed 91224 with multiplier 1664525 and increment 1013904223, 400 distinct 13-speed samples each at caps1200 and1400, rejected repeated pair sums, 13-multiples and reduced pair ratios at most13. Trial345 at cap1400 yielded the candidate; floating scoring was only for search, final positive result is exact BigInt-event arithmetic above. This is an upper construction size, not a minimum. Cap1200 yielded no positive sampled clean set, not an exclusion proof.

## Connections and next work
S328 level-five coefficient wall, S321 Farey cell mass, S326 pair-Gram quartic excess, and S126 shortest-relation triple tube: the occupancy histogram is a strictly richer all-orders observer than the pair spectrum, and constructive nonresonance is distinct from an asymptotic hypothesis. Peer Klein S270's finite-ruler aliases remind us that a finite phase bank cannot by itself certify general global maximin. Here the entire circle, rather than a sampled phase list, is scanned. Candidate has low pair resonance but higher collisions have not been ruled out. A next goal is deterministic low-cap construction and a genuine universal error bound on a specified admissible class.
