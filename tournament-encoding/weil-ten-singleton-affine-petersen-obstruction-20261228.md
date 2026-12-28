# The ten singleton tournament addresses are not an affine Petersen chart

Consider the transitive tournament on vertices 1,2,3,4,5 and allow the four arcs (1,3),(1,5),(2,4),(3,5) to be reversed with the four bits of a mask m. The sixteen addresses have ten singleton class fibers and two three-element fibers, namely {3,9,10} and {7,11,14}. This follows by canonical labeling over the 120 vertex permutations (code below).

Let S={3,7,9,10,11,14} be the six nonsingleton addresses. Let Q be the six non-weight-two states in the even binary code E5, identifying it with F2^4 by appending parity. In the four-bit register, Q={0,7,11,13,14,15}. Its complement is Petersen's standard ten pair addresses.

## Theorem
1. No invertible affine map takes the ten singleton tournament addresses to the ten Petersen pair addresses.
2. The best affine map matches exactly nine of those ten addresses. Precisely 2,880 affine maps attain nine; one subsequent transposition of two address names then suffices to match all ten.
3. The setwise affine stabilizer of S is S4×C2, of order 48. In particular no global affine order-five rotation preserves the ten singleton tournament addresses, although the Petersen complement admits such a rotation.

## Proof
The 15 unordered pair differences of Q are all distinct: in E5 the differences with its zero are the five weight-four vectors, and differences of two distinct weight-four vectors give the ten weight-two vectors, each once. For S the multiplicity-two differences are exactly 4,9,13; three nonzero differences are absent, the rest occur once. Thus S cannot be affinely equivalent to Q, and matching all ten complements is impossible.

The four points {3,7,10,14} form the only affine plane contained in S. The other two points 9,11 lie outside that plane and have independent directions in the two-dimensional quotient by its translation space (their distinct nonzero cosets can be read directly). Hence five-point subsets of S are affine bases precisely when they contain three plane points and both outside points. There are four. Every five-point subset of Q is an affine basis: an affine dependence among at most five distinct points in characteristic two would have even size two or four, and those are impossible by its pair-difference property. Six such subsets exist. A bijection between affine bases extends uniquely to an invertible affine map. Each of the 4·6·5!=2,880 maps matches five points of S into Q; no map can match six, so these cases are disjoint and exhaustive. Complements match nine points. Swapping the one unmatched image inside Q with the one missing complement address gives a bijection matching all ten. (Equivalently swap the unique removed and added sites in the two six-sets.)

Any affine stabilizer must preserve the unique affine plane and its outside pair. Conversely, any permutation of its four plane points and of the two outside points extends uniquely: prescribe the images of three plane points and both outsiders, which form an affine basis; the fourth plane point is forced by the plane sum. This identifies the stabilizer with S4×C2. Its order is divisible by no five, proving the order-five obstruction.

## Replay
```python
from itertools import combinations, permutations
V=range(5)
pairs=list(combinations(V,2))
free=[(0,2),(0,4),(1,3),(2,4)]
from collections import defaultdict,Counter
def canon(mask):
    a={(i,j): int((i,j) in free and (mask>>free.index((i,j)))&1) for i,j in pairs}
    def rev(i,j): return a[i,j] if i<j else 1-a[j,i]
    return min(sum(rev(p[i],p[j])<<k for k,(i,j) in enumerate(pairs)) for p in permutations(V))
bins=defaultdict(list)
for m in range(16): bins[canon(m)].append(m)
assert sorted(v for v in bins.values() if len(v)>1)==[[3,9,10],[7,11,14]]
S={3,7,9,10,11,14}
Q={0,7,11,13,14,15}
for X in [S,Q]:
    C=Counter(x^y for x,y in combinations(X,2))
    assert len(C)==(12 if X==S else 15)
    if X==S: assert {v for v in C if C[v]==2}=={4,9,13}
def isbasis(B):
    a,*rest=B
    W={0}
    for b in rest: W|={w^a^b for w in W}
    return len(W)==16
assert sum(isbasis(B) for B in combinations(S,5))==4
assert sum(isbasis(B) for B in combinations(Q,5))==6
```

## Meaning
The two counts ten agree through different carriers. Their exact affine mismatch is just one exchanged point, but it destroys the global pentagonal symmetry. This is stronger than a numerical correspondence and finer than a claim of isomorphism: a nonlinear local exception is indispensable. No conclusion about the general optimal tournament encoding, the Hamilton-count spectrum, or Moore57 follows.