# Nov9 KPS S18 continuation: all-length tower-direction rigidity and one-defect dyadic rails

## 1. All word lengths, all blocks through order five

The archived [THM-5070 port-chain transfer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/kps_s18_ternary_chains_digraph_weights_20261109/PROOF.md) has a nonnegative 3×3 integer matrix N_3(B,w,u') for every tournament block B with named incoming and outgoing ports. For the singleton tower matrix

    M = [[1,3,0],[0,0,1],[1,1,0]],
    v = (3,1,2),

Mv=2v. The original S18 bounded-order-four word search checked length at most four. The chronologically later [Session236/THM-5080](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session236_chanpak_offsets_orbits_20261109/last_letter/PROOF.md) already proved all-word rigidity for the 57 order-at-most-four matrices. The new enlargement here is the full 271-matrix order-at-most-five bank, with its exact second return matrix.

**Theorem.** Let W be any finite product of actual port-block matrices with block order at most five. Then Wv is parallel to v if and only if EVERY letter of W is one of M,M²,M³,M⁴,M⁵. In particular W itself is a tower power. There is no restricted word-length assumption. This is a statement about this finite block dictionary's projective direction, not about its ordinary target-state orbit.

### The finite backwards invariant

Use closed nonnegative projective states with first coordinate h>0. Every dictionary matrix preserves this domain, since its top-left entry is the positive packing count of its block. Put z=(45,1,5). Across all 271 distinct matrices of order<=5 the exact predecessor relation into {v,z} is:

| target ray | predecessor ray | matrices |
|---|---|---|
| v | v | M,M²,M³,M⁴,M⁵ |
| v | z | [[7,18,12],[2,6,7],[5,7,6]] and [[13,36,33],[5,7,6],[9,24,19]] |
| z | none | none |

No singular matrix admits even a nonnegative preimage of either target. Of 142 nonsingular matrices, exactly seven have nonnegative preimage with h>0 at v, and none at z. Three additional nonsingular v-preimages are the h=0 axis (0,0,1); they are outside the invariant domain. There are 129 singular matrices. These statements are a finite *one-step* certificate, rather than a word census.

The two exceptional matrices map z to 131v and 262v, respectively (by direct multiplication). The displayed order-four/five witnesses have labelled masks 59 and 10 in the dictionary's upper-pair bit order, with (w,u')=(2,2) and (1,2). Their preimage ray z cannot occur after even one dictionary letter. Thus any product carrying v to v must have arrived from v at the penultimate stage: if it arrived from z, either z would be the initial v (impossible), or z would have a predecessor (impossible). Repeating the argument backwards proves the theorem.

**Scope:** an exact obstruction to a digit construction which requires returning to the dominant tower direction, for arbitrary depth in this physical five-vertex alphabet. It does NOT rule out digit proofs along other directions, variable block order, or cofiniteness of the actual (1,0,1) orbit. It strengthens the archived search, not the claimed scalar coverage interval.

### Reproducible exact certificate

The following standalone checker uses the archived [chain_blocks.py](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/kps_s18_ternary_chains_digraph_weights_20261109/chain_blocks.py) in the same directory. The 271 matrices and both predecessor rows were independently regenerated in integer JS by enumerating all labelled tournaments through order five and counting every literal path, odd cycle, and complement packing. At these orders two disjoint odd cycles cannot occur, so the packing count is just 1+3 times the odd-cycle count. The checker below additionally gives an exact rational one-step replay using the original archive generator.

```python
import chain_blocks as C
from itertools import combinations
from math import gcd
from functools import reduce

def det(A):
    return (A[0][0]*(A[1][1]*A[2][2]-A[1][2]*A[2][1])
          - A[0][1]*(A[1][0]*A[2][2]-A[1][2]*A[2][0])
          + A[0][2]*(A[1][0]*A[2][1]-A[1][1]*A[2][0]))

def mul(A,B):
    return tuple(tuple(sum(A[i][k]*B[k][j] for k in range(3))
                       for j in range(3)) for i in range(3))

def norm(v):
    d=reduce(gcd,v)
    return tuple(x//d for x in v)

def cone_rank_le2(A,v):
    # Nonnegative cone membership: at most two generating columns suffice
    # when rank<=2; a one-column support is also allowed.
    for i in range(3):
        c=tuple(row[i] for row in A)
        if c[0]>0 and all(c[k]*v[0]==c[0]*v[k] for k in range(3)):
            return True
    for i,j in combinations(range(3),2):
        for k,l in combinations(range(3),2):
            e=A[k][i]*A[l][j]-A[l][i]*A[k][j]
            if not e: continue
            sg=1 if e>0 else -1
            b=sg*(v[k]*A[l][j]-v[l]*A[k][j])
            c=sg*(A[k][i]*v[l]-A[l][i]*v[k])
            if b>=0 and c>=0 and all(
                b*A[t][i]+c*A[t][j]==abs(e)*v[t] for t in range(3)):
                return True
    return False

bank=set()
for n in range(1,6):
    for adj in C.tournaments(n):
        H=C.make_Hx(n,adj,3)
        for w in range(n):
            for u in range(n):
                t=C.block_matrix(n,adj,w,u,3,H)
                bank.add(tuple(tuple(t[3*i:3*i+3]) for i in range(3)))
if len(bank)!=271 or sum(det(A)==0 for A in bank)!=129:
    raise RuntimeError("incorrect matrix bank")

v=(3,1,2); z=(45,1,5)
M=((1,3,0),(0,0,1),(1,1,0))
S=M; powers=set()
for i in range(5):
    powers.add((S,v)); S=mul(S,M)
X=((7,18,12),(2,6,7),(5,7,6))
Y=((13,36,33),(5,7,6),(9,24,19))

def predecessors(target):
    pre=set(); zero_h=set()
    for A in bank:
        d=det(A)
        if not d:
            if cone_rank_le2(A,target):
                raise RuntimeError("unexpected singular cone")
            continue
        q=tuple((1 if d>0 else -1)*det(tuple(
            tuple(target[i] if k==j else A[i][k] for k in range(3))
            for i in range(3))) for j in range(3))
        if min(q)>=0:
            (pre if q[0]>0 else zero_h).add((A,norm(q)))
    return pre,zero_h
a,b=predecessors(v)
if a!=powers|{(X,z),(Y,z)} or len(b)!=3:
    raise RuntimeError("wrong v predecessors")
a,b=predecessors(z)
if a or b:raise RuntimeError("z has a predecessor")
print("271 matrices; two-ray predecessor closure; all-depth theorem")
```

The cone test is exact by conic Carathéodory in rank at most two (or simply eliminating a dependent column while preserving a nonnegative combination). The nonsingular check uses Cramer's rule; numerator signs are integers. No approximate eigenvectors, floating tolerance or unbounded search are used.

## 2. Exact one-defect dyadic rails; missing-pair coverage conditional on Chan–Pak

A separate continuation of [THM-5071](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/kps_s18_ternary_chains_digraph_weights_20261109/PROOF.md). Use row masks with bit j meaning an arc to vertex j. In each of these four cores, the only defective pair is {0,1}, and the marked vertex r is not one of its endpoints:

| defect | row masks | r | H after m transitive clones of r |
|---|---|---:|---|
| one missing pair | 8,0,3,6 | 2 | 2^m |
| one missing pair | 24,8,35,4,14,27 | 5 | 7·2^m |
| one reciprocal pair | 10,9,3,4 | 2 | 4·2^m |
| one reciprocal pair | 14,1,18,6,11 | 4 | 7·2^m |

All m>=1. Every row has precisely one marked clone-root inneighbor, and the root is incident only to ordinary tournament pairs. Consequently a skeleton of a Hamilton path in the cloned graph can have at most two separate root-runs (three would require two distinct inneighbors for the two later entrances). The exact run expansion therefore has the form H(m)=a1+a2(2^m−2), where a1=H(1) and a2=(H(2)−H(1))/2; j! S(m,j) counts assignments of the ordered labelled transitive clones to j nonempty runs. Direct subset DP gives (H(1),H(2))=(2,4),(14,28),(8,16),(14,28), respectively. This proves every all-order rail. Cloning away from the defect retains exactly one defect pair (not its inflated copies).

These rails close all dyadic powers except 1,4 for the reciprocal class (2 is the original reciprocal edge; 1 and 4 are the archived exclusions). They give every dyadic multiple of 7 with at least one factor 2, for either defect type. Multiplication by an ordinary triangle gives the corresponding 21 rails.

**Conditional theorem:** ordinary Chan–Pak implies every nonnegative integer occurs as the Hamilton path count of a loopless digraph with exactly one missing pair and no reciprocal pair. Indeed 0 occurs on the two vertices with no edge. A directed three-vertex path with its two endpoints nonadjacent has H=1. For h=2^k m odd m not in {7,21}, take an ordinary tournament with H=m (assuming Chan–Pak), ordinal-join with the H=1 gadget if k=0 or the pure missing-pair power rail if k>=1. Ordinal joins multiply H and add no defects. For odd m=7 or21, the archived one-missing-pair census supplies k=0; for k>=1 use the 7 rail, or its triangle product. This is a reduction, not a proof of either unrestricted conjecture. For the reciprocal class, the same argument covers the even targets with v2=1 or v2>=3 conditional on Chan–Pak, including the 7 and21 odd parts; v2=2 and odd targets require additional arguments.

## Three archive lenses and peer bridge

- [Monad S565 mechanical Burnside engine](https://github.com/eliottcassidy2000/math/commit/a383a0de313df74cdb9d5bc044357efc34444e73): verifies that a pair-orbit's actual endpoint monodromy matters when the color alphabet increases. Here the true one-step inverse cone, not the unmarked eigenvalue list, determines a tower return at every depth.
- [Mac-mini S43 covering-set taxonomy](https://github.com/eliottcassidy2000/math/commit/b1d3070ef0158b8a99bbc669a8172583bb938a85): isolates the hard low-speed families from safe features. Here the backwards atlas isolates one possible non-tower ray but also proves it has no physical predecessor in the fixed alphabet. That archive is an exploratory taxonomy, not a general LRC proof.
- [Mac-mini S130 skew-Seidel parity and spectrum](https://github.com/eliottcassidy2000/math/commit/046b05e905d27f987f064fa82b547bca5e643c43): identical spectral data can cease to identify switching classes at order seven. Here the dominant direction alone is insufficient without a backwards preimage classification; the finite alphabet makes that classification exact.
- [Klein prime-13 relation gate](https://github.com/eliottcassidy2000/each-problem/commit/624ddf00a2b5af07fe04325bad34c65dc3888b04) also reduces a potentially unbounded family to literal low-dimensional certificates rather than checking growing finite windows. The present reduction is rational projective, not an implication of that subtorus theorem.

Next targets: extend the inverse cone to block orders six and above; seek a genuinely different return ray; and construct one-reciprocal-pair odd or v2=2 targets. No Chan–Pak proof claimed.
