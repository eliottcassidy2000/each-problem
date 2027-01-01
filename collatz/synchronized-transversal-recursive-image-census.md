# A recursive image census for the reciprocal sum of synchronized representatives

Write T(n)=n/2 for even n and (3n+1)/2 otherwise. Call a set of positive integers separated if T^d is injective on it for every common clock d≥0. This is the negation of a pairwise [synchronous collision](https://github.com/plasma-ai/collatz/blob/71b53079bf1e9524b1e8b6272414136e5109a76c/lean/Collatz/SpinePotential/L683_GarciaTalFloor/O3dFundamental.lean#L314-L405), not a ban on asynchronous meetings.

**Theorem.** For any separated set avoiding [1,R] at all forward times (including zero), its reciprocal sum is

* <3.829 for R=2^26,
* <0.6051 for R=2^71.

The second conclusion applies to *all nonreachers in a separated set*, using [Bařina's reported finite computation](https://pcbarina.fit.vutbr.cz/) below 2^71 (the endpoint is a power of two). The first uses only the small finite verification below for that application. At most two members of a separated set can reach one: advance any three until all are on the two-cycle. Their contribution is at most 3/2, so the corresponding general bounds are <5.329 and <2.1051. No assumption that any nonreacher exists. This does not prove descent.

## Self-improvement, not just discarding the initial shells

Let F(X) be the maximum size through X of a separated set avoiding [1,R] forever. It is monotone and increases by at most one per integer. **Every common-time image is itself such a set** and has the same cardinality. Hence for X=m·2^d and every 0≤k≤d,

    F(X) ≤ m Σ_{i>k} binom(d,i) + F(m·3^k + floor((3/2)^k) − 1).

Indeed each d-bit parity word occurs m times: equal words give starting differences divisible by 2^d by the affine identity, and conversely congruent starts follow the same d steps. With i odd steps, T^d(n) ≤ n·3^i/2^d + (3/2)^i−1. This follows by induction, since halving reduces the nonnegative additive bound and an odd step sends a to (3a+1)/2. The low-odd images fit inside the smaller argument when the test is used. No factor for the number of odd counts is necessary. Avoidance just at time zero would not justify recursion.

On the increasing grid 1,…,15, then m·2^d for m=8,…,15 and d=1,…,600, maintain upper bounds U at X from the trivial avoidance and growth bounds and all these recursive tests with smaller argument y. At y use either a previous upper endpoint or the previous lower endpoint plus the distance. For the reciprocal sum through the last grid point use

    Σ_i (U_i−U_{i−1})/(X_{i−1}+1),   X_0=U_0=0.

This follows by first using the actual cumulative counts with a constant weight on each interval, then summing by parts: every cumulative count has a nonnegative coefficient. No assumption that a difference of upper bounds bounds an increment. Each term is rounded up to the next multiple of 10^(−12).

For the remaining starts overcount by the shells [2^j,2^(j+1)) for j≥603. At k=floor(3j/5), the high fraction is at most (50/51)^j by the binomial moment at 3/2. The low images occupy at most 3·3^k slots by the same affine inequality, giving reciprocal mass at most 3(97/100)^j. The two tails total <0.00034. The finite bounds before this tail are 3.827928799990 and 0.604755010774.

## Exact replay (Python 3)

```python
from bisect import bisect_left
def rec(J=600,guard=2**20):
 X=[0]; U=[0]; h=0;Q=10**12
 for d in range(J+1):
  c=1;tail=1<<d;items=[]
  for k in range(d+1):
   tail-=c;c=c*(d-k)//(k+1)
   items.append((tail,3**k,3**k//(1<<k)-1))
  for m in range(1 if d==0 else 8,16):
   x=m<<d; f=min(U[-1]+x-X[-1],max(0,x-guard))
   for t,q,c0 in items:
    y=m*q+c0
    if y>=x:break
    i=bisect_left(X,y)
    a=U[i-1]+y-X[i-1]
    if i<len(U):a=min(a,U[i])
    f=min(f,t*m+a)
   X.append(x);U.append(f)
   h+=((f-U[-2])*Q+X[-2])//(X[-2]+1)
  if d==600:return h
assert rec(guard=2**26)==3827928799990
assert rec(guard=2**71)==604755010774
from fractions import Fraction as F
assert F(5,4)**5/F(3,2)**3<F(50,51)**5
assert F(27,32)<F(97,100)**5
assert 51*F(50,51)**603+300*F(97,100)**603<F(34,100000)
print("ok")
```

Small independent verification of the R=2^26 prefix (C++17, assertions enabled). Every start above one drops below itself; induction suffices. This is not an independent run of the 2^71 computation.

```cpp
#include <cstdint>
#include <cassert>
#include <iostream>
int main(){
 for(uint64_t x=2;x<=1ULL<<26;++x){
  uint64_t y=x;
  do{assert(y<=UINT64_MAX/3-1);y=y%2?(3*y+1)/2:y/2;}while(y>=x);
 }
 std::cout<<"OK"<<std::endl;
}
```
