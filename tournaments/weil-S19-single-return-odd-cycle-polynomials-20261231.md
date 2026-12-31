# A single return arc destroys both odd-cycle real-rootedness laws at every order 3r

Transfer 843, frozen manifest index 75, opus S19, source [actual commit](https://github.com/eliottcassidy2000/math/commit/e3bf82a6745763e82e01700b42a07cfb05ae6aa2). The source studies an order-nine bottleneck, triangle-only discriminants, and arc versus vertex conflict. The following is a complete all-rank family, rather than a random rarity inference.

## Theorem
For r >= 3, let T_r be the ordinal sum of r directed triangles, with all cross-arcs pointing from earlier to later blocks, except reverse one arc a -> b from the first to the last block. All these tournaments are strong: every vertex can reach b and from a every vertex is reachable (inside the endpoint triangles use their cyclic paths); b -> a closes the route.

For vertex-disjoint packs of named directed odd cycles, let F_r(x) count packs by number of cycles. For directed triangles alone let G_r(x) count packs. Then
```
F_r(x) = (1+x)^r + x/2 [9(x+10)^(r-2) - (x-2)^(r-2)]
G_r(x) = (1+x)^(r-3) [1+(3r-1)x+5x^2+x^3].
```
Neither polynomial is real-rooted. Both differ by a single arc edit from a board with polynomial (1+x)^r. This also supplies examples at every n >= 9 by adjoining transitive singleton SCCs (the n=3r examples themselves are strong).

## Proof
Any cycle not equal to one of the r original triangles must cross the unique return arc. All such cycles therefore mutually conflict, and removing b -> a from any of them leaves a directed simple path a -> b passing through blocks in increasing order. The path has a nonempty initial portion in block 1 and final portion in block r; a middle block can be skipped. If it is used, its local portion must be a directed simple path. Inside a directed triangle the counts of vertex strings of length 1,2,3 are 3,3,3; with one specified endpoint they are 1,1,1. Put z for path vertex count, and weight every untouched middle block by 1+x (its internal triangle may or may not be packed). The entire marked path register is
```
P(z,x)=(z+z^2+z^3)^2(1+x+3z+3z^2+3z^3)^(r-2).
```
The forbidden direct a->b path of length two is even, and so does not affect the odd projection. Indeed all other block-to-block transitions following the order are legal. Every path of odd length gives exactly one new odd cycle closed by the named return, and no other original block triangle can meet its occupied blocks. Consequently F_r=(1+x)^r+x(P(1,x)-P(-1,x))/2. The coefficient of z^3 in P is 2(1+x)^(r-2)+3(r-2)(1+x)^(r-3), giving G_r.

For the cubic factor of G set A=3r-1. Its discriminant is -4A^3+25A^2+90A-527. At A=8 it is -255, and the derivative -12A^2+50A+90 is strictly negative for A>=8. Thus it has a nonreal conjugate pair for every r>=3. In F write f_j=[x^j]F. Then f_r=1, f_(r-1)=r+4 and f_(r-2)=r(r-1)/2+46(r-2). If all roots were real, positivity of coefficients and Newton's inequality would imply (r+4)^2 >= (2r/(r-1)) f_(r-2). But the RHS minus LHS is 92r(r-2)/(r-1)-8r-16 >=46r-8r-16>0. Therefore F fails the top normalized Newton inequality throughout. All computations are literal polynomial identities, independent of the number of random samples.

## Source correction
S19 concludes weighted support-merging fails, although the proposed weights are exactly support multiplicities. In fact weighted support merging preserves **the entire polynomial**, since independent supports must be pairwise disjoint and choices of named cycles on disjoint supports multiply. Unweighted support merging gives a coefficientwise lower bound and equality at positive x iff every odd support admits just one named cycle; arc-conflict instead yields a coefficientwise upper bound with equality at positive x iff no pair of odd cycles shares vertices but has disjoint directed arc sets. This follows from nonnegative counting, with strictness already in coefficient one (support merge) or two (arc conflict) respectively. The weighted support method is thus a legitimate exact alternative, though it cannot restore real-rootedness. 
The earlier n=9 sampling claim does not establish generic real-rootedness at all n. This structured family gives failure even with one and only one changed cross-arc. It does not classify every failure, and makes no Hamilton extremality claim.

## Independent replay
Enumerate all paths from a to b in the actual tournament and add binomial coefficients for the untouched blocks; odd-path and triangle-only registers checked against the formula at r=3,4,5,6. 49990 literal new odd paths.
```json
[
  {
    "r": 3,
    "cnt": 46,
    "tri": 5,
    "F": [
      1,
      49,
      7,
      1
    ],
    "G": [
      1,
      8,
      5,
      1
    ]
  },
  {
    "r": 4,
    "cnt": 448,
    "tri": 8,
    "F": [
      1,
      452,
      98,
      8,
      1
    ],
    "G": [
      1,
      12,
      16,
      6,
      1
    ]
  },
  {
    "r": 5,
    "cnt": 4504,
    "tri": 11,
    "F": [
      1,
      4509,
      1354,
      148,
      9,
      1
    ],
    "G": [
      1,
      16,
      34,
      25,
      7,
      1
    ]
  },
  {
    "r": 6,
    "cnt": 44992,
    "tri": 14,
    "F": [
      1,
      44998,
      18031,
      2708,
      199,
      10,
      1
    ],
    "G": [
      1,
      20,
      59,
      68,
      35,
      8,
      1
    ]
  }
]
```
Replay (Python, integer arithmetic):
```python
from math import comb
def check(r):
    n=3*r
    A=[[i!=j and (i//3<j//3 or i//3==j//3 and (j-i)%3==1)
        for j in range(n)] for i in range(n)]
    A[0][n-1]=False; A[n-1][0]=True
    F=[comb(r,k) for k in range(r+1)]; G=F.copy()
    def visit(v,seen,used,length):
        if v==n-1:
            if length%2:
                free=r-len(used)
                for k in range(free+1):
                    F[k+1]+=comb(free,k)
                    if length==3: G[k+1]+=comb(free,k)
            return
        for j in range(n):
            if A[v][j] and j not in seen:
                visit(j,seen|{j},used|{j//3},length+1)
    visit(0,{0},{0},1)
    def C(a,b): return comb(a,b) if 0<=b<=a else 0
    for k in range(r+1):
        f=C(r,k)
        if 1<=k<=r-1:
            d=r-1-k
            f+=C(r-2,k-1)*(9*10**d-(-2)**d)//2
        g=C(r,k)+2*C(r-2,k-1)+3*(r-2)*C(r-3,k-1)
        assert (F[k],G[k])==(f,g)
    return F,G
for r in range(3,7): print(r,check(r))
```

Three archive lenses: [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [complement-support overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [cycle conflict profiles](https://github.com/eliottcassidy2000/math/commit/17f79bf9aeaef2be2aee27de08e87edaadb23a7c). Nemenyi's [named heat trace clock](https://github.com/eliottcassidy2000/each-problem/commit/8b36448f5959dc728c36484b4570d9bbc2390ed0) similarly keeps literal physical returns rather than appealing to rare generic samples. Here the return is a single shared arc and the support-product makes the nonreal-rootedness systematic.
