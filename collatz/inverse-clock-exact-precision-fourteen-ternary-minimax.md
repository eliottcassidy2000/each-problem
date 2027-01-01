# How much does one more ternary digit buy? Exact online inverse clocks

Take an odd positive unit y modulo 3. Each move chooses e≥1 and takes y to the positive odd unit (2^e y−1)/3, costing e shortcut steps, i.e. e−1 reverse doublings and one odd inverse. Let D_k be the worst over starts of the least total cost of k moves with full input information. This concerns backward availability, **not** ordinary forward descent or mixing. Compare the [9/4 certificate](https://github.com/eliottcassidy2000/each-problem/commit/9dd76d965db08019755b1ca25920604c4b10e17d), [support-versus-mixing discussion](https://github.com/eliottcassidy2000/math/commit/cb394f7651c85bf7b0e8911f8da4beb2d1d06a17), and [one-trit observable](https://github.com/eliottcassidy2000/each-problem/commit/285571cdab147d35ea5a7ca9db4fe822560adb33).

**Result.** If at each decision the controller sees the current unit modulo 3^14, the exact optimal worst-case leading rate is **17/8**. The controller may retain history and know the requested horizon. In particular

    D_k ≤ floor((17 k + 34)/8)  for every k≥0.

The numerator offset is sharp at that slope for this information model. It need not be sharp with full information. In the first-at-b test, a positive odd count q is absent for x>2^b whenever b≥floor((17(q+1)+34)/8): its endpoint is a unit, and we can realize q+1 odds backwards then pad by doubling. For an even unit endpoint the same argument works, since the first permissible odd inverse always gives an odd integer and no initial parity is needed in the recurrence.

## Finite-horizon recurrence and why its adversary is physical

For precision r≥2 put M=3^r. The state is a unit i modulo M. At this precision legality and preservation of unit status are decided. Initialize V_0=0 and use

    V_(k+1)(i) = min_e {e + max_(j=0,1,2) V_k(z + j·M/3)},
    z = ((2^e i−1)/3) mod (M/3),

with integral quotient and z nonzero modulo 3. Every state admits a choice e≤4, by checking the six units modulo 9. The minimum is exact over **all** positive e, not just these four choices. Start in the appropriate parity of e and update z by 4z+1 when e increases by 2. Stop when e+min V_k cannot improve the incumbent.

A step reveals one fresh ternary digit. Indeed, after t fixed choices, changing the original start by M·3^t times an integer changes the current value by M times that integer times a power of two. All observed residues to date stay fixed, and the next hidden digit can be prescribed arbitrarily. Thus any finite sequence of adversarial lifts is realized by an actual starting residue with a positive odd representative (choose parity after the ternary choices). Conversely every actual input follows those rules. Backward induction therefore gives the **exact** online minimax cost, not a relaxed adversary bound. This does not assert a single integer realizes an arbitrary infinite adversarial sequence.

## Finite certificate, then exact continuation

The operator is translation equivariant in the value vector. The following pairs satisfy V_(a+L)=V_a+C coordinatewise:

    r     a      L     C
    2     2      1     4
    3     2      1     3
    4     4      3     8
    5     6      2     5
    6     9      2     5
    7    10      5    12
    8    13     19    44
    9    23      4     9
    10   41      9    20
    11   63      5    11
    12   72     12    26
    13   69    104   223
    14  108      8    17

The displayed periods need not be least. Translation equivariance propagates equality at every later horizon, so the slope is C/L. At r=14 the maxima at horizons 108,…,115 are 233,235,237,239,242,244,246,248. Over 0≤k<116 the maximum of 8 max V_k −17k is 34 (attained at k=6); it repeats or falls thereafter. Thus even the best controller seeing only 14 trits cannot guarantee leading cost 2. This lower bound does **not** transfer to D_k.

In fact the rates λ_r decrease weakly to lim D_k/k. Both worst-case costs are subadditive by restarting a strategy. Clearly λ_r≥inf_k D_k/k. For each fixed k, knowing k+1 trits determines the legality of any entire k-move plan including final fertility. Thus at every r≥k+1 the k-horizon worst online cost equals D_k, and λ_r≤D_k/k. Taking the infimum proves the assertion. In particular lim D_k/k<2 iff **some** finite precision has rate strictly below two. Equality at two would not imply a finite witness.

## Replay

Compile C++17 with assertions, pass r as the single argument (2 through 14). Output before the final record: horizon, maximum, minimum, and 8 times maximum minus 17 times horizon. A sum only nominates a possible repeat: the code checks every unit coordinate. Vectors are stored after subtracting their minimum, with a range assertion.

```cpp
#include<bits/stdc++.h>
using namespace std;
int main(int argc,char**argv){
 int r=atoi(argv[1]),m=1;
 for(int i=0;i<r;i++)m*=3;
 vector<int> v(m),u(m),mx(m/3);
 vector<vector<unsigned char>> history; vector<int> mins;
 map<long long,int> lookup;
 for(int t=0;t<250;t++){
  long long tot=accumulate(v.begin(),v.end(),0LL);int lo=v[1],hi=v[1];
  for(int i=1;i<m;i++)if(i%3)lo=min(lo,v[i]),hi=max(hi,v[i]);
  cout<<t<<' '<<hi<<' '<<lo<<' '<<8*hi-17*t<<endl;
  long long sig=tot-lo*2LL*m/3;
  if(lookup.count(sig)){
   int j=lookup[sig],c=v[1]-history[j][1]-mins[j];bool same=true;
   for(int i=1;i<m;i++)if(i%3&&v[i]!=history[j][i]+mins[j]+c){same=false;break;}
   if(same){
    cout<<r<<" t0="<<j<<" period="<<t-j<<" cost="<<c<<" at_start_max="<<hi-c<<" range="<<hi-lo<<" maximum during cycle";
    for(int b=j;b<t;b++)cout<<" "<<mins[b]+*max_element(history[b].begin(),history[b].end());
    cout<<endl;return 0;
   }
  }
  lookup[sig]=t;assert(hi-lo<256);mins.push_back(lo);history.emplace_back(m);for(int i=1;i<m;i++)if(i%3)history.back()[i]=v[i]-lo;
  for(int i=0;i<m/3;i++)mx[i]=max({v[i],v[i+m/3],v[i+2*m/3]});
  for(int i=1;i<m;i++)if(i%3){
   int e=i%3==1?2:1,z=(((1<<e)*i-1)/3)%(m/3),p=INT_MAX;
   for(;e+lo<p;e+=2,z=(4*z+1)%(m/3))if(z%3)p=min(p,e+mx[z]);
   u[i]=p;
  }
  v.swap(u);
 }
}
```
