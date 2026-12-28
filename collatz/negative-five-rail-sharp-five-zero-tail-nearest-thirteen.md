# Negative-five rail: sharp five-zero tail creates a stable nearest gap 13

After the [pure repeated-110 exclusion](https://github.com/eliottcassidy2000/each-problem/commit/b03611a083115e3296ffbd587a1e0c75d44239b2), the first fixed all-even tail that restores a smaller equal-clock rival is exactly five zeros (for sufficiently large r). On the word w_r=(110)^r 00000, the nearest positive displacement is exactly 13 for every r≥30. All positive admissible sources then stay strictly above their starting height throughout the prefix and five-zero tail, since even the final multiplier (9/8)^r/32>1.

This is a stable infinite family of non-unit nearest gaps; it does not by itself establish unbounded finite nearest displacement.

## 1. Tail test

Let x≡−5 mod8^r with the prescribed tail, and compare y=x−δ. On the ghost of y after 3r genuine shortcut steps starting at −5−δ, write the magnitude M>0 and let k'=2r−j be its actual odd count. A putative rival tail v of B steps must have j odds to match the whole x clock (0≤j≤B). Write its usual shortcut constant C(v). Affine equality evaluated at the negative ghosts is then exactly

3^j M−C(v)=5.

Conversely if this equality holds, the ghost prefix and chosen rival tail form an affine word with equal count and correct difference, hence the parity-residue theorem gives the exact same positive endpoint from y on the source class shifted by −δ. The artificial all-even x tail on the negative ghost need not be a physical negative trajectory; only the first 3r ghost steps are used as actual parity.

For B≤5 this tiny tail bank is obtained from the following exhaustive replay (words with duplicate output pair are intentionally merged):

```python
from itertools import product
banks=[]
for B in range(6):
    R=set()
    for w in product((0,1),repeat=B):
        C=0;j=0
        for i,b in enumerate(w):
            if b:C=3*C+2**i;j+=1
        if (5+C)%3**j==0:R.add(((5+C)//3**j,j))
    banks.append(R)
assert banks[0]=={(5,0)}
assert banks[1]==banks[2]=={(5,0),(2,1)}
assert banks[3]==banks[4]=={(5,0),(2,1),(3,1)}
assert banks[5]=={(5,0),(2,1),(3,1),(7,1),(3,2),(5,2),(2,3),(3,3)}
```

## 2. No rival with B≤4 and r≥11

The pair (M,j)=(5,0) is impossible for δ>0 by the pure repeated-110 exclusion. For the other possibilities M=2 or 3, j=1, a negative-magnitude trajectory would go from 5+δ≥6 to M≤3 in 3r steps with 2r−1 odds and r+1 evens. It cannot visit 1 or the cycle {5,7,10}. The odd site 3 can occur at most once before reaching 2 or 3. All other odd sites are ≥9, multiplying by at least 13/9. A step from 3 has multiplier 4/3. Hence the total multiplier is at least

(13/9)^(2r−2)·(4/3)/2^(r+1) = (54/169)(169/162)^r > 1/2 for r≥11,

where the last comparison follows already at r=11 from 108·169^10>162^11. Yet M/(5+δ)≤1/2. Contradiction. This excludes ALL finite displacements on these four short boundary tails, not just a search up to a constant.

## 3. The five-zero witness and minimality

For δ=13 the rival ghost starts at magnitude 18 and follows

18→9→13→19→28→14→7.

This takes six shortcut steps with three odds; continuing around the 7→10→5→7 cycle supplies at time 3r (for all r≥2) the state (M,j)=(7,1). Tail v=00001 has C=16,j=1, so 3·7−16=5. The exact rival word is the reverse-sign negative-ghost prefix 011100 followed by (101)^(r−2), then 00001 (the bit word is an ordinary positive parity word on the translated source class). They meet at the specified full clock 3r+5 and the same total 2r odds. For r≥30 the source x is strictly pre-drop as noted above, and all odd-positive lifts x≥13 are valid; the least positive source residue is in fact much larger.

Exclude δ=1,...,12 by the actual short negative ghost orbits of m=6,...,17. For r≥10 their exact endpoint/deficit classifications are:
- m in {6,8,11,12,15,16}: M=1, absent from the five-tail bank.
- m=7: (M,j)=(7,0).
- m=9,10: (10,0).
- m=13,14: (5,1).
- m=17: lies on its period-eleven cycle with magnitudes {17,25,37,55,82,41,61,91,136,68,34}, disjoint from any M in the tail bank.
No listed pair belongs to the five-tail bank. These classifications follow by at most eleven initial steps to the relevant cycles and by the fact that a complete three-cycle adds exactly two odd steps; they can be checked at r=10 and one subsequent period. Thus 13 is nearest for every r≥30.

This is a sharp transition: tails of length B≤4 cannot trigger any equal-clock rival at large r; the five-zero tail restores one at displacement 13 on an arbitrarily long rising rail. Appending further even letters cannot increase the nearest gap (the earlier join persists), so any unbounded finite-displacement construction must choose a different later tail or change the prefix. No convergence conclusion.
