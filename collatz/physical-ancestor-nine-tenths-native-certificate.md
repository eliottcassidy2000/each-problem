# The uniform physical odd-unit ancestor exponent reaches 9/10

Starting from the [sixteen-trit .895 certificate](https://github.com/eliottcassidy2000/each-problem/commit/c119629c761fac8fa7820647b0dc59e73b4f137d), the seventeen-trit bank with precisely the same 18-delay alphabet has a strict positive potential at s=9/10.

**Exact result:** every positive odd unit u has at least c R^(9/10) distinct positive odd-unit ancestors below Ru, within O(log R) total shortcut steps, uniformly in u. Apply the previously proved [two-price stopping rule](https://github.com/eliottcassidy2000/each-problem/commit/18b44966e1fbcc2b6bf5066c6301fd2c262d2686). This does not imply forward convergence and does not assert priority or optimality.

The executed search needed 20 updates at k=17; actual lift rows 258,280,326, minimum integer slack 526,365,166, potential range [441,1000000]. The independent direct checker below enumerated all actual residues modulo 3^18, without the lift compression, and returned exactly `526365166 441 1000000` (exit 0). Integer weight lower bounds were independently checked by W_a^10 2^(9a)≤10^90 3^9 for each 1≤a≤18.

Memory improvement: eligible delays depend only on residue mod9, so six weights per six residue classes suffice; there is no per-row weight array. Reducing a potential index modulo 6 gives the correct weight register. The three lift sums preserve the same shift law as before. Only the integer direct verification is used for the proof.

Generate cert-16-2.bin via the previous replay. Compile the first C++ block as seventeen with -O3 -fopenmp and run. It writes cert-17-0.bin after the first stage; the second stage at .903 is an exploratory search (not part of this theorem). Compile the second block as check90 and run it independently. For exact lower weights extract the first 19 values of WS in the first block and run the inequality above using Python arbitrary-precision integers. Bounds on products and sums fit int64. The search needs several GB of RAM.

```cpp
#include <bits/stdc++.h>
#include <omp.h>
using namespace std;
using U=uint64_t; using S=int64_t;
const U D=1000000000,L=1000000;
const U WS[][19]={{0,1440396751,771889506,413645344,221667051,118788431,63657144,34113019,18280714,9796392,5249756,2813274,1507596,807901,432943,232008,124330,66626,35704},{0,1442149909,771223617,412429987,220556645,117947859,63075394,33731052,18038474,9646498,5158692,2758732,1475297,788949,421909,225626,120658,64525,34506}};
struct Bank{int k,m,n;vector<array<uint32_t,6>> child;array<array<uint32_t,6>,6> ww;
Bank(int k_,int s):k(k_){m=1;for(int i=0;i<k;i++)m*=3;n=2*m/3;child.resize(n);
#pragma omp parallel for schedule(static)
for(int i=0;i<n;i++){int r=3*(i/2)+1+(i%2),v=r,j=0;for(int a=1;a<=18;a++){v=2*v%(3*m);if(v%3==1){int w=(v-1)/3;if(w%3){child[i][j]=2*w/3;if(i<6)ww[i%6][j]=WS[s][a];j++;}}}if(j!=6)abort();}}
pair<S,U> sweep(const vector<uint32_t>& H,vector<U>& out){S mn=LLONG_MAX;U mx=0;int shift=n/3;
#pragma omp parallel for schedule(static) reduction(min:mn) reduction(max:mx)
for(int i=0;i<n;i++){U s0=0,s1=0,s2=0;for(int j=0;j<6;j++){int x=child[i][j];U z=ww[i%6][j];s0+=z*H[x];x+=shift;if(x>=n)x-=n;s1+=z*H[x];x+=shift;if(x>=n)x-=n;s2+=z*H[x];}U s=min(s0,min(s1,s2));out[i]=s;mn=min(mn,S(s)-S(D)*H[i]);mx=max(mx,s);}return{mn,mx};}
};
int main(){int k=17;vector<uint32_t> prev(2*43046721/3);ifstream f("cert-16-2.bin",ios::binary);f.read((char*)prev.data(),prev.size()*4);if(!f)abort();
for(int wi=0;wi<2;wi++){Bank bank(k,wi);vector<uint32_t> H(bank.n);vector<U>N(bank.n);
#pragma omp parallel for
for(int i=0;i<bank.n;i++)H[i]=prev[i%prev.size()];
bool ok=false;for(int it=0;it<=65;it++){auto [mn,mx]=bank.sweep(H,N);if(it%5==0||mn>0)cerr<<"w "<<wi<<" it "<<it<<" min "<<mn<<" max "<<mx<<"\n";if(mn>0){auto [mi,ma]=minmax_element(H.begin(),H.end());cout<<"PASS wi="<<wi<<" it="<<it<<" slack="<<mn<<" minH="<<*mi<<" maxH="<<*ma<<" rows="<<3LL*bank.n<<"\n"<<flush;ofstream o("cert-17-"+to_string(wi)+".bin",ios::binary);o.write((char*)H.data(),H.size()*4);prev=move(H);ok=true;break;}
#pragma omp parallel for
for(int i=0;i<bank.n;i++)H[i]=(U)floor(L*(double(N[i])/double(mx)));
}if(!ok){cout<<"NO CERT wi="<<wi<<"\n";return 1;}}}
```

```cpp
#include <bits/stdc++.h>
#include <omp.h>
using namespace std;int main(){int m=129140163,n=2*m/3;vector<uint32_t> H(n);ifstream f("cert-17-0.bin",ios::binary);f.read((char*)H.data(),n*4);if(!f)return 2;const uint64_t W[19]={0,1440396751,771889506,413645344,221667051,118788431,63657144,34113019,18280714,9796392,5249756,2813274,1507596,807901,432943,232008,124330,66626,35704};long long mn=LLONG_MAX;
#pragma omp parallel for reduction(min:mn)
for(int i=0;i<3*n;i++){int u=3*(i/2)+1+(i%2),v=u;uint64_t sum=0;for(int a=1;a<=18;a++){v=2*v%(3*m);if(v%3==1){int w=(v-1)/3;if(w%3)sum+=W[a]*H[2*w/3];}}long long gap=(long long)sum-1000000000LL*H[i%n];mn=min(mn,gap);}auto [a,b]=minmax_element(H.begin(),H.end());cout<<mn<<" "<<*a<<" "<<*b<<"\n";return mn>0?0:1;}
```

This proof is complementary to the [critical stationary regularity obstruction](https://github.com/eliottcassidy2000/proven-conjectures/commit/f72092e8cc1050f6b86aac59d0359e3fa9b5d5f0). The numerical advance does not remove the bounded critical-potential obstruction.
