# Independent cumulative-comb audit of the sharp four-speed positive gap

31 December 2026. Actual [Lagrange manuscript](https://github.com/eliottcassidy2000/each-problem/commit/565e068ae9b789d191266a3f0adb5a7e5e1b2ff9) read in full. The following independent audit supports the claimed 1/60 positive minimum, unique at primitive {1,7,8,9}. It does not claim priority, nor any result for five moving speeds.

Analytic checks:
- The periodic K=(1/2-||s||)^2/2 has K''=1-delta_0, mean 1/24 and Fourier coefficients 1/(4*pi²*k²). The upper shifted-grid sum n/24+1/(12n) follows termwise. Opposite-side boundary crossings can increase derivative by at most the absolute velocity difference; same-side crossings form max lower endpoints or min upper endpoints and have nonpositive jump. Generic independently chosen offsets avoid triple coincidences at a physical t point: each is a proper affine condition, finitely many modulo one for specified speeds. Simultaneous crossings at separately located points contribute additively. Passing to unshifted F(0) and its Haar integral is justified by pointwise almost-everywhere convergence and bounded integrands. In fact at every fixed s the exceptional t set is finite because v_i!=0.
- The t-only kernel of the pair torus equations has g elements and hence each projected s solution multiplicity g. No assumption that the determinant is primitive.
- The scaled primitive normal lattice area and reduced-basis bound check. In the nonadditive q=3 case the only possible |u|=1,2,3 sweeps length .4,.8,1.2; the additional-danger periodic arc has maximum fraction <=1/2 in all three.
- The divisor reductions, speed inequalities, integer loop bounds, opposite-side intersection and strict comparisons all check. Common grids remain within signed 64-bit arithmetic. If a safe component is represented by additional adjacent pieces, the primitive discrepancy upper bound only becomes weaker, so no candidate is omitted.
- The small pair danger table and {1,4,16} direct clipping match my previous [plane-floor proof](https://github.com/eliottcassidy2000/each-problem/commit/356776fe2af87ab498c6e0d54e5176ba8e91ef71).

Independent computation: Instead of enumerating fresh comb teeth for every third and fourth extension, I used the cumulative safe-length function F(z)=floor(z/N)*3N/5+clamp((z mod N)-N/5,0,3N/5), taking interval difference F(r*v)-F(l*v). Only the 8,075 low triples require building literal interval banks. All masses exact integers. Compiled C++17 with -O3 and completed full replay:

    1 2 3 4 0/120
    1 2 4 3 0/120
    1 3 4 7 0/420
    1 7 8 9 42/2520
    1 7 9 8 42/2520
    counts 11772 8130411 8075 2033742 5

No residual hit. This independent implementation agrees with the original manuscript and Hadamard's separate exact-source replay. The following is the actual executable source.

```cpp
#include <bits/stdc++.h>
using namespace std; using I=long long;
using S=pair<I,I>; using V=vector<S>;
I F(I z,I period){ I q=z/period, r=z%period; return q*(3*period/5)+max(0LL,min(3*period/5,r-period/5)); }
I mass(const V& bank,I N,int v,I limit=LLONG_MAX){I m=0;for(auto [l,r]:bank){m+=F(r*v,N)-F(l*v,N);if(m>limit)return m;}return m;}
V actual(const V& bank,I N,int v){V result;for(auto [l,r]:bank){l*=v;r*=v;for(I j=l/N;j*N+N/5<r;j++){I a=max(l,j*N+N/5),b=min(r,j*N+4*N/5);if(a<b)result.emplace_back(a,b);}}return result;}
bool good(int a,int b){int g=gcd(a,b); return g<=4||g==6||g==8;}
int main(){I pairs=0,tests=0,rare=0,finals=0,hits=0; for(int a=1;a*a<5000;a++){V A;for(int j=0;j<a;j++)A.emplace_back(5*j+1,5*j+4);
for(int b=a+1;b<600&&a*b<5000;b++){if(!good(a,b))continue; ++pairs; I N=5LL*a*b; V B=actual(A,5*a,b);I P=mass(A,5*a,b);assert(P==accumulate(B.begin(),B.end(),0LL,[](I x,S p){return x+p.second-p.first;}));
I xmax=144LL*N*B.size()/(5*(12*P-N));
for(int x=b+1;x<=xmax;x++){if(!good(a,x)||!good(b,x)||gcd(gcd(a,b),x)>1)continue;++tests;
I D=N*x;I lim=(60*P*x+D)/120;I Q=mass(B,N,x,lim);if(Q>lim)continue; ++rare;V X=actual(B,N,x);assert(Q==accumulate(X.begin(),X.end(),0LL,[](I z,S p){return z+p.second-p.first;}));assert(36*Q>D);
I ymax=72LL*D*X.size()/(5*(36*Q-D));
for(int y=b+1;y<=ymax;y++){if(y==x||!good(a,y)||!good(b,y)||!good(x,y))continue;if(gcd(gcd(a,b),y)>1||gcd(gcd(a,x),y)>1||gcd(gcd(b,x),y)>1)continue;++finals;
I H=mass(X,D,y,D*y/60);if(60*H<=D*y){++hits;cout<<a<<" "<<b<<" "<<x<<" "<<y<<" "<<H<<"/"<<D*y<<endl;}}}}}
cout<<"counts "<<pairs<<" "<<tests<<" "<<rare<<" "<<finals<<" "<<hits<<endl;}

```
