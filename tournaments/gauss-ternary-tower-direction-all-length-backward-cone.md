# Tower-direction obstruction at every product length for all 271 ternary port blocks

Transfer KPS S18, [THM-5070(5)](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/kps_s18_ternary_chains_digraph_weights_20261109/PROOF.md#4-5-finite-computations), which checks products up to length four from its 57 block matrices of order <=4. We prove the all-length version even for all 271 base-three matrices of order <=5. This only obstructs a specific tower-ray digit strategy, not semigroup cofiniteness by other means.

Let v=(3,1,2), M_T=[[1,3,0],[0,0,1],[1,1,0]], so M_T v=2v. Use the cone C={h>0, E>=0, O>=0, h<=3O}. It contains v. There is a direct motivation for the last inequality: any odd-cycle packing either leaves port u unused (counted in O by path (u)) or includes the unique odd cycle through u, which can be read as the odd path around that cycle starting at u. The latter option has a factor 3 in h and at least one corresponding term in O. Thus the actual port state satisfies h<=3O. For the formal ray, the finite block bank has the stronger coordinatewise inequality row_h<=3 row_O for every block, and row_h[0]>=1. So C maps into itself even for formal inputs.

## Exact finite backward certificate

Enumerate the 271 distinct 3x3 matrices using the source's [chain_blocks.py](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/kps_s18_ternary_chains_digraph_weights_20261109/chain_blocks.py): invoke with X=3,KMAX=5; sorted flattened entries as in source. Independently generated via subset path DFS and triangle/pentagon masks (order <=5 has no two disjoint odd cycles). Verified C-invariance for every matrix.

For each M test whether Mx=v with x in C; projective preimages of the ray are the same upon positive rescaling. For invertible M, use Cramer's rule with determinant d and numerator vector N_j=det(M with column j replaced by v). Require N_j*d>=0 for all j, N_0*d>0, and sign(d)*N_0<=3sign(d)*N_2. For a singular matrix, a nonzero Cramer numerator proves v outside its column span. If all vanish, every such matrix in this bank is rank one, and at least one column has nonzero cross product with v, also excluding it.

Counts: 142 invertible, of which 137 fail the cone condition and exactly 5 pass; 102 singular fail by nonzero Cramer numerator, 27 rank-one singular fail by cross product. The five passing matrices, at zero-based sorted positions 1,11,48,109,181, are exactly the powers M_T^1,...,M_T^5. Their determinants are 2,4,8,16,32, respectively, and every Cramer numerator vector is (3,1,2). Thus any nonnegative input on C mapping to the target ray is already on the target ray, and its final block is a tower power.

For reproducibility the entire test on the source's output file is:
```python
from fractions import Fraction
def det(M):
    a,b,c=M
    return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])
def cross(a,b):
    return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
v=(3,1,2); good=[]
Mlist=[list(map(int,line.split('|')[0].split())) for line in open('m3k5.txt')]
assert len(Mlist)==271
for i,t in enumerate(Mlist):
    M=[t[j:j+3] for j in (0,3,6)]
    assert M[0][0]>=1 and all(M[0][j]<=3*M[2][j] for j in range(3))
    d=det(M)
    num=[det([[v[r] if j==k else M[r][j] for j in range(3)] for r in range(3)]) for k in range(3)]
    if d:
        h,e,o=(Fraction(n,d) for n in num)
        if h>0 and e>=0 and o>=0 and h<=3*o:
            assert h==3*e and o==2*e
            good.append(i)
    elif not any(num):
        cols=list(zip(*M))
        assert all(not any(cross(a,b)) for a in cols for b in cols)
        assert any(any(cross(a,v)) for a in cols)
assert good==[1,11,48,109,181]
```
For the five surviving indices multiply M_T sequentially and compare entries. Checked all 271, including 57 in the smaller bank, with exact integer determinants.

## Induction

Suppose M_l ... M_1 v is on the positive v ray. Each intermediate state remains in C. The backward certificate forces M_l to be a tower power and M_(l-1)...M_1 v onto the ray. Repeat. Thus *every* factor is a tower power, not merely the whole product, and the possible products are exactly M_T^r (positive integer r). This extends finite length four to arbitrary length, and order-four blocks to order-five blocks. A digit proof using two different matrices with the same tower eigenvector in this entire bank cannot exist; another invariant, another direction, or larger blocks are needed. Cofiniteness of the real port orbit is still open.

## Archive bridges
- [Ternary tower transfer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/kps_s18_ternary_chains_digraph_weights_20261109/PROOF.md#3-the-tower), cyclotomic transverse modes.
- [Covering-min counterexamples](https://github.com/eliottcassidy2000/math/blob/f41af37b21ba02f3bc28e442ecaeef98365bd655/02-court/active/CASE-convergent-not-covering-min.md), finite successes need an invariant region.
- [Directional CRT leverage](https://github.com/eliottcassidy2000/math/commit/046a0384aa38273d6be89c032268fa8b0cba101e), a named direction is stronger than the scalar register.
- [Shannon's all-locus S-unit theorem](https://github.com/eliottcassidy2000/each-problem/commit/75c6c0bcc0093a92f990e6f8e53393fee05b320a) distinguishes all-length linear-ray invariants from hidden nonlinear families. Here a finite backward filter resolves the special ray directly without an imported number-theory theorem.

**Priority clarification from the next archived session (KPS S19).** [Its close-out](https://github.com/eliottcassidy2000/math/commit/c6b43e22d63533b397bd7a05fa4befb3aa56d4cb) credits concurrent Session236 with the all-word rigidity for the 57 order-<=4 ternary matrices. That smaller-bank all-length statement is therefore known; the new transfer here is the full 271 order-<=5 backward certificate and cone proof.
