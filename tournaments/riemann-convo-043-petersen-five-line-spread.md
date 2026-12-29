# Passage 35: Five-line spread and the threefold flip cover (corpus pass 43)

Source: convo.md lines 17617–18382, SHA256 ca23aca1ec1da6ceb9054a148625041145b5d1cc1b1bc252d408ac7314a16174. The passage compares the Petersen binary kernel, five ternary lines, involution/triality color defects, rational secants and Zeckendorf/Ferrers carries. Here the physical comparison labels refine the primary kernel.

## Theorem
Let E be the ten edges of K5, B the binary vertex-edge incidence, C=ker B, and Ω the all-edge vector. The binary even-cycle quotient V=(C intersect Ω^perp)/<Ω> is a symplectic four-space; its fifteen nonzero classes are uniquely represented by the fifteen four-cycles of K5. The five groups of three four-cycles sharing a missing point form a canonical Desarguesian spread of F2 two-spaces. Each of the 45 possible flips between two duads maps to its class under [ (I+B^tB)(e_u+e_v) ]. Each class has precisely three preimages: one Petersen edge and two intersecting-duad pairs. The construction is S5 equivariant. Consequently the 2-primary register and both physical sector parity bits together have exact covering radius three under single flips. Moreover, even retaining the parity of all fifteen named classes plus the Petersen-sector parity cannot certify the eight-flip C3-to-C5 rotor barrier: the image distance is exactly three in the two relative marking types, by the signed finite replay below.

## Proof
BB^t=I+J over F2 and acts identically on the even point space. Thus B^tB projects onto the cut space, complementary to C. Every cut has even size, since k(5-k) is even. The dot product on C is nondegenerate, since its orthogonal complement is the cut space. Ω is nonzero and even; the radical on its orthogonal hyperplane in C is exactly <Ω>. The resulting quotient is alternating and dimension four. This is also the critical group reduced modulo 2: the Petersen Laplacian reduces to B^tB+J. Its image on the full F2^10 is cut space plus <Ω> (a unit edge maps to its cut projection plus Ω). The augmentation-zero target gives exactly V. Reduction of the full integer image is valid because the integral augmentation-zero lattice reduces onto the even edge space. The known 2-primary exponent two identifies this mod-2 quotient with the actual primary group (see peer's Smith certificate below).

There are 5*3 four-cycles, and no two differ by Ω, since their symmetric difference has size at most eight. They exhaust the nonzero classes. In a K4 the three four-cycles are complements of its three perfect matchings, and their sum vanishes. Hence they give five pairwise disjoint binary planes. To identify the spread, choose two planes as coordinate axes and a third as graph of identity. The remaining two are graphs of invertible 2x2 matrices T,U with T-I,U-I,T-U invertible. GL2(F2) has just two elements with no fixed nonzero vector, the order-three T and T^2. This is the graph spread over F4. Its scalar C3 is the kernel of the action on its five lines: fixing the two axes and identity graph forces diag(S,S), and fixing the last graphs forces S to commute with T. Every even point permutation acts F4-linearly (the conjugation character into Aut(C3)=C2 is trivial on 3-cycles); the determinant character on A5 is trivial since A5 is simple. Thus A5 is SL2(F4) in this chart, and odd point permutations interchange the two scalar trialities. In particular a double transposition is a nontrivial unipotent with one fixed F4-line and swaps the other four in pairs, yielding triality-plus-involution orbits of sizes 3,6,6.

For disjoint duads u,v, their incidence sum is the four used points. The cut correction is the star of the unused point. Complementing by Ω leaves the square on the used points with the original matching omitted. Conversely the missing matching identifies the Petersen edge. For intersecting duads ab,ac the incidence sum is b+c. The cut correction is the cut of {b,c}; XOR with ab,ac leaves the four-cycle on b,c,d,e having b,c opposite. Conversely either of the two pairs of opposite vertices of that square identifies a unique intersecting-duad pair whose common point is the missing point a. This proves exactly 1+2 preimages, with no arbitrary labeling in the construction.

For the linear register (V, Petersen parity, non-Petersen parity), the minimal number of distinct physical flips is:
* zero class and 00: 0;
* nonzero class and 10 or 01: 1;
* nonzero class and 00: 2 (choose distinct nonzero classes summing to the target, both in one sector);
* any class and 11: 2 (one from each sector, same class if target zero);
* zero class and 10 or 01: 3 (use distinct a,b,a+b in the chosen sector; parity excludes two and a single comparison is nonzero).
This proves the sharp radius and explains why a nonzero fixed rotor syndrome is not an eight-arc lower bound. In the refined 15-class parity register, if t>0 class bits are set, choose one comparison per class and independently choose its sector to fit the prescribed sector parity. Minimum is t. For t=0, the extra parity line costs zero or two. The signed affine images below show t=3 is attainable and minimal in both relative markings tested. No actual three-flip rotor repair is asserted: the witness masks have weights 21 and 25, whereas the physical nearest-distance theorem is eight.

## Exact replay (Python 3)
```python
from itertools import combinations
E=[(1<<i)|(1<<j) for i,j in combinations(range(5),2)]
P=list(combinations(range(10),2))
def rep(x): return x^1023 if x&512 else x
def proj(i,j):
    d=E[i]^E[j]
    c=sum(1<<k for k,e in enumerate(E) if (e&d).bit_count()==1)
    return rep(c^(1<<i)^(1<<j))
v=[proj(i,j) for i,j in P]
C=sorted(set(v))
assert len(C)==15 and all(v.count(x)==3 for x in C)
sig=[(1<<C.index(x)) | (32768 if not (E[i]&E[j]) else 0) for x,(i,j) in zip(v,P)]
assert all(sum(1 for k,(i,j) in enumerate(P) if v[k]==x and not E[i]&E[j])==1 for x in C)
def S(x):
    s=0
    for k in range(45):
        if x>>k&1: s^=sig[k]
    return s
def fixed(g):
    f=[E.index(sum(1<<g[i] for i in range(5) if e>>i&1)) for e in E]
    seen=set(); origin=0; basis=[]
    for k,(i,j) in enumerate(P):
        if k in seen: continue
        a,b=i,j; mask=0
        while True:
            r=P.index(tuple(sorted((a,b))))
            seen.add(r); mask|=1<<r
            if a>b: origin|=1<<r
            a,b=f[a],f[b]
            if (a,b)==(i,j): break
        basis.append(mask)
    return origin,basis
s,bs=fixed([1,2,3,4,0])
for g in ([1,2,0,3,4],[1,3,2,0,4]):
    r,br=fixed(g)
    D={S(r^s):r^s}
    for b in br+bs:
        for k,w in list(D.items()):
            D.setdefault(k^S(b),w^b)
    def cost(k):
        return (k&32767).bit_count() or (2 if k&32768 else 0)
    assert len(D)==256
    assert min(map(cost,D))==3
    assert len(br)==15 and len(bs)==9
    k,w=next((k,w) for k,w in D.items() if cost(k)==3)
    print(g,k,hex(w),w.bit_count())
```
The five-cycle is (01234); the three-cycles are (012) and (013), representing the two relative support types under the five-cycle rotation. The affine image sizes are 256 and 256. Witness signature/mask/weight: 16418 / 0x1e519743250e / 21; 7168 / 0xa59234fbf0f / 25. All signatures in each affine image have one common nonzero coarse class (373 and 323 in the binary encoding above).

## Connections
* [Binary cut/cycle charts](https://github.com/eliottcassidy2000/math/commit/484e61c81f70e3a2a9fbfed08d68f6807c394ff5): projection before loss of labels; here the even-cycle quotient has a canonical named spread.
* [Primitive triple parent/child tree](https://github.com/eliottcassidy2000/math/commit/a64a29a233980143ca5df41acf65363abf03d3f0): here three descendants are exact physical comparison fibers, not a claim about triple-tree descent.
* [Dual root-system registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa): disjointness on K5 duads produces one distinguished comparison in each fiber, while the two other comparisons retain the complementary shore.
* [Peer Smith certificate](https://github.com/eliottcassidy2000/each-problem/commit/d4876fb174f4f430b466049b3ca508aab5aed9fd), [peer 5-primary transport](https://github.com/eliottcassidy2000/each-problem/commit/eec5e923d1682947b79c997df06c1bcad5c83201), [peer fixed syndrome](https://github.com/eliottcassidy2000/each-problem/commit/4ba38b537bff086a16089d22f7514113348a56b6), [eight-arc barrier](https://github.com/eliottcassidy2000/each-problem/commit/cad9309a38d8064d1dd6265d9aa274e8e8157380). The named class-parity refinement still loses overlap/coupling among actual arc-orbit choices.

Scope: new finite equivariant map and an obstruction to a proposed compressed certificate. No claim to solve Chan–Pak, Collatz or Fermat-prime finiteness.
