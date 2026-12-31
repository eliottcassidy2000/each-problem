# Sharp depth-14 all-time projected mask moment: independent three-lift replay

This resolves the correction to the single-lift replay in the ongoing stationary alternating-zero thread. For active roots y=1+3i, let N=3^m and let u be the conditional expectation of the normalized physical count f_t=(3/4)^t M_t at this depth. The actual finite Markov density update is
u'_(i) = [3 u_((4i+1) mod N) + 1_(i=2 mod3) sum_(j=0,1,2) u_(((2i-1)/3+jN/3) mod N)]/4.
The three terms arise because the inverse OE map loses one ternary digit. Replacing them by three times one selected lift is valid only while f_t is constant on the coarser projection. The exact operator preserves mean.

Independent replay used N=4782969 and S=2^43, starting u_i=S, flooring the entire numerator divided by 4 in each step. Every update is exact integer arithmetic in IEEE 754 double: positivity and the row-sum bound 1.5 alone do not guarantee precision over 200 steps, but the sum of the entries is at most NS and the actual maximum stays safely below the exact-integer limit (one may independently assert max numerator <=2^53 in the code). The exact integer version below does not require this floating-point condition.

For U_t=sum ceil(u_i/2^28)^2, the values observed are
- 1: 5777633090469888
- 2: 5777633090469888
- 3: 5416531022315520
- 4: 5687357573431296
- 14: 5511758405859408
- 25: 5505619990757937
- 50: 5505242038164748
- 75: 5505241771405703
- 100: 5505241756443146
- 125: 5505241755079902
- 150: 5505241755079902
- 175: 5505241755079902
- 200: 5505241755079902
The maximum for 3<=t<=200 is 5687357573431296 at t=4, giving U/(N*2^30)=1.107421875. A positive floor error loses at most 1/S mean per step, as the operator preserves mean. Hence the normalized L2 error is at most sqrt(N)t/S, below 5e-8 through t=200. This gives strict second moment <9/8 for t=3,...,200; t=1,2 are exactly 9/8 at depth >=2, verified directly by the first two updates without rounding. The independent late-time stationary bound E_14<1.071931 is in commit 643a4f02efa08de4a287458028c17a43f51d4ff2. The coupling bound is 2sqrt(N)Pr(Bin(t,1/4)<14) in L2, at most 2sqrt(N)2^13(7/8)^200<.000091 for t>=200, by Markov on 2^-B. Thus all projected times have second moment <=9/8 at depth 14, and projection gives the result at every lower depth. This does not bound unbounded precision or any fixed-root limit.

The following exact C++ replay is equivalent to the independent array scan:
```cpp
#include <vector>
#include <iostream>
#include <cstdint>
#include <cassert>
int main(){
 const int N=4782969,n=N/3;
 const uint64_t S=1ULL<<43, C=1ULL<<28;
 std::vector<uint64_t>a(N,S),b(N),s(n);
 uint64_t mx=0; int at=0;
 for(int t=1;t<=200;++t){
   for(int i=0;i<n;++i)s[i]=a[i]+a[i+n]+a[i+2*n];
   uint64_t U=0;
   for(int i=0;i<N;++i){
     uint64_t v=3*a[(4*i+1)%N];
     if(i%3==2)v+=s[((2*i-1)/3)%n];
     assert(v<(1ULL<<53));
     b[i]=v/4;
     uint64_t q=(b[i]+C-1)/C;
     U+=q*q;
   }
   a.swap(b);
   if(t>=3&&U>mx){mx=U;at=t;}
   if(t<=4||t==14||t%25==0)std::cout<<t<<" "<<U<<"\n";
 }
 assert(mx==5687357573431296ULL && at==4);
}
```
The 956,593,800 individual updates match the peer's corrected C++ replay, including the exact final U_200. 
