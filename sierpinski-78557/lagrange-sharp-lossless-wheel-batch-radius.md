# A lossless schedule for all five individual prime searches: sharp radius 57

The [span-22 construction](https://github.com/eliottcassidy2000/each-problem/blob/2a8c64edad1b58074e1d0fe292dc5ec67a5cac08/sierpinski-78557/lagrange-five-row-diameter-and-unique-guard-transversal.md) finds one term per row at once. That is not what minimality requires. Here is a complementary, lossless way to organize **independent** searches.

Take the [exact wheel](https://github.com/eliottcassidy2000/each-problem/commit/0f1f857e621e60d71f4132535e092594f9a7fa63) of length $W=55440$ for $k=21181,22699,24737,55459,67607$ in that order. Its live phases are those t with $\gcd(1+k2^t,2^W-1)=1$. A job is one **labelled** live phase. A batch has a center at an actual live phase of the 55459 row and can take at most one job per row, including its center. Empty slots permitted. Repeat periodically, with each job at its original absolute exponent and the center no farther than R away.

**Theorem.** All 5,432 jobs per period fit into 1,790 such batches. This minimizes batch count. The least possible common radius is **57**, with individual sharp radii $(46,36,57,0,23)$. Failure below 57 holds even for nonperiodic assignments to these centers with the same capacity. The schedule loses no positive prime witness. This is a layout theorem, not an assertion that tests have become cheaper or that every row has a prime.

**Why the exact wheel loses no primes, even before the large-exponent regime.** If a prime term N is struck, it must itself divide $2^W-1$. For $n\ge1000$, write $W=qn+r$, $0\le r<n$. Multiplication by $k^q$ would give $N\mid((-1)^q2^r-k^q)$. The difference is nonzero (if $q=0$ then $r=W$, otherwise use odd $k>1$). Its absolute value is $<2^n$ because $2^r\le2^{n-1}$ and $k^q<2^{17\cdot55}$. For positive $n<1000$ the only whole-term divisions are $(22699,2),(55459,2),(67607,4)$, composite by 7, 7 and 3 respectively. Conversely, being live says nothing about prime factors with other orders.

**Schedule and obstruction.** Each row can be assigned independently to the same set of centers, since capacity is per row. Cut the circle at 8 in the 24737 row and at 0 in the others. Process jobs in increasing cut coordinates, taking the first remaining center at least job minus radius. The replay confirms the center is always within reach. Repeat on all integer translates by W, retaining only jobs at positive exponents. A center is a time label, not a demand for primality; one may retain a partial batch at the left boundary. The 1,790 distinct center jobs already require that many batches.

For 24737, the jobs $4543,4567,4591$ can see only $4546,4558$ at radius 56. These three jobs cannot use two slots. At 57, 4486 becomes available. In the other three noncentral rows the isolated jobs $4604,2350,1331$ have no center at radii 45,35,22 respectively. The obstructions repeat arbitrarily far out.

**Replay.** The preliminary modulus m divides the exact wheel modulus and is only a shortcut.

```python
from math import gcd, prod
W=55440
K=(21181,22699,24737,55459,67607)
assert [(k,n) for k in K for n in range(1,1000) if pow(2,W,(k<<n)+1)==1]==[(22699,2),(55459,2),(67607,4)]
M=(1<<W)-1
m=prod([3,5,7,11,13,17,19,31,37,73,331])
assert M%m==0
A=[[t for t in range(W) if gcd(k*pow(2,t,m)+1,m)==1 and gcd((k<<t)+1,M)==1] for k in K]
X=A[3]
assert list(map(len,A))==[1296,560,1386,1790,400]
for T,R,cut in zip(A,[46,36,57,0,23],[0,0,8,0,0]):
    slots=iter(sorted((x-cut)%W for x in X))
    for t in sorted((a-cut)%W for a in T):
        x=next(slots)
        while x<t-R:x=next(slots)
        assert abs(x-t)<=R
for i,R,a,b in [(0,46,4604,4604),(1,36,2350,2350),(2,57,4543,4591),(4,23,1331,1331)]:
    inside=[t for t in A[i] if a<=t<=b]
    near=[x for x in X if a-R<x<b+R]
    assert len(inside)>len(near)
    print(inside,near)
```
