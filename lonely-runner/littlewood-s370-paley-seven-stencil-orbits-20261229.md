# S370 transfer — a literal Paley-seven carrier for the 56/14/42 stencil split

Pass 1619, actual1355/raw1356. Source [S370](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59899), [atlas](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/chirality-perspective-atlas-s370.md), and [census](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chirality_perspective_atlas_s370.out). The previous [Fano-tetrahedral model](https://github.com/eliottcassidy2000/each-problem/commit/c9eb56e7052d20f6de66c2ad04b46638a70c46f7) and [perspective correction](https://github.com/eliottcassidy2000/each-problem/commit/78a71fc6eeafe2332f21d7c59aae6d06d089501d) are distinct from the Paley construction below.

## Exact cycle register
Let T be the tournament on Z/7 with steps Q={1,2,4}. Its affine group G={x→a+d x:a∈Z/7,d∈Q} has order21 and acts sharply transitively on directed arcs (and on their underlying pairs).

Triangles: the only ordered step multiset of length3 summing to zero modulo7 is {1,2,4}. Up to cyclic rotation it has two cyclic orders, giving the translates of the cycles (0,1,3) and (0,2,3), seven each. The two translation orbits are the two Fano planes.

Pentagons: normalize the complement arc to 0→1 by the unique affine transformation. Exactly two directed cycles on the surviving five sites exist:
- (2,4,6,3,5), steps (2,2,4,2,4), missing step1;
- (2,6,3,4,5), steps (4,4,1,1,4), missing step2.
This is a 24-permutation check fixing site2. Hence every directed complement arc a→a+d has two distinct pentagons, distinguished by whether the missing step is d or 2d. G acts separately on the two types, both regular orbits of size21. Thus 42=7*3*2, with a named start, direction and binary switch, not just a support count.

Heptagons: write a,b,c for numbers of steps 1,2,4. Nonnegative a+b+c=7 and a+2b+4c=0 mod7 give exactly the three constant multisets and the three cyclic rotations of (1,2,4). Each constant step makes one heptagon. For a=1,b=2,c=4, start the cyclic word at its unique step1 and choose positions of the two 2s among the remaining six. Fifteen options, and only (1,4,4,2,2,4,4) has all seven partial sums distinct. Multiplication by d cyclically rotates the multiplicities, so there are precisely 7*3=21 mixed heptagons, one regular G-orbit. The three constant heptagons form a separate orbit of size3.

## Explicit LRC stencil map (all 56, not ordinary tournament classes)
Take s odd mod14 and name x=s mod7. In the S367 half-turn vector 7 e_6, the two widest mirror stencils (width 1/728) map to x plus the two triangle base cycles. For the other three widths (1/1386,1/1176,1/882), assign d=1,2,4 respectively, and map lower/upper alpha to the two normalized pentagon types transported by x+d v. This yields a bijection to all 14 triangles plus 42 pentagons of Paley7. The cyclic shift x increments the first coordinate in both models, and the LRC mirror switches the two named types (for pentagons, alternatives on exactly the same support). This is stronger than the raw count 56: the full shift fibers, widest-pair layer and three interior widths are retained. It is a specified map using a width-order convention; it is not derived from actual runner speeds.

The mirror on pentagons is **not** actual converse of the tournament. The anti-map v→1-v swaps the two complement endpoints and, when the cycle direction is reversed, fixes each of the two normalized cycles individually. A support-choice flip and actual converse are distinct operations. For triangles, negation plus reversing the cycle interchanges the two translation orbits (e.g. {0,1,3} negates to {0,4,6}, a translate of {0,2,3}). Thus even the two layers have different converse behavior.

## Why the extra 44 has no equivariant cycle-by-cycle interpretation
Cycle count 80 = 14+42+21+3. Support count36 = 14+21+1. The support excess 44 = 21+21+2 is a cardinality difference, but that difference is NOT an actual G-set. Take g:x→2x. Every pentagon cycle and pentagon support lies in a regular G-orbit, hence none is fixed; triangle cycles and their supports are in equivariant bijection so cancel. The mixed heptagon orbit is free, and the three constant-step cycles are cyclically permuted by g, so none of the 24 heptagons is fixed. Yet the sole full support is fixed. Therefore the formal difference of cycle and support permutation characters at g is -1. An honest set has a nonnegative fixed-point count. In particular there is no G-equivariant selection of one representative cycle per support; the full support is the obstruction (the 5-supports do admit two different equivariant choices). The 44 chiral six-tournament classes are consequently not identified by a natural G-equivariant surplus construction. A non-equivariant selection would require breaking an additional symmetry (e.g. one chosen Q step to represent full support).

## Base-42 correction
The archive filters the twelve representatives 0<=r<42 coprime to42 by r=1 mod12 and obtains four representatives. That predicate is NOT a residue-class property mod42 (since 42=6 mod12). For a periodic sieve the joint modulus is lcm(42,12)=84, with 24 units. CRT gives six hard lifts (r=1 mod12 and any nonzero class mod7) and eighteen others, i.e. a literal six-by-four array of unit types with one hard row. Reducing mod42 identifies lifts separated by42: six possible hard-projection classes (r=1 mod6), each with exactly one hard and one easy lift mod84, and six classes (r=5 mod6) with both lifts easy. The earlier 4+8 count is therefore a representative-window observation, not a valid decomposition of prime residue classes. This does not decide Erdős–Straus; it fixes the finite classification being used.

## Replay
```python
from itertools import permutations, combinations
Q={1,2,4}; ok=lambda a,b:(b-a)%7 in Q
def cycles(S):
    S=sorted(S); a=S[0]
    return [(a,)+w for w in permutations(S[1:]) if all(ok(u,v) for u,v in zip((a,)+w,w+(a,)))]
assert sum(len(cycles(S)) for S in combinations(range(7),3))==14
assert cycles(range(2,7))==[(2,4,6,3,5),(2,6,3,4,5)]
assert all(len(cycles(S))==2 for S in combinations(range(7),5))
assert len(cycles(range(7)))==24
words=[]
for i,j in combinations(range(1,7),2):
    w=[1]+[4]*6; w[i]=w[j]=2
    sums=[sum(w[:r])%7 for r in range(7)]
    if len(set(sums))==7: words.append(w)
assert words==[[1,4,4,2,2,4,4]]
from math import gcd
U=[r for r in range(84) if gcd(r,84)==1]
assert len(U)==24 and sum(r%12==1 for r in U)==6
```
All exact small enumerations checked at root. Structural proof uses the affine action, not fitting a numerical count. No general LRC, Erdős–Straus, or Chan–Pak proof follows.

Historical links: [Paley two Fano systems / named triangle repair](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/erdos151-seven-color-exact-template-atlas-fano-tetrahedral-repair.md); [two Fano 14/42 marking](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_mod6_20260922_paley_fano_octonion_design.md); [paired CRT phase overlap](https://github.com/eliottcassidy2000/each-problem/commit/142dd325aee4d9ceceb047adc00036e761701886); [peer named cycle-support compiler](https://github.com/eliottcassidy2000/each-problem/commit/9ec033bafffc40a9ac50a7fab243b3f92f87e8a1).