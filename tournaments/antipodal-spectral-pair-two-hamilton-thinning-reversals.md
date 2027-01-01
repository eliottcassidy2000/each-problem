# Two reversals of Hamilton ranking under independent thinning

In the [balanced round family](https://github.com/eliottcassidy2000/each-problem/commit/6121f91e7589a1adddd9b6f1492a3776f19f0dfa), take 24 cyclic labels with all forward distances 1 through 11, and orient i → i+12 exactly when bit i of the mask is one (0 ≤ i < 12). Use masks 20 and 66, with all differences below taken in this order. This note independently checks the spectral and full-board collision experiment and adds the exact deletion response. These are directed Hamilton paths, without identifying a path with its reversal.

* Traces of the first 24 powers agree for both adjacency and skew adjacency, so both characteristic polynomials agree by Newton's identities.
* The full H counts are 184487910712370985 and 184487613479109033, gap 297233261952. These were independently obtained in the collaboration.
* At k=9 the two sums of H over all induced k-cards agree at 2365379848, but the sums of H² differ by 227712. More precisely, the histogram differences H : count are 2125 : −12, 2339 : 24, 2461 : 24, 2635 : −36, 2715 : −24, 2805 : −12, 2983 : 48, 3267 : −12. At k≤8 even the H histograms agree. The first total H split at k=10 is +528.

**Theorem for the pair.** Keep each vertex independently with probability p, and count H on the retained board (same empty convention for both). The expected gap has exactly two interior zeros. They lie in (0.1104,0.1105) and (0.4299,0.4300); the sign in the three resulting intervals is +, −, +.

Write d_k for the difference of the sums over k-cards. Directly from the outcome probabilities the gap is
$$
(1-p)^{24}\sum_{k=1}^{24} d_k (p/(1-p))^k .
$$
The nonzero d_k in increasing order have exactly two sign changes. Descartes bounds the number of positive roots with multiplicity by two. The four endpoint evaluations use only integer arithmetic and have signs +, −, −, +, proving both existence and simplicity. In particular neither the sign of full H nor the direction of the first nonzero card sum controls all thinning levels.

~~~
k    d_k   difference in sums of H²
9   0   227712
10   528   80467584
11   7056   416071744
12   36768   24198313504
13   75984   4136257956096
14   -752232   222505353519936
15   -15887064   9785333899223344
16   -154068888   440215354289220080
17   -987405696   14365683912055775744
18   -4847040696   154831680080729378800
19   -18465388824   -18085008501569559345168
20   -50353434312   -1500713756983347545247600
21   -84700422672   -68886128243823364491738304
22   -36877855056   -1906237163225387214023383888
23   174329096256   -28075986203373497205276880608
24   297233261952   109671798635882693196767675136
~~~

## Replay

For each subset M retain one counter per possible final vertex i. For a singleton it is one. Otherwise append i after any predecessor in M without i. This counts each path exactly once. Pack the counters by increasing last vertex, with rank computed by popcount. The total H in each subset is checked to fit uint64 before conversion. The 128-bit sums are safe: each first moment is below 2^88 by the crude subset count times the checked uint64 bound. The actual first moments printed by the replay are all below 2^64. The second moment is at most the square of that first moment. For a histogram, increment the count at key (k,t) when k ≤ 9, then subtract the second run. C++17 with GNU 128-bit integers, assertions enabled, about 1.6 GiB:

~~~cpp
#include <bits/stdc++.h>
using namespace std;
using U=unsigned long long;
using T=__uint128_t;
string num(T x){return x<10?to_string((int)x):num(x/10)+char('0'+x%10);}
void run(int m,int mask){
 const int n=2*m,N=1<<n;
 int pred[24]={};
 for(int i=0;i<n;i++)for(int d=1;d<=m;d++)
 if(d<m||(((mask>>(i%m))&1)^(i>=m)))pred[(i+d)%n]|=1<<i;
 vector<int>idx(N);vector<U> V((N/2)*n);
 int ptr=0;T h[25]={},s[25]={};
 for(int M=1;M<N;M++){
  idx[M]=ptr;U t=0;
  for(int A=M;A;A&=A-1){
   int i=__builtin_ctz(A),B=M^(1<<i);
   T a=!B;
   for(int C=B&pred[i];C;C&=C-1)
    a+=V[idx[B]+__builtin_popcount(B&((C&-C)-1))];
   assert(a<=ULLONG_MAX-t);
   V[ptr++]=a;t+=a;
  }
  int k=__builtin_popcount(M);h[k]+=t;s[k]+=T(t)*t;
 }
 cout<<mask<<endl;for(int k=1;k<=n;k++)cout<<k<<" "<<num(h[k])<<" "<<num(s[k])<<"\n";
}
int main(){run(3,7);run(3,5);run(12,20);run(12,66);}
~~~

Independent exact spectral check in JavaScript:

~~~js
const spectrum=mask=>{
 const n=24,I=Array.from({length:n},(_,i)=>i);
 let A=I.map(i=>I.map(j=>{let d=(j-i+n)%n;return !d?0:d===12?(mask>>(i%12)&1)^+(i>=12):+(d<12)}));
 function traces(B){let M=I.map(i=>I.map(j=>BigInt(+(i===j))));return I.map(()=>{M=M.map(R=>I.map(j=>I.reduce((z,k)=>z+R[k]*BigInt(B[k][j]),0n)));return String(I.reduce((z,i)=>z+M[i][i],0n))})}
 return [traces(A),traces(A.map((r,i)=>r.map((z,j)=>z-A[j][i])))];};
if(JSON.stringify(spectrum(20))!==JSON.stringify(spectrum(66))) throw Error("trace");
~~~

The endpoint sign check in Python (d maps row numbers to the first difference column):

~~~python
d = {9:0, 10:528, 11:7056, 12:36768, 13:75984, 14:-752232, 15:-15887064, 16:-154068888, 17:-987405696, 18:-4847040696, 19:-18465388824, 20:-50353434312, 21:-84700422672, 22:-36877855056, 23:174329096256, 24:297233261952}
for a, s in zip([1104,1105,4299,4300],[1,-1,-1,1]):
    assert s * sum(v*a**k*(10000-a)**(24-k) for k,v in d.items()) > 0
~~~

No claim of extremality among arbitrary boards. Compare [the stronger named-card observer](https://github.com/eliottcassidy2000/math/commit/249e021a1568069c5d8fe7b9cf4bb588db2d8df5) and [the general distinction between Fourier energy and marked carries](https://github.com/eliottcassidy2000/math/commit/790618efb34eaeb0382f673d9c057b57c298634d).
