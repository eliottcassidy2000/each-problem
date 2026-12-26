# Transfer 454 · death-star S38: seven-state Bonferroni closure on infinite ratio-chain strata

Archive index 4018. Read [THM-944](https://github.com/eliottcassidy2000/math/commit/dbb2952a8e6e88ed84a0bb95f5ffd466866ce394) and its actual [B5 race module](https://github.com/eliottcassidy2000/math/blob/dbb2952a8e6e88ed84a0bb95f5ffd466866ce394/04-computation/lean/TournamentH7/TournamentH7/LRCB5Race.lean). The formal doubling-pair count and confinement are correct, but the two isolated odd tails are far too large under the trivial even floors. The previous transfer supplied exact pair errors; here the *whole* five-term Bonferroni race closes on several infinite families of chains, without separately bounding odd tails. No fresh Lean build; the proof uses an exact finite integer certificate.

## Physical chain and exact seven-state transfer

Let V=(v_0,...,v_12), v_j=v_(j-1)*c_j for integers c_j>=2, v_0 positive. Under Haar-uniform t in [0,1), let C count speeds whose distance to an integer is strictly <1/14. Define the fifth alternating partial inclusion-exclusion statistic F(0)=1, F(1..5)=0, F(k)=-binom(k-1,5) for k>=6. Then mu=E F(C) is the continuous B5 scoreboard, a lower bound on common good mass. Endpoints need no contribution to the continuous integral.

Take state i=floor(14 {v_j t}) in {0,...,13}; states 0 and 13 are bad off the finite boundary. Conditional on i and all earlier states, the fractional part of 14 v_j t is uniform. Indeed at a multiplication c, the next base-c digit d is uniform in {0,...,c-1}, independent of the remaining uniform fractional tail. The next state is ci+d mod14. Thus the exact integer transition M_c(i,k) counts those digits, and P_c=M_c/c. Reflection i ->13-i commutes with the transition: d -> c-1-d reflects the target. Collapse to state j=min(i,13-i) in {0,...,6}, and mark j=0. Initially all seven states are equiprobable. Multiplying each target column by z if j=0 gives the probability generating function of C after the twelve marked transitions (with the initial mark included). This is a genuine path law, not a pair independence ansatz.

For c=b+14h, b>=1, h>=0, M_c=M_b+hJ, J all ones on 14 states. Therefore P_c=(b/c) P_b+(14h/c) P_14. The P_14 transition resets the full state to uniform independently of its past; in the seven-state quotient its integer multiplicity matrix has 2 in every cell. Crucially B5 is linear in the *distribution* of C, so convex mixing of whole transfer words is valid.

For c divisible by 7, every state has exactly c/7 bad successors by multiplicity: each consecutive block of seven starts at a multiple of seven and contains one bad state. If every c_j is divisible by 7, all 13 bad bits are independent Bernoulli(1/7) despite possible persistence of unobserved state. This exactly realizes the archived equilibrium mu=2052/16807.

## Closing the race

Write m*=353740/3720087 (~0.095089174). The following infinite strata all obey mu>=m*, and the bound is attained on c_j=3 for all j.

1. All ratios c_j>=3 congruent to the **same residue modulo 14** (in particular every constant integer ratio c>=3). Choose its smallest representative b in 3..16. Expand each P_c into P_b or a reset P_14. Resets split the 13 observations into independent constant-b blocks; their count distributions convolve. Their order is immaterial to C, so the 4096 cut subsets compress to just the 101 unordered integer partitions of 13. The supplied replay checks all 14*101=1414 possible block types exactly. Their minimum is m* at b=3 and one block. Some other base minima are b=4:3446889/29360128, b=5:205451928/1708984375, b=6,7,14,15,16:2052/16807, b=13:18177218085678/163086595857367.
2. **Arbitrary interleaving** of ratios congruent to 3,4,5, or 0 modulo 14, with each c_j>=3. Expand the transfer word into the four matrices P_3,P_4,P_5,P_14. The seven-state integer dynamic program checks all 4^12=16,777,216 words (no sampling, no floats). The exact global minimum is again m*, realized by the all-3 word. This also allows completely different powers of 14 added to different ratios; it isn't only a constant progression calculation.

For contrast the all-2 chain has **negative** B5 mass -1921/7168 despite true good mass 3981/14336. Its entire histogram comes from the same exact transfer. Therefore simply counting positive doubling pair deviations cannot control the odd tails. This contrast is a certificate-failure example, not an LRC counterexample.

For b=3 constant, the full unnormalized histogram (denominator 14*3^12) is
    [1271244,2139072,1894236,1185784,586372,241824,85688,26528,7236,1744,364,72,8,2].
Its score is 707480. The two extreme high-depth runs explain why the Bonferroni polynomial has to retain the entire distribution rather than just local pair costs.

## Discrete scoreboard

Let B5(q)=sum of F(C(p/q)) over 1<=p<q (the source's exact subset expansion). At every interior tooth endpoint x, left, point, right values L,A,R obey A>=max(L,R), by strict failure and monotonicity of F. The origin contributes F(13)=-792. As in [the full-grid surplus law](https://github.com/eliottcassidy2000/each-problem/commit/2dd13a85c8283920921a24f95083246f0b14aa87),
    B5(q)-q*mu = 792 + sum_x [-(R-L){-qx} + (A-R)1[qx integral]].
Every single bad-bit removal increases F by at most 330; multiple simultaneous events can be bounded by their literal tooth exits. The total upward jump variation is at most 330*sum_j v_j since each runner has exactly v_j exits. Hence
    B5(q) >= q*m* + 792 - 330*sum_j v_j.
In the certified strata this is positive for every modulus q>=3471*sum_j v_j. In addition at *every* multiple q of 14*v_12 all endpoints lie on that grid, giving B5(q)>=q*m*+792 without the large-q threshold. This last assertion uses the direct B5 count, not the all-unit premise in the formal deviation scoreboard (the aligned modulus may have nonunit speeds). There are infinitely many large prime q to which the all-unit source premise does apply. Neither this proof nor THM-944 closes the race on general dense-chain families with nonintegral ratios or unrestricted mixed residues.

## Cross-archive lenses

- [Shifted Rule 90 fifteen-state Fermat/Petersen clock](https://github.com/eliottcassidy2000/math/blob/e4239e02f0728fbbbae6b2c122f333019731987f/research/rule90-shifted-three-five-fermat-petersen-clock.md), reached through numerology's first-42 atlas: an exact small operator can split independent factors, but extra fibers must genuinely be neutral. Here reflection commutes with every transition rather than merely matching the count seven.
- [Hidden merger scale adaptive bit budget](https://github.com/eliottcassidy2000/math/blob/602cf8474111f99d54ea1da91598659ebaf9f9a3/research/collatz-hidden-scale-adaptive-one-bit-error-exact-budget.md): class-only observations may discard the identity of a hidden band only after its remaining read is controlled. The marked bad-depth state similarly cannot be replaced by the latest bad bit alone.
- [Prime-knot signed midpoint register](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/prime-knot-and-midpoint-register.md): sign of the defect can make otherwise missing interpolation favorable. Here strict boundary states increase F, which explains aligned-grid positivity. This is an analogy, not a GRH implication.
- [Shared-witness multiscale probes](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/shared-witness-multiscale-probes/archive-notes.md) demand common packets rather than separate marginals, precisely what the cumulative mark stores. Peer [full-clock Collatz occupation](https://github.com/eliottcassidy2000/each-problem/commit/bbc1f7904992e3f324c549765ea4564e1c5ccc86) also prices the entire marked occupation instead of just an endpoint. Our chain is uniform initial phase with integer multiplication, whereas the actual Collatz orbit is not this Markov law. Can a smaller invariant cone cover all the other mixed multiplier residues without a 15^12 word census?

## Reproducible finite certificate

The code below gives the 1414 block checks and 180 literal midpoint-grid comparisons, followed by the separate exhaustive mixed-word run. All counts are integers; the C++ total denominator <=7*14^12 and absolute scored mass <=792 times that, within signed 64-bit. Comparing fractions uses signed 128-bit cross-products.

```python
from math import comb
from fractions import Fraction as F
def f(k): return 1 if k==0 else -comb(k-1,5) if k>=6 else 0
def trans(c):
 return [[sum((c*i+j)%14==k for j in range(c)) for k in range(14)] for i in range(14)]
def dist(cs):
 D=[[int(k==int(i in (0,13))) for k in range(len(cs)+2)] for i in range(14)]
 for c in cs:
  M=trans(c);Z=[[0]*len(D[0]) for i in range(14)]
  for i in range(14):
   for k in range(14):
    if M[i][k]:
     for a,x in enumerate(D[i]):
      b=a+int(k in (0,13))
      if b<len(Z[k]):Z[k][b]+=M[i][k]*x
  D=Z
 return [sum(z[a] for z in D) for a in range(len(D[0]))]
def score(d):return sum(f(k)*x for k,x in enumerate(d))
from functools import lru_cache
from itertools import product
def partitions(n,m=1):
 if n==0:yield ()
 for k in range(m,n+1):
  for p in partitions(n-k,k):yield (k,)+p
def conv(a,b):
 d=[0]*(len(a)+len(b)-1)
 for i,x in enumerate(a):
  for j,y in enumerate(b):d[i+j]+=x*y
 return d
for base in list(range(3,14))+[14,15,16]:
 d={i:dist([base]*(i-1)) for i in range(1,14)}
 best=None; arg=None; count=0
 for ps in partitions(13):
  z=[1]
  for k in ps:z=conv(z,d[k])
  x=F(score(z),sum(z))
  if best is None or x<best:best,arg=x,ps
  count+=1
 print(base,best,float(best),arg,count)
from random import Random
r=Random(454)
for _ in range(180):
 cs=[r.randrange(2,10) for _ in range(r.randrange(1,5))]
 V=[1]
 for c in cs:V.append(V[-1]*c)
 q=14*V[-1]
 z=[0]*(len(V)+1)
 for p in range(q):
  b=sum(14*min((2*p+1)*v%(2*q),-(2*p+1)*v%(2*q))<2*q for v in V)
  z[b]+=1
 assert z==dist(cs)
print('180 physical phase checks')
```

```cpp
#include <bits/stdc++.h>
using namespace std;
using I=long long; using W=__int128_t;
I C[14][14]; int M[4][7][7];
I f(int k){return k==0?1:k<6?0:-C[k-1][5];}
I bn=0,bd=1;long long n=0; int mask=0,bmask; 
void dfs(int s,I d[7][14],I den,int code){
 if(s==13){
  I v=0;for(int i=0;i<7;i++)for(int k=0;k<=13;k++)v+=d[i][k]*f(k);
  if(!n||(W)v*bd<(W)bn*den){bn=v;bd=den;bmask=code;}
  n++;return;
 }
 for(int a=0;a<4;a++){
  I z[7][14]={};
  for(int i=0;i<7;i++)for(int j=0;j<7;j++)if(M[a][i][j])for(int k=0;k<=s;k++)z[j][k+(j==0)]+=M[a][i][j]*d[i][k];
  dfs(s+1,z,den*(a==0?3:a==1?4:a==2?5:14),4*code+a);
 }
}
int main(){for(int i=0;i<=13;i++){C[i][0]=C[i][i]=1;for(int j=1;j<i;j++)C[i][j]=C[i-1][j-1]+C[i-1][j];}
for(int a=0;a<4;a++)for(int i=0;i<7;i++){int c=a==0?3:a==1?4:a==2?5:14;for(int j=0;j<c;j++){int k=(c*i+j)%14;M[a][i][min(k,13-k)]++;}}
I d[7][14]={};for(int i=0;i<7;i++)d[i][i==0]=1;
dfs(1,d,7,0);I g=gcd(bn,bd);cout<<n<<" min "<<bn/g<<"/"<<bd/g<<" code "<<bmask<<"\n";
}
```
