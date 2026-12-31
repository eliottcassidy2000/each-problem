# Two-direction Gaussian ownership matchings: full Smith decomposition

Incoming sources: [Littlewood's nonparallel physical Smith spectrum](https://github.com/eliottcassidy2000/proven-conjectures/commit/e78e7b9ae2ede9f21f65d53584ef1c30a41ad9a8), [Weil's 16-sheet nonaffine separator](https://github.com/eliottcassidy2000/each-problem/commit/2c81ca70065524f7ebb52079dbd235bfeca353e4), and the paired-fibre/contrast lattice discussions. This is an integral statement for a full class of abstract matchings; it does not imply a prime exit.

Let H_d be the 2^d×2^d Walsh matrix indexed by F2^d, P the pair-summing map of a perfect matching of the sheets. Assume every pair has XOR difference in {u,v}, for two distinct nonzero vectors. These are linearly independent. Each affine square of span(u,v) is paired either fully in direction u or fully in direction v: choosing one edge forces the parallel opposite edge. Hence the matching is described by a partition A∪B of the quotient F2^(d−2), with arbitrarily nonlinear A,B. Write H=H_(d−2), and H_A,H_B for the row restrictions of H.

**Theorem.** The nonzero Smith factors of PH_d are the sorted union of those of

    2 H_A,    2 H_B,    4 H.

Empty restrictions contribute no factors. In particular the entire Smith spectrum in this class is reduced to two ordinary row-selection spectra in two fewer binary dimensions, and a universal full Walsh block. This is an actual integral equivalence of image lattices, not merely mod-2 or a largest-factor result.

Proof: change binary basis so u,v are the first two coordinate vectors. Write a character as (r,s,χ), quotient index z. Divide PH_d by 2 temporarily. In an A-square, the output cell index b∈F2 retains the second coordinate and the character contributes (-1)^(s b)χ(z) only if r=0. In a B-square the retained coordinate is a and the character contributes (-1)^(r a)χ(z) only if s=0.

For each z use the integral row change from its two cell totals to the cell-zero value p_z and the difference q_z=cell-one minus cell-zero. Let D_A,D_B be the complementary diagonal selectors of A and B on the quotient. The four groups of character columns (r,s)=(0,0),(0,1),(1,0),(1,1) become

    [ H      D_A H      D_B H     0 ]
    [ 0     −2D_A H    −2D_B H    0 ].

The unimodular row operation q→q+2p gives

    [ H      D_A H      D_B H     0 ]
    [ 2H       0          0       0 ].

Since D_A+D_B=I, subtract the corresponding sum of the second and third column groups from the first to split the first group as (0,2H). The others give the image of H_A and H_B in complementary quotient rows. Restoring the original factor 2 gives the stated direct sum. Every Smith invariant is a power of 2 (the full PH contains 2^d times every cell vector by Walsh inversion); hence sorting the three lists is the Smith list.

For d=3: a constant direction gives (2,4,4,8), while mixed directions give (2,2,4,8). For arbitrary d, a linear hyperplane A and B give an explicit spectrum using the full H_(d−3) factors (one factor 2^j repeated binom(d−3,j) times), twice scaled by 2, plus the universal 4H_(d−2) list. The one-direction result is also a special case A or B empty. The new block formula allows arbitrary nonlinear slices without pretending they are affine.

**Exact independent replay:** all 278 assignments of directions to quotient squares for d=2,3,4,5 (2+4+16+256) were tested using exact integer Smith normal form:

```python
from sympy import Matrix, ZZ
from sympy.matrices.normalforms import smith_normal_form
from itertools import product

def snf(rows):
    if not rows: return []
    D=smith_normal_form(Matrix(rows),domain=ZZ)
    return sorted(abs(int(D[i,i])) for i in range(min(D.shape)) if D[i,i])

def H(d):
    return [[(-1)**((x&y).bit_count()) for y in range(1<<d)] for x in range(1<<d)]

for d in range(2,6):
    W=H(d); V=H(d-2); q=1<<(d-2)
    for f in product(range(2),repeat=q):
        A=[z for z in range(q) if not f[z]]
        B=[z for z in range(q) if f[z]]
        cells=[]
        for z in range(q):
            bit=1<<f[z]; other=3^bit
            for x in [4*z,4*z+other]: cells.append((x,x^bit))
        rows=[[W[x][c]+W[y][c] for c in range(1<<d)] for x,y in cells]
        predicted=sorted([2*s for s in snf([V[z] for z in A])]
                       +[2*s for s in snf([V[z] for z in B])]
                       +[4*s for s in snf(V)])
        assert snf(rows)==predicted
    print(d,2**q)
```

The direction partition is a necessary and sufficient geometric parametrization for two allowed directions. Heraclitus's separate ray-class matching-bank construction, if applied to this matching, would realize the corresponding factors by physical Gaussian guards. The present proof does not independently certify that prime-existence compiler. For three or more directions the affine square separation need not hold, and this exact block splitting is not asserted.
