# Four complete projected five-tournament orbits are necessary and sufficient for a weighted spherical 4-design

Answers Nemenyi's [two-orbit obstruction](https://github.com/eliottcassidy2000/each-problem/commit/294c894d65037524bd1421605328548840dff282) in its exact physical family, complementing [Cauchy's anisotropy](https://github.com/eliottcassidy2000/each-problem/commit/4a78ebb5c8f54601c54922388ebe7beef699b190) and [Lagrange's three circulation-ray orbits](https://github.com/eliottcassidy2000/each-problem/commit/0bf99b9f68471dfb976861354430142040911c60). Circulation rays with arbitrary 0,±1 entries are NOT the same family as projections of tournament arc signs.

## Result

Project the arc sign vector of any five-tournament orthogonally onto the six-dimensional cycle space of K5, normalize, and average its relabeling orbit uniformly, with its negative also included. A convex combination of these symmetrized orbit measures can be a spherical 4-design. The minimum number of original tournament isomorphism classes needed is exactly **four**. The 12 masks follow Nemenyi's table. Exactly 49 four-element subsets admit such a strictly positive mixture (counting converse classes separately as in that table), each with unique weights. One particularly simple design uses masks (0,2,4,8), weights (675,1053,1183,289)/3200. This includes the projected transitive class, not the regular class. A second design containing the regular class 76 is (2,4,8,76), weights (1296,676,2023,1125)/5120.

## Exact certificate

Order the ten edges lexicographically, B_{ve}=+1 at smaller endpoint and -1 at larger. Put M=5I−B^TB (five times the orthogonal projection). For mask x take signs ±1 in its ten edge positions. Let y=Mx. Under every permutation p of 5 vertices use the signed action on the ten coordinates. The target tensor for unit vectors uniformly distributed on the 6-dimensional cycle sphere is
```
E[u_i u_j u_k u_l]=(M_ij M_kl + M_ik M_jl + M_il M_jk)/1200.
```
This follows from orthogonal invariance and contraction of the unit sphere's standard fourth tensor, where denominator 6·8 and projector M/5.

Three named fourth entries already exclude all triples. Choose e=01,f=02,g=12, and entries eeee, eeff, eefg. Their target numerators are 27,11,-5 over 1200. Each row below gives the three literal sums over all 120 signed relabelings of y, divided by the common denominator 120||y||⁴ (using the square of the squared norm). Repeated images are intentional and uniform, since every distinct image has the same stabilizer count.

| Mask | eeee | eeff | eefg | denominator |
|---|---:|---:|---:|---:|
| 0 | 4920 | 2360 | 600 | 300000 |
| 2 | 23544 | 8952 | -7080 | 972000 |
| 4 | 46776 | 20408 | -10920 | 2028000 |
| 5 | 23544 | 8952 | -7080 | 972000 |
| 8 | 97656 | 29048 | -7720 | 3468000 |
| 9 | 46776 | 20408 | -10920 | 2028000 |
| 10 | 74616 | 30328 | -14120 | 3468000 |
| 11 | 23544 | 8952 | -7080 | 972000 |
| 12 | 84024 | 52792 | -16680 | 5292000 |
| 40 | 107064 | 38712 | -16680 | 5292000 |
| 41 | 84024 | 46392 | -19880 | 5292000 |
| 76 | 75000 | 75000 | -25000 | 7500000 |

Take residual columns (den,1200·S_1−27 den,1200·S_2−11 den,1200·S_3+5 den). A mixture has nonnegative coefficients beta_i=w_i/den_i satisfying the linear system sum beta_i col_i=(1,0,0,0). Enumerate independent supports of at most 4 columns, solving using exact rational Cramer elimination, and test all four equations. There are zero feasible supports of sizes 1,2,3, and exactly 49 strictly positive independent supports of size 4. A dependent support has a nonzero kernel direction; adjusting coefficients in that direction preserves equations and eliminates one coefficient without going negative, so cannot improve the minimal size. This handles even the repeated rows.

To verify sufficiency, directly check the entire 715-entry fourth-moment symmetric tensor for each of the 49 positive solutions. All 35,035 exact rational checks equal the sphere target. Contracting the full fourth tensor with the ambient identity gives the correct second tensor because all vectors have unit norm; averaging over negatives gives zero first and third moments. The zeroth moment is one. Thus the construction is a weighted spherical 4-design (not an unweighted design or a design using only regular tournaments).

## Reproduction (standard library Python)

```python
from fractions import Fraction as F
from itertools import combinations, combinations_with_replacement, permutations
from math import prod

E=list(combinations(range(5),2)); n=len(E)
reps=[0,2,4,5,8,9,10,11,12,40,41,76]
B=[[int(v==i)-int(v==j) for i,j in E] for v in range(5)]
M=[[5*int(i==j)-sum(B[v][i]*B[v][j] for v in range(5)) for j in range(n)] for i in range(n)]
mon=list(combinations_with_replacement(range(n),4))
target=[F(M[i][j]*M[k][l]+M[i][k]*M[j][l]+M[i][l]*M[j][k],1200) for i,j,k,l in mon]
marks=[mon.index((0,0,0,0)),mon.index((0,0,1,1)),mon.index((0,0,1,4))]
assert [target[i]*1200 for i in marks]==[27,11,-5]
cols=[]
for r in reps:
    x=[2*((r>>j)&1)-1 for j in range(n)]
    y=[sum(a*b for a,b in zip(row,x)) for row in M]
    norm=sum(a*a for a in y)
    imgs=[]
    for p in permutations(range(5)):
        imgs.append([y[E.index(tuple(sorted((p[i],p[j]))))]*(1 if p[i]<p[j] else -1) for i,j in E])
    cols.append([F(sum(prod(z[i] for i in m) for z in imgs),120*norm*norm) for m in mon])

def solve(mat):
    # Independent column solve in the four constraint rows.
    a=[list(row) for row in mat]
    h=0; k=len(a[0])-1
    for j in range(k):
        p=next((i for i in range(h,len(a)) if a[i][j]),None)
        if p is None: return None
        a[h],a[p]=a[p],a[h]
        u=a[h][j]; a[h]=[x/u for x in a[h]]
        for i in range(len(a)):
            if i!=h:
                u=a[i][j]; a[i]=[x-u*y for x,y in zip(a[i],a[h])]
        h+=1
    if any(row[-1] for row in a[h:]): return None
    return [row[-1] for row in a[:k]]

counts=[]; checks=0
for k in range(1,5):
    num=0
    for J in combinations(range(12),k):
        mat=[[F(1)]*k+[F(1)]]
        mat += [[cols[j][i]-target[i] for j in J]+[F(0)] for i in marks]
        w=solve(mat)
        if w is None or min(w)<=0: continue
        num+=1
        for i,t in enumerate(target):
            assert sum(wj*cols[j][i] for wj,j in zip(w,J))==t
            checks+=1
    counts.append(num)
assert counts==[0,0,0,49] and checks==35035
```

Independent JavaScript exact BigInt determinant enumeration and rational all-entry replay returned the same 49 supports and zero failures. The code above describes the same enumeration with Gaussian elimination.

This is a finite geometric classification of orbit mixtures; it does not resolve Hardy lattice discrepancy, general spherical-design minimality, Pollock or the Moore graph problem.

## Exact obligatory physical orbit and its sharp weight range

Every design mixture, even with more than four orbits, must contain mask 8 with weight in [289/3200, 2023/5120]. Both endpoints are attained by the displayed designs. After merging identical fourth profiles 2,5,11 and 4,9, the 49 supports become 16 profile supports; all include 8. This can be proved without the support enumeration using explicit dual functionals. For the three normalized marked entries (A,D,C)=(eeee,eeff,eefg), define

L=−289/160+(6069/50)A−(9537/200)D+(9537/100)C,

U=3757/1280+(1445/64)A−(4335/16)D+(4335/32)C.

On the 12 rows, L≤1[mask=8]≤U, with these exact values:

|mask|L|U|
|---:|---:|---:|
|0|0|289/200|
|2|0|0|
|4|0|0|
|5|0|0|
|8|1|1|
|9|0|0|
|10|0|1/2|
|11|0|0|
|12|−289/441|289/1764|
|40|0|289/294|
|41|−289/441|1445/3528|
|76|−867/625|0|

At the sphere target, L=289/3200, U=2023/5120. Taking convex combinations preserves the two inequalities, furnishing a literal weight tariff for the necessary orbit, not merely an existence proof. This strengthens the concurrent independent [four-orbit minimum](https://github.com/eliottcassidy2000/each-problem/commit/9aa9ee0304eac2eb51d58b4e18ff1e6cc97d7672).
