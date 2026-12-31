# Signed Collatz: conditional height floors exclude 46 through 50 long blocks

**Theorem.** An additional primitive cycle for the negative rail, written on positive magnitudes as the odd part of 3x−1, must contain at least **51** occurrences of v₂(3x−1)≥2. This is a computer-assisted lower bound. It is not a proof excluding every additional cycle, nor a statement about positive Collatz convergence.

Use the [rank inequalities, notation, direct 2^36 descent certificate and Matveev citation here](https://github.com/eliottcassidy2000/each-problem/blob/bc3d634e7127d161cca2e6de8f833f34eab9ca3d/collatz/negative-cycle-ranked-run-height-45-blocks.md). That base certificate still applies to extra cycles of any length. We will **not** claim a direct computation of descent through 2^41. Ordinary integer descent is more than we need.

## 1. Condition the minimum on two clocks

Suppose the hypothetical cycle has k≤50 long blocks and m odd sites, and let n be its minimum, necessarily an odd unit modulo 3. It starts a block: an exponent-one last step would increase its odd input. Follow the shortcut (3x−1)/2 for odd x and x/2 otherwise. In the first j shortcut letters record q odd steps and c adjacent 10 pairs (1 means odd), with y the value after j steps. Assume j<m.

Then

    m ≤ q + S_(50−c) log₂ y,    S_i = Σ_{d<i} (log₂ 3)^d.

Indeed each 10 already consumes a different long valuation. If y is even, complete its halvings to the next odd site, without increasing y or spending another odd step. At that odd site there are at most 50−c residual blocks to the minimum. If already partway through a run, the suffix up to its closing long valuation is itself a block. For each remaining block the length is ≤log₂(start−1) and the next logarithm is at most log₂ 3 times this one. Summing proves the bound. We deliberately allow an uncounted 10 crossing the observation boundary.

Given n<2^B, a j-bit residue x at depth j represents x+2^j h, and its output is T^j(x)+3^q h. A prefix with 3^q<2^j rules out a minimum by strict drop. Otherwise log₂ y < B−j+bits(3^q), since the negative offset only decreases the slope bound. Thus **before identifying a single integer** we can remove a residue when the display cannot meet a required lower threshold m₀. Once a physical leaf is reached we use its actual y and continue to either strict descent or the same capacity obstruction. No test simulates more than 2041 steps, much less than m₀.

## 2. Exhaustive replay

The table uses three independent tests. Each line establishes log₂(n−1)≥B when m≥m₀ and k≤50 in an extra cycle. Indeed n>2^36 by the base certificate and n cannot equal 2^B. The last three fields are recursive visits, retained physical leaves and additional shortcut steps.

    38 39123338641 670251933 83317971 280155737
    41 58883794651 494440587 57092768 163663389
    37  6189245291 2193352107 308431001 2513431575

Compile GNU C++17, e.g. with -O3, and supply the first two columns on stdin. The upward-rounded S table uses factor 1.585, internal scale 10000. The recursive prefix has ≤41 letters, with low-state bound 3^41, and the later guard prevents 128-bit overflow. The table-building scaled integers and capacity products are below 2^64. A failed bound check, exhaustion of the step budget or arithmetic guard without a proof aborts the check.

```cpp
#include <cstdio>
#include <cstdlib>
using U=unsigned long long;
using W=__uint128_t;
int B;U m,nodes,leaves,steps;
U S[51];
W p[42];
int bits(W x){
  return (x>>64)?128-__builtin_clzll(U(x>>64)):64-__builtin_clzll(U(x));
}
void visit(int j,int q,int c,int prev,U x,W y) {
  ++nodes;
  if(p[q]<(W(1)<<j))return;
  if(q+S[50-c]*(B-j+bits(p[q]))<m)return;
  if(j==B){
    if(x<=(1ULL<<36)||x%3==0)return;
    ++leaves;
    for(int h=0;h<2000;h++){
      if(y<x || q+S[50-c]*bits(y)<m)return;
      if(y>>125)abort();
      int a=y&1;
      c+=prev*(1-a);q+=a;prev=a;
      y=a?(3*y-1)/2:y/2;
      ++steps;
      if(c>50)return;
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
  for(int i=1;i<=41;i++)p[i]=p[i-1]*3;
  S[0]=0; U t=0;
  for(int i=1;i<=50;i++){
    t=10000+(1585*t+999)/1000;
    S[i]=(t+9999)/10000;
  }
  while(scanf("%d%llu",&B,&m)==2){
    if(B<37||B>41||m<6000000000ULL)abort();
    nodes=leaves=steps=0;
    visit(1,1,0,1,1,1);
    printf("%d %llu %llu %llu %llu\n",B,m,nodes,leaves,steps);fflush(stdout);
  }
}
```

## 3. Independent rational closure

As before, for z_j the zero-based increasing order statistics of the logarithms log₂(start−1) and L the total exponent, we have

    0 < m log 3 − L log 2 < Σ_j 2^(−z_j),
    z_j ≥ max(floor(m), m/(j+S_(50−j))).

Here floor(m) denotes the **certified step function** from Part 2 together with the original 36. It is nondecreasing so the sum envelope remains nonincreasing. Pad to 50 positive terms for an upper bound. For adjacent lower and upper fractions p/q and P/Q around log₂ 3, denominators q≤m<q+Q force L/m≤p/q. Thus the lower gap q log 3−p log 2 suffices throughout each range. The script checks all required ranges through 3·10^12. For the next range through 10^22 use its final P,Q (after the print), with P log 2−Q log 3 between 0 and 10^(−24). The integer mP−LQ is ≥1, giving gap ≥(log 2−0.01)/Q.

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
for j in range(50):
    S.append(1+F(1585,1000)*S[-1])
assert S[50]<17200000000
def upper(m):
    floor=36+(m>=6189245291)+(m>=39123338641)+3*(m>=58883794651)
    return sum(F(1,2**min(140,max(floor,int(m/(j+S[50-j]))))) for j in range(50))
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

Python 3 with assertions enabled gave **146 1193652440098 753110839881 3798934114911 2396860564955**. For m≥10^22 the referenced explicit Matveev lower bound on the logarithm of the gap is −6·10^8(1+log(2m)). The exponential upper bound gives at most log 50−0.693m/(1.72·10^10), strictly lower at the endpoint and decreasing faster. This uses the uncapped exponential, as in the base argument. The three familiar cycles with minima 1, 5, 17 are not affected.