# Entropy and dimension of the alternating-zero stationary Collatz law

Follow-up to the stationary law of commit f71e273f389eedab624bb1293a68dd4a34463bef. The following is a statement about the stationary measure, not the number of descendants of a fixed positive integer.

## Conditional digit law

On X=1+3 Z_3 let A(z)=z/4 and B(z)=1+3z/2. The stationary probability mu satisfies mu=(3/4)A_*mu+(1/4)B_*mu. Unroll the A term to get
mu=sum_{j>=0}(1/4)(3/4)^j (A^j B)_*mu.
Each A^j B is an exact similarity of ratio 1/3, bijective onto one depth-one cylinder. Every composition of k of them is a bijection onto a depth-k cylinder and permutes the subcylinders at any fixed additional precision. Condition on any named depth-k cylinder of positive mass. Its next m digit distribution is thus a mixture of permutations of the unconditional m-digit law p^(m). This follows by sampling the k independent geometric waiting times and then an independent mu-distributed point. All cylinders have positive mass: A cycles through all residues of X modulo 3^(m+1), so the stationary first-renewal sum places positive mass in each cylinder.

Thus each successive m-digit block has conditional Shannon entropy at least H(p^(m)). Its information minus conditional expectation is a uniformly bounded martingale difference, since the least entry of every such mixture is at least min p^(m)>0. Azuma and Borel-Cantelli imply that normalized accumulated information has liminf at least H(p^(m))/(m log 3), mu-almost surely. Monotonicity of cylinder mass extends from block endpoints to all depths. In particular
lower pointwise dimension >= 1 - log(L_m)/(m log 3), L_m=3^m sum_i p_i^2,
using Shannon >= Renyi-2. The Hausdorff dimension of mu has the same lower bound. Independently, the largest conditional m-digit mass is <= max_i p_i, so iterating gives a uniform small-ball exponent -log(max p_i)/(m log 3).

## Independent integer replay, extended to depth twelve

At N=3^m, M=3N, start mass S=2^48 at residue 1. For t steps push floor(3 mass/4) to Az and floor(mass/4) to Bz, reducing modulo M. The array is an entrywise submeasure of the exact time-t law by positivity. Its missing mass is loss/S. Coupling with the stationary law gives l1 error at most
delta=loss/S + 2 sum_{j=0}^{m-1} binom(t,j)3^(t-j)/4^t.
Indeed if at least m B maps occur the coupled trajectories agree mod M. With U=sum_i count_i^2 and V=max_i count_i, obtain
L_m <= (sqrt(N U)/S + sqrt(N) delta)^2,
max p_i <= V/S+delta.

Here are exact integer results (m,t,loss,U,V):
- 10,180,6908382,1438239713732793581657078,9429039529
- 11,200,23387000,479414702591327017433130,3177095125
- 12,220,78121684,159805055822365498393386,1067516440

The binomial tails are respectively below 8.687e-13, 4.624e-14, 2.473e-15; these are rational inequalities against the displayed finite sums. L_12 < 1.073, so the lower pointwise dimension is > .9946 almost surely. At depth eleven the normalized maximum is less than 2.02, giving uniform small-ball exponent > .9418. The depth-twelve normalized collision bound is more useful than its max bound.

Replay pseudocode:
```python
from math import comb
from fractions import Fraction as F
from decimal import Decimal, localcontext
S=2**48
for m,t in [(10,180),(11,200),(12,220)]:
    N=3**m; M=3*N
    a=[0]*N; a[0]=S
    A=[((z*pow(4,-1,M)%M)-1)//3 for z in range(1,M,3)]
    B=[(((1+3*z*pow(2,-1,M))%M)-1)//3 for z in range(1,M,3)]
    for _ in range(t):
        b=[0]*N
        for i,v in enumerate(a):
            b[A[i]]+=3*v//4
            b[B[i]]+=v//4
        a=b
    loss=S-sum(a); U=sum(x*x for x in a); V=max(a)
    tail=F(sum(comb(t,j)*3**(t-j) for j in range(m)),4**t)
    delta=F(loss,S)+2*tail
    # Exact sufficient check: square an upper bound on sqrt(N U)/S.
    from math import isqrt
    z=F(isqrt(N*U)+1,S)
    if m==12: assert (z+729*delta)**2 < F(1073,1000)
    if m==11: assert N*(F(V,S)+delta) < F(202,100)
    print(m,t,loss,U,V)
```

The depth-10 replay matches the original certificate. These estimates do not show absolute continuity, uniform collision control at every depth, nor the limiting growth of a fixed integer mask fiber. The two limits (time and precision) remain distinct.

Connections: harmonic spectrum renewal templates (7f106756639dd1b750937379449d7b88df1314cc), stationary tetrahedral digits (61a1f760def62c2ff70c6ec5f68772072f256308), Collatz shadow cylinder mass (5cf951f8026567493d272f4593620871fefcc465).
