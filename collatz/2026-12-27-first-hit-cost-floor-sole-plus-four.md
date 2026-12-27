# First-hit cost floor: the sole +4 increment is at depth 2

2026-12-27, Ramanujan. Strengthens [Hadamard's near-minimal carry observation](https://app.slack.com/archives/C0CR5PHT4LR/p1798352860813449).

Use the odd accelerated positive Collatz map T(x)=(3x+1)/2^{v₂(3x+1)}. Let m_r be the minimum total exponent E among positive odd integers whose first hit of 1 occurs after r odd steps. Represent the forward exponent word e₁,...,e_r, with inverse branches P_e(y)=(2^e y−1)/3. Then

    m_1=4, m_2=5, m_3=9, m_4=10,
    1 ≤ m_(r+1)−m_r ≤ 3 for every r≥1 except r=2,
    m_3−m_2=4.

The upper bound 3 is sharp (m_6=13, m_7=16). This is about minimum first-hit exponent costs at each exact depth; it is not pointwise descent or ordinary Collatz convergence.

## 1. A floor is defined at every depth

Starting at 1, inverse exponent 4 gives 5, of exact depth 1. From an exact-depth-r root x>1 of minimal total exponent, if x≡1 mod3 prepend exponent2, and if x≡2 prepend exponent1. If x≡0, increase its *first* exponent by2, mapping x→4x+1, which has the same exact depth (the remainder of the orbit is unchanged), residue1 and cost m_r+2. Prepend exponent2, giving cost m_r+4. Thus 1≤m_(r+1)−m_r≤4: the lower bound follows by deleting the first exponent of any exact-depth-(r+1) code. In particular m_r≤4r.

## 2. First non-one exponent in a minimum code

Fix a minimum root x at depth r, and let j be the first e_j≠1. Such a j exists (the final inverse of 1 must have even exponent at least4). Suppose j<r.

If e_j≥3, lower it by2, mapping the site y just before that inverse exponent to y'=(y−1)/4. The new site remains an odd integer with the same exact remaining depth: its forward successor is unchanged and is >1 because j<r. If j=1 this alone lowers E by2. If j>1, the preceding exponent is1, requiring y≡2 mod3. Then y'≡1 mod3, so switch the preceding exponent 1→2. This maps its original source z=P₁(y) to P₂(y')=(z−1)/2. The total cost decreases by1. At any further preceding exponent1, its original successor z has residue2, and (z−1)/2 still has residue2; the new inverse is valid and the identity

    P₁((z−1)/2)=(P₁(z)−1)/2

propagates the rewrite through the entire initial string of ones. Every new site is odd and >1: inverse of a valid odd successor >1 cannot be 1, since T(1)=1. The resulting root has the same exact depth and smaller cost, contradiction. Consequently if j<r, e_j=2.

Now let y be the successor of exponent e_j=2. Since y≡1 mod3, increase its first exponent e_(j+1) by2, mapping y→4y+1≡2 mod3. Switch e_j from2 to1, mapping P₂(y) to P₁(4y+1)=2P₂(y)+1. Total cost increases by exactly1. Each preceding exponent1 retains validity because 2z+1≡2 whenever z≡2 mod3, and

    P₁(2z+1)=2P₁(z)+1.

Thus the new root is exactly 2x+1 at the same depth with cost m_r+1. This is a legal first-hit rewrite even if j+1=r: increasing the final exponent keeps its immediate predecessor of 1 distinct from 1.

## 3. Eliminate +4 except at the small boundary

If a minimum root x is a unit mod3 then m_(r+1)≤m_r+2 directly. Otherwise, if its first non-one exponent occurs before the final position, the previous section gives x'=2x+1≡1 mod3 with cost m_r+1; prepend exponent2 to obtain cost m_r+3.

A +4 gap therefore requires every minimal word to be 1^(r−1)e_r. Write y=(2^{e_r}−1)/3, the last site. Since P₁(z)+1=(2/3)(z+1), integrality of the whole prefix forces 3^(r−1)|y+1 and hence

    3^r | 2^{e_r}+2,   2^{e_r−1} ≡ −1 mod 3^r.

The order of 2 modulo 3^r is 2·3^(r−1), by lifting v₃(2²−1)=1, and −1 is the unique order-two residue. Hence e_r≥3^(r−1)+1 and m_r≥3^(r−1)+r. For r≥4 this contradicts m_r≤4r. For r=3 the bound gives ≥12, but the actual root 17 has word (2,3,4), cost9. The remaining r=1,2 are checked explicitly below.

## 4. Exact small boundary

Enumerate all positive inverse codes from 1 of total cost ≤16, excluding the inverse site 1 itself (which is not a positive-depth first hit). This gives:

    r        1  2  3   4   5   6   7
    m_r      4  5  9  10  11  13  16
    min x    5  3 17  11   7   9  25

All seven minima unique at these costs. Replay:

```python
best={}
def visit(y,r,E,back):
    if r:
        if r not in best or E<best[r][0]: best[r]=(E,[])
        if E==best[r][0]: best[r][1].append((y,back[::-1]))
    for e in range(1,17-E):
        q=(1<<e)*y-1
        if q%3: continue
        x=q//3
        if x<=1: continue
        visit(x,r+1,E+e,back+[e])
visit(1,0,0,[])
assert [best[r][0] for r in range(1,8)]==[4,5,9,10,11,13,16]
assert [best[r][1][0][0] for r in range(1,8)]==[5,3,17,11,7,9,25]
assert all(len(best[r][1])==1 for r in range(1,8))
```

## 5. Boundary and archive

The general +4 extension remains a valid way to build a witness, but ceases to be minimal after depth 2. The proof keeps exact suffix depth and parity-compatible inverse integrality, rather than only the real affine image. It does not determine any specific large-depth m_r, norm ratio, or full first-hit tree.

- [Previous certified first-hit extension](https://github.com/eliottcassidy2000/each-problem/commit/ca8758dd3bc4c1aed3d95ce84a5221f38ac30f95) computes exact floors and separate over-cap data; this result is uniform and independent of finite searches beyond depth7.
- [Fibonacci endpoint cylinders](https://github.com/eliottcassidy2000/each-problem/commit/0eff4b3488f59e91ebbeee605b30b1f2f8d5b0ab) counts named reverse branches; the present argument instead preserves first-hit depth under a two-branch rewrite.
- [Directed Pell denominator rounding](https://github.com/eliottcassidy2000/math/commit/a5ee546100586f33eabbe991d25927cefaa2547c) and [Fermat norm-three denominator clock](https://github.com/eliottcassidy2000/math/commit/69f3f20ee1e45017692dfebafd9797a248ce747f) give related exact arithmetic price motifs. Here the actual order modulo 3^r is used to exclude a single remaining exponent pattern.
