# One Eisenstein marginal determines a single orbit, not a mixture

Complement to the [prime-power wall and diagonal CRT counts](https://github.com/eliottcassidy2000/each-problem/commit/e8f1969b8f3cf3e101abe93bd37ba78dc67cfa40). Here the direction is (1,0) and the observation is its histogram on a **single complete global orbit**, taken after CRT. Neither one chosen point's coordinate nor the list of independent local histograms is the observation.

For any modulus M, write an Eisenstein point x+yω as the triple

    (a,b,c)=(x,y−x,−y),   a+b+c=0 mod M.

Its inverse is (x,y)=(a,−c). Multiplication by ω cyclically permutes the triple, negation changes all three signs, conjugation acts by negation and a transposition. Thus D₆ acts as all permutations and common sign. No division by 2 or 3 is needed.

Fold a residue to its class [r]={r,−r}. The first-coordinate distribution of the uniform orbit, folded, is exactly the empirical distribution of [a],[b],[c], with multiplicities: a uniform group element samples an orbit uniformly, even at nontrivial stabilizers. **This determines the entire orbit.** Match the three folded entries of two putative preimages by permutation. The signs can now differ on at most one index after a possible common negation. Subtracting the two zero-sum equations gives 2a_i=0 at that index, so the sign change does nothing. The same proof holds over every abelian group.

For a decoder, try the at most four relative sign choices and keep any zero-sum lift. A wall fixed by plain conjugation has triple (x,−x,0), while one fixed by negative conjugation has (x,x,−2x). A local reduction of the decoded triple therefore reads both reflection families, including the ramified switch, with no choice of a global representative needed to report the conjugacy class of the stabilizer. At higher stabilizers simply test all twelve actions, rather than forcing a single reflection type.

### The cost of forgetting

* **Multiplicity.** Modulo 25, points (5,10) and (10,20) have the same norm zero and folded supports {5,10}. Their triples of folded values are 5,5,10 and 5,10,10. They are different orbits.
* **Relative phase and mixtures.** Modulo 77 combine (1,2,−3) mod 7 with a permutation of (1,2,−3) mod 11, by coordinatewise CRT. These local triples are free, the six relative permutations distinct. All resulting points have norm 7 mod 77. The three even permutations give representatives (1,3),(57,10),(8,31), and the three odd give (1,31),(57,3),(8,10). The two banks have identical summed first-coordinate histograms even before folding: across each bank, each ordered pair of local slots occurs once, then both signs are equally frequent. Folded, the combined multiset on either side is {1,2,3,8,10,20,23,30,31}. Thus the observation separates all single orbits but not uniform three-orbit mixtures even with the norm and both local orbits supplied.

### Finite cross-check

All 180440 pairs for 2≤M≤81 were checked by comparing the two keys below, and the two banks above by reducing each folded key directly.

```python
from itertools import permutations
for m in range(2,82):
    seen={}
    for x in range(m):
        for y in range(m):
            t=(x,y-x,-y)
            key=tuple(sorted(min(a%m,-a%m) for a in t))
            orbit=min((s*a%m,-s*c%m) for a,b,c in permutations(t) for s in [-1,1])
            assert seen.setdefault(key,orbit)==orbit
```
