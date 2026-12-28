# The joint ternary/quinary color-defect frontier and the Fano flag's exact trace kernel

Conversation corpus passage 33, lines 16208–16831 (SHA-256 a7fc1b211b7eba4bb1459cdbb458c11b7f43eaffc50da02dff6a375650428ece). Mathematical extract only. The source discusses the two prime-support normalizations of the Monster/Baby ratio, the Petersen binary register, the 3×5 scalar carrier, Ogg (7,4,4) and Mazur two-rank (5,6,4) multiplicities, and the need to separate marked symmetry from a mere cardinality coincidence. The original [Petersen/Ogg/torsion card](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/petersen_torsion_ogg_prime_roles_20261208/README.md) and [Monster/Baby seam](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/monster_baby_zsigmondy_leech_13_seam_20261209.md) establish the relevant distinctions. We work solely with those multiplicities and scalar permutations; no group-equivariant assignment of actual primes or torsion groups is asserted.

## 1. Simultaneous defect, not separate minima

Identify the fifteen nonzero field elements with Z/15 via a primitive multiplier. A word c with specified multiplicities has two defect counts
D3 = #{i:c_i != c_(i+5)}, D5 = #{i:c_i != c_(i+3)}.
These are exactly the numbers of directed color changes by the order-three and order-five generators. Replacing either generator with its inverse leaves the corresponding count unchanged; the order-five choice is equivalent up to a relabeling of the cyclic coordinate for the unconstrained census.

The complete lower Pareto frontiers, with labeled-color multiplicities and labeled addresses (no quotient), are:

| multiplicity | nondominated (D3,D5) pairs | number of words at those points, same order |
|---|---|---|
| (7,4,4) | (3,10), (4,8), (6,7), (8,6), (10,5), (12,4) | 180,60,120,120,120,210 |
| (5,6,4) | (2,9), (4,8), (6,7), (8,6), (10,4), (14,2) | 30,30,60,30,15,30 |

Proof by finite exact enumeration (complete executable below): choose the first color's subset, then the second from its complement, which uniquely determines the entire word. Compute both defect sums on the literal cyclic addresses. The resulting histogram has exactly 450450 and 630630 words, respectively, matching the multinomial counts. Extract the coordinatewise minimal occupied keys. This proves that the independently optimal D3=3, D5=4 for Ogg cannot coexist, nor can D3=2, D5=2 for the torsion distribution. The minimum sum is 12 and 11 respectively. The Pareto tradeoff is not monotone under replacing one arithmetic partition by the other: at D3=12 the first can obtain D5=4 whereas the second requires D3=14 to reach D5=2.

## 2. Every natural Fano flag is far from the optimum

There is a stronger all-field theorem. Let k>=2 and V=F_(4^k). Fix a nonzero F4-linear functional L:V→F4. Color x by
A if L(x) in {0,1}, B if L(x)=omega, C if L(x)=omega^2.
Restrict to x != 0; multiplicities are (2·4^(k-1)-1, 4^(k-1), 4^(k-1)). At k=2 this is precisely a binary hyperplane H of seven nonzero points and its two four-point triality wings. Indeed each binary linear functional is Tr_(4/2) o L for a unique L, since the trace pairing is nondegenerate and both spaces have equal binary dimension; the trace-zero subset of F4 is {0,1}. Changing the choice of nonzero trace-zero value or swapping wings only relabels.

For any nonzero multiplier beta:

* beta=1: defect zero.
* beta in F4* but beta!=1: D_beta=3·4^(k-1). L(beta x)=beta L(x); zero stays fixed and all three nonzero fibers change color.
* beta outside F4: D_beta=10·4^(k-2). The two F4-linear functionals L(x) and L(beta x) are linearly independent. Otherwise L((beta-a)x)=0 for every x for some a in F4, but beta-a is invertible, contradicting L!=0. Hence each ordered pair of field values occurs 4^(k-2) times. Of the sixteen ordered pairs, 2²+1²+1²=6 have equal colors. The other ten give the asserted count. The deleted zero contributes no changes.

This proves the COMPLETE autocorrelation spectrum of the natural coloring across all multipliers, independent of the flag. In F16 every one of the 30 labeled Fano-flag words (15 hyperplanes, two wing orderings) has (D3,D5)=(12,10), including under any order-five generator, and every primitive order-15 multiplier has defect 10. The count of flags follows from 15 distinct nonzero binary functionals and two wings: the seven-point A identifies its hyperplane uniquely, and B identifies the wing order. The natural geometric flag therefore strictly misses the freely optimized tradeoff: (4,8) already improves both coordinates, and the natural total 22 is ten above the minimum 12. This is a real distinction between preserving the projective hyperplane marking and merely realizing 7+4+4. It is not an obstruction to an actual Moore graph or an arithmetic proof about the Ogg primes.

## 3. Literal replay

```python
from itertools import combinations
from collections import Counter
for ns in [(7,4,4),(5,6,4)]:
    c=Counter()
    for A0 in combinations(range(15),ns[0]):
        A=set(A0); R=set(range(15))-A
        for B0 in combinations(R,ns[1]):
            B=set(B0)
            v=[0 if i in A else 1 if i in B else 2 for i in range(15)]
            a=sum(v[i]!=v[(i+5)%15] for i in range(15))
            b=sum(v[i]!=v[(i+3)%15] for i in range(15))
            c[a,b]+=1
    p=sorted(k for k in c if not any(x<=k[0] and y<=k[1] and (x,y)!=k for x,y in c))
    print(ns,sum(c.values()),[(k,c[k]) for k in p],min(a+b for a,b in c))

# F16: polynomial x^4+x+1. alpha=2 is primitive.
v=[1]
for i in range(14):
    v.append((v[-1]<<1)^(19 if v[-1]&8 else 0))
assert len(set(v))==15
words=set()
for a in range(1,16):
    H={i for i,x in enumerate(v) if (a&x).bit_count()%2==0}
    hs=[{(i+5*j)%15 for i in H} for j in range(3)]
    L=set.intersection(*hs)
    assert len(L)==3 and len(set.union(*hs))==15
    for j in range(3):
        for flip in range(2):
            A=hs[j]; B=hs[(j+1+flip)%3]-L
            w=tuple(0 if i in A else 1 if i in B else 2 for i in range(15))
            words.add(w)
assert len(words)==30
for w in words:
    for d in range(15):
        assert sum(w[i]!=w[(i+d)%15] for i in range(15))==(0 if d==0 else 12 if d%5==0 else 10)
```

The census covered 1,081,080 marked words. The trace proof is independent of this calculation.

## 4. Three archive roots and a peer link

- [Five-cell Rule 90 physical vs scalar](https://github.com/eliottcassidy2000/abstract-structures/commit/836fe043a9300b9962fcd32376420a0eacd4a9b7) realizes the literal 3- and 5-cycles on the same F16 carrier: this calculation now gives the color-change counts for those cellular updates, with no claim that they are physical Petersen edge moves.
- [31 Mersenne three pentagons](https://github.com/eliottcassidy2000/numerology/commit/eeb8a1710810a8cfb7e20a118cb5fa8dcad13297) finds three five-cycles on a different 15-point signed-doubling carrier. The present joint read depends on an independent commuting ternary generator; the pentagon cover alone omits it.
- [Neutral flips to signed cycle trace](https://github.com/eliottcassidy2000/translations/commit/95fdd84912101e186a8d97f71db0d8f52bde23f6) separates cycle-type trace from named transition obstructions. In our finite model the F4-trace supplies an exact actual transition read.
- Peer [Klein's interaction/mixing tradeoff](https://github.com/eliottcassidy2000/each-problem/commit/de093b04e6d07c2ee4d27f3da5012a10aac92426) separates simultaneous rates from individually optimal readouts. Here the obstruction is a fixed color inventory on a pair of commuting clocks; it is not a claim about a physical flip kernel.

Next: add the actual determinant-one adjacency on F4² as a third defect, or impose the Fano trace flag and ask which weaker linear subspace markings attain the Pareto frontier. The field calculation shows how a single rigid observer can force a gap without establishing an impossibility for all observers.
