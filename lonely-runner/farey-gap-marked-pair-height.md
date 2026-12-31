# Farey companion is a bounded marked-pair height theorem

Source: [Opus S590 / THM-401](https://github.com/eliottcassidy2000/math/blob/aaa5157574284d59f14437b152ae50434b2ba36e/01-canon/theorems/THM-401-pair-sum-sieve-modulus-is-2n-minus-1.md). The Farey, shell and triangular identities are correct; the unrestricted pinch denominator is not fixed by those identities.

Let V contain n-1 distinct positive integer speeds, n>=3, and M=max_t min_{v in V} ||vt||. Define the marked height B=max_{a<b in V}(a+b)/gcd(a,b).

**Theorem.** If 1/n < M < 2/(2n-1), write M=r/s in lowest terms. There are unique positive coprime integers A,B' such that (r,s)=A(1,n)+B'(2,2n-1), and there is a binding pair a,b with s dividing (a+b)/gcd(a,b). In particular B>=3n-1. If B<=3n-2, then M>1/n implies M>=2/(2n-1). This holds at arbitrary absolute height, provided the normalized binding-pair height is bounded. If M=2/(2n-1), a binding pair has normalized sum divisible by 2n-1.

Proof: M>0 by avoiding finitely many zeros, and if M<1/2 then at any maximizing t each active tent is locally affine of slope +v or -v (no cusp at the active value). If all active slopes have one sign, varying t in that direction increases all active values while inactive values stay bigger, contradiction. Thus opposite slopes bind, with at+b t=u+v integers combined, hence t=m/(a+b). The active value is ||am/(a+b)||, whose reduced denominator divides (a+b)/gcd(a,b). The Farey neighboring integer columns have determinant -1. Their inverse gives A=2s-(2n-1)r and B'=nr-s, both positive within the gap. Unimodularity gives gcd(A,B')=gcd(r,s)=1, so s=nA+(2n-1)B'>=3n-1. The formula applies in particular to the exact gap example (1,5,6,11,16,17) at n=7: M=5/33 at t=10/33, binding 16,17; A=1, B'=2. Its reduced denominator is 33, not 13, nor does 13 divide the pair-sum denominator.

A sharper implementable rule: for any speed bank inspect only the divisors s of reduced sums in the positive lattice cone s=nA+(2n-1)B'. The numerical Farey companion is not a universal sampling modulus; a fixed-grid hole cannot distinguish all off-grid pinches. This is a proof of bounded-height gap exclusion conditional on M>1/n, *not* the Lonely Runner floor itself or general second-gap exclusion.

Exact replay: all 6,330 primitive speed sets of sizes 2..6 in [1,14] satisfy the divisor statement and have zero interior-gap values. Source counterexample replay gives 5/33. No reliance on floating-point rounding.

```python
from itertools import combinations
from math import gcd
def mex(V):
    best=(0,1)
    for a,b in combinations(V,2):
      D=a+b
      for m in range(1,D):
        n=min(min(v*m%D,D-v*m%D) for v in V)
        if n*best[1]>best[0]*D: best=n,D
    if all(v%2 for v in V): best=1,2
    g=gcd(*best)
    return best[0]//g,best[1]//g
count=0;gap=[]
for n in range(3,8):
 for V in combinations(range(1,15),n-1):
    if gcd(*V)!=1:continue
    p,q=mex(V)
    cap=max((a+b)//gcd(a,b) for a,b in combinations(V,2))
    assert (q==2 and p==1) or any(((a+b)//gcd(a,b))%q==0 for a,b in combinations(V,2))
    if p*n>q and p*(2*n-1)<2*q:
        assert q>=3*n-1 and cap>=q
        A=2*q-(2*n-1)*p; B=n*p-q
        assert min(A,B)>0 and gcd(A,B)==1 and q==A*n+B*(2*n-1)
        gap.append((n,V,p,q))
    count+=1
print(count,len(gap),gap[:10])
print(mex((1,5,6,11,16,17)))

```

Atlas: [shared height](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/shared-height/README.md) distinguishes marked normalized height from raw magnitude. Peer [Euclid's absolute gcd bound](https://github.com/eliottcassidy2000/each-problem/commit/33c24f5af08d12e784ad698d525db6cf0c43ab7b) is complementary: upper bounding a common gcd does not itself bound the reduced sum. Exact novelty: corrected denominator divisibility, positive lattice-coefficient filter, bounded marked-height theorem.
