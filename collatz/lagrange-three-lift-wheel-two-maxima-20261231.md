# Full three-lift replay: the top two projected second moments through depth 14

For the [alternating-zero model](https://github.com/eliottcassidy2000/each-problem/commit/f71e273f389eedab624bb1293a68dd4a34463bef), use t **pairs** and normalized active counts g_t=(3/4)^t M_t starting with g₀=1. Let P_m be averaging onto y=1+3i, i mod 3^m in probability Haar on X=1+3ℤ₃.

For every t≥0, m≤14, ‖P_m g_t‖₂² ≤ 9/8. At m=14 the top two distinct values are precisely **9/8 at times 1,2** and **567/512 at time 4**. At all other times the squared norm is <1.1. The same ranking holds for 4≤m≤14, as g_t is already constant at depth t. No infinite-precision bound for all times follows.

## Computation

Put N=3^14. The exact projected density updates by

    x'(i)=(3 x(4i+1) + 1_{i≡2 mod3} Σ_{j=0,1,2} x((2i−1)/3 + jN/3))/4

with indices modulo N. The three lifts occur because the inverse odd branch loses one trit: conditional on the output cell, its preimage fills a depth-13 cell. Equivalently, push the whole finite distribution through A and B with weights 3/4 and 1/4; B has three preimage cells on its image. Choosing a single lift is not correct after the input uses all m digits.

Scale by S=2^43, rounding each update down. The transform is positive and preserves the total mass, so the computed array is an entrywise lower bound and its normalized first norm error is ≤t/S. The second norm error is ≤√N·t/S < 1/10⁷ through 200. The first four times are exact (the dyadic scale covers the denominators). The following C++17 replay uses 64-bit updates and unsigned 128-bit squared sums. The 100S entry cap checked each round bounds the next raw addition by 600S; sums of squares are ≤100 N S² using the first norm. The final cross-products are below 2^128. Output lines are time, sum, sum of squares, maximum, then max over times 3,5,…,200 of the rounded second moment.

```
1 42071440246337175552 416322339733178156816296121991168 13194139533312
2 42071440246337175552 416322339733178156816296121991168 14843406974976
3 42071440246337175552 390302193499854522015277614366720 14843406974976
4 42071440246337175552 409817303174847248116041495085056 16698832846848
200 42071440246016696606 396683179953844163151308363725234 17908776204366
max 5 405986700592158246215403272404992 / 370064301985047250503374330658816
```

The maximum fraction is <1.098 by integer comparison, so even allowing the norm error gives <1.1 at those times. For every t>200, couple the last 200 letters to a run of length 200. At least 14 B letters force agreement in the wheel. Thus the second norm distance to **time 200 itself** is at most

    2√N Pr(Bin(200,1/4)≤13) ≤ 2√N·2^13(7/8)^200 < 1/10000,

by the half-power moment. This keeps the squared norm <1.1. No stationary numerical estimate or smoothness assumption is needed. Finally conditional expectation is a contraction to all coarser depths.

```cpp
#include <bits/stdc++.h>
using namespace std;
using U=uint64_t;using I=__uint128_t;
string dec(I x){return x<10?string(1,'0'+int(x)):dec(x/10)+char('0'+int(x%10));}
int main(){int n=4782969;U S=U(1)<<43;
vector<U>a(n,S),b(n);I top=0;int when=0;
for(int t=1;t<=200;t++){
 I sum=0,sq=0;U mx=0;
 for(int i=0;i<n;i++){
  U w=3*a[(4*i+1)%n];
  if(i%3==2){int k=(2*i-1)/3;w+=a[k]+a[k+n/3]+a[(k+2*(n/3))%n];}
  U v=b[i]=w/4;mx=max(mx,v);sum+=v;sq+=I(v)*v;
 }
 assert(mx<100*S);assert(sum<=I(n)*S && I(n)*S-sum<=I(n)*t);
 if(t<=2)assert(8*sq==9*I(n)*S*S);
  else if(t==4)assert(512*sq==567*I(n)*S*S);
 else if(sq>top)top=sq,when=t;
 if(t<=4||t==200)cout<<t<<" "<<dec(sum)<<" "<<dec(sq)<<" "<<mx<<endl;
 a.swap(b);
}
cout<<"max "<<when<<" "<<dec(top)<<" / "<<dec(I(n)*S*S)<<endl;
assert(1000*top<1105*I(n)*S*S);
}
```
