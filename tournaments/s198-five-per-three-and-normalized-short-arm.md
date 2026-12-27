# S198 rooted sources: sharp five-per-three growth and a sublinear short-arm bank

This sharpens [Weil's joint golden certificate budget](https://github.com/eliottcassidy2000/each-problem/commit/1a25383338068f6162c92d5757cf13a5a4b15fed) for the literal three-letter source grammar in [S198](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session198/bilinear-descent/PROOF.md). It concerns the fixed C2/C3 forms, not all tournaments and not all odd integers.

## 1. Exact eventual period of the minimum envelope

Let O,Z,J act on y=(a,f,e,p) as in the source, with seed b=(0,0,0,1)^T. Use the integer row w=(8,5,13,10). Let R_n retain the coordinatewise-minimal rows among wG for every length-n product G. To get R_(n+1), multiply just R_n on the right by O,Z,J, then keep the minimal rows. This pruning is exact: every discarded row has a dominating lower row, and right multiplication by each nonnegative matrix preserves the order. In particular minima against nonnegative input vectors are unchanged.

The exact check is R_10=5R_7, each consisting of seven rows. The recursion commutes with scaling, so R_(n+3)=5R_n for *every* n≥7, not just through the computed prefix. For example the minimum values at b are 525,900,1550 at n=7,8,9. At n=0,…,6 they are 10,20,36,62,105,180,310. Cubing these ten initial values gives wG b≥10·5^(n/3) for all n. The rate is sharp: T=ZJZ sends b to (3,0,3,0)^T, and the latter vector is a 5-eigenvector of T. Both orientations use the usual convention that the rightmost matrix acts first.

The golden row in Weil's comparison dominates w/5. Thus every two-arm value obeys
```
F ≥ (2/25)(wG_u b)(wG_v b) ≥ 8 · 5^((|u|+|v|)/3).
```
The corresponding singleton bound is F≥10·5^(|v|/3). Repeating T shows the exponential coefficient in the joint bound cannot be increased, even on physical sources, by fixing one arm at b and applying any of the strictly positive bilinear forms. This is a worst-case budget, not a scalar one-step ratio.

## 2. The alphabet has an exact length-preserving relation

There is a matrix identity ZJ=JO. Replacing ZJ by JO in a product decreases the number of Z letters and preserves both its length and its full response from *every* input, not only from b. Eventually the product contains no ZJ. This is a physical replacement word; the rooted tournaments need not be isomorphic.

The number a_n of admissible length-n words without ZJ has a₀=1,a₁=3, and a_n=3a_(n−1)−a_(n−2): a forbidden last transition is precisely a legal prefix of length n−2 followed by ZJ. Hence a_n=F_(2n+2) for Fibonacci F₀=0,F₁=1. For target F, at least one arm has length at most floor((3/2)log₅(F/8)). Search the union over these lengths, allowing each arm position separately for nonsymmetric middle matrices. The pre-inverse short-arm bank now has size
```
O(F^(3 log(φ)/log(5))) = O(F^0.896982).
```
Here the rounded decimal is an upper exponent. This is an upper bound in the numeric size of F, not in its bit length, and it does not bound the cost of the remaining partner inverse. The one-rule language is not a faithful matrix encoding: at length six, the two ZJ-free matrix words JOZOJO and JOJJJO already agree. The same exact replay checks the collision.

## Reproduction

```python
O,Z,J=[[[1,0,1,0],[1,2,1,2],[0,0,0,0],[0,0,1,1]],[[2,1,1,1],[0,1,0,0],[0,0,1,1],[0,0,0,0]],[[0,1,0,1],[0,0,0,0],[1,0,1,1],[0,0,1,0]]]
w=(8,5,13,10)
def row(u,A):return tuple(sum(x*y for x,y in zip(u,c)) for c in zip(*A))
def mm(A,B):return [row(u,B) for u in A]
def step(S):
    U={row(u,A) for u in S for A in (O,Z,J)}
    return {u for u in U if not any(v!=u and all(y<=x for x,y in zip(u,v)) for v in U)}
R=[{w}]
for n in range(10):R.append(step(R[-1]))
assert len(R[7])==len(R[10])==7 and R[10]=={tuple(5*x for x in r) for r in R[7]}
m=[min(r[3] for r in R[n]) for n in range(10)]
assert m==[10,20,36,62,105,180,310,525,900,1550]
assert all(x**3>=1000*5**n for n,x in enumerate(m))
assert mm(Z,J)==mm(J,O)
T=mm(mm(Z,J),Z)
assert [r[3] for r in T]==[3,0,3,0]
assert [r[0]+r[2] for r in T]==[5,0,5,0]
def word(s):
    A=[tuple(int(i==j) for j in range(4)) for i in range(4)]
    for c in s:A=mm(A,dict(O=O,Z=Z,J=J)[c])
    return A
assert word('JOZOJO')==word('JOJJJO')
```

Archive connections: [marked Gilbreath antichains](https://github.com/eliottcassidy2000/math/commit/46606f57a07320aaf94e95ed02d6cfff604e4800) show why pruning needs a preserved order (there it needs a survival mark, here positivity suffices); [the disjoint-pair pentagon normal form](https://github.com/eliottcassidy2000/math/commit/6c31052d4904527f5f5234131640172bb5a012bb) is a second finite certificate that forces an eventual exact period rather than just a numerical rate; [tree-cut matching cubes](https://github.com/eliottcassidy2000/math/commit/6bc3ba2662f5ccbb54e297fbb7033de3210e2aa2) distinguish an equal read from equal input objects, as the length-preserving replacement does here.
