# S88 transfer — Actual Baer/Golay bridge and sharp nine-point color observer

Source [Opus March 14 S88](https://github.com/eliottcassidy2000/math/commit/5c274c44e8db140570cc42a80e88bd012b0482f7), pass 624 raw ordinal 361. The archive suggests adding three points to a Baer partition. This is a classical geometric construction, not a new Golay discovery: [Cuypers, Mathieu-Witt designs, §6](https://hansc.win.tue.nl/mathieu.pdf#page=7) explicitly constructs S(5,8,24) with the three PSL(3,4) orbits of hyperovals and Baer planes, and [Brouwer, Witt designs/Golay codes, Thm.4.2–4.3](https://aeb.win.tue.nl/2WF02/Witt.pdf) discusses the code and line rank. The new transfer is a finite explicit determinant-color realization, a complete marked trio count, and an exact physical nine-point color-reading budget, including a lower bound for **arbitrary nonlinear fixed decoders**.

## 1. A determinant color is the extra bit

Represent PG(2,4) by nonzero F4 triples up to scalar. F4=F2[w]/(w²+w+1). Take a projective matrix g carrying the standard Fano subplane to a Baer subplane B. Define its color d(B)=det(g)∈F4^×. This is well-defined: scalar multiplication has determinant s³=1, and the stabilizer of the standard Fano subplane in the projective linear group is PGL(3,2), with determinant one. For the last fact, a Fano projective frame determines the collineation; its image inside the standard subplane is realized by a binary matrix. The three colors correspond to the three PSL(3,4) orbits.

Adjoin three physical coordinates indexed by 1,w,w². Augment each B with precisely its own determinant-color point. Exact finite construction below gives 360 generators of weight8 (120 of each color), pairwise even intersections, spanning a dimension-12 binary code G on 24 coordinates. Enumerating its 4096 vectors yields weight polynomial
    1+759 z⁸+2576 z¹²+759 z¹⁶+z²⁴.
Thus G is an explicit doubly even self-dual [24,12,8] Golay code. Its 759 weight-eight words form S(5,8,24): two distinct octads cannot share five sites because their difference would have weight≤6, and the number of five-set incidences is exactly binom(24,5).

By the actual three extra marks, octads split into:
- 0 marks: 210 symmetric differences of distinct projective lines;
- 1 mark: 360 Baer subplanes, exactly the original colored generators;
- 2 marks: 168 distinct six-site hyperovals, 56 for each pair of extra marks;
- 3 marks: 21 lines.

The two-color intersection rule is exact: among unordered distinct Baers there are 7,560 same-color intersections of size1 and 13,860 of size3; different colors meet in 0,2,4 in numbers 2,880 / 30,240 / 10,080. The added point ensures self-orthogonality, not merely matching 21+3.

## 2. Sharp code-supported color decoding

Given the unknown binary incidence vector of one of 360 Baers, how many named projective-plane point-membership bits must be read in a fixed bank S to identify its determinant color? The answer is nine; exactly 1120 nine-point banks work. This is the physical bit count, not just the number of abstract parity tests.

Write P for the puncturing of G onto the 21 projective sites. It is injective since the minimum weight is8. The extra-three-bit map P→F2³ is therefore linear and surjective (the colored generators give all three unit vectors). For each mark mask e∈F2³, the possible linear parity readers v of the 21 sites are exactly those with (v,e)∈G, by G=G^⊥. For e nonzero, minimum weight of v is 8−wt(e). The exact minimal readers are the 120 Baers for a singleton bit (cost7), 56 hyperovals for a pair (cost6), and 21 lines for all three bits (cost5). The last read is constant on Baer inputs and tells no color.

On the six-site hyperoval support v whose extra mask is a pair, the parity read on B is the XOR of the two extra bits, equivalently (up to complement) the indicator for the missing color. Two independent such color indicators suffice. Two different-color hyperovals meeting in three sites have union size9. Their XOR is another six-site hyperoval of the third extra-mask type. Hence the union computes the color with two parity tests. This is a genuine named read bank.

**Nonlinear lower bound.** Enumerating differences B△B' for different-color Baers gives 168 weight6, 1008 weight10, 360 weight14 distinct supports. Their total 1536=3·512 is exactly the number of G codewords with extra mask of weight2. (Containment is clear from adding generators; surjectivity gives 512 words per mask, and the explicit census below proves equality.) Thus a bank S that separates all colors, even using an arbitrary nonlinear decoder, has no nonzero extra-mask difference in the kernel of restriction to S on the even-extra subspace of P. The two-dimensional even-extra syndrome is therefore a linear function of the observed coordinates on this subspace: it factors through the linear restriction map. Extend its two independent coordinate functionals linearly to the observed F2^S. They correspond to two observers (v,e),(w,f)∈G with supports v,w⊆S, where the extra masks are independent modulo the all-three mask. This follows because the annihilator of the even-extra subspace in G is the single parity functional on the extra bits: extend each check to G, adding that parity if needed; then self-duality applies.

Each of v,w,v+w has a nonconstant color mask of weight1 or2 and consequently weight≥6. Therefore
    |S| ≥ |supp(v)∪supp(w)| = (wt(v)+wt(w)+wt(v+w))/2 ≥ 9.
Equality forces all three supports to be hyperovals of distinct colors, with pairwise overlaps3. This proves the sharp lower bound without making an assumption that the decoder was linear. It is not a lower bound for adaptive queries, which remain a separate problem.

Exactly 1120 optimal banks are the distinct unions of these hyperoval pairs. Count analytically: for each of the three distinct color-pairs, one hyperoval meets 20 of the other color in three sites (the 56 hyperovals in a class are point-regular with 16 through a site, so total intersection96; different colors have odd intersection, either1 or3). There are 3·56·20=3360 unordered pairs. Every bank contains exactly one hyperoval of each color, hence three such pairs: two same-color hyperovals inside a nine-set would have difference weight≤6 and no extra bits, impossible. Therefore 3360/3=1120, agreeing with direct subset enumeration. This gives a literal observer analogue of the peer projective syndrome/physical query results, without identifying the two codes.

## 3. Marked trio census and actual stabilizer

There are 3795 partitions of the 24 sites into three octads. Group by the multiset of the number of extra sites on their three octads:
    (1,1,1): 960
    (0,1,2): 2520
    (0,0,3): 315.
Exact count below. In type (1,1,1), forgetting the extra points gives a partition of PG(2,4) into three disjoint Baers; the three colors must differ. Conversely any disjoint Baer pair belongs to distinct colors by the intersection law, so its two augmented octads are disjoint. Their complement is an octad since all-ones belongs to G, and it has precisely the third color. Thus the color completion is unique and literal. The other 2835 trios are not Baer partitions. Each octad has 15 trios, and each Baer participates in eight type-(1,1,1) trios (the 16 disjoint partners come in complement pairs). A trio's full M24 stabilizer should not be confused with the subgroup preserving the three marked extra sites.

The group stabilizing that set of three in the code is PΓL(3,4): the line masks are reconstructed from octads with three extra marks, so any such permutation restricts to a collineation of PG(2,4). Conversely the linear collineations permute the extra coordinates via determinant multiplication, and Frobenius squares the determinant color. This recovers the order120960 using only the marked geometry and standard fundamental theorem of projective geometry. It is not an assertion that A6 acts as the Baer subplane carrier merely because both have size360. The S88 n=5 Hamilton value is also a separate question (the cyclic interval has H=15, not13); no arithmetic identity is inferred from cardinality coincidences.

## 4. Reproducible exact certificate

Use 2-bit field elements (0,1,w,w+1) and encode triples x+4y+16z. Normalize by first nonzero component. Sorted projective representatives:
```
[1,4,5,9,13,16,17,20,21,25,29,33,36,37,41,45,49,52,53,57,61]
```
Extra coordinate bit indices are 21,22,23 for determinant 1,2,3. One pair of hyperoval octad masks is 12606752 and 10511584 (union of lower 21 bits has weight9). One optimal bank is mask5113. Independent JS checks scanned all 181,440 invertible matrices, 64,620 Baer pairs, all 4096 codewords, and all 2^21 possible observation masks. The following equivalent Python core reproduces the matrix/code/difference/trio and optimal-bank results.

```python
from collections import Counter
from itertools import combinations
def mul(a,b):
    z=0
    while b:
        if b&1:z^=a
        b>>=1;a<<=1
        if a&4:a^=7
    return z
def tup(a):return (a&3,(a>>2)&3,(a>>4)&3)
def scale(v,k):return sum(mul(a,k)<<(2*i) for i,a in enumerate(tup(v)))
def norm(v):
    a=next(z for z in tup(v) if z)
    return scale(v,mul(a,a))
P=sorted(set(norm(v) for v in range(1,64)));idx={v:i for i,v in enumerate(P)}
def det(a,b,c):
    x,y,z=tup(a),tup(b),tup(c)
    return mul(x[0],mul(y[1],z[2])^mul(y[2],z[1]))^mul(x[1],mul(y[0],z[2])^mul(y[2],z[0]))^mul(x[2],mul(y[0],z[1])^mul(y[1],z[0]))
B={};n=0
for a in range(1,64):
    for b in range(1,64):
        for c in range(1,64):
            d=det(a,b,c)
            if not d:continue
            n+=1
            s=sum(1<<idx[norm(v)] for v in (a,b,c,a^b,a^c,b^c,a^b^c))
            assert B.get(s,d)==d;B[s]=d
assert n==181440 and Counter(B.values())=={1:120,2:120,3:120}
Gens=[s|(1<<(20+d)) for s,d in B.items()]
assert all((a&b).bit_count()%2==0 for a,b in combinations(Gens,2))
basis=[]
for v in Gens:
    for u in basis:v=min(v,v^u)
    if v:basis.append(v);basis.sort(reverse=True)
G={0}
for v in basis:G|={x^v for x in G}
assert len(basis)==12 and Counter(x.bit_count() for x in G)=={0:1,8:759,12:2576,16:759,24:1}
O=sorted(x for x in G if x.bit_count()==8);Os=set(O)
assert Counter((x>>21).bit_count() for x in O)=={0:210,1:360,2:168,3:21}
M=(1<<21)-1
diff={a^b for (a,d),(b,e) in combinations(B.items(),2) if d!=e}
assert diff=={x&M for x in G if (x>>21).bit_count()==2}
assert Counter(x.bit_count() for x in diff)=={6:168,10:1008,14:360}
trios=Counter()
for a,b in combinations(O,2):
    if a&b:continue
    c=((1<<24)-1)^a^b
    assert c in Os
    if c>b:trios[tuple(sorted((x>>21).bit_count() for x in (a,b,c)))]+=1
assert trios=={(0,0,3):315,(0,1,2):2520,(1,1,1):960}
bad=bytearray(1<<21)
for x in diff:bad[x]=1
for k in range(21):
    for x in range(1<<21):
        if x>>k&1:bad[x]|=bad[x^(1<<k)]
obs=Counter(x.bit_count() for x in range(1<<21) if not bad[M^x])
assert min(obs)==9 and obs[9]==1120
assert not bad[M^5113]
```

## Three archive lenses

* [Gewirtz primitive holonomy and 56 hyperovals](https://github.com/eliottcassidy2000/math/blob/0d9b666571cde6510ce4d3acaa876c2f3dbb09da/05-knowledge/results/moore57_primitive_holonomy_20261207/README.md): the named hyperoval families here are literally the 56-element color classes; the extra coordinate is a real parity marker, not an obstruction to Moore57 by itself.
* [Fifteen-kernel / outer twist audit](https://github.com/eliottcassidy2000/math/blob/0d9b666571cde6510ce4d3acaa876c2f3dbb09da/05-knowledge/results/session52_saturation_residues_metagraph_20261024/audit-fifteen-kernels/AUDIT.md): group equality does not identify two carrier actions. Similarly three Baer colors require an actual det character and field automorphism, not a count of three.
* [Baer-tower source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/baer_subplanes_88.py): exact point-in-subplane incidence is retained in the new affine color map.

Peer's [sampled card sums and 3-design reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/5342daaf6ca3582ad02ce7c63d0b7b73e3293311) and [all-graph adaptive read law](https://github.com/eliottcassidy2000/each-problem/commit/b07f4226a0636eb2a9d01797fc303499c8b80e81) distinguish an exact physical observation from a scalar distribution. Here the fixed nine-site threshold is exact even for nonlinear classification; adaptive color-read optimum is the next question. No claims about cryptographic security, Moore57, Pollock, or global Chan–Pak.
