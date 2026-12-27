# A 41-step local cutoff for the certified lower inverse Collatz clock

This independently replays the depth-13 positive lower bank for z=7501/10000, and sharpens its sufficient local cutoff from 100 to **41**, exactly minimal for this fixed bank. It proves a lower exponential count of literally convergent integers under a halving budget, not the exact critical radius or Collatz.

For an odd positive unit y, put x=(2^e y−1)/3. For e≥1, this is an odd positive unit exactly when 2^e y≡4 or 7 mod 9. Use m=3^13, L=2m. The cycle x_i=2^i mod 3m enumerates all units (2 is primitive mod all powers of 3, e.g. by the elementary lifting of ord_9(2)=6). The values of v are indexed modulo m; the three lifts modulo 3m are retained for the row tests. Let
```
g(x_i) = v((x_i−1)/3) if x_i≡4 or 7 mod 9, and 0 otherwise;
S_i = Σ_(e≥1) z^e g(x_(i+e)).
```
The argument shift in this formula is essential. The exact cyclic recursion is S_i=z(S_(i+1)+g(x_(i+1))). Two backward sweeps starting at 0 and rounding down each update give a lower bound. Adapt v as in the code, using minima over the three lifts and rescaling by the largest updated coordinate. At iteration 23, min v=285208, max v=1000000, v(5)=482383, and the minimum integer sweep slack is 5. The smallest ratio to v in the unscaled sweep is 729239/729233.

## Truncated row test without summing the truncated series

With that bank fixed, recompute the cyclic lower sum in units of 10^−9. Write h_i for the integer after two sweeps and R=10^9. Then
```
h_i ≤ R S_i < h_i + 5.
```
Indeed each integer rounding loses less than 1 before geometric attenuation, summing to less than 1/(1−z)<4.01. Every recorded row has already had at least L recurrence steps. The remaining initial tail is at most z^L R·10^6/(1−z), less than 0.01 (already a bound by (4/5)^256 suffices).

Now the first E terms equal S_i−z^E S_(i+E). Bracket z^E with outward-rounded integers at scale 10^18, then use the two ends of the above h intervals to enclose the actual truncated residual R(S_i−z^E S_(i+E)−v(x_i mod m)). At E=40 the explicit lift x_i=3658064 has upper residual −298671320 at scale R, so that fixed bank fails. At E=41 every lift has lower residual at least 355836236 at scale R. Nonnegative summands imply 41 is the exact smallest cutoff for this bank; there is no assertion that some different depth-13 bank could not use fewer terms.

## Literal counting corollary

Start the accelerated odd inverse tree at 5. For each unit vertex use only eligible branches with 1≤e≤41, and stop on first reaching a halving total at least h, for any positive integer h. The checked inequality says total child weight is at least parent weight, with leaf weight z^t v(x) for accumulated cost t. Every branch stops in at most h odd inverse steps and h≤t≤h+40. The accelerated forward map is deterministic, and root 5 never returns to itself (it next reaches 1), so different leaves represent different positive integers. Each leaf weight is at most 10^6 z^h; the arborescence starts with weight 482383. Thus at least
```
0.482383 · (10000/7501)^h
```
distinct known convergent seeds reach 5 within h+40 halvings. This is a stopping-budget bound, not a height-density bound and not an ordinary Collatz convergence statement.

Three archive comparisons: [finite Raabe reindexing](https://github.com/eliottcassidy2000/math/commit/83529610815b6d7b66d813d3216d19a6d665f387) replaces an apparently infinite correction by a named finite shift; [finite high-group depth tails](https://github.com/eliottcassidy2000/math/commit/d7245b769e91620b8ec407021bac52f2a04fd24d) distinguish a proved finite buffer from a guessed asymptotic; [the 146-halving successor ledger](https://github.com/eliottcassidy2000/math/commit/6cb978980fe94b0939002a439a3c5829f2527218) keeps the physical halving budget rather than just a count of odd edges, as does the stopping tree.

## Exact C++ replay
```cpp
#include <bits/stdc++.h>
using namespace std;
int main(){
 int m=1;for(int j=0;j<13;j++)m*=3;
 int L=2*m; vector<int>x(L),v(m),w(m);
 x[0]=1;for(int i=1;i<L;i++)x[i]=(2*x[i-1])%(3*m);
 for(int j=1;j<m;j++)if(j%3)v[j]=1000000;
 for(int it=0;it<40;it++){
  fill(w.begin(),w.end(),INT_MAX);int H=0;
  for(int sweep=0;sweep<2;sweep++)for(int i=L-1;i>=0;i--){
   int X=x[(i+1)%L],g=(X%9==4||X%9==7)?v[(X-1)/3]:0;
   H=(7501LL*(H+g))/10000;
   if(sweep){int y=x[i]%m;w[y]=min(w[y],H);}
  }
  int mn=INT_MAX,mx=0,slack=INT_MAX,r=0;
  for(int j=1;j<m;j++)if(j%3){mn=min(mn,v[j]);mx=max(mx,w[j]);if(w[j]-v[j]<slack){slack=w[j]-v[j];r=j;}}
  cout<<it<<" min_v="<<mn<<" max_w="<<mx<<" min_slack="<<slack<<" at="<<r<<endl;
  if(slack>=0){
   int by_ratio=1;for(int j=1;j<m;j++)if(j%3&&1LL*w[j]*v[by_ratio]<1LL*w[by_ratio]*v[j])by_ratio=j;
   cout<<"min_ratio="<<w[by_ratio]<<"/"<<v[by_ratio]<<" weight_at_5="<<v[5]<<endl;
   // Quantify each parity class, for possible root comparisons.
   for(int t=1;t<=2;t++){
    int low=INT_MAX,high=0;for(int j=t;j<m;j+=3){low=min(low,v[j]);high=max(high,v[j]);}
    cout<<"class "<<t<<" range "<<low<<" "<<high<<endl;
   }

   using I=__int128_t;const long long R=1000000000LL,Q=1000000000000000000LL;
   vector<long long> h(L);long long Z=0;
   for(int sweep=0;sweep<2;sweep++)for(int i=L-1;i>=0;i--){
    int X=x[(i+1)%L],g=(X%9==4||X%9==7)?v[(X-1)/3]:0;
    Z=(long long)((I(7501)*(Z+R*g))/10000);
    if(sweep)h[i]=Z;
   }
   for(int E=32;E<=48;E++){
    long long a=Q,b=Q;
    for(int k=0;k<E;k++){a=(long long)(I(a)*7501/10000);b=(long long)((I(b)*7501+9999)/10000);}
    long long minlo=LLONG_MAX,minhi=LLONG_MAX;int first=0;
    for(int i=0;i<L;i++){
     int j=(i+E)%L;
     long long lo=h[i]-v[x[i]%m]*R-(long long)((I(b)*(h[j]+5)+Q-1)/Q);
     long long hi=h[i]+5-v[x[i]%m]*R-(long long)(I(a)*h[j]/Q);
     if(hi<minhi){minhi=hi;first=x[i];}
     minlo=min(minlo,lo);
    }
    cout<<"E="<<E<<" minlo_scaled="<<minlo<<" minhi_scaled="<<minhi<<" first="<<first<<endl;
    if(E==40)assert(minhi<0);
    if(minlo>=0){assert(E==41);break;}
   }
   break;
  }
  for(int j=1;j<m;j++)if(j%3)v[j]=(1000000LL*w[j])/mx;
 }
}
```
