# Transfer 2027 — exact signed finite residue register for the seven-tail mass budget

Archive https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57196 (S581). Full CRT alignment moduli can become huge; here the relevant physical mass register instead has exactly 840 residues. Use the actual six-component G of transfer 2025, length L=8/35, and let B_w be its bad part for w at threshold 1/14. Define the integer cumulative function

    F(x)=120 floor(x/840)+min(r,60)+max(0,r−780), r=x mod840.

It is the primitive of the bad-stripe indicator in scaled integer coordinate; on full periods its slope average is 1/7. Every endpoint of G has denominator dividing 840. For each component (a,b), take integer x=840wa,y=840wb, and put

    E(w)=Σ_components [7(F(y)−F(x))−(y−x)].

Then exactly

    |B_w| = L/7 + E(w)/(5880 w).

The centered primitive is periodic, so E(w) depends only on w mod840. It is a signed residue-state automaton: positive, zero, negative states are exact surplus/neutral/deficit. This avoids replacing physical interval information by arbitrary midpoint owners.

Exact finite census over 0≤w<840: max E=3000 (uniquely at residue 750), min E=−3000, 412 positive residues. Thus each speed contributes at most 25/(49w) excess, reducing the critical seven-speed surplus to at most 25/(7m), m the least speed. Because a cover has depth k≥1 everywhere, its pair overlap sum satisfies

    Σ_{i<j}|B_i∩B_j| = ∫ binom(k(t),2) ≤ (7/2)∫(k(t)−1)
                    ≤ 25/(2m).

In particular if all 21 pair masses exceed 25/(42m) a cover is impossible. This exploits the whole pair bank instead of subtracting only one overlap. More generally a branch with some known speeds can use their actual signed excess and any known pair overlaps; if even the remaining absolute surplus cannot pay those overlaps, prune. No equivalence between residue sign and cover is claimed.

Exact replay:
```python
from fractions import Fraction as Q
G=[(Q(1,14),Q(13,84)),(Q(15,84),Q(13,70)),(Q(15,70),Q(13,56)),(Q(15,56),Q(13,42)),(Q(15,42),Q(27,70)),(Q(29,70),Q(13,28))]
def F(x):
    t,r=divmod(x,840)
    return 120*t+min(r,60)+max(0,r-780)
E=[]
for w in range(840):
    E.append(sum(7*(F(int(840*w*b))-F(int(840*w*a)))-int(840*w*(b-a)) for a,b in G))
assert max(E)==3000 and min(E)==-3000
assert [i for i,x in enumerate(E) if x==3000]==[750]
assert sum(x>0 for x in E)==412
```
All results were replayed in integer arithmetic. No arbitrary multiplier CRT lcm or cap on every coordinate was assumed.

## Lateral sources
- https://github.com/eliottcassidy2000/math/commit/673f7631d81c148413f2bd96bdaa79fe5a7d5d11 — opus-2026-06-03-S592: THM-402 (round=>chi<=2, chi=2 on tight set), THM-403 (cyclotomic witness orbit), sporadics<=>2n-1 composite=prime-3 at n=14 (HYP-2136)
- https://github.com/eliottcassidy2000/math/commit/9babc14d73b176cf06e5a43bf73023ec48d2b2ad — opus-2026-06-03-S594: overnight capstone -- THM-404 (doubling dichotomy) + n=14 residual prime-decomposition 2/3/7
- https://github.com/eliottcassidy2000/math/commit/198c46274a5e29c487ed14f95ea9618e5fea6798 — opus-2026-03-20-S92m: l-torsion progress — K_3 obstruction verified n=3-6, chain complexes TORSION-FREE at all n≤6 (all primes), Reidemeister torsion tau=sqrt(125)=5sqrt(5) for 2 classes, forbidden C(7,k) connection specific to p=7
