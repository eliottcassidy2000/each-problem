# S338 interacting interval lane: prime/7p terrace frontier is sparse at all orders

Historical [S338 coverage board](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session338_coverage_20261114/BOARD.md) asks for prime and 7p coverage in the interacting interval corridor, beyond merely a long finite census. Use the archived [S337 minimum-triangle terrace gap transfer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session337_rooted_line_surfaces_20261114/TERRACE.md) and the normalized [S337 moment transfer](https://github.com/eliottcassidy2000/each-problem/commit/6383a6aa53d3fef48a1b3559a7f980c679e06b30).

**Theorem.** Among prime H targets and H=7p for prime p, the number of distinct values through X attained anywhere on the minimum-triangle strong terrace is O(X^(9999/10000)). In particular the *entire terrace*, regardless of how its lines are explored, misses almost all prime targets and almost all 7p targets. This is not a bound on one-hub or arbitrary strong tournaments outside the terrace.

## Exact factor separation

Use states C,P,O,E as in S337. Positive gap r has M_r=C_matrix+2^r E_matrix (close or select positive), so its output vector lies in states C,P only. If the next gap is also positive, the C and P input rows are identical. Since terminal closure weight is one for both these states, cutting between consecutive positive gaps therefore factors the full H exactly into product of the two separately evaluated nonempty gap segments. Repeating, any gap word factors into blocks beginning/ending positive, otherwise alternating positive gaps with nonempty zero corridors.

Each block factor is an actual positive strong terrace count (allow order three when single gap r=1), exceeds one and is never 7: a single positive gap gives 1+2^r≠7; a multigap primitive block has at least two positive gaps separated by at least one zero, hence at least six vertices and H≥1+2(n−2)≥9 by the triangle packing floor. Thus if H is prime or 7 times prime, the entire word must be ONE such block; a product of two nontrivial factors would require a factor 7 or contradict primality. No numerical primality tests are used in this reduction.

## Weighted growth of primitive gap blocks

The zero-gap transfer Z=M_0 (notation local to this note) and the closure column are
```
Z=[[1,0,1,0],[1,1,0,0],[0,0,0,1],[2,0,1,0]], c=(1,1,0,2)^T.
```
For a zero run of length l≥1 followed by positive gap r≥1, define
```
b(l,r)=min_{i=0,1} e_i^T Z^l (c+2^r ones).
```
After a positive gap, the two C,P entries form a nonnegative row vector whose sum equals the current count. Applying Z^l M_r gives new sum at least b(l,r) times the old one. Therefore every primitive block with first gap r0 and then pairs (l_i,r_i) has
```
H≥(1+2^r0) ∏_i b(l_i,r_i).
```
Also b(l,r)≥2^r 3^floor(l/2), since Z has every row sum≥1 and Z² has every row sum≥3. This supplies uniform tails without finite-search assumptions.

For α=9999/10000, we prove S=Σ_{l,r≥1} b(l,r)^(−α)<1. The exact integer certificate over l,r≤40 bounds Σ1/b from above by 977274680369/10^12 (round each reciprocal upward), with every b<2^110. Since (101/100)^80>2 by its first three binomial terms, (101/100)^10000>2^125, and hence b^(1/10000)<101/100. So the finite α-sum is less than 1.01·0.977274680369. For the tail use α≥1/2 and 2^(−α)<3/4, 3^(−α)<3/5. The omitted r-tail is at most 16(3/4)^41, because Σ_{l≥1}(3/5)^floor(l/2)=4. The omitted l-tail is at most 15(3/5)^20 (a deliberately loose geometric bound for l>40). Their sum is <0.001. Altogether S<0.989<1.

For every X, the count of words whose H≤X is at most X^α times the sum of inverse α powers of their displayed multiplicative lower bounds. Summing all first positive gaps and arbitrary sequences of (l,r) pairs gives the convergent
```
X^α · [Σ_{r0≥1}(1+2^r0)^(−α)] · 1/(1−S).
```
Distinct outputs are bounded by this word count. The prime-count asymptotic implies the vanishing proportion in both prime lanes. The result is fully unbounded and is not extrapolated from the old radius-two obstruction.

### Exact certificate for finite sum
```python
Z=((1,0,1,0),(1,1,0,0),(0,0,0,1),(2,0,1,0))
c=(1,1,0,2)
def mul(v):
    return tuple(sum(v[i]*Z[i][j] for i in range(4)) for j in range(4))
v,w=(1,0,0,0),(0,1,0,0)
D=10**12; S=0
for l in range(1,41):
    v,w=mul(v),mul(w)
    for r in range(1,41):
        b=min(sum(q[i]*(c[i]+2**r) for i in range(4)) for q in (v,w))
        assert b<2**110
        S+=(D+b-1)//b
assert S==977274680369
from fractions import Fraction as F
assert F(101,100)**80>2
assert F(101,100)*F(S,D)+16*F(3,4)**41+15*F(3,5)**20 < F(989,1000)
```

Three archive roots: S338 interacting interval lane, S337 literal zero corridors, S322 weighted core capacity. KPS's Cantor sublinear occupancy and S334 smooth antichain entropy show separate ways a physical arithmetic grammar can fail absolute coverage. Here multiplicative seam reset forces prime targets into one block, and summable block costs exclude density. This is a negative answer for a concrete lane, not a resolution of Chan–Pak.
