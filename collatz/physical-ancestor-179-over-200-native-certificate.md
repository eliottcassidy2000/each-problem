# Uniform physical odd-unit ancestor exponent 179/200

Extends the [87/100 bank](https://github.com/eliottcassidy2000/each-problem/commit/f9a9687036ef4117836ffbbb85fdb0fe342392e3) and Euler's [compressed lift calculation](https://github.com/eliottcassidy2000/each-problem/commit/e5cd0fccbfc06240496e5c6283155aaedf916056). The same 18-delay alphabet now gives every positive odd unit at least c R^(179/200) distinct positive odd-unit ancestors below R times itself, at total shortcut depth at most C log R, with constants independent of the root. This is a physical lower bound, not ordinary forward convergence or a claimed optimal exponent.

## Proof

Let m=3^16, n=2m/3. A positive odd unit u has inverse children (2^a u−1)/3 when the result is integral and not divisible by 3. Eligibility for a≤18 depends on u mod9 and there are exactly six eligible delays. For every unit residue u modulo 3m compute v=2^a u mod 3m, then child residue (v−1)/3 modulo m when eligible. Write i(r)=floor(2r/3) for 0<r<m, 3∤r. For the final integer vector h of length n, the independent direct certificate below verifies

    sum_eligible W_a h(i(child)) − 10^9 h(i(u mod m)) ≥ 286665998.

Every W_a is a certified lower bound for 10^9 (3/2^a)^(179/200), with positive final h in [654,1000000]. The 86,093,442 rows enumerate all actual lifts, not a representative average. Consequently the potential inequality holds on every positive odd unit. Apply the [two-price stopping theorem](https://github.com/eliottcassidy2000/each-problem/commit/18b44966e1fbcc2b6bf5066c6301fd2c262d2686): normalize the weighted summands to transition probabilities, telescope h along the path, and stop by virtual multiplier H or by depth L proportional to log H. All children have probability bounded away from 1; the multiplier stopping bound or the depth stopping bound makes every terminal probability O(H^(-179/200)), while every terminal height is at most a fixed multiple of H times its root. Start at a nonperiodic predecessor within 64u/3; at least one exists among the first two eligible predecessors because a cycle has only one predecessor in its own cycle. Distinct endpoints are guaranteed by deterministic iteration and nonperiodicity. This proves the claimed uniform physical exponent, including the contracting delay a=1.

## Executed certificate

Each stage starts from the previous potential lifted by periodic repetition. For m=3^k a base row has its three lifts' child indices shifted cyclically by n/3; eligibility does not change, so the minimum of the three weighted sums is exact. The final checker below independently loops through the actual unit residues modulo 3m and never uses this shortcut. Search normalization is allowed to use floating arithmetic to select integer entries; only the exact inequalities certify them. All row products and sums are below 2^63.

| k | s | normalized updates | minimum integer slack | minimum h | actual rows |
|---|---:|---:|---:|---:|---:|
|12|.86|32|6646131019|3621|1062882|
|13|.87|20|3321241743|2366|3188646|
|14|.88|24|933762197|1529|9565938|
|15|.885|18|2326623312|1035|28697814|
|15|.887|15|1260275881|1006|28697814|
|15|.8875|5|733373031|1003|28697814|
|16|.89|16|2528529983|706|86093442|
|16|.892|9|1550364047|687|86093442|
|16|.895|20|286665998|654|86093442|

At k=15 a direct jump to .89 did not certify within 100 updates; this is a failed search, not an impossibility result. The intermediate stages are important for reproducibility.

Run in one directory, with a C++17 compiler, OpenMP, and adequate memory (several GB). Save the following blocks respectively as sixteen.cpp, fine.cpp, replay.cpp, check895.cpp. Compile with g++ -O3 -fopenmp and run replay 14, fine, sixteen, check895 in that order. Large vectors are generated locally rather than checked in.

```cpp
#include <bits/stdc++.h>
#include <omp.h>
using namespace std;
using U=uint64_t; using S=int64_t;
const U D=1000000000,L=1000000;
const U WS[][19]={{0,1434568269,774113291,417722461,225408937,121633845,65635340,35417756,19111921,10313062,5565074,3002992,1620457,874421,471850,254617,137394,74140,40007},{0,1435732075,773668022,416903835,224655540,121059361,65234843,35152876,18942709,10207593,5500530,2964052,1597228,860693,463798,249925,134676,72572,39107},{0,1437479556,773000599,415678904,223530164,120202719,64638675,34759266,18691697,10051408,5405116,2906586,1563008,840503,451978,243050,130699,70283,37794}};
struct Bank{int k,m,n;vector<array<uint32_t,6>> child;vector<array<uint32_t,6>> ww;
Bank(int k_,int s):k(k_){m=1;for(int i=0;i<k;i++)m*=3;n=2*m/3;child.resize(n);ww.resize(n);
#pragma omp parallel for schedule(static)
for(int i=0;i<n;i++){int r=3*(i/2)+1+(i%2),v=r,j=0;for(int a=1;a<=18;a++){v=2*v%(3*m);if(v%3==1){int w=(v-1)/3;if(w%3){child[i][j]=2*w/3;ww[i][j]=WS[s][a];j++;}}}if(j!=6)abort();}}
pair<S,U> sweep(const vector<uint32_t>& H,vector<U>& out){S mn=LLONG_MAX;U mx=0;int shift=n/3;
#pragma omp parallel for schedule(static) reduction(min:mn) reduction(max:mx)
for(int i=0;i<n;i++){U s0=0,s1=0,s2=0;for(int j=0;j<6;j++){int x=child[i][j];U z=ww[i][j];s0+=z*H[x];x+=shift;if(x>=n)x-=n;s1+=z*H[x];x+=shift;if(x>=n)x-=n;s2+=z*H[x];}U s=min(s0,min(s1,s2));out[i]=s;mn=min(mn,S(s)-S(D)*H[i]);mx=max(mx,s);}return{mn,mx};}
};
int main(){int k=16;vector<uint32_t> prev(2*14348907/3);ifstream f("cert-15-2.bin",ios::binary);f.read((char*)prev.data(),prev.size()*4);if(!f)abort();
for(int wi=0;wi<3;wi++){Bank bank(k,wi);vector<uint32_t> H(bank.n);vector<U>N(bank.n);
#pragma omp parallel for
for(int i=0;i<bank.n;i++)H[i]=prev[i%prev.size()];
bool ok=false;for(int it=0;it<=65;it++){auto [mn,mx]=bank.sweep(H,N);if(it%5==0||mn>0)cerr<<"w "<<wi<<" it "<<it<<" min "<<mn<<" max "<<mx<<"\n";if(mn>0){auto [mi,ma]=minmax_element(H.begin(),H.end());cout<<"PASS wi="<<wi<<" it="<<it<<" slack="<<mn<<" minH="<<*mi<<" maxH="<<*ma<<" rows="<<3LL*bank.n<<"\n"<<flush;ofstream o("cert-16-"+to_string(wi)+".bin",ios::binary);o.write((char*)H.data(),H.size()*4);prev=move(H);ok=true;break;}
#pragma omp parallel for
for(int i=0;i<bank.n;i++)H[i]=(U)floor(L*(double(N[i])/double(mx)));
}if(!ok){cout<<"NO CERT wi="<<wi<<"\n";return 1;}}}
```

```cpp
#include <bits/stdc++.h>
#include <omp.h>
using namespace std;
using U=uint64_t; using S=int64_t;
const U D=1000000000,L=1000000;
const U WS[][19]={{0,1431662878,775227585,419776064,227303501,123082009,66647372,36088720,19541591,10581528,5729765,3102596,1680017,909708,492595,266734,144433,78208,42349},
{0,1432824327,774781675,418953414,226543772,122500686,66240700,35818822,19368576,10473313,5663312,3062364,1655934,895425,484190,261819,141575,76555,41396},
{0,1433114837,774670238,418748004,226354237,122355785,66139420,35751664,19325562,10446433,5646819,3052388,1649968,891890,482111,260605,140870,76147,41161}};
struct Bank{int k,m,n;vector<array<uint32_t,6>> child;vector<array<uint32_t,6>> ww;
Bank(int k_,int s):k(k_){m=1;for(int i=0;i<k;i++)m*=3;n=2*m/3;child.resize(n);ww.resize(n);
#pragma omp parallel for schedule(static)
for(int i=0;i<n;i++){int r=3*(i/2)+1+(i%2),v=r,j=0;for(int a=1;a<=18;a++){v=2*v%(3*m);if(v%3==1){int w=(v-1)/3;if(w%3){child[i][j]=2*w/3;ww[i][j]=WS[s][a];j++;}}}if(j!=6)abort();}}
pair<S,U> sweep(const vector<uint32_t>& H,vector<U>& out){S mn=LLONG_MAX;U mx=0;int shift=n/3;
#pragma omp parallel for schedule(static) reduction(min:mn) reduction(max:mx)
for(int i=0;i<n;i++){U s0=0,s1=0,s2=0;for(int j=0;j<6;j++){int x=child[i][j];U z=ww[i][j];s0+=z*H[x];x+=shift;if(x>=n)x-=n;s1+=z*H[x];x+=shift;if(x>=n)x-=n;s2+=z*H[x];}U s=min(s0,min(s1,s2));out[i]=s;mn=min(mn,S(s)-S(D)*H[i]);mx=max(mx,s);}return{mn,mx};}
};
int main(){int k=15;vector<uint32_t> prev(2*4782969/3);ifstream f("cert-14.bin",ios::binary);f.read((char*)prev.data(),prev.size()*4);if(!f)abort();
for(int wi=0;wi<3;wi++){Bank bank(k,wi);vector<uint32_t> H(bank.n);vector<U>N(bank.n);
#pragma omp parallel for
for(int i=0;i<bank.n;i++)H[i]=prev[i%prev.size()];
bool ok=false;for(int it=0;it<=90;it++){auto [mn,mx]=bank.sweep(H,N);if(it%5==0||mn>0)cerr<<"w "<<wi<<" it "<<it<<" min "<<mn<<" max "<<mx<<"\n";if(mn>0){auto [mi,ma]=minmax_element(H.begin(),H.end());cout<<"PASS wi="<<wi<<" it="<<it<<" slack="<<mn<<" minH="<<*mi<<" maxH="<<*ma<<" rows="<<3LL*bank.n<<"\n"<<flush;ofstream o("cert-15-"+to_string(wi)+".bin",ios::binary);o.write((char*)H.data(),H.size()*4);prev=move(H);ok=true;break;}
#pragma omp parallel for
for(int i=0;i<bank.n;i++)H[i]=(U)floor(L*(double(N[i])/double(mx)));
}if(!ok){cout<<"NO CERT wi="<<wi<<"\n";return 1;}}}
```

```cpp
#include <bits/stdc++.h>
#include <omp.h>
using namespace std;
using U=uint64_t; using S=int64_t;
const U D=1000000000,L=1000000;
const U WS[][19]={
{0,1417223949,780823160,430196517,237017871,130585602,71946471,39639092,21839259,12032395,6629279,3652418,2012309,1108686,610833,336540,185417,102156,56283},
{0,1422981963,778580099,425997649,233083272,127530778,69778063,38178847,20889436,11429589,6253663,3421672,1872157,1024344,560467,306657,167786,91804,50230},
{0,1428763371,776343483,421839764,229213989,124547416,67675009,36772396,19980922,10856982,5899330,3205504,1741766,946419,514253,279428,151832,82500,44828},
{0,1434568269,774113291,417722461,225408937,121633845,65635340,35417756,19111921,10313062,5565074,3002992,1620457,874421,471850,254617,137394,74140,40007},
{0,1440396751,771889506,413645344,221667051,118788431,63657144,34113019,18280714,9796392,5249756,2813274,1507596,807901,432943,232008,124330,66626,35704}
};
struct Bank{int k,m,n;vector<array<uint32_t,6>> child;vector<array<uint32_t,6>> ww;
Bank(int k_,int s):k(k_){m=1;for(int i=0;i<k;i++)m*=3;n=2*m/3;child.resize(n);ww.resize(n);
#pragma omp parallel for schedule(static)
for(int i=0;i<n;i++){int r=3*(i/2)+1+(i%2),v=r,j=0;for(int a=1;a<=18;a++){v=2*v%(3*m);if(v%3==1){int w=(v-1)/3;if(w%3){child[i][j]=2*w/3;ww[i][j]=WS[s][a];j++;}}}if(j!=6)abort();}}
pair<S,U> sweep(const vector<uint32_t>& H,vector<U>& out){S mn=LLONG_MAX;U mx=0;int shift=n/3;
#pragma omp parallel for schedule(static) reduction(min:mn) reduction(max:mx)
for(int i=0;i<n;i++){U s0=0,s1=0,s2=0;for(int j=0;j<6;j++){int x=child[i][j];U z=ww[i][j];s0+=z*H[x];x+=shift;if(x>=n)x-=n;s1+=z*H[x];x+=shift;if(x>=n)x-=n;s2+=z*H[x];}U s=min(s0,min(s1,s2));out[i]=s;mn=min(mn,S(s)-S(D)*H[i]);mx=max(mx,s);}return{mn,mx};}
};
int main(int argc,char**argv){int upto=argc>1?atoi(argv[1]):14;vector<uint32_t> prev;for(int k=12;k<=upto;k++){int wi=k-12;if(wi>4)break;Bank bank(k,wi);vector<uint32_t> H(bank.n);vector<U> N(bank.n);
#pragma omp parallel for
for(int i=0;i<bank.n;i++)H[i]=prev.empty()?L:prev[i%prev.size()];
int cap=100;for(int it=0;it<=cap;it++){auto [mn,mx]=bank.sweep(H,N);if(it%5==0||mn>0)cerr<<"k "<<k<<" s "<<86+wi<<" it "<<it<<" min "<<mn<<" max "<<mx<<"\n";
if(mn>0){auto [mi,ma]=minmax_element(H.begin(),H.end());cout<<"PASS k="<<k<<" s="<<86+wi<<" it="<<it<<" slack="<<mn<<" minH="<<*mi<<" maxH="<<*ma<<" rows="<<3LL*bank.n<<"\n"<<flush;ofstream f("cert-"+to_string(k)+".bin",ios::binary);f.write((char*)H.data(),H.size()*sizeof(uint32_t));prev=move(H);break;}if(it==cap){cout<<"NO CERT k="<<k<<"\n";return 1;}
#pragma omp parallel for
for(int i=0;i<bank.n;i++)H[i]=(U)floor(L*(double(N[i])/double(mx)));
}
}}
```

Independent actual-lift checker (executed, output `286665998 654 1000000`, exit 0):

```cpp
#include <bits/stdc++.h>
#include <omp.h>
using namespace std;int main(){int m=43046721,n=2*m/3;vector<uint32_t> H(n);ifstream f("cert-16-2.bin",ios::binary);f.read((char*)H.data(),n*4);if(!f)return 2;const uint64_t W[19]={0,1437479556,773000599,415678904,223530164,120202719,64638675,34759266,18691697,10051408,5405116,2906586,1563008,840503,451978,243050,130699,70283,37794};long long mn=LLONG_MAX;
#pragma omp parallel for reduction(min:mn)
for(int i=0;i<3*n;i++){int u=3*(i/2)+1+(i%2),v=u;uint64_t sum=0;for(int a=1;a<=18;a++){v=2*v%(3*m);if(v%3==1){int w=(v-1)/3;if(w%3)sum+=W[a]*H[2*w/3];}}long long gap=(long long)sum-1000000000LL*H[i%n];mn=min(mn,gap);}auto [a,b]=minmax_element(H.begin(),H.end());cout<<mn<<" "<<*a<<" "<<*b<<"\n";return mn>0?0:1;}
```

Exact final-weight verification (executed):

```python
import re
s=open("sixteen.cpp").read()
w=list(map(int,re.findall(r'\d+',s.split('const U WS[][19]=')[1].split(';')[0])))[38:57]
assert len(w)==19
for a in range(1,19):
    assert 0<w[a] and w[a]**200 * 2**(179*a) <= 10**1800 *3**179
```

The certificate is the last direct inequality check plus exact lower weights, not a claim about the convergence of the numerical iteration. It improves the marked shell and dispersed bank applications by replacing .87 with .895 before their separate depth/precision costs. No proof that the exponent can reach 1, nor that every orbit reaches 1, follows.
