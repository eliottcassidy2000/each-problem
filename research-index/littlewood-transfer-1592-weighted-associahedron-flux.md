# Transfer 1592 — weighted associativity trees for unordered good-cut transport

Source [Kind-Pasteur May30 S2 archived message](https://github.com/eliottcassidy2000/math/commit/f24c5853162bd145f8d47f53eae742aabca6b3bb), about fixed-point-free interval half-lines and their unordered balance. The later [THM-350](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/01-canon/theorems/THM-350-finite-unordered-bucket-balance-layer.md) and [THM-351](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/01-canon/theorems/THM-351-boolean-cube-mask-bucket-balance.md) supply the abstract involution and Boolean-cube pairing; no new Lean verification is claimed. This extends [Transfer 1591](https://github.com/eliottcassidy2000/each-problem/commit/6cb702e4ce3c1c1b38eaecb115151c5f487fb0a9) from one and two moves to full merging histories, and connects the physical weighting to the Mac Lane pentagon.

## 1. Entire strict-monotone path compiler

Let ordered SCC sizes be s₁,...,s_c, and let S_(i,j)=Σ_{h=i}^j s_h. Under a fixed Hamilton path, a +1 good-cut move is exactly reversing a free forward edge between two adjacent current SCCs, with a b−1 choices for sizes a,b (the forced base-path edge is prohibited). More generally +r merges r+1 consecutive components, by choosing a free edge between the endpoint blocks; the count is s_i s_(i+r)−1[r=1]. After a move all cross edges among the remaining SCCs still point forward; only internal structure changes. Hence ordered size words alone determine the counts of any prescribed **all-positive** sequence of jumps by recursively summing these transitions. They do not determine arbitrary paths with downward steps.

Let W(i,j) count histories that merge blocks i,...,j to one component by exactly j−i successive +1 moves, each distinguished by its physical arc. W(i,i)=1. The exact recurrence is

W(i,j)=Σ_{k=i}^{j−1} binom(j−i−1,k−i) W(i,k) W(k+1,j) [S_(i,k) S_(k+1,j)−1].

Choose the last seam k. Before its deletion the two subintervals evolve independently; interleave their k−i and j−k−1 moves in the indicated binomial number of ways. Finally there are the displayed number of ways to add the return arc connecting the two completed strong blocks. All factors are nonnegative; they count ordered physical sequences, not final tournaments or simple quotient edges.

Equivalently W is a sum over plane full binary trees with the c ordered blocks as leaves. Every internal node merges its left and right children, of weights equal to their total original vertex counts. Its multiplicative toll is leftWeight·rightWeight−1. The number of linear extensions of the child-before-parent partial order is

(c−1)!/∏_(internal nodes v)(number of leaves below v−1).

This follows recursively from the same interleaving binomial. Thus equal unweighted trees may have different physical amplitudes and different scheduling counts.

Each full increasing history has a unique reversed decreasing history in the physical mask cube, by reversing the arc flips. This extends the source's half-line pairing to entire strict-monotone histories. It is not lumpability of arbitrary bucket walks.

## 2. Four-block associativity pentagon

For four ordered strong blocks of size 3, the five full binary parenthesizations are exactly the five vertices of the Mac Lane associahedron pentagon. The four comb shapes have weight

(9−1)(18−1)(27−1)=3536

and one valid interleaving each. The balanced shape has weight (9−1)²(36−1)=2240 and two interleavings. The exact full-merge history count is 4·3536+2·2240=18,624. This is a literal five-shape associativity geometry with nonconstant physical tariffs; the pentagon identity on formal parenthesizations does not itself equalize path counts. For all singleton blocks the +1 rule has no first step, recovering the gap at good height 1.

## 3. A first collision beyond the second seam scalar

At order 15, the two nonreversed size words

A=(1,1,4,1,3,1,1,3),
B=(1,1,3,1,1,4,1,3)

have the same multiset and identical off-zero autocorrelation (19,24,18,11,14,4,3). Hence they match the complete one-step height histogram if corresponding SCCs use the same internal tilings. They also match the prior (+1,+1) seam-polynomial test exactly at 208. This is the first such pair by total order, searching words with parts 1 or ≥3 and matching the full size multiset and autocorrelation.

But their (+2,+2) count is 533 versus 503, by the general positive transition rule, and the full pure +1 history counts are W(A)=1,204,512,192 and W(B)=1,060,594,848. Thus even the second seam scalar plus the one-step histogram loses the actual associativity-tree weight.

A finite search of 695,824 ordered words of total size 3..24 with at least three parts (excluding part 2), comparing only equal-multiset nonreversed words with the same autocorrelation, found no pair matching the entire ordered **two-positive-step** bank. This is a bounded census, not an injectivity theorem. The one-step collision and the smaller (+1,+1) collision are actual valid condensation words regardless of which strong tournaments of sizes 3 and 4 are used.

Directly checked W(i,j) against actual fixed-base tile masks, with one upward arc from the last to first vertex inside each nonsingleton block, for all 150 valid size compositions through total order 9. All counts agreed. Recursive formulas for the order-15 pair were computed exactly with integers, not floating point.

Replay of W:
```python
from math import comb
def W(s):
    c=len(s); D=[[0]*c for _ in s]
    for i in range(c): D[i][i]=1
    for l in range(2,c+1):
        for i in range(c-l+1):
            j=i+l-1
            D[i][j]=sum(comb(l-2,k-i)*D[i][k]*D[k+1][j]*
                        (sum(s[i:k+1])*sum(s[k+1:j+1])-1)
                        for k in range(i,j))
    return D[0][-1]
assert W([3,3,3,3])==18624
assert W([1,1,4,1,3,1,1,3])==1204512192
assert W([1,1,3,1,1,4,1,3])==1060594848
```

## Archive connections

The [unordered bucket orbit reflection](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/07-reflections/unordered-bucket-balance-orbits.md) gives the physical reversal; the [two-state transfer](https://github.com/eliottcassidy2000/math/commit/b828c0dfed84ee0c215daf221ffff75d62a9f52a) motivates retaining the full interval state; and the [first homometric good-cut row](https://github.com/eliottcassidy2000/each-problem/commit/6cb702e4ce3c1c1b38eaecb115151c5f487fb0a9) demonstrates why the old scalar compression loses it. This also connects concretely to the user's Mac Lane pentagon request, without giving an unrelated topological interpretation to the literal bucket graph. Next test whether the entire two-positive-step bank is injective on component-size words up to reversal. No Chan–Pak or other global open problem is claimed solved.