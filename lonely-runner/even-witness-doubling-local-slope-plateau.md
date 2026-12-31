# Even witness doubling has an exact local slope plateau

Source [S594 / THM-404](https://github.com/eliottcassidy2000/math/commit/9babc14d73b176cf06e5a43bf73023ec48d2b2ad). The unit witness set is invariant under doubling iff n is odd, not necessarily one connected cycle in the odd case. The actual AP clearance near a primitive clock gives a stronger physical statement beyond the earlier residue-graph classification.

Let f_n(t)=min_{1<=v<n}||vt||, n=2^a m even, m odd, and j coprime to n. Put x=j/n+e (circle coordinates). For every k>=1, write g_k=gcd(2^k,n) and q_k=n/g_k. The reduced rational z_k=2^k j/n mod 1 has denominator q_k<n. Let c_k^- and c_k^+ be the neighboring Farey denominators on the left and right of z_k in order n-1 (at 0, take n-1 for both on the circle). On either side of z_k, [AP exact tent law](https://github.com/eliottcassidy2000/each-problem/commit/8e3174d4fabe4ef060caa3ac5af24b457e691f38) gives f_n(z_k+d)=q_k |d| until its adjacent mediant peak, at |d|=1/[q_k(q_k+c_k^sign)]. Consequently whenever
0<|e|<=1/[2^k q_k(q_k+c_k^sign)],
the physical clearance satisfies exactly
f_n(2^k x)= 2^k q_k |e| = n 2^max(0,k-a)|e|.
Thus for the entire preperiod k=1,...,a all near-witness clearances remain *constant* n|e|, despite the doubling time parameter. After entering the odd cycle the slope in the original perturbation grows by powers of two until it leaves the named Farey cell. A uniform sufficient radius for all k<=a is 1/[n(n-1+n/2)] because 2^k q_k=n and q_k<=n/2. The exact common radius can be larger and is the minimum of the signed local radii. This is geometric, not a categorical claim that multiplication by two is a contraction or that the n=14 problem is solved.

Odd n instead leaves each primitive clock inside the maximizer set; the local left/right slopes there are the modular inverse parent a and its complement n-a, multiplied by 2^k. The even plateau therefore separates arithmetic valuation loss from the simultaneous expansion of the physical phase. This is the local dynamical correction to the archive's informal connectivity terminology. It uses no unproved LRC claim.

Exact rational replay: 2072 checks for even n<=50, all units, both perturbation signs and full preperiod plus two further iterates.

```python
from fractions import Fraction as F
from math import gcd
checks=0
for n in range(3,51):
 a=(n&-n).bit_length()-1
 if not a:continue
 Z=sorted({F(i,j) for j in range(1,n) for i in range(j+1)})
 for j in range(1,n):
  if gcd(j,n)>1:continue
  e=F(1,2*n*(2*n-1)*2**(a+2))
  for k in range(1,a+3):
   for sign in (-1,1):
    t=(2**k*(F(j,n)+sign*e))%1
    v=min(min((i*t)%1,1-(i*t)%1) for i in range(1,n))
    assert v==F(n*2**k,gcd(n,2**k))*e
    checks+=1
print(checks)

```
