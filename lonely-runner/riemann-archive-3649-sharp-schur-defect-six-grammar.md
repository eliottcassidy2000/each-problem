# S235: all-height Schur near-extremizers, and sharp divisor-complete maximum

Rotation 85/5047, index 3649. [Opus July 11 S235](https://github.com/eliottcassidy2000/math/commit/6a0445a255f955be5c30b3448a15631f900bdb57) recommends a dilation-invariant Schur statistic over translation-invariant pair energy. We close a sharp all-height inverse statement near its maximum. The same source quotes HYP-6055's conjectured divisor-complete minimum M=2/23: [pass84](https://github.com/eliottcassidy2000/each-problem/commit/a1bc1ab4a06d5c576cec9008e80e0b8dd7c03c0f) refutes it by M=1/13. These are different extremal objectives. No general LRC claim.

## Theorem

For a primitive 13-element set V of distinct positive integers, define **ordered Schur count** E=sum_{a,b in V}1[a+b in V], including diagonal pairs. Its upper bound is 78. If E>=72, V necessarily has minimum1 and every later speed is a sum of two earlier speeds. The entire grammar at total defect D=78-E<=6 has exactly 31 primitive sets, found in 352 recursive nodes. Among all primitive divisor-complete sets (a multiple of every integer 2..14), E<=72, with equality exactly at {1,2,3,4,5,6,8,9,10,11,12,13,14}. Its lonely-runner optimum is 1/11, not 2/23 or the short-span 1/13 extremum.

Proof of rank-one reduction without a height assumption:
Write x_1<...<x_13 and r_k=# ordered representations x_i+x_j=x_k. Positivity implies i,j<k, and each i has at most one partner j, so 0<=r_k<=k-1. Define deficit d_k=k-1-r_k; D=sum_{k=2}^13 d_k. Call row k full when d_k=0. A full row has every previous element matched under the complement involution; sorted matching gives x_i+x_(k-i)=x_k for 1<=i<k.

Two consecutive full rows k,k+1 force a consecutive arithmetic prefix of length k+1: subtract x_i+x_(k-i)=x_k from x_(i+1)+x_(k-i)=x_(k+1), obtaining x_(i+1)-x_i=x_(k+1)-x_k=x_1 for 1<=i<k. The final equality comes from the full last row at its extremal pair. Hence x_i=i*x_1 throughout the prefix.

If there is any consecutive full pair, let j>=3 be the last pair's ending index. The tail j+1..13 has length m=13-j and no consecutive full rows; at least floor(m/2) tail rows are nonfull. If some tail row h is representation-free, its defect h-1>=j. Counting the other nonfull rows costs at least max(0,floor(m/2)-1), so D>=j+max(0,floor((13-j)/2)-1)>=7, impossible. Therefore every tail element is a sum of two earlier ones, and by induction every x_i is an integral multiple of x_1. Primitivity implies x_1=1.

If no consecutive full pair exists, the 12 rows contain at most six full rows. D<=6 then forces exactly six full rows and six defects equal to1. If row2 is full, all later rows have positive representations, hence again all x_i are multiples of x_1. If row2 is nonfull, to fit six full rows in its remaining eleven positions the pattern must alternate, with full rows3 and5 and defect1 at row4. Thus x_3=x_1+x_2. Row4 has exactly two ordered representations, i.e. a single distinct unordered pair, so x_4 is x_1+x_3 or x_2+x_3 (x_1+x_2=x_3 already). Full row5 requires x_1+x_4=x_2+x_3. The first choice implies x_2=2x_1, contradicting nonfull row2; the second implies x_1=0, contradicting positivity. This excludes the last case. QED.

## Exact 352-node replay

Start with V=[1]. At length k generate all distinct sums s of two earlier elements larger than the current maximum. Their multiplicity r is exactly the next ordered representation count. Recurse only if D+k-r<=6. This generates every possible V in theorem by the rank-one proof, and no unfinished alternatives are pruned without the deficit test. It is a much smaller and all-height census than the prior finite scan.

```python
from collections import Counter
N=13; B=6; nodes=0; hist=Counter(); dc=Counter(); examples={}
def rec(v,D):
    global nodes
    nodes+=1
    if len(v)==N:
        hist[D]+=1
        if all(any(x%d==0 for x in v) for d in range(2,15)):
            dc[D]+=1
            examples.setdefault(D,[]).append(v)
        return
    k=len(v)
    sums=Counter(a+b for a in v for b in v if a+b>v[-1])
    for x,c in sums.items():
        t=D+k-c
        if t<=B: rec(v+[x],t)
rec([1],0)
assert nodes==352
assert hist=={0:1,1:1,2:2,3:3,4:5,5:7,6:12}
assert dc=={6:1}
assert examples=={6:[[1,2,3,4,5,6,8,9,10,11,12,13,14]]}
```
Here the histogram total is 31. All larger E in a divisor-complete primitive family are excluded, so the maximum 72 is exact. The equality case is verified by the list; its M=1/11 at t=3/22 follows by direct rational sweep q<=28, using the piecewise-linear maximum denominator proof in pass84. In contrast {1..14} minus6 has E71, M=2/23, and the primitive divisor-complete {2,4,...,24,13} has E66, M=1/13. Thus these literal near-APs already demonstrate that maximizing Schur count and minimizing loneliness are different orders. No implication covering -> high E is asserted. However, E>=72 is now an all-height fully dispatched branch, with only one DC family.

## Band-edge margin correction

The source's strict implication is correct: a clear rational time with denominator q not divisible by14 gives M>=ceil(q/14)/q>1/14. Converse for a strict margin holds without a finite bound: the strict safe set contains an open interval, hence a rational point of some denominator coprime to14. A uniform finite-denominator converse is false by [pass79](https://github.com/eliottcassidy2000/each-problem/commit/4edb544faef6962793bc45c52422a49756a5b278), whose primitive CRT cylinders exclude all small q while giving strict times and even near-half margin. In the source's precise window [15,41] the worst guaranteed band-edge margin is 3/41, not 2/27 (2/27 applies through31). A family with no clear rational point vacuously clears only at multiples of14; to characterize equality by that property, also require at least one clear time. All these statements distinguish certificate failures from real coverings.

## Three fresh structural draws

- [Dickson principal-minor cycle rigidity](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/gauss-dickson-principal-minor-cycle-rigidity.md): complete vanishing pattern forces a whole-cycle support; our two full adjacent Schur rows similarly force a rigid additive prefix. Defect accounting then bounds the remaining branches without assuming a field representation.
- [S150 interval box to integer hyperplane](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s150-interval-box-to-integer-hyperplane.md): actual integer relations rather than modular aliases are the source of geometry. Here all large Schur rows supply real exact sum relations; they propagate rank one instead of merely constraining residue counts.
- [27 signed-moment capacity and icosahedral correlation](https://github.com/eliottcassidy2000/numerology/blob/main/27/20261222-signed-moment-capacity-and-icosahedral-correlation-decay.md): the order-three bank first sees all 27 group targets, whereas the correlation base 27 is independent. Ordered Schur is a third-order register, retaining the sum target omitted by translation-invariant pair energy. This is an observer analogy only.
- [KPS S234 reciprocal chambers](https://github.com/eliottcassidy2000/each-problem/commit/86ca39aa23875e8e79213f336f285aa70187ab7f) uses adjacent rewrite confluence and a local three-vertex obstruction; our complement equations at two adjacent full rows give the unique additive prefix. [Peer S227 canonical graft inverse](https://github.com/eliottcassidy2000/each-problem/commit/7fe378a779208f6ab5313a8179adb28150667deb) similarly avoids exponential history ambiguity by identifying a forced physical reduction. Here the finite deficit budget replaces an unbounded height search.
