# S192 continuation: sharp base-five integral Heisenberg compiler for the ternary tournament tower

**Proved:** an explicit logarithmic-bit rank-four representation of the entire lexicographic ternary cycle tower, with sharp threshold five in this fixed geometric-radix construction. This replaces recursively oversized scale choices for this family. It does not show that five is optimal over arbitrary coordinate models or prove spectrum coverage.

Historical source: [S192 Heisenberg patch substitution](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session192_surprising_approaches_20261105/symplectic_substitution/PROOF.md). It credits THM-3243 contact deformation, THM-3121 path-cover substitution and THM-3134 endpoint jet; we preserve its exact affine chart and use the specific C3 centers from its theorem.

## 1. Explicit radix coordinates

Identify a point with (p,z), z=(q,r), and use alternating pairing
```
omega((p,z),(P,Z)) = P-p+det(z,Z).
```
S192's Heisenberg product is (p,z)*(P,Z)=(p+P-det(z,Z),z+Z). Let
```
c0=(1,0), c1=(0,1), c2=(-1,-1),
det(c0,c1)=det(c1,c2)=det(c2,c0)=1.
```
For a word a_1...a_d over {0,1,2}, let w_i=B^(d-i) for positive integer radix B, and set
```
z(a)=sum_i w_i c_(a_i),
p(a)=-sum_(i<j) w_i w_j det(c_(a_i),c_(a_j)).
```
These are exactly the S192 translated patches, obtained by multiplying the scaled centers in word order. A common prefix is a common left Heisenberg translation; it cancels from the pairing, as proved in S192. Thus only the first different digit and its tails must be compared.

## 2. Sharp pairwise sign bound

Suppose the first differing digit is a->b in C3, its weight is M=B^k, and let c be the third digit. Write the two remaining tail coordinates as (P,z),(Q,Z), with total weight R=sum_{j=0}^{k-1} B^j=(M-1)/(B-1). The cross pairing is
```
M² + M det(c_a-c_b,z+Z) + [Q-P+det(z,Z)].
```
For either cyclic pair a->b, the linear form det(c_a-c_b,c_l) equals +1 on l=a,b and -2 on l=c. Let S_i respectively S_j be the total weights of tail digits different from c, and S=S_i+S_j. Hence the linear term is precisely -4R+3S.

Every determinant between two digit vectors has absolute value at most one, and vanishes if both digits are c. The nonzero terms in each central tail coordinate require at least one digit outside c. Summing by one such digit (allowing overcount) gives |P|<=R S_i, |Q|<=R S_j. By the same reasoning |det(z,Z)|<=R(S_i+S_j). Thus the entire pairing obeys
```
omega >= M(M-4R)+(3M-2R)S.
```
For every B>=5, M-4R>=1 and 3M-2R>0. Every desired cross sign is positive, with absolute margin at least M. At B=5, this lower bound is **exactly M**, attained when both tails are entirely c, because then S=0 and P=Q=det(z,Z)=0. Common-prefix cancellation handles all pairs.

For integer B<=4 with B>=2 the same all-c tails at k=1 give M(M-4)≤0; at B=4 the margin is zero, so it is not a tournament representation. For real 1<B<5, at sufficiently large k, R/M tends to 1/(B-1)>1/4, and this same cross pairing is negative. Thus the sharp radix threshold for the displayed homogeneous construction is five, even allowing real radices.

At B=5 all coordinates are integral and all pairings implement exactly the lexicographic C3 tournament T_d on 3^d physical names. S192's feedback-vertex theorem gives tau=3^d-2^d and alternating sign rank exactly four for d>=2; we do not re-derive the inherited Hamilton-count profile.

## 3. Explicit coordinate size

Write R_d=(5^d-1)/4. Then
```
|q|,|r| <= R_d,
|p| <= sum_(i<j) w_i w_j = (R_d² - (25^d-1)/24)/2.
```
Thus per-coordinate bit length is O(d)=O(log n), n=3^d, with outer-coordinate magnitude O(n^(log_3 5)) and central-coordinate magnitude O(n^(2 log_3 5)). No recursively computed maximum over all cross-block pairs is needed. Each point is computed in O(d) additions/multiplications by updating z and central compensation; the formula is not a new Hamilton-path counting algorithm.

The archive's depth-two radius choice M=6 and depth-three M=78 were sufficient; here the fixed root scale sequence is 5,25,125,..., with an exact physical margin at each differing radix position. The base threshold is for this specified center triple and factorized scaling scheme; an independently optimized rank-four realization could be smaller.

## 4. Reproducible controls

Direct integer enumeration checked all pairs through depths 2,...,5 for B=3,4,5,6. Radix five and six had zero failures at each depth. Radix four had three zero-margin pairs at depth two; radix three had three negative pairs. At depth five there are 243 names and 29,403 pairs per radix. The all-depth sign theorem is algebraic, not inferred from these tests.

```python
from itertools import product,combinations
C=[(1,0),(0,1),(-1,-1)]
def det(a,b): return a[0]*b[1]-a[1]*b[0]
def point(a,B):
    W=[B**(len(a)-1-i) for i in range(len(a))]
    z=tuple(sum(w*C[t][j] for w,t in zip(W,a)) for j in (0,1))
    p=-sum(W[i]*W[j]*det(C[a[i]],C[a[j]])
           for i,j in combinations(range(len(a)),2))
    return p,z
for d in range(2,6):
    for B in range(3,7):
        words=list(product(range(3),repeat=d))
        pts=[point(a,B) for a in words]
        fail=0
        for i,j in combinations(range(len(words)),2):
            a,b=words[i],words[j]
            k=next(k for k in range(d) if a[k]!=b[k])
            sign=1 if (b[k]-a[k])%3==1 else -1
            p,z=pts[i]; P,Z=pts[j]
            margin=sign*(P-p+det(z,Z))
            fail+=margin<=0
            if B>=5: assert margin>=B**(d-1-k)
        if B>=5: assert fail==0
        else: assert fail>0
```

The structural splice is THM-3243's central contact compensation, THM-3121's named substitution sidecar and THM-3134's endpoint-jet distinction. It extends the S192 cyclic tower using the same geometric role of a named third leg as peer S5898's Frobenius repair: forgetting the marked local leg loses the exact sign margin. Our occurrence of five is an explicit sharp scale threshold, not a claim that the five Fermat primes or degree-three Moore cutoff follow from it.
