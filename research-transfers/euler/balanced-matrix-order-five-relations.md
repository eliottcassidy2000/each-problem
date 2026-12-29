# Balanced square matrices: the next inverse-Euler correction

Use the [order-four relation census](https://github.com/eliottcassidy2000/each-problem/commit/5d0157019bbb9da3da6caf3446f2fbde2422da05). Let b_n count actual square direct-sum indecomposables, e_n the inverse Euler exponents on all square matrix orbits, and use a fixed q-symbol alphabet with zero absent from support. Put A=binom(q,2), C=binom(q+1,3), and D equal to the number of connected colored 3-by-2 support types. Then
```
b_5 − e_5 = 2 A C + 2 A D + 2 A binom(A,2).
```
For q=2 the correction is 10, using A=C=1 and D=4.

**Relation inventory.** Write each unbalanced component bidegree as a pair of digits. Up to transposing all components, the only ambiguous multisets with all components unbalanced and totals (5,5) have shapes
```
01,01,10,10,12,21     (padding the order-four relation)
01,01,10,12,31
01,10,12,32
01,12,21,21
```
Each ambiguous multiset has exactly two balanced-atom factorizations. In the second line the isolated row can pair with the isolated column or with the 1-by-2 component, giving A*C possibilities. In the third line the two types on each sign can be paired in two ways, yielding A*D. In the fourth line the two 2-by-1 components must be different to give ambiguity, yielding A*binom(A,2). Transposition contributes a factor two on each new line.

For a fully labeled-type finite replay of the shape list, the Python below allows enough virtual distinct colors to represent any equality pattern among repeated bidegrees. It counts unordered factorizations of types, not partitions of artificially labeled copies. Balanced components can first be removed: each one is forced to be a separate atom. If there are balanced components at order five, the only ambiguity is the order-four relation padded by one balanced (1,1) type. Together with the first line of the inventory, these are precisely a_1 A² padded ambiguities (a_1=q). Comparing the free Euler product on true atoms against the actual square series, the degree-five coefficient difference is b_5−e_5+a_1(b_4−e_4); the padded terms cancel, leaving the displayed correction.

```python
from functools import cache
types=[(r,s,c) for r in range(6) for s in range(6)
       if r!=s and ((r and s) or r+s==1) and r+s<=10
       for c in range(5 if r and s else 1)]
def multis(R,S,i=0):
    if not R and not S:
        yield ()
    for j in range(i,len(types)):
        r,s,c=types[j]
        if r<=R and s<=S:
            for tail in multis(R-r,S-s,j):
                yield (j,)+tail
expected={
  ((0,1),(0,1),(1,0),(1,0),(1,2),(2,1)),
  ((0,1),(0,1),(1,0),(1,2),(3,1)),
  ((0,1),(1,0),(1,0),(1,3),(2,1)),
  ((0,1),(1,0),(1,2),(3,2)),
  ((0,1),(1,0),(2,1),(2,3)),
  ((0,1),(1,2),(2,1),(2,1)),
  ((1,0),(1,2),(1,2),(2,1))}
observed=set()
for word in multis(5,5):
    L=len(word)
    sums=[sum(types[word[i]][0]-types[word[i]][1]
              for i in range(L) if mask>>i&1) for mask in range(1<<L)]
    atoms=[]
    for mask in range(1,1<<L):
        if sums[mask]==0 and not any(mask&t==t for t in atoms):
            atoms.append(mask)
    @cache
    def facts(mask):
        if not mask: return {()}
        result=set()
        for a in atoms:
            if a&(mask&-mask) and mask&a==a:
                t=tuple(word[i] for i in range(L) if a>>i&1)
                for f in facts(mask^a): result.add(tuple(sorted((t,)+f)))
        return result
    k=len(facts((1<<L)-1))
    assert k<=2
    if k==2: observed.add(tuple(types[i][:2] for i in word))
assert observed==expected
```

**Colored 3-by-2 factor.** A connected support is a multiset of three nonzero rows, at least one with both entries nonzero, modulo column swap. Put u=q−1. The identity fixes binom(q²+1,3)−binom(2u+2,3) such multisets. The swap fixes binom(u+2,3)+u*q*u/2: the invariant multiset consists of three diagonal rows, or one diagonal row and a nonfixed row-pair. (Every such multiset contains a row meeting both columns.) Divide the sum by two to get D. In particular D=4 at q=2. This is the inverse Euler correction, not the connected-support count.
