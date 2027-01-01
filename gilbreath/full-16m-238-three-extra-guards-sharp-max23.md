# Three extra primes suffice at row 238 on the full 2²⁴ half-gap tape

**Finite certificate.** Start at 3. The observed data are the first 16,777,216 **true consecutive** half-gaps, retaining only the least power of two ≥ each half-gap and its parity. A candidate chooses positive integer half-gaps with exactly those observations, and cumulatively adds twice each to the starting prime. A guard prime forbids any endpoint divisible by it except that prime itself. There is no final endpoint pin.

With base guards {3,5,7} and only **{11,17,23}** extra, every admissible candidate has binary row 238 of the iterated absolute half-gap differences. This drops 13 from the [four-extra certificate](https://github.com/eliottcassidy2000/each-problem/commit/261a631dbc8608a789046a5c2f56b1096652060c). The true tape itself has a 2 at row 237, so this depth is sharp. Compared with the previous four extras, the sum falls from 64 to 51 and the combined phase modulus from 5,870,865 to 451,605.

**Optimality with explicit scope.** Among extra primes ≤23, each of 11,17,23 is indispensable even if all others in that range are present. Thus 23 is the smallest possible largest extra, and the displayed set is the unique inclusion-minimal choice at that ceiling. Even through 29 one needs at least three extras. Among unrestricted prime banks the minimum sum is **48 or 51**: the only possible cheaper bank is {17,31}, not certified here.

## Exact lower certificates

1. [Forced 17 splice](https://github.com/eliottcassidy2000/each-problem/commit/e88c21f928a513ffe937bf7d7081286d6f5cc501). Replace (8,124) by (6,126) at half-gap indices 10,655,459 and 10,655,460. Only the intervening endpoint changes, to 191912779=17·2591·4357. A row-238 value becomes 2. In particular a total bill ≤51 forces 17.
2. [Pinned suffix for omitting 11](https://github.com/eliottcassidy2000/each-problem/commit/cbab22a611a4e5e06b7999cdddf42441eb8abd9d). In the 239-gap window starting at index 11,660,551 (prime 211132081), keep the first 220 half-gaps literal, and replace the last 19 by
   `18,5,19,8,4,3,3,5,123,12,10,2,3,9,34,9,11,9,13`.
   The endpoints pin, the apex changes 0→2, and the only detecting primes in 3…31 are 11,29,31.
3. **Another short splice** in that same window:
   `20,7,17,6,4,3,3,5,123,10,12,2,3,9,34,9,11,9,13`.
   This one changes 0→2 with the only detecting primes in 3…31 being 23 and 31. In particular 29 does not help. Compare the [longer omit-23 witness](https://github.com/eliottcassidy2000/each-problem/commit/3c9c492a4a1b9cca1de3397c4ce83d4e6bfb2d92).

Both suffixes preserve parity and ceiling at every mark and return exactly to the original endpoint, so they extend by leaving all other gaps unchanged. With 17 paid and total ≤51, every remaining prime is at most 34. The two remaining clauses require either 31, or both 23 and one of 11,29. This proves the stated alternatives.

## Upper certificate and coverage

Index half-gaps from zero and tests by their right gap index. The required interval is [238,16777216). We concatenate local relaxations, not sample sites. The old [column proof](https://github.com/eliottcassidy2000/each-problem/commit/757bfa4677ef22dde9c9e74bc0c6ca5a4a295310) covers [10000000,11010048) and the [column and reversed-selector proofs](https://github.com/eliottcassidy2000/each-problem/commit/27ca47e282238311b015e5f88ee2af91428fd62c) extend to 11534336. This pass fills both complementary intervals, **15,242,642** new right sites. All runs used g++ -O3 -march=native -std=c++17 with assertions enabled on a 32-bit-int platform.

The reversed-selector proof is unchanged. Within a 2^18 test block, start 238+500 gaps early (clipped at zero), allow every incoming unit phase away from zero, and prune paths that cannot continue through 500 further steps beyond the block (clipped at tape end). At the physical beginning use just phase 3. Handle small primes explicitly during the first 11 steps; since every increment is ≥2, no later endpoint can equal any guard prime. No early step can wrap the modulus. The sieve asserts the upper bucket never exceeds 128.

For each subblock initialize 238 gaps before the first required test. Conditional on the right phase, all histories are parameterized by independent *choices*, not probabilities: at each earlier date choose a legal predecessor by its ordinal, clamped to the last available choice. This encodes exactly all viable histories. The right-edge absolute-difference gates are functions of these selectors. Store reduced multiway decision diagrams with descending date order, comparing full node keys. When applying a gate to two operands, a shared date must take the **same** branch, not two independent choices. Injecting a new date simply joins the per-predecessor columns. Binary tails are constant by XOR parity, and a reduced nonconstant node therefore witnesses a value above 1. Identical functions across restarts may share a cache: no earlier cone values are carried across restarts, and all functions use absolute date variables. Clearing tables changes only storage. Hence an accepted local block suffices for all global candidates.

Versions:
- A: exact C++ from the [reverse selector note](https://github.com/eliottcassidy2000/each-problem/commit/27ca47e282238311b015e5f88ee2af91428fd62c).
- B: A replacing K=23 by K=24 and 5600000 by 11200000.
- C: below, adding the physical left boundary and sharing interned nodes until the next table reset.
- D: C replacing K=24 by K=25 and 11200000 by 22000000.

~~~
version  argument start  argument end   certified exclusive end      termination
C             238          5242880          4554990                  node limit 4567887
D         4554990          5242880          5242880                  PASS
C         5242880          7864320          7864320                  PASS
C         7864320         10000000         10000000                  PASS
          10000000        11534336         11534336                  earlier two notes
A         11534336        16777216         12828672                  node limit 12839799
B         12828672        16777216         13713408                  timeout
B         13713408        14761984         14712832                  timeout
B         14712832        14761984         14761984                  PASS
B         14761984        15810560         15810560                  PASS
B         15810560        16777216         16777216                  PASS
~~~

Each progress record is emitted **after** testing through its exclusive boundary. On exit 3 (node cap) or 124 (time cap) only completed records count; following runs begin at or before the first uncertified test. For replay one may stop the process once the listed checkpoint appears. Last completed records in the order above, skipping the two earlier notes. PASS fields after the two arguments: max nonbinary depth including warmup, first right index of that depth, peak table size, interned nodes, predecessor visits, cache misses.

~~~
4554990 max 200 at 1320051 peak 3978055 nodes 185657032 edges 7707110 misses 358011388
PASS 4554990 5242880 218 5187968 12348497 60930777 1263503 115484469
PASS 5242880 7864320 203 6958045 3576883 233626307 4920694 453626677
PASS 7864320 10000000 215 8854203 5927396 236821670 4120450 460960921
12828672 max 237 at 11911924 peak 4852030 nodes 205111752 edges 2556972 misses 399476102
13713408 max 205 at 12910129 peak 7237639 nodes 166367230 edges 1772366 misses 328638794
14712832 max 228 at 13798993 peak 11123096 nodes 201548510 edges 2009717 misses 395225178
PASS 14712832 14761984 172 14724895 1905930 11884159 99603 23131428
PASS 14761984 15810560 217 15083389 10778220 221171604 2125621 432834993
PASS 15810560 16777216 228 15952831 6280691 193629170 1963419 379198494
~~~

The sharp 237 at 11,911,924 in a relaxed scan need not be a second globally realized example. The independent check below uses the **true** tape at 10,655,497. It also checks the early initial half-gap diagonals directly. Since binary rows stay binary, twice the off-wall entries then remain 0 or 2 and the leading prime-2 difference stays 1 throughout the finite triangle. This is not an infinite Gilbreath proof.

### Version C

~~~cpp
#include<bits/stdc++.h>
using namespace std;
using B=unsigned char;
const int N=1<<24,D=238;
vector<int>pr;
vector<B>lo(N),hi(N);
void init(){
 int t=310248343; vector<bool> c(t/2+1);
 for(int i=3;i*i<=t;i+=2)if(!c[i/2])for(int j=i*i;j<=t;j+=2*i)c[j/2]=1;
 for(int i=3;i<=t;i+=2)if(!c[i/2])pr.push_back(i);
 assert(pr.size()==N+1);
 for(int i=0;i<N;i++){
 int a=(pr[i+1]-pr[i])/2,t=1;while(t<a)t*=2;assert(t<=128);
 int b=t/2+1; b+=((a^b)&1);lo[i]=b;hi[i]=t-((a^t)&1);
 }
}

const int G=451605;
B unit[G];int seen[G];
long long total=0,edges=0;int maxk=0,at=0;size_t peak=0;

struct Node{int t=0,l=0,w=0;};
vector<Node> nd;
vector<int> ch;
const int K=24,M=(1<<K)-1;
int htab[M+1];
struct Entry {int a,b,v;};
Entry cache[M+1];
long long misses=0,totnode=0;
int node(int t,int n,const int*u){
 while(n>1&&u[n-1]==u[n-2])n--;
 if(n==1)return u[0];
 unsigned h=t;
 for(int i=0;i<n;i++)h=(h*1000003u)^u[i];
 h^=h>>16;h*=0x9e3779b9u;h=(h^(h>>11))&M;
 int id;
 while((id=htab[h])){
  auto p=nd[id];
  if(p.t==t&&p.l==n&&!memcmp(u,&ch[p.w],4*n))return id;
  h=(h+1)&M;
 }
 if(nd.size()>11200000){cerr<<"node limit "<<t<<endl;exit(3);}
 id=nd.size();htab[h]=id;nd.push_back({t,n,int(ch.size())});ch.insert(ch.end(),u,u+n);totnode++;return id;
}
int op(int x,int y){
 if(x>y)swap(x,y);
 if(x==0)return y;
 if(x==y)return 0;
 if(y<256)return y-x;
 unsigned h=x*2654435761u+y*16777619u;auto &e=cache[(h^(h>>15))&M];
 if(e.a==x &&e.b==y)return e.v;
 misses++;Node a=nd[x],b=nd[y];int t=max(a.t,b.t);
 int l=a.t==t?a.l:0,r=b.t==t?b.l:0,n=max(l,r),u[65];assert(n<=65);
 for(int i=0;i<n;i++){
  int f=l?ch[a.w+min(i,l-1)]:x,g=r?ch[b.w+min(i,r-1)]:y;
  u[i]=op(f,g);
 }
 int z=node(t,n,u);e={x,y,z};return z;
}
int main(int argc,char**argv){
 init();
 for(int i=0;i<G;i++)unit[i]=gcd(i,G)==1;
 int base=atoi(argv[1]),end=atoi(argv[2]);
 assert(base>=D&&end<=N);
 for(int R=base;R<end;){
 fill(seen,seen+G,0);int E=min(R+262144,end),L=max(0,R-238-500),J=min(E+500,N);
 vector<vector<int>> A(J-L+1);
 if(L==0)A[0].push_back(3);else for(int x=0;x<G;x++)if(unit[x])A[0].push_back(x);
 for(int i=L;i<J;i++){
 auto &w=A[i+1-L];
 for(int x:A[i-L])for(int g=lo[i];g<=hi[i];g+=2){
 int y=x+2*g;if(y>=G)y-=G;
 if((unit[y]||(i<11&&(y==5||y==7||y==11||y==17||y==23)))&&seen[y]!=i+1){w.push_back(y);seen[y]=i+1;}
 }
 sort(w.begin(),w.end());assert(!w.empty());
 }
 for(int i=J-1;i>=R-D;i--){
 auto &w=A[i-L],&a=A[i+1-L];
 w.erase(remove_if(w.begin(),w.end(),[&](int x){for(int g=lo[i];g<=hi[i];g+=2)if(binary_search(a.begin(),a.end(),(x+2*g)%G))return false;return true;}),w.end());
 assert(binary_search(w.begin(),w.end(),pr[i]%G));
 }

 using Col=array<int,D+1>; using Rec=pair<Col,int>;
 for(int W=R;W<E;W+=2048){
  int start=W-D;if(W==R||nd.size()>=1800000){nd.clear();nd.resize(256);ch.clear();
  memset(htab,0,sizeof(htab));memset(cache,0,sizeof(cache));}
  vector<Rec>P(A[start-L].size());for(auto &v:P)v.second=-1;
  B par[D+1]={},nx[D+1]={};
  for(int i=start;i<min(E,W+2048);i++){
   int l=min(i-start,D);
   nx[0]=lo[i]&1;for(int j=0;j<l;j++)nx[j+1]=nx[j]^par[j];
   auto &a=A[i-L],&b=A[i+1-L];vector<Rec>Q(b.size());
   for(int r=0;r<int(b.size());r++){
    int y=b[r],k=0,ma=-1;Col vv[65];int h[65];
    for(int g=lo[i];g<=hi[i];g+=2){
     int x=(y+G-2*g)%G;auto it=lower_bound(a.begin(),a.end(),x);
     if(it==a.end()||*it!=x)continue;
     auto &[col,high]=P[it-a.begin()];int z=g;vv[k][0]=z;h[k]=g>1?0:-1;
     for(int j=0;j<l;j++){
      if(j>high&&z<2)break;
      z=op(z,j>high?par[j]:col[j]);vv[k][j+1]=z;
      if(z>1)h[k]=j+1;
     }
     ma=max(ma,h[k]);k++;edges++;
    }
    assert(k>0);
    if(ma>D-1){cerr<<"ALERT "<<i<<endl;return 2;}
    if(ma>maxk){maxk=ma;at=i;}
    auto &[col,high]=Q[r];high=ma;
    for(int j=0;j<=ma;j++){
     int u[65];for(int m=0;m<k;m++)u[m]=j<=h[m]?vv[m][j]:nx[j];
     col[j]=node(i,k,u);
    }
   }
   P.swap(Q);memcpy(par,nx,l+1);
  }
  peak=max(peak,nd.size());
  if(((W-R+2048)%16384==0)||W+2048>=E)cerr<<min(E,W+2048)<<" max "<<maxk<<" at "<<at<<" peak "<<peak<<" nodes "<<totnode<<" edges "<<edges<<" misses "<<misses<<endl;
 }
 R=E;
 }
 cerr<<"PASS "<<base<<" "<<end<<" "<<maxk<<" "<<at<<" "<<peak<<" "<<totnode<<" "<<edges<<" "<<misses<<endl;
}

~~~

### Independent early diagonal, true lower bound and three pinned splices

~~~cpp
#include<bits/stdc++.h>
using namespace std;
using B=unsigned char;
const int N=1<<24,D=238;
vector<int>pr;
vector<B>lo(N),hi(N);
void init(){
 int t=310248343; vector<bool> c(t/2+1);
 for(int i=3;i*i<=t;i+=2)if(!c[i/2])for(int j=i*i;j<=t;j+=2*i)c[j/2]=1;
 for(int i=3;i<=t;i+=2)if(!c[i/2])pr.push_back(i);
 assert(pr.size()==N+1);
 for(int i=0;i<N;i++){
 int a=(pr[i+1]-pr[i])/2,t=1;while(t<a)t*=2;assert(t<=128);
 int b=t/2+1; b+=((a^b)&1);lo[i]=b;hi[i]=t-((a^t)&1);
 }
}


int apex(vector<int> a){
 for(int k=a.size()-1;k>0;k--)for(int i=0;i<k;i++)a[i]=abs(a[i]-a[i+1]);return a[0];
}
int main(){
 init();
 vector<int> col;
 for(int j=0;j<238;j++){col.push_back((pr[j+1]-pr[j])/2);assert(apex(col)<=1);}
 vector<int> b;
 for(int i=10655258;i<=10655496;i++)b.push_back((pr[i+1]-pr[i])/2);
 cout<<apex(b)<<endl;assert(b[201]==8&&b[202]==124);
 assert(pr[10655460]-4==191912779 && 191912779==17*2591*4357);
 b[201]=6;b[202]=126;
 assert(apex(b)==2);
 vector<int> c;
 for(int i=10655497-237;i<=10655497;i++)c.push_back((pr[i+1]-pr[i])/2);
 assert(apex(c)==2||apex(c)==3);cout<<"true sharp "<<apex(c)<<endl;
 for(vector<int> tail:vector<vector<int>>{{18,5,19,8,4,3,3,5,123,12,10,2,3,9,34,9,11,9,13},{20,7,17,6,4,3,3,5,123,10,12,2,3,9,34,9,11,9,13}}){
 vector<int>a;int start=11660551;assert(pr[start]==211132081);
 for(int i=start;i<start+239;i++)a.push_back((pr[i+1]-pr[i])/2);
 assert(apex(a)==0);copy(tail.begin(),tail.end(),a.begin()+220);
 int x=pr[start];set<int> bad;
 for(int j=0;j<239;j++){
 int i=start+j;assert(lo[i]<=a[j] && a[j]<=hi[i] && (a[j]-lo[i])%2==0);
 x+=2*a[j];for(int p:{3,5,7,11,13,17,19,23,29,31})if(x%p==0)bad.insert(p);
 }
 assert(x==pr[start+239]);assert(apex(a)==2);for(int p:bad)cout<<p<<" ";cout<<endl;
 }
}
~~~

Output with all assertions enabled:

~~~
0
true sharp 2
11 29 31
23 31
~~~
