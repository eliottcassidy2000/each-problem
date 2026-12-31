# Combining the uniform 39-bit floor with two conditional cuts: 51 long blocks excluded

For odd positive magnitudes of negative Collatz cycles, no cycle beyond the ones of minima 1,5,17 can have ≤51 occurrences of v₂(3x−1)≥2. This is a computer-assisted extension of the [50-block proof](https://github.com/eliottcassidy2000/each-problem/commit/bd3e5cabc2921f2de3fa2b782d82c4ef3c0ff156), **using** the [independent uniform 2^39 descent calculation](https://github.com/eliottcassidy2000/each-problem/commit/48c0b45a6850a3f3ad82b5e0112ce590d1d2b9f7). The latter is an input here; our new checks are the two conditional rows and the logarithmic audit below.

Keep the notation of the 50-block proof, with m odd sites and k≤51 long blocks. As before, after j shortcut letters, q odds, c completed 10 patterns, and current y, one needs

    m ≤ q + S_(51−c) log₂ y,   S_i=Σ_{h<i} (log₂3)^h,

provided j<m and the scan starts at the cycle minimum. The same inequality holds if observation cuts a run, by counting only the suffix of its odd steps. If still on a j-bit residue in the search through 2^B, replace log₂ y by B−j+bits(3^q), an upper bound. This is a *budget-conditioned* prefix search, not a uniform 44-bit descent computation. The new rows below are (B, required m, recursive visits, tested physical leaves, extra steps).

    44 753110839881 9635 229 516
    41 65470613321 2152925155 240147926 760165944

The hard row is the one at smaller height. As in the previous replay, 3^44 fits comfortably in 128 bits, the direct updates abort before overflow, the rounded-up S and capacity products fit unsigned 64 bits, and a failure to reject by the finite step cap aborts. In particular only 229 physical leaves are tested at the higher floor. This is still a branching algorithm, not a polynomial bound as a function of k.

GNU C++17, first two columns of those rows as input:

```cpp
#include <cstdio>
#include <cstdlib>
using U=unsigned long long;
using W=__uint128_t;
int B;U m,nodes,leaves,steps;
U S[52];
W p[45];
int bits(W x){
  return (x>>64)?128-__builtin_clzll(U(x>>64)):64-__builtin_clzll(U(x));
}
void visit(int j,int q,int c,int prev,U x,W y) {
  ++nodes;
  if(p[q]<(W(1)<<j))return;
  if(q+S[51-c]*(B-j+bits(p[q]))<m)return;
  if(j==B){
    if(x<=(1ULL<<39)||x%3==0)return;
    ++leaves;
    for(int h=0;h<2000;h++){
      if(y<x || q+S[51-c]*bits(y)<m)return;
      if(y>>125)abort();
      int a=y&1;
      c+=prev*(1-a);q+=a;prev=a;
      y=a?(3*y-1)/2:y/2;
      ++steps;
      if(c>51)return;
    }
    abort();
  }
  for(U i=0;i<2;i++){
    W z=y+i*p[q];
    int a=z&1;
    visit(j+1,q+a,c+prev*(1-a),a,x+(i<<j),a?(3*z-1)/2:z/2);
  }
}
int main(){
  p[0]=1;
  for(int i=1;i<=44;i++)p[i]=p[i-1]*3;
  S[0]=0; U t=0;
  for(int i=1;i<=51;i++){
    t=10000+(1585*t+999)/1000;
    S[i]=(t+9999)/10000;
  }
  while(scanf("%d%llu",&B,&m)==2){
    if(B<37||B>44||m<6000000000ULL)abort();
    nodes=leaves=steps=0;
    visit(1,1,0,1,1,1);
    printf("%d %llu %llu %llu %llu\n",B,m,nodes,leaves,steps);fflush(stdout);
  }
}
```

## Closing every odd period

For the sorted log₂(x−1) values of the block starts, zero-based rank j is at least m/(j+S_(51−j)) by the [ranked gap proof](https://github.com/eliottcassidy2000/each-problem/commit/bc3d634e7127d161cca2e6de8f833f34eab9ca3d). It is also at least the step floor 39,41,44 just certified. Summing the powers 2 raised to the negatives of these lower bounds gives a nonincreasing upper envelope for Λ=m log 3−L log 2, L the total exponent. As before round down each positive exponent magnitude and cap it at 140. For Farey neighbors p/q<log₂3<P/Q and q≤m<q+Q the gap is at least q log 3−p log 2. The following rational atanh test checks the upper envelope against that lower bound through 3·10^12; it then checks a single upper fraction with 0<P log 2−Q log 3<10^(−24), giving QΛ>log 2−0.01 through 10^22 by the integer determinant mP−LQ≥1.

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
for j in range(51):
    S.append(1+F(1585,1000)*S[-1])
assert S[51]<28000000000
def upper(m):
    floor=39+2*(m>=65470613321)+3*(m>=753110839881)
    return sum(F(1,2**min(140,max(floor,int(m/(j+S[51-j]))))) for j in range(51))
p,q,P,Q=1,1,2,1
n=0
while True:
    assert P*q-p*Q==1 and P*a>Q*d and q*c>p*b
    assert upper(q)<q*c-p*b
    n+=1
    if q+Q>3000000000000: break
    if (q+Q)*c>(p+P)*b: p,q=p+P,q+Q
    else: P,Q=p+P,q+Q
print(n,p,q,P,Q)
P,Q=49373105075258054570781,31150961018190238869556
assert 0<P*a-Q*d and P*b-Q*c<F(1,10**24)
assert upper(3000000000000)<(a-F(1,100))/Q
```

Python 3 (assertions enabled): **146 1193652440098 753110839881 3798934114911 2396860564955**. For m≥10^22 use the uncapped bound log Λ<log 51−0.693m/(2.8·10^10), contradicting the [Matveev bound](https://link.springer.com/content/pdf/10.1007/s40590-021-00312-8.pdf#page=5) log Λ>−6·10^8(1+log(2m)) as applied in the ranked proof. The contradiction holds already at the endpoint and grows thereafter. No bound on unrestricted k or divergence follows.