# All three surviving guard pairs: 801 exact pinned cones around the first splice

Follow-up to [the five-splice guard sieve](https://github.com/eliottcassidy2000/each-problem/blob/2700c7a49129558a9bad6feb2e27c03f59ac864a/gilbreath/fifth-splice-forces-53-in-every-possible-pair.md), the [fifth pinned patch closure](https://github.com/eliottcassidy2000/each-problem/commit/8731917ee88e1859fece8cb92a3f7d13bb69d036), and [Lagrange's 17,53 free-entry long-block certificate](https://github.com/eliottcassidy2000/each-problem/commit/71c5dde189efee4d9aeb9658d580caf5227cc6e9). Here we handle the two other remaining candidate pairs near the first splice, with pinned true endpoints.

**Finite theorem.** On the first 2^24 consecutive odd-prime half-gap tape starting at 3, fix any right gap index in

    [10655097,10655898) (801 consecutive right indices).

Pin the true prime endpoints of its 239-gap depth-238 cone. Preserve the parity and dyadic ceiling of every gap. For base guards 3,5,7 and any of {17,53}, {2591,53}, {4357,53}, every admissible completion has binary apex at row238. In fact every cone has deterministic apex parity equal to that of the actual prime tape.

**Physical guard coincidence.** Under the base guards plus 53 alone, the entire union of viable physical endpoint labels divisible by 2591 or 4357 in these cones is the SINGLE label

    191912779 = 17 * 2591 * 4357.

Exactly 238 cones admit that label on at least one complete pinned path; the other cones do not. Therefore the path bank guarded by either large prime coincides with the joint bank, and the 17-guarded bank is a subset of it. This is a statement about literal physical endpoints, not merely equality of path counts. This is why this first-splice neighborhood cannot separate the three surviving candidates.

## Proof and exact computations

For each cone use a forward stage set of physical prime-candidate labels, filtered by all guards. The only possible edges add twice a gap in the observed finite menu. Keep only endpoints at or below the true terminal label; trim backward from that exact label. Every surviving label lies on some complete pinned path and every such path survives. Running this under {3,5,7,53} and inspecting all surviving labels divisible by either large prime yields the single label above. The forward/backward check can also independently compare the large-prime banks, as in the code.

For the joint bank adapt the [exact suffix language implementation](https://github.com/eliottcassidy2000/each-problem/commit/dff216540f9d9473ed107869e63025f5cba735f2) from residue phases to the **physical** endpoint sets of this pinned cone. The right-column trie at a label represents all columns possible along paths arriving there. Append g using the recursive rule z' = |z-old_value|. Join complete successor languages at equal physical labels; no coordinatewise relaxation is used. Since initial parities of every gap are fixed, a suffix all of whose entries are binary is uniquely determined by its parity vector. Thus sentinel0 is exact, not an approximation. Start with a zero initial column; imaginary entries cannot affect the depth238 coordinate after 239 physical gaps. Check the final coordinate only at the actual target right site.

The exact replay reports

    PASS 10655097 10655898 count 801 max 237 at 10655497 peak 16051 total 214012159 visits 198118823

Here max is the largest nonbinary depth at any final tested right site. Peak is the largest live output node count, total counts output nodes summed over all stages and cones, visits records emit computations. The highest-depth cone starts 191909093 and ends 191913703. All 801 tests completed.

The separate physical-label replay reports:

    DIFFERENCES 0 0 238
    191912779

The first two counters count cones where one large extra guard separately permits a complete path violating the other; both are zero. The third counts cones where 53 alone permits a complete path containing a label barred by either large prime, and the following line lists all such labels.

## Replay A: exact pinned trie

Compile C++17 with assertions, e.g. g++ -O3 -march=native. Run with arguments `10655097 0 10655898`. The larger hash capacity is a capacity-only change from the original suffix program. The code retains only the actual true endpoint sets per cone.

```cpp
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

const int G=76755;
B unit[G];int seen[G];
long long total=0,edges=0;int maxk=0,at=0;size_t peak=0;


// -1 no words; 0 single binary suffix at current depth.
// Positive nodes are lists of different labels in increasing order.
struct Node{int d,a,c,s;};
struct Cache{int a,b,c,i;};
const int M=(1<<25)-1;
vector<Node> oldc,out;
int ht[M+1];Cache mg[M+1],tr[M+1];vector<int> touched;
B par[D+1],nx[D+1];
int date59;bool bad;long long visits=0;int high;
unsigned hash2(int a,int b){
 unsigned h=a*2654435761u+b*16777619u; h^=h>>15;h*=0xbf58476du;return h^(h>>16);
}
int node(int d,int a,int c,int s){
 if(a<=1&&c==0&&s<0)return 0;
 assert((a&1)==nx[d]);
 unsigned h=hash2(d*256+a,hash2(c,s)&0x7fffffff)&M;
 while(int u=ht[h]){
  auto z=out[u]; if(z.d==d&&z.a==a&&z.c==c&&z.s==s)return u;
  h=(h+1)&M;
 }
 if(out.size()>=21800000){cerr<<"limit "<<date59<<" depth "<<d<<endl;exit(3);}
 int u=out.size();out.push_back({d,a,c,s});ht[h]=u;touched.push_back(h);return u;
}
int join(int d,int x,int y){
 if(x>y)swap(x,y);
 if(x<0||x==y)return y;
 auto &e=mg[hash2(x,y)&M];if(e.i==date59&&e.a==x&&e.b==y)return e.c;
 Node a=x?out[x]:Node{d,nx[d],0,-1},b=out[y];assert(a.d==d&&b.d==d);
 int u;
 if(a.a<b.a)u=node(d,a.a,a.c,join(d,a.s,y));
 else if(a.a>b.a)u=node(d,b.a,b.c,join(d,x,b.s));
 else u=node(d,a.a,join(d+1,a.c,b.c),join(d,a.s,b.s));
 e={x,y,u,date59};return u;
}
int emit(int d,int x,int z){
 if(!x && z<=1)return 0;
 if(z>1)high=max(high,d);
 if(d==D){if(z>1&&date59>=0)bad=true;return 0;}
 auto&e=tr[hash2(x,z)&M];
 if(x&&e.i==date59&&e.a==x&&e.b==z)return e.c;
 visits++;int u=-1;
 for(int v=x;v!=-1;){
  Node a=v?oldc[v]:Node{d,par[d],0,-1};
  assert(a.d==d);
  int w=emit(d+1,a.c,abs(z-a.a));u=join(d+1,u,w);
  v=a.s;
 }
 int h=node(d,z,u,-1);
 if(x)e={x,z,h,date59};
 return h;
}

int main(int argc,char**argv){
 init(); vector<int> guards={3,5,7,53,2591,4357};
 if(argc>2&&atoi(argv[2])==17)guards.push_back(17);
 int first=atoi(argv[1]),last=first+1;if(argc>3)last=atoi(argv[3]);int count=0,largest=0,at=-1;size_t bigpeak=0;long long sum=0,allvisits=0;for(int R=first;R<last;R++){peak=0;total=edges=visits=0;int L=R-D,J=R+1,start=pr[L],end=pr[J];   
 vector<vector<int>> A(J-L+1); A[0]={start};
 auto good=[&](int y){for(int p:guards)if(y%p==0)return false;return true;};
 for(int i=L;i<J;i++){auto &w=A[i+1-L]; for(int x:A[i-L])for(int g=lo[i];g<=hi[i];g+=2){int y=x+2*g;if(y<=end&&good(y))w.push_back(y);}sort(w.begin(),w.end());w.erase(unique(w.begin(),w.end()),w.end());}
 assert(binary_search(A.back().begin(),A.back().end(),end));A.back()={end};
 for(int i=J-1;i>=L;i--){auto &w=A[i-L],&a=A[i+1-L]; w.erase(remove_if(w.begin(),w.end(),[&](int x){for(int g=lo[i];g<=hi[i];g+=2)if(binary_search(a.begin(),a.end(),x+2*g))return false;return true;}),w.end());assert(binary_search(w.begin(),w.end(),pr[i]));}
 
 memset(par,0,sizeof(par)); vector<int> roots(A[0].size(),0);oldc={{}};out={{}};
 for(int i=L;i<J;i++){++date59;bad=false;high=0;nx[0]=lo[i]&1;for(int d=0;d<D;d++)nx[d+1]=par[d]^nx[d];auto&a=A[i-L],&b=A[i+1-L];vector<int>nr(b.size(),-1);
 for(int h:touched)ht[h]=0;touched.clear();out.resize(1);
 for(int r=0;r<a.size();r++)for(int g=lo[i];g<=hi[i];g+=2){int y=a[r]+2*g;auto it=lower_bound(b.begin(),b.end(),y);if(it==b.end()||*it!=y)continue;int z=it-b.begin();int u=emit(0,roots[r],g);nr[z]=join(0,nr[z],u);edges++;}
 assert(find(nr.begin(),nr.end(),-1)==nr.end());if(i==R&&bad){cerr<<"ALERT "<<R<<endl;return 2;}peak=max(peak,out.size());total+=out.size();roots.swap(nr);oldc.swap(out);memcpy(par,nx,D+1);
 }
 if(high>largest){largest=high;at=R;}bigpeak=max(bigpeak,peak);sum+=total;allvisits+=visits;count++;if(high>=237||count%100==0)cout<<"PROGRESS "<<R<<" "<<start<<" "<<end<<" high "<<high<<" max "<<largest<<" at "<<at<<" peak "<<bigpeak<<" total "<<sum<<" visits "<<allvisits<<endl;} cout<<"PASS "<<first<<" "<<last<<" count "<<count<<" max "<<largest<<" at "<<at<<" peak "<<bigpeak<<" total "<<sum<<" visits "<<allvisits<<endl;
}

```

## Replay B: literal physical-label coincidence

Compile and run separately. The output scratch file is only a site list; the printed counters and labels suffice.

```cpp
#include<bits/stdc++.h>
using namespace std;
int main(){const int N=1<<24,D=238,lim=310248343;vector<bool>C(lim/2+1);for(int i=3;i*i<=lim;i+=2)if(!C[i/2])for(int j=i*i;j<=lim;j+=2*i)C[j/2]=1;vector<int>P;for(int x=3;x<=lim;x+=2)if(!C[x/2])P.push_back(x);assert(P.size()==N+1);ofstream out("/tmp/guard_difference_sites.txt");int d1=0,d2=0,d17=0;set<int> badlabels;for(int R=10655097;R<10655898;R++){int L=R-D,E=R+1,start=P[L],end=P[E];auto check=[&](int single,vector<int>extra){vector<int>G={3,5,7,53,single};vector<vector<int>> A(D+2);vector<int>lo(D+1),hi(D+1);A[0]={start};for(int i=0;i<=D;i++){int x=(P[L+i+1]-P[L+i])/2,t=1;while(t<x)t*=2;int a=t/2+1;a+=(x^a)&1;t-=(x^t)&1;lo[i]=a;hi[i]=t;auto &B=A[i+1];for(int u:A[i])for(int g=a;g<=t;g+=2){int v=u+2*g;if(v>end)continue;bool ok=true;for(int p:G)if(v%p==0){ok=false;break;}if(ok)B.push_back(v);}sort(B.begin(),B.end());B.erase(unique(B.begin(),B.end()),B.end());}assert(binary_search(A.back().begin(),A.back().end(),end));A.back()={end};for(int i=D;i>=0;i--){auto &a=A[i],&b=A[i+1];a.erase(remove_if(a.begin(),a.end(),[&](int x){for(int g=lo[i];g<=hi[i];g+=2)if(binary_search(b.begin(),b.end(),x+2*g))return false;return true;}),a.end());}bool any=false;for(auto&a:A)for(int x:a)for(int p:extra)if(x%p==0){if(single==53)badlabels.insert(x);any=true;}return any;};if(check(2591,{4357})){d1++;out<<R<<" 2591\n";}if(check(4357,{2591})){d2++;out<<R<<" 4357\n";}if(check(53,{2591,4357}))d17++;}cout<<"DIFFERENCES "<<d1<<" "<<d2<<" "<<d17<<"\n";for(int x:badlabels)cout<<x<<" ";cout<<"\n";}

```

This closes a cluster of pinned cones for the two larger-prime pairs as well as the smallest candidate pair. The result is not a free-entry or free-terminal-phase certificate for these pairs, and says nothing about cones outside the marked bank or the infinite prime sequence. The actual prime labels, rather than a scalar count of allowed gap words, supply the coincidence.
