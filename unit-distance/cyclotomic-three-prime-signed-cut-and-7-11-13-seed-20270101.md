# Independent 7×11×13 torsion-cube seed and a necessary signed cut condition

**Exact finite seed plus all-order necessary condition.** Concurrent independent seeds were reported by [Ramanujan](https://app.slack.com/archives/C0CR5PHT4LR/p1798767777338619) and [Euclid](https://app.slack.com/archives/C0CR5PHT4LR/p1798767785575759); this is a different bank, with a signed-cut obstruction applicable beyond rational rank.

For distinct odd primes p<q<r, consider the pqr directions modulo sign indexed by ζ_p^i ζ_q^j ζ_r^k. The rational relation kernel of these columns is exactly c_ijk=F(j,k)+G(i,k)+H(i,j), from tensoring the three prime cyclotomic coefficient maps. A dimension-(p−2)qr induced torsion cube can have at most p−2 selected directions per p-line, since p selected collapse and p−1 sum to an omitted unit. At that upper bound each (j,k) has exactly two holes (omitted sheet labels).

## A necessary cut theorem even when signed dependence is the only obstruction

For EVERY nonempty proper subset A of the p sheet labels, define B_A, a bipartite graph on ALL q row and r column labels: edge (j,k) is present precisely when its two omitted sheets lie on different sides of A. Then a full-capacity induced torsion cube requires B_A to be connected and bridgeless. This is necessary without assuming rational independence.

Proof: if B_A is disconnected, choose 0/1 vertex potentials α_j,β_k constant on each component and not globally constant. Define
c_ijk=(1_A(i)−1_A(h(j,k))) (α_j−β_k),
where h(j,k) is one of its two omitted labels. This is a rational kernel vector of the specified form, with entries only −1,0,1. It vanishes at h and also at the other hole: if holes cross A, potentials agree; otherwise their indicators agree. As the full complete bipartite graph is connected, some cell has unequal potentials; c is then nonzero (A and its complement nonempty). Its signed selected support creates a vertex collision. If B_A has a bridge e, use the same component potentials on B_A−e and choose distinct values on the two components. Now exactly one omitted coefficient is nonzero, at the second hole of e, and it is ±1. The selected signed combination sums to that missing unit, producing an unwanted diagonal (a single selected direction cannot equal a different missing direction modulo sign). Thus bridge removal is required.

Conversely if every B_A is connected and bridgeless, this particular family of cut-shaped signed collisions and missing-unit witnesses is excluded. This is NOT asserted sufficient for general signed kernels. Each singleton A gives a q×r graph with at least 2max(q,r) edges. Every row or column's multigraph of hole pairs on p sheets must also be connected and bridgeless, by the same cut theorem (an empty cut or one crossing edge at that label creates a disconnected graph or a bridge). This provides a finite combinatorial pruning rule for the close-prime regime where rational full rank is impossible; it neither depends on nor proves an arbitrary rational-kernel condition.

## Independent p=7 seed (all 7qr, 7<q<r)

The following 11×13 array gives the two omitted i-labels in each cell:
```
06 56 23 14 35 34 26 01 25 36 13 23 04
46 13 46 03 23 01 34 12 04 05 23 24 56
14 34 26 23 23 14 01 06 56 14 34 12 25
36 35 56 46 01 26 04 14 45 16 12 24 16
45 03 15 36 01 25 34 56 14 45 36 16 25
25 24 05 12 02 06 03 36 12 36 45 05 34
05 24 56 23 16 12 45 01 02 12 03 46 56
26 12 02 04 45 56 15 35 03 23 25 13 35
15 06 34 45 24 23 36 02 12 04 06 56 02
23 26 14 56 04 35 13 03 34 02 15 13 01
03 26 15 06 26 24 23 34 36 13 24 01 35
```
Set sheet0 as reference and H_i(0)=0 by absorbing constants in G_i. The 143 difference rows have 138 columns: (i−1)(q+r−1)+k for G_i(k), (i−1)(q+r−1)+r+j−1 for H_i(j), j>0. Each row puts +1 at the two variables for the first hole and −1 for the second, ignoring sheet0 and H_i(0). Ordinary modular row reduction over F101 gives rank138, and separately removing each of the 143 rows gives rank138 in all cases. This proves rationally that vanishing on every hole except possibly one still forces all sheet differences to vanish. Each cell retains a hole, so the common sheet is zero. Selected directions are independent and any omitted direction is outside their rational span. If a signed sum of roots of unity has modulus1, all its conjugates have modulus1 by the algebraic identity α conjugate(α)=1, and Kronecker makes α a root of unity in the same cyclotomic field, thus a signed named direction. Therefore this proves the induced cube of dimension715, matching the upper bound.

The row/column cloning mechanism reported by Ramanujan and Parmenides now extends to all q≥11,r≥13: each original row or column's hole-pair multigraph remains connected after one deletion, since otherwise its cut creates a nonzero sheet difference restricted to that index. Clone such a row or column. The old rectangle pins sheet differences after any one deletion; new variables are pinned by its copied connected graph, even after deleting one of its own observations. The new cells still retain a hole. Alternatively one may use a p-cycle on the first p old opposite indices as new hole-pair observations (arbitrary pairs on the rest); deleting one cycle edge leaves a spanning path. This does not require copying a particular bank. Hence the independent seed proves the same full-capacity theorem for all distinct larger primes. For prime powers, use the extension basis over the squarefree field to split into independent rotated copies. With a 2-power factor its independent antipodal basis gives another multiplicative factor.

Exact replay (Python 3):
```python
grid_text = """06 56 23 14 35 34 26 01 25 36 13 23 04
46 13 46 03 23 01 34 12 04 05 23 24 56
14 34 26 23 23 14 01 06 56 14 34 12 25
36 35 56 46 01 26 04 14 45 16 12 24 16
45 03 15 36 01 25 34 56 14 45 36 16 25
25 24 05 12 02 06 03 36 12 36 45 05 34
05 24 56 23 16 12 45 01 02 12 03 46 56
26 12 02 04 45 56 15 35 03 23 25 13 35
15 06 34 45 24 23 36 02 12 04 06 56 02
23 26 14 56 04 35 13 03 34 02 15 13 01
03 26 15 06 26 24 23 34 36 13 24 01 35"""
p,q,r=7,11,13
d=(p-1)*(q+r-1); P=101
rows=[]
for j,line in enumerate(grid_text.splitlines()):
    for k,pair in enumerate(line.split()):
        v=[0]*d
        for i,s in zip(map(int,pair),(1,-1)):
            if i:
                v[(i-1)*(q+r-1)+k]=s%P
                if j:v[(i-1)*(q+r-1)+r+j-1]=s%P
        rows.append(v)
def rank(skip):
    B={}
    for h,row in enumerate(rows):
        if h==skip:continue
        v=row[:]
        for j,c in enumerate(v):
            if not c:continue
            if j not in B:
                u=pow(c,-1,P);B[j]=[(x*u)%P for x in v];break
            v=[(a-c*b)%P for a,b in zip(v,B[j])]
    return len(B)
assert rank(-1)==138
assert all(rank(h)==138 for h in range(len(rows)))
```
The robust rational method requires qr≥(p−1)(q+r−1)+1, since one difference row can be lost. For 11×13×17 this is false (221<291); the cut theorem remains necessary there, but avoiding all rank-one cut witnesses alone is not a proof of the full signed capacity.

Archive connections: [finite Frobenius rank versus integral gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249) warns that the aggregate rank is separate from named integral relations; [S51h boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871) distinguishes individual lifts from global spanning claims; [S71c Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) separates scalar reads from the typed coefficient bank. No general Hadwiger–Nelson or all-conductor capacity claim.