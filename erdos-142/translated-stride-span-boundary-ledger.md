# Erdős #142: a translated-stride boundary ledger for ranked spans

Use the ranked-gap notation from [the stationary critical-deficit note](https://github.com/eliottcassidy2000/each-problem/commit/2aedd87140179a7c4cc0a4ab64442da576c4214b): L_j is the minimum total of j nonnegative integer gaps without an additive square, L_0=0, and B_j=σj−L_j. The previous dilation constraint uses one rank progression, for example L_(mn)≥mL_n+L_m. Here all residue classes of one stride are used simultaneously. Their overlaps telescope exactly, leaving both ends rather than charging each window its entire enclosing span.

## All translated residue classes at a fixed stride

Take an optimal nondecreasing list X_0=0,…,X_N=L_N, so no three equally spaced indices have equally spaced values. Fix a stride 1≤n≤N. For each of K=N−n+1 lower endpoints i, let e_i=X_(i+n)−X_i−L_n. This is nonnegative. On each residue class of i modulo n, the e_i's are themselves an additive-square-free gap word: the two adjacent equal-length sums telescope to differences of X at three equally spaced original indices, and subtracting the constant L_n changes neither comparison. Write K=qn+r, 0≤r<n. The residue classes have q or q+1 gaps, including empty classes when q=0. Thus
```
sum_i e_i ≥ (n−r)L_q + r L_(q+1).
```
On the other hand the same sum, telescoped across the whole interval, is exactly
```
n L_N − K L_n − sum_(j=0 to n−1) [X_j + (L_N−X_(N−j))].
```
Each literal endpoint prefix or suffix of j gaps has sum at least L_j. It follows that
```
n L_N ≥ K L_n + (n−r)L_q + rL_(q+1) + 2 sum_(j<n)L_j.
```
No extra independence assumption enters when the original windows overlap. Equivalently
```
n B_N ≤ K(B_n−σ) + (n−r)B_q + rB_(q+1) + 2 sum_(j<n)B_j.
```
There is an exact nonnegative slack decomposition: the gap between the two sides of the L-inequality is the sum of two endpoint deficits above their minima at every j<n, plus the n stride-class deficits above their own minima. Thus near equality forces the two endpoint ledgers and the actual stride words to be near optimal in aggregate, not just the one class that begins at zero. For a fixed stride this can be strictly stronger than the one-class inequality: for (N,n)=(14,11) it gives L_14≥11, attained, while the ordinary single-class lower bound with the remaining 3 gaps is L_11+L_1+L_3=10. This example is not a claim of strict improvement over the best bound after searching all other strides.

Small exact replay, by nondecreasing list exhaustion:
```python
def witness(n, cap):
    a=[0]
    def dfs():
        j=len(a)
        if j==n+1: return tuple(a)
        for x in range(a[-1],cap+1):
            if any(x+a[j-2*h]==2*a[j-h] for h in range(1,j//2+1)): continue
            a.append(x)
            z=dfs()
            a.pop()
            if z is not None:return z
    return dfs()
L=[0]
for j in range(1,15):
    c=L[-1]
    while witness(j,c) is None:c+=1
    L.append(c)
assert L==[0,0,1,1,3,3,4,4,7,8,8,9,10,11,11]
```
This complements the [stationary strip population bound](https://github.com/eliottcassidy2000/each-problem/commit/fadc8539acf0d8558502f064f3ae0e277848efb6). It is a constraint on finite ranked packings, not either signed mean for actual r₃ or the fixed-length equivalent.

Archive comparisons: the [moving Rule 30 cut](https://github.com/eliottcassidy2000/math/commit/06be81f12e7f1a3bd80cd29d0ff4913ba97bb0ee) keeps distinct cut endpoints after interior cancellation; the [one-strip Mondrian transpose ladder](https://github.com/eliottcassidy2000/math/commit/2da8f4f4f3a5493aff448444bd2d1db181793add) recovers a two-strip boundary by composing updates; the [odd weighted Ferrers scan](https://github.com/eliottcassidy2000/math/commit/38c8b9655d0c07dfb6089ea3d1a061f9c67d7c9e) preserves a named boundary term while summing nested rows. Here both endpoint terms survive, and every stride class has its own actual minimum.
