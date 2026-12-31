# A ranked run-height bound: no fourth negative Collatz cycle with at most 45 blocks

Use the accelerated map on positive odd magnitudes of negative integers, x ↦ (3x−1)/2^a where a=v₂(3x−1). A block is r−1 successive exponents 1 and one final exponent a≥2. A primitive orbit has k blocks, m odd sites and total exponent L. The fixed point 1 is treated separately. This is a computer-assisted restricted exclusion, **not** a result on divergent orbits, unrestricted cycles, or the positive conjecture. No priority claim.

**Result.** The only cycles with k≤45 have minima 1, 5 and 17. Their odd lists are (1), (5,7), (17,25,37,55,41,61,91), checked directly. We need neither a search over 45-block words nor assumptions about unproved computations on other starting ranges. See the [signed wedge](https://github.com/eliottcassidy2000/each-problem/commit/19344509bd9ce16c0414055a218e0985688edcdf) and [two-sided carry](https://github.com/eliottcassidy2000/each-problem/commit/84e5284e869ec5cd4b8054cebc19ffac8826218e) for related finite tests. For the *other* sign compare [Hercher](https://arxiv.org/abs/2201.00406); we do not borrow a positive-side verification bound.

## 1. Rank all the block starts, not only the smallest

Outside 1 not all exponents can equal one, since that step increases x. With b=a−1, a block starts at x=1+2^r h for a positive odd h and ends at x'=(1+3^r h)/2^b. Indeed during the ones the offset x−1 is multiplied by 3/2, and the last input is 3 mod 4. Telescoping gives

    0 < Λ = m log 3 − L log 2
          = Σ log[(h+2^(−r))/(h+3^(−r))] < Σ 1/(x−1).

Put z=log₂(x−1), α=log₂3, S_t=1+α+…+α^(t−1). We have r≤z and z' < z+(α−1)r−b ≤ αz−1. Sort the k z-values increasingly with ranks j=0,…,k−1. At rank j, cut the circle at the j+1 smallest starts. In a gap of t blocks **including its first cut, excluding its last**, the sum of the r's is at most S_t z_(j). Those gaps have positive lengths summing to k. Convexity (move a block from a shorter gap of length ≥2 to a longer one) gives

    m ≤ (j + S_(k−j)) z_(j).

The rank step is important: few starts can simultaneously approach the lower height cutoff. Part 2 gives z≥36 for every hypothetical extra cycle. Thus Λ < U(m), where U sums 2^(-max(36,m/(j+S_(45−j)))) for j=0,…,44. Increasing k to 45 only enlarges the bound. The verifier rounds α up to 1.585 and the exponents down to integers capped at 140, giving a nonincreasing **upper** envelope.

## 2. Check the floor directly

Compile as GNU C++17 with optimization and run with argument **36**. We use the shortcut step y/2 for even y and (3y−1)/2 for odd y. Even starts drop. A prefix of j steps with q odds transports y+2^j h to T^j(y)+3^q h; the same prefix has output at most (3^q/2^j) times its input. Thus a residue skipped on a strict slope drop has no cycle minimum, including all its lifts. On the other residues we check each physical lift, apart from the three already known minima, to strict drop. The second table batches 15 steps. Its multipliers are at most 3^15 < 2^24, and its addends below 2^24. The 103-bit input guard therefore prevents 128-bit overflow. The 24-step prepass has 3^24 < 2^39, so its low residues fit in 64 bits. Failure, timeout or overflow would not be a certificate.

Output (bits, surviving residues including the 1-residue, table jumps, longest jump count): **36 286581 2230786018 34**. Hence an additional minimum is odd and >2^36. No probabilistic assumption.

```cpp
#include <cstdio>
#include <cstdint>
#include <cstdlib>
using U=unsigned long long;
using W=__uint128_t;
constexpr int d=15, M=1<<d;
U A[M],B[M];
int main(int argc,char**argv){
 int bits=argc==2?atoi(argv[1]):32;
 if(bits<25||bits>40) return 1;
 for(U r=0;r<M;++r){
   U y=r, a=1;
   for(int i=0;i<d;i++){
     if(y&1){y=(3*y-1)/2;a*=3;}else y/=2;
   }
   A[r]=a;B[r]=y;
 }
 U count=0,hops=0,maxh=0;
 const int t=24;
 const U stop=1ULL<<bits;
 for(U r=1;r<(1ULL<<t);r+=2){
   U a=1,z=r;
   bool omit=false;
   for(int j=1;j<=t;j++){
     if(z&1){a*=3;z=(3*z-1)/2;}else z/=2;
     if(a<(1ULL<<j)){omit=true;break;}
   }
   if(omit)continue;
   ++count;
   for(U n=r,h=0;n<stop;n+=1ULL<<t,++h){
     if(n==1||n==5||n==17)continue;
     W x=z+W(a)*h;U u=0;
     while(x>=n){
       if((x>>103)||u==5000){printf("fail %llu\n",n);return 2;}
       U low=U(x)&(M-1);x=(x>>d)*A[low]+B[low];++u;
     }
     hops+=u;if(u>maxh)maxh=u;
   }
 }
 printf("%d %llu %llu %llu\n",bits,count,hops,maxh);
}
```

## 3. The whole unbounded clock

For a lower and upper bracket p/q < α < P/Q with Pq−pQ=1, take q≤m<q+Q. Then L/m<α implies L/m≤p/q by the Farey neighbor denominator bound. Hence Λ≥q log 3−p log 2. The rational replay traverses mediants, testing the nonincreasing envelope at q against this lower bound, up through 2·10^11. Repeated lower endpoints do no harm. Logarithm enclosures are the positive atanh series with a geometric remainder. After that, through 10^20, the final upper approximant P/Q in the code has 0<δ=P log 2−Q log 3<4·10^(−21). So QΛ=(mP−LQ)log 2−mδ ≥ log 2−0.4. No floating-point comparisons are needed.

```python
from fractions import Fraction as F
def logint(x):
    y=F(x-1,x+1)
    lo=sum(2*y**i/i for i in range(1,400,2))
    return lo,lo+2*y**401/(1-y*y)
a,b=logint(2)
c,d=logint(3)
assert a>F(693,1000) and d<F(1585,1000)*a
S=[0]
for j in range(45):
    S.append(1+F(1585,1000)*S[-1])
assert S[45]<1720000000
def upper(m):
    return sum(F(1,2**min(140,max(36,int(m/(j+S[45-j]))))) for j in range(45))
p,q,P,Q=1,1,2,1
n=0
while True:
    assert P*q-p*Q==1 and P*a>Q*d and q*c>p*b
    assert upper(q)<q*c-p*b
    n+=1
    if q+Q>200000000000: break
    if (q+Q)*c>(p+P)*b: p,q=p+P,q+Q
    else: P,Q=p+P,q+Q
print(n,p,q,P,Q)
P,Q=123139092617126647266,77692117359936589403
assert 0<P*a-Q*d and P*b-Q*c<F(4,10**21)
assert upper(200000000000)<(a-F(4,10))/Q
```

Output: **138 103768467013 65470613321 217976794617 137528045312** with all assertions passing (Python 3, assertions enabled).

For m≥10^20 use [the real explicit Matveev bound, Theorem 3 here](https://link.springer.com/content/pdf/10.1007/s40590-021-00312-8.pdf#page=5) on |2^L 3^(−m)−1| < Λ with t=2, D=1, B=2m, heights log 2 and log 3. The exponents are nonzero, L<2m and the product is not 1. Since 1.4·30^5·2^4.5·log 2·log 3 < 6·10^8,

    log Λ > −6·10^8 (1+log(2m)).

But rank zero alone gives log Λ < log 45 − 0.693m/(1.72·10^9), strictly smaller already at 10^20, and decreasing faster thereafter. Here we use the actual exponential bound, **not** the capped verifier. This exhausts the clock.

The dependence on k still grows exponentially in the height exponent's denominator. A possible next improvement is to retain the losses b separately in each gap and to use the actual first few admissible starts, not a common floor.
