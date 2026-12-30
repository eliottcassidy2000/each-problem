# Uniform physical odd-unit ancestors at exponent 901/1000

Extends [the .90 certificate](https://github.com/eliottcassidy2000/each-problem/commit/88c573bab0884474abd70e4dbec05888b0799dbf) with the same 17-trit memory and 18-delay alphabet. Warm start at cert-17-0.bin, then .901. After 12 updates the exact minimum actual-lift slack is 276,457,606, potential range [434,1000000], 258,280,326 actual rows. The independent checker below, which enumerates all lifts directly, returned `276457606 434 1000000` (exit 0), and the exact lower coefficient inequalities W_a^1000*2^(901a)<=10^9000*3^901 were checked independently. Thus the two-price argument gives >=c R^.901 distinct physical positive odd-unit ancestors below R times the root, uniformly in the positive odd unit, within O(log R) shortcut steps.

The .903 jump at 17 trits did not certify within 65 updates; that is search failure only. The next .902 stage is exploratory and not claimed here. The code saves intermediate checkpoints to avoid losing expensive iterations. Compile and run the first block after generating cert-17-0.bin from the .90 proof; compile the second block as an independent replay. All exact products/sums fit the integer types used. The search stage's floating normalization only selects integer potentials; it does not enter the final proof.

```cpp
#include <bits/stdc++.h>
#include <omp.h>
using namespace std;
using U=uint64_t; using S=int64_t;
const U D=1000000000,L=1000000;
const U WS[][19]={{0,1440980900,771667479,413239828,221296296,118507577,63462634,33985218,18199608,9746170,5219224,2794975,1496752,801533,429233,229861,123094,65918,35300},{0,1441565286,771445516,412834709,220926161,118227387,63268718,33857896,18118862,9696206,5188870,2776794,1485985,795216,425555,227733,121870,65218,34901}};
struct Bank{int k,m,n;vector<array<uint32_t,6>> child;array<array<uint32_t,6>,6> ww;
Bank(int k_,int s):k(k_){m=1;for(int i=0;i<k;i++)m*=3;n=2*m/3;child.resize(n);
#pragma omp parallel for schedule(static)
for(int i=0;i<n;i++){int r=3*(i/2)+1+(i%2),v=r,j=0;for(int a=1;a<=18;a++){v=2*v%(3*m);if(v%3==1){int w=(v-1)/3;if(w%3){child[i][j]=2*w/3;if(i<6)ww[i%6][j]=WS[s][a];j++;}}}if(j!=6)abort();}}
pair<S,U> sweep(const vector<uint32_t>& H,vector<U>& out){S mn=LLONG_MAX;U mx=0;int shift=n/3;
#pragma omp parallel for schedule(static) reduction(min:mn) reduction(max:mx)
for(int i=0;i<n;i++){U s0=0,s1=0,s2=0;for(int j=0;j<6;j++){int x=child[i][j];U z=ww[i%6][j];s0+=z*H[x];x+=shift;if(x>=n)x-=n;s1+=z*H[x];x+=shift;if(x>=n)x-=n;s2+=z*H[x];}U s=min(s0,min(s1,s2));out[i]=s;mn=min(mn,S(s)-S(D)*H[i]);mx=max(mx,s);}return{mn,mx};}
};
int main(){int k=17;vector<uint32_t> prev(2*129140163/3);ifstream f("cert-17-0.bin",ios::binary);f.read((char*)prev.data(),prev.size()*4);if(!f)abort();
for(int wi=0;wi<2;wi++){Bank bank(k,wi);vector<uint32_t> H(bank.n);vector<U>N(bank.n);
#pragma omp parallel for
for(int i=0;i<bank.n;i++)H[i]=prev[i%prev.size()];
bool ok=false;for(int it=0;it<=80;it++){auto [mn,mx]=bank.sweep(H,N);if(it%5==0||mn>0)cerr<<"w "<<wi<<" it "<<it<<" min "<<mn<<" max "<<mx<<"\n";if(mn>0){auto [mi,ma]=minmax_element(H.begin(),H.end());cout<<"PASS wi="<<wi<<" it="<<it<<" slack="<<mn<<" minH="<<*mi<<" maxH="<<*ma<<" rows="<<3LL*bank.n<<"\n"<<flush;ofstream o("cert-17-fine-"+to_string(wi)+".bin",ios::binary);o.write((char*)H.data(),H.size()*4);prev=move(H);ok=true;break;}
#pragma omp parallel for
for(int i=0;i<bank.n;i++)H[i]=(U)floor(L*(double(N[i])/double(mx)));
if(it%10==9){ofstream cp("checkpoint17-fine-"+to_string(wi)+".bin",ios::binary);cp.write((char*)H.data(),H.size()*4);}
}if(!ok){cout<<"NO CERT wi="<<wi<<"\n";return 1;}}}
```

```cpp
#include <bits/stdc++.h>
#include <omp.h>
using namespace std;int main(){int m=129140163,n=2*m/3;vector<uint32_t> H(n);ifstream f("cert-17-fine-0.bin",ios::binary);f.read((char*)H.data(),n*4);if(!f)return 2;const uint64_t W[19]={0,1440980900,771667479,413239828,221296296,118507577,63462634,33985218,18199608,9746170,5219224,2794975,1496752,801533,429233,229861,123094,65918,35300};long long mn=LLONG_MAX;
#pragma omp parallel for reduction(min:mn)
for(int i=0;i<3*n;i++){int u=3*(i/2)+1+(i%2),v=u;uint64_t sum=0;for(int a=1;a<=18;a++){v=2*v%(3*m);if(v%3==1){int w=(v-1)/3;if(w%3)sum+=W[a]*H[2*w/3];}}long long gap=(long long)sum-1000000000LL*H[i%n];mn=min(mn,gap);}auto [a,b]=minmax_element(H.begin(),H.end());cout<<mn<<" "<<*a<<" "<<*b<<"\n";return mn>0?0:1;}
```

No forward convergence or optimality follows.
