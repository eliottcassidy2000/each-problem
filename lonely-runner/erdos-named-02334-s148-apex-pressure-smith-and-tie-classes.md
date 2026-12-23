# S148: complete apex-pressure quotient, exact Smith inverse, and unbounded alias lifts

Logical 2334, lap 52/5413. Read [S148 derived-boundary classes](https://github.com/eliottcassidy2000/math/blob/7be340a0008e93eeeb1429e5bf1f62f8ce78d2f5/07-reflections/lrc14-derived-boundary-tournament-classes-codex-s148.md) and [adversarial gauntlet](https://github.com/eliottcassidy2000/math/blob/aa9e01fb7e5fb90dce063474446291c28e77c91f/07-reflections/lrc14-adversarial-counterexample-gauntlet-codex-s148.md). The historical quotient uses majority pressure over U14=(1,3,5,9,11,13) with ties in that order. We close its full image, recover exactly what signed scores preserve, and construct explicit loose lifts with identical named unit contact owners. The quotient alone does not prove a necessary condition for all tight rows.

## Exact three-score integral lattice

Reflection gives identical distances at u and −u. Group six sites as A={1,13}, B={3,11}, C={5,9}. Let c_j count speeds in signed residue shell j=min(r,14−r), j=0..7. Between different groups a single speed votes by which distance ||vu/14|| is smaller; equal distances cast no vote. Let X,Y,Z be signed majority margins for A→B,B→C,C→A, before tie breaking. Shell table:

```
0: distance 0,0,0  votes 0,0,0
1: distance 1,3,5  votes 1,1,-1
2: distance 2,6,4  votes 1,-1,-1
3: distance 3,5,1  votes 1,-1,1
4: distance 4,2,6  votes -1,1,-1
5: distance 5,1,3  votes -1,1,1
6: distance 6,4,2  votes -1,-1,1
7: distance 7,7,7  votes 0,0,0
```

Consequently for a=c_1−c_6, b=c_3−c_4, c=c_5−c_2,

    (X,Y,Z)=(a+b−c, a−b+c, −a+b+c).
    a=(X+Y)/2, b=(X+Z)/2, c=(Y+Z)/2.

The matrix has absolute determinant 4, Smith factors 1,2,2: all entries ±1, all 2x2 minors divisible by2 and some equal ±2. Its integer image is exactly triples of common parity; the full score bank recovers the three signed-shell imbalances, with opposite-shell common additions and shells0,7 erased. The sign-only quotient loses their magnitudes. This is a complete integral dictionary, not a fitted regression.

## All labelled sign patterns, exact six-vertex image

There are 27 possible sign triples of X,Y,Z, all realized by some integer speed rows (indeed choose scores from {-2,0,2}, invert, use nonnegative opposite-pair counts, and pad with shell7 to 13 terms; lift any repetitions to distinct speeds). For nonzero intergroup score all four cross-arcs go in the same direction. Within each reflection group there are zero votes, and zero intergroup scores also use the declared total tie order 1<3<5<9<11<13. Hence the full quotient image is obtained by only 27 concrete labelled graphs, not by exploring all 2^15 tournaments.

Canonical code is lexicographically least upper-triangular bit word over all 720 vertex permutations, using bit1 for forward. Exact seven isomorphism classes (the final column restricts c1=c3=c5=2,c0=0, extra7 other shell counts):

```
000110011000000 : c3=8, H=45, signs=2, simple-skeleton profiles=5
000000001001000 : c3=4, H=11, signs=3, simple-skeleton profiles=2
000000000000000 : c3=0, H=1, signs=15, simple-skeleton profiles=108
000010001000001 : c3=4, H=11, signs=3, simple-skeleton profiles=1
000000001000001 : c3=2, H=5, signs=2, simple-skeleton profiles=2
000010000000011 : c3=2, H=5, signs=1, simple-skeleton profiles=0
000000000001000 : c3=2, H=5, signs=1, simple-skeleton profiles=2
```

15 sign triples give transitive T6 and 12 give cyclic classes. Of those cyclic sign patterns, only the two all-strict cycles (+++) and (---) are independent of tie ordering; other ten are **tie-induced**. Proof: with any zero score the strict comparison graph on three groups has no directed cycle, hence a topological order exists. Order the six vertices group by group in that order, with any order inside each pair; orienting ties along it makes the resulting six-vertex tournament transitive. Thus a tie-dependent cyclic pressure class should never be promoted to a tie-invariant obstruction. At AP all scores zero, so every total tie order gives a transitive result. Direct S148 one-residue mutations reproduce exactly four classes, with counts 124 transitive, 16 in code 000000001000001, 8 each in 000000000001000 and 000010000000011 (156 mutations total).

## Fixed physical simple-binder skeleton: score bank exactly decodes the residual shell histogram

Retain literal AP odd owners {1,3,5,9,11,13}; choose seven other distinct speeds not divisible by14 and not in unit residue shells. Then exactly the original six named unit boundary contacts occur *as local maxima of value 1/14*: the other runners are strictly safe there, and both opposite-slope binders are present. There may be other safe points and higher maxima. The residual shell counts x=c2,y=c4,z=c6,k=c7 sum to 7. Since c1=c3=c5=2, the score inverse immediately yields x=2−c, y=2−b,z=2−a,k=7−x−y−z. Thus THREE signed scores recover the full residual signed-shell histogram (not the choice between r and −r and not speed magnitudes). Any two scores are insufficient, even on this simple skeleton: fixing X,Y fixes a, b−c while changing both b,c by one is possible at interior count profiles; the analogous shifts work for other pairs. AP scores are (0,0,0); GW scores are (−2,2,0); near 12→36 scores are (−2,0,2). This is a real finer read that distinguishes AP/GW where a transitive class does not.

Exactly 120 nonnegative compositions of seven into four shells are possible. Of these, 108 yield a transitive class under the historical tie rule, five have intrinsic strict directed cycles, and seven have tie-dependent cycles. All 120 are physically realizable with the six binders fixed by lifting the seven remaining residues to distinct larger speeds. The table above gives the complete counts, six of the seven overall classes appear.

## Uniform loose-lift obstruction even with the six binders physically fixed

For **every** one of those 120 histograms (indeed every assignment of the seven nonunit nonzero residues r_i∈[1,13]), let M be a large multiple of14. Pick distinct positive integers k_i with parity opposite r_i, and put v_i=M k_i+r_i. Adjoin the unchanged six physical AP binders. The row is primitive because speed1 is retained and all 13 speeds are distinct. It has exactly the prescribed score bank and named local binding skeleton. At t=1/2+1/(2M) the fixed odd speeds have distance 1/2−v/(2M) and the new speeds satisfy

    v_i t = integer + 1/2 + r_i/(2M)

since M is even and k_i+r_i is odd. Hence the entire row has maximin at least 1/2−13/(2M), arbitrarily close to 1/2. This is stronger than a lift preserving only signed residue counts: the actual six binder speeds and their local unit-contact slopes stay fixed. Nothing in the unweighted apex-pressure tournament, the full three-score histogram, or those six local contact charts alone can rule out a high global margin. In particular no tie-dependent cyclic pressure class is evidence of a new physical obstruction, and transitive pressure is not a strictness test. This construction does not show a cyclic-pressure tight row exists; proving cyclic exclusion for arbitrary tight rows would need a genuinely additional argument.

## Exact replay

```python
from itertools import product, combinations, permutations
from collections import Counter
g=[0,1,2,2,1,0]
pairs=list(combinations(range(6),2))
perms=list(permutations(range(6)))
def sign(x):return (x>0)-(x<0)
def votes(v):
    d=[min(v*u%14,14-v*u%14) for u in (1,3,5)]
    return tuple(sign(d[(i+1)%3]-d[i]) for i in range(3))
def board(sig):
    A=[[0]*6 for _ in range(6)]
    for i,j in pairs:
        a,b=g[i],g[j]
        m=0 if a==b else sig[a] if (a+1)%3==b else -sig[b]
        A[i][j]=int(m>=0);A[j][i]=1-A[i][j]
    return A
def canonical(A):return min(''.join(str(A[p[i]][p[j]]) for i,j in pairs) for p in perms)
def tri(A):return sum(A[i][j]+A[j][k]+A[k][i] in (0,3) for i,j,k in combinations(range(6),3))
def H(A):return sum(all(A[p[i]][p[i+1]] for i in range(5)) for p in perms)
C={sig:canonical(board(sig)) for sig in product((-1,0,1),repeat=3)}
assert len(set(C.values()))==7
assert sum(tri(board(sig))==0 for sig in C)==15
count=Counter()
for x in range(8):
    for y in range(8-x):
        for z in range(8-x-y):
            k=7-x-y-z;a,b,c=2-z,2-y,2-x
            X,Y,Z=a+b-c,a-b+c,-a+b+c
            assert ((X+Y)//2,(X+Z)//2,(Y+Z)//2)==(a,b,c)
            count[C[tuple(map(sign,(X,Y,Z)))]]+=1
assert count=={"000110011000000":5,"000000000001000":2,"000000000000000":108,"000000001001000":2,"000010001000001":1,"000000001000001":2}
R=Counter()
for r in range(1,14):
    for w in range(1,14):
        if r==w:continue
        R[C[tuple(sign(b-a) for a,b in zip(votes(r),votes(w)))]]+=1
assert sorted(R.values())==[8,8,16,124]
```

The 27 graphs use 19,440 canonical permutations plus direct triangle and Hamilton path checks; 120 fixed-skeleton profiles and 156 single mutations are exhaustive. The loose-lift proof is all-height and needs no search.

## Distinct historical roots and peer bridge

* [One-unit Vandermonde Smith defect](https://github.com/eliottcassidy2000/math/blob/e89af5ec9fe113a652735599f5f2b884fe56a005/05-knowledge/results/shannon_prime_power_vandermonde_one_unit_defect_20261212.md) separates arithmetic occupancy and residue-tree carry bits; here the Smith 1,2,2 map recovers *differences* of opposite-shell populations exactly, while sign-only projection does not.
* [Neményi tournament pressure pentagon](https://github.com/eliottcassidy2000/math/blob/93acb9a384deae2dd6facebfa9d00eea9a6ce3d9/research/nemenyi-tournament-pentagon-mixed-pressure-tensor-smith.md) retains named mixed directions rather than separate endpoint scalars; the three signed comparisons are likewise necessary and sufficient for this restricted count inverse, but cannot transport off-apex phase information.
* [Long holonomy after coherent pentagons](https://github.com/eliottcassidy2000/math/blob/9a2931ff54421774a7140c53a9a1c7d827db558e/research/heraclitus-tournament-long-holonomy-after-coherent-pentagons.md) distinguishes all short local coherence from long independent pressure periods. Our explicit lift holds all six local charts fixed while global maximin approaches its absolute upper limit.
* Peer [S328 four-register Fermat seams](https://github.com/eliottcassidy2000/each-problem/blob/main/chan-pak/archive-s328-integral-fermats-seam-observation-lattice.md) found a precise formal kernel even with all same-root seam reads; here the linear score kernel is exact and the further physical height fiber is unbounded. Neither count alone is a bijection to tournament tilings or native realizations.

The needed new invariant must involve actual off-unit paths, e.g. the S147 owner-lattice closure together with physical runner magnitude constraints. No global LRC claim.
