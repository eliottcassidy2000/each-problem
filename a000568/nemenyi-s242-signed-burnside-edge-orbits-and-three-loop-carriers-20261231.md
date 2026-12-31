# Signed Burnside edge orbits: parity switch and three physical loop carriers

Source [Opus S242](https://github.com/eliottcassidy2000/math/commit/cf8d7b3a2d1d85b9a4c0b57861fd5e77ba3d650f). The ordinary Case A and corrected Case B were settled in [S241 transfer](https://github.com/eliottcassidy2000/each-problem/commit/dc7b676088b9fa6bd1c839875c1e5882cecdacb4). Here is the corresponding exact converse-merged Burnside law, including the odd/even asymmetry and a physical one-defect count.

For permutation type lambda set b=sum floor(l_i/2)+sum_{i<j}gcd(l_i,l_j) and z=product j^m_j m_j!. Let A,D,R,W be ordinary vertex, dart, reversal-fixed dart, and physical self-flip counts from S241, and c be global arc converse. Let B be the sum over permutations of Fix(c sigma) divided by n!, S the sum of its fixed darts divided by n!, T the sum of fixed reversed darts (c sigma composed with edit reversal) divided by n!. These are equivalent to the numbers of ordinary vertex/dart orbits fixed by the corresponding involution. Then
```
V_merged = (A+B)/2
D_merged = (D+S)/2
R_merged = (R+T)/2
U_merged = (D+R+S+T)/4.
```
Here U counts unoriented cube-edge orbits before loops/parallel edges are discarded. Exact finite partition formulas:
```
B = sum_{lambda: at most one 1, all other parts 2 mod 4} 2^b/z
S = sum_{same lambda} m_2 2^b/z
T = sum_{lambda: exactly two 1s, all other parts 2 mod 4} 2^b/z.
```
In particular **T=S at every even order, T=0 at every odd order.**

Proof: an unordered pair orbit contributes one orientation choice if the sign product on return is positive. Under c sigma multiply the ordinary sign return by (-1)^L for pair orbit length L. Within a site cycle of even length l=2h every nonantipodal orbit has length l and positive sign. Its antipodal orbit has length h and ordinary sign negative, hence signed return negative iff h even. Within an odd site cycle every pair orbit has odd length, positive ordinary return, hence signed return negative. Between separate site cycles, sign ordinary positive and length lcm; a negative signed orbit therefore occurs exactly between two odd cycles, with multiplicity gcd. This gives the types for B. A fixed coordinate is either a transposition or two singletons; the latter are unavailable in B types. For a single reversed dart, there must be exactly one negative orbit and its length must be one. The edited pair is fixed sitewise by sigma (otherwise converse and sigma both swap orientation, giving positive return). Consequently it is the pair of the two singleton sites, and all other cycles must be 2 mod 4. There are 2^b consistent starts with the one prescribed flipped arc. The signed trace identity follows by Burnside on the dart/edge actions. At even order replace one marked 2-cycle with two 1-cycles. The pair-orbit number is unchanged: cross with a cycle of even length gives two orbits either way, and the pair itself gives one orbit. The centralizer denominator is divided by m_2, exactly accounting for marking the 2-cycle. At odd order no T partition exists.

## Signed physical self-flip sum
Let J_n=sum_{ordinary classes T} #{edges e: T^e is isomorphic to cT}. Counting labelled triples (T,e,sigma) with c sigma T=T^e yields J_n by division by n!, because the transporter has |Aut(T)| witnesses. With exactly one negative pair orbit of length L, there are L possible flipped edges and 2^b possible starts. The classification above yields precisely three disjoint families:
1. exactly two singleton site cycles, all other lengths 2 mod 4: L=1, only even n;
2. exactly one 3-cycle, all other lengths 2 mod 4: L=3, only odd n;
3. exactly one cycle of length 4j, at most one 1-cycle, all other lengths 2 mod 4: L=2j.
No other signed permutation has exactly one inconsistent pair orbit. Therefore J=sum over these types L 2^b/z. The merged physical self-flip sum is (W+J)/2: a self-converse class receives two transporter kinds with identical counts, and other ordinary classes pair off under converse. This is a physical slot sum, not an orbit count. In particular an odd-order signed self-flip can exist even though T is zero: the discrepancy can be on an orbit of length 2 or 3 rather than a fixed coordinate.

## Exact tables and independent check
Integer partition ledger through n=14:
```text
n B S T D_merged R_merged U_merged
3 2 2 0 3 1 2
4 2 4 4 10 4 7
5 8 16 0 52 6 29
6 12 32 32 368 40 204
7 88 256 0 4584 148 2366
8 176 688 688 94488 1864 48176
9 2752 10944 0 3429072 27128 1728100
10 8784 43776 43776 218556544 880192 109718368
11 279968 1398784 0 24838129440 48606736 12443368088
12 1492288 8950592 8950592 5084599093152 4973353248 2544786223200
13 95458560 572706048 0 1893033153595200 924551711584 946978852653392
14 872687552 6108632064 6108632064 1292242573154328064 315516829935360 646279044992131712
n type1 type2 type3 J W_merged
3 0 2 0 2 2
4 4 0 2 6 6
5 0 4 4 8 12
6 32 0 8 40 50
7 0 16 32 48 188
8 688 0 72 760 1960
9 0 192 528 720 27824
10 43776 0 1408 45184 884088
11 0 5632 22016 27648 48675600
12 8950592 0 87840 9038432 4975120992
13 0 561984 2799680 3361664 924650722880
14 6108632064 0 17906816 6126538880 315526780174112
```
For example n7 merged edge orbits 2366, physical loop slots188, reversible 148; n8 merged edge orbits48176, physical loop slots1960, reversible1864. No equality with the simple edge counts is asserted. For n≤7 all permutations (5910 total) were independently checked by tracing signed returns on actual pair coordinates. The ordinary and signed counts agree with the partition ledger. Reproducible independent check:
```python
from itertools import permutations,combinations
from math import factorial
for n in range(3,8):
    P=list(combinations(range(n),2)); I={p:k for k,p in enumerate(P)}
    S=[[0]*4 for _ in range(2)]
    for p in permutations(range(n)):
        E=[I[tuple(sorted((p[a],p[b])))] for a,b in P]
        sign=[int(p[a]>p[b]) for a,b in P]
        for anti in [0,1]:
            seen=set(); b=0; neg=[]
            for k in range(len(P)):
                if k in seen: continue
                j=k; s=0; L=0
                while j not in seen:
                    seen.add(j); s^=sign[j]^anti; L+=1; j=E[j]
                b+=1
                if s: neg.append(L)
            if not neg:
                S[anti][0]+=2**b
                S[anti][1]+=2**b*sum(k==j for k,j in enumerate(E))
            elif len(neg)==1:
                S[anti][3]+=neg[0]*2**b
                if neg[0]==1: S[anti][2]+=2**b
    print(n,[[x//factorial(n) for x in row] for row in S])
```

## Connections
[Order-two versus order-three orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418) distinguishes marked cycle lengths; [transpose collisions](https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138) warns converse does not automatically preserve every marked incidence; [order-seven Paley exception](https://github.com/eliottcassidy2000/math/commit/22f936885a4c1f7275d79326be363e3efbc558c9) separates graph symmetry from homology. The [one-apex weighted inversion register](https://github.com/eliottcassidy2000/each-problem/commit/3fc009ed341742685e237db34352e72954e30f84) likewise keeps the exact contact word; a pair of uniform twin contacts can be compressed, an anti-fixed pair generally cannot. This signed correction is disjoint from the second-scale ordinary parallel-excess term, which needs two-discrepancy conjugators, and does not yet evaluate simple merged edge counts.
