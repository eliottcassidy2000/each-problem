# Eleven highs in every window, twelve on the near-minimum strip

Continuation of the [ten-high certificate](https://github.com/eliottcassidy2000/each-problem/commit/68c17555ad45511260860bbf812bc3dc03f6a573) and [joint phase dual](https://github.com/eliottcassidy2000/each-problem/commit/065fac405f84d893c4ecf5d6bfe70580faa3b42c). The first 012 equal-clock Farey candidate h=72057431991, K=114208327604, M=2^71 now necessarily satisfies **μ < 1.193812 M**. The candidate is not excluded.

Use the exact same monotone phase observer, cap numerator 1206729/1000000 and length 48. Global d=10, split at depth 8 via the uint64 SplitMix hash of the actual canonical odd residue r XOR (P_i times 0x9e3779b97f4a7c15), reduced mod 8. All feasible prefixes reach this depth before becoming singleton: the modulus there is at most 2^14, while the physical starter interval width is at least .206729 M. Every actual tested seed belongs to one shard; node visits share early ancestors. The strip uses the phase-zero state filter and exact interval [M,ceil(1.0115·1.206729 M)] as in the previous certificate. Commands: `./shard8 10 1206729 48 j 8` for j=0..7; `./strip 11 1206729 48`.

Exact outputs (global shards in order, then strip):
```json
{"L":48,"d":10,"nodes":3846947436,"pruned":214360727,"tested":688389034,"nonunit":229469111,"descended":458919923,"maxBlocks":28,"fallback":0,"unresolved":0,"shard":0}
{"L":48,"d":10,"nodes":2890912602,"pruned":144400649,"tested":505755736,"nonunit":168588026,"descended":337167710,"maxBlocks":28,"fallback":0,"unresolved":0,"shard":1}
{"L":48,"d":10,"nodes":3868408213,"pruned":219128395,"tested":708518773,"nonunit":236172252,"descended":472346521,"maxBlocks":31,"fallback":0,"unresolved":0,"shard":2}
{"L":48,"d":10,"nodes":3667721820,"pruned":156568214,"tested":679962323,"nonunit":226667427,"descended":453294896,"maxBlocks":27,"fallback":0,"unresolved":0,"shard":3}
{"L":48,"d":10,"nodes":3235509710,"pruned":166499228,"tested":570712029,"nonunit":190229424,"descended":380482605,"maxBlocks":29,"fallback":0,"unresolved":0,"shard":4}
{"L":48,"d":10,"nodes":1745954023,"pruned":77688347,"tested":301895384,"nonunit":100630132,"descended":201265252,"maxBlocks":29,"fallback":0,"unresolved":0,"shard":5}
{"L":48,"d":10,"nodes":3288636980,"pruned":163042400,"tested":584666835,"nonunit":194896407,"descended":389770428,"maxBlocks":31,"fallback":0,"unresolved":0,"shard":6}
{"L":48,"d":10,"nodes":4353975995,"pruned":199497442,"tested":798119615,"nonunit":266042873,"descended":532076742,"maxBlocks":27,"fallback":0,"unresolved":0,"shard":7}
{"L":48,"d":11,"nodes":2488977009,"pruned":116602832,"tested":458504783,"nonunit":152829748,"descended":305675035,"maxBlocks":29,"fallback":0,"unresolved":0,"shard":"strip"}
```
Global: 26,898,066,779 node visits; 4,838,019,729 distinct tested seeds, 1,612,695,652 nonunits and **3,225,324,077 unit seeds all descend**, max 31 blocks. Strip: 458,504,783 tests; **305,675,035 units all descend**, max 29 blocks. Every fallback and unresolved counter is zero. The same low-start-to-every-window gap argument from the prior certificate gives H≥11/48; the near-minimum strip quota is 12. This is a sparse physical prefix certificate, not verification of all heights up to the cap.

The exact dual operates at H_eff=(11+.0164)/48=0.229508333333… and λ=(25·2^H_eff/768)^(1/3). Its range is within [1/3,.35]. The compensated near-minimum charge is identical to the prior proof. Using the first 16 nonnegative Taylor terms at H_eff·.693147180559 gives 25·2^H_eff/768 > (.3366840637)^3. Thus loss > (3·.3366840637−23/24)/.693147180560−2·10^-8. Combining .72135 as the unpenalized upper mean with .54174 μ/M as the required lower mean gives μ/M<1.193812. Neither the symbolic relaxed tape nor this finite local bank excludes existence. 

### Reproducible source: global
```cpp
#include <bits/stdc++.h>
using namespace std;using U=__uint128_t;using W=uint64_t;
const W K=114208327604ULL,H=72057431991ULL;const U M=U(1)<<71,Scale=1000000000000000ULL;
int L=48,d=7,capN=1244843,capD=1000000,shard=0,shards=1;
struct ST{int P,lo,hi,base;vector<int> marks;vector<pair<int,int>> next;};
vector<vector<ST>> layers;vector<W> cuts;vector<int> qi,ci;vector<U> loBound,hiBound,pow3;vector<vector<int>> inv;vector<U> mult(65536),offset_(65536);
W nodes=0,pruned=0,tested=0,nonunit=0,descended=0,unresolved=0,maxBlocks=0,fallback=0;
string out(U x){if(!x)return "0";string s;while(x){s+=char('0'+x%10);x/=10;}reverse(s.begin(),s.end());return s;}
U p2(U f,bool up){U q=f*(up?693147180560ULL:693147180559ULL)/1000000000000ULL+(up?1:0),term=Scale,sum=Scale;for(int j=1;j<=20;j++){U den=Scale*j;term=(term*q+(up?den-1:0))/den;sum+=term;}return sum+(up?2:0);}
void compileObs(){
 vector<W> raw(L);qi.resize(L);ci.resize(L);
 for(int i=0;i<L;i++){U z=U(K)*i;raw[i]=(H-z%H)%H;qi[i]=int(z/H);}
 cuts=raw;sort(cuts.begin(),cuts.end());cuts.push_back(H);
 for(int i=0;i<L;i++)ci[i]=lower_bound(cuts.begin(),cuts.end(),raw[i])-cuts.begin();
 layers.resize(L);layers[0].push_back({0,0,L,0,{},{}});
 W edges=0,total=1;
 for(int i=0;i<L-1;i++){
 map<vector<int>,int> tab;
 for(auto &s:layers[i])for(int k=1;k<=min(d+2,qi[i+1]+1-s.P);k++){
 int pp=s.P+k,l=s.lo,u=s.hi,b=s.base;auto ms=s.marks;
 if(pp==qi[i+1]+1)l=max(l,ci[i+1]);else if(pp<qi[i+1])b++;else{int c=ci[i+1];if(c<=l)b++;else if(c<u)ms.insert(lower_bound(ms.begin(),ms.end(),c),c);}
 if(l>s.lo){int j=upper_bound(ms.begin(),ms.end(),l)-ms.begin();b+=j;ms.erase(ms.begin(),ms.begin()+j);}
 if(b>d||l>=u)continue;if((int)ms.size()>d-b){u=min(u,ms[d-b]);ms.resize(d-b);}if(l>=u)continue;
 vector<int> key={pp,l,u,b};key.insert(key.end(),ms.begin(),ms.end());int id;
 auto it=tab.find(key);if(it!=tab.end())id=it->second;else{id=layers[i+1].size();tab.emplace(key,id);layers[i+1].push_back({pp,l,u,b,ms,{}});}
 s.next.push_back({k,id});edges++;
 }total+=layers[i+1].size();
 }
 cerr<<"symbolic states="<<total<<" edges="<<edges<<" final="<<layers.back().size()<<"\n";
 loBound.resize(L+1);hiBound.resize(L+1);
 for(int j=0;j<=L;j++){U f=U(cuts[j])*Scale/H;U lf=f>1000000?f-1000000:0,uf=min(Scale,f+1000001);
 loBound[j]=M*p2(lf,false)/Scale;
 U upper=(M*p2(uf,true)+Scale-1)/Scale;
 hiBound[j]=(upper*capN+capD-1)/capD;
 }
 pow3.resize(L);pow3[0]=1;for(int i=1;i<L;i++)pow3[i]=3*pow3[i-1];
 inv.resize(L-1,vector<int>(d+3));
 for(int i=0;i<L-1;i++)for(int k=1;k<=d+2;k++){int m=1<<k,v=(3*pow3[i])&(m-1);for(int x=1;x<m;x+=2)if((x*v&(m-1))==1){inv[i][k]=x;break;}}
 for(int r=0;r<65536;r++){W x=r,a=1;for(int j=0;j<16;j++){if(x&1){x=(3*x+1)/2;a*=3;}else x/=2;}mult[r]=a;offset_[r]=U(x)*65536-U(a)*r;}
}
void actual(U seed,U y){
 tested++;if(seed%3==0){nonunit++;return;}
 W j=0;while(y>=M&&j<1024){int a=int(y&65535);
 if(y>(~U(0)-offset_[a])/mult[a]){
 fallback++;unresolved++;cerr<<"OVERFLOW "<<out(seed)<<"\n";return;
 }
 y=(mult[a]*y+offset_[a])>>16;j++;}
 if(y<M){descended++;maxBlocks=max(maxBlocks,j);}else{unresolved++;cerr<<"UNRESOLVED "<<out(seed)<<"\n";}
}
void dfs(int i,int id,U r,U E,U x){
 ++nodes;if(nodes%50000000ULL==0)cerr<<"progress nodes="<<nodes<<" tested="<<tested<<" descended="<<descended<<" unresolved="<<unresolved<<"\n";
 auto &s=layers[i][id];if(i==8){W key=W(r)^(W(s.P)*0x9e3779b97f4a7c15ULL);key=(key^(key>>30))*0xbf58476d1ce4e5b9ULL;key=(key^(key>>27))*0x94d049bb133111ebULL;key^=key>>31;if(key%shards!=shard)return;}U mod=2*E,Lb=loBound[s.lo],Hb=hiBound[s.hi],seed=r>=Lb?r:r+((Lb-r+mod-1)&~(mod-1));
 if(seed>Hb){pruned++;return;}
 if(i==L-1||seed+mod>Hb){for(U v=seed;v<=Hb;v+=mod)actual(v,x+2*pow3[i]*((v-r)/mod));return;}
 U T=(3*x+1)/2;
 for(auto [k,next]:s.next){U bb=U(1)<<k,need=((bb>>1)-T)&(bb-1),sh=(need*inv[i][k])&(bb-1);
 dfs(i+1,next,r+mod*sh,E*bb,(3*(x+2*pow3[i]*sh)+1)>>k);}
}
int main(int argc,char**argv){if(argc>1)d=atoi(argv[1]);if(argc>2)capN=atoi(argv[2]);if(argc>3)L=atoi(argv[3]);if(argc>4)shard=atoi(argv[4]);if(argc>5)shards=atoi(argv[5]);compileObs();dfs(0,0,1,1,1);
 cout<<"{\"L\":"<<L<<",\"d\":"<<d<<",\"nodes\":"<<nodes<<",\"pruned\":"<<pruned<<",\"tested\":"<<tested<<",\"nonunit\":"<<nonunit<<",\"descended\":"<<descended<<",\"maxBlocks\":"<<maxBlocks<<",\"fallback\":"<<fallback<<",\"unresolved\":"<<unresolved<<"}\n";
}
```

### Reproducible source: strip
```cpp
#include <bits/stdc++.h>
using namespace std;using U=__uint128_t;using W=uint64_t;
const W K=114208327604ULL,H=72057431991ULL;const U M=U(1)<<71,Scale=1000000000000000ULL;
int L=48,d=7,capN=1244843,capD=1000000;
struct ST{int P,lo,hi,base;vector<int> marks;vector<pair<int,int>> next;};
vector<vector<ST>> layers;vector<W> cuts;vector<int> qi,ci;vector<U> loBound,hiBound,pow3;vector<vector<int>> inv;vector<U> mult(65536),offset_(65536);
W nodes=0,pruned=0,tested=0,nonunit=0,descended=0,unresolved=0,maxBlocks=0,fallback=0;
string out(U x){if(!x)return "0";string s;while(x){s+=char('0'+x%10);x/=10;}reverse(s.begin(),s.end());return s;}
U p2(U f,bool up){U q=f*(up?693147180560ULL:693147180559ULL)/1000000000000ULL+(up?1:0),term=Scale,sum=Scale;for(int j=1;j<=20;j++){U den=Scale*j;term=(term*q+(up?den-1:0))/den;sum+=term;}return sum+(up?2:0);}
void compileObs(){
 vector<W> raw(L);qi.resize(L);ci.resize(L);
 for(int i=0;i<L;i++){U z=U(K)*i;raw[i]=(H-z%H)%H;qi[i]=int(z/H);}
 cuts=raw;sort(cuts.begin(),cuts.end());cuts.push_back(H);
 for(int i=0;i<L;i++)ci[i]=lower_bound(cuts.begin(),cuts.end(),raw[i])-cuts.begin();
 layers.resize(L);layers[0].push_back({0,0,L,0,{},{}});
 W edges=0,total=1;
 for(int i=0;i<L-1;i++){
 map<vector<int>,int> tab;
 for(auto &s:layers[i])for(int k=1;k<=min(d+2,qi[i+1]+1-s.P);k++){
 int pp=s.P+k,l=s.lo,u=s.hi,b=s.base;auto ms=s.marks;
 if(pp==qi[i+1]+1)l=max(l,ci[i+1]);else if(pp<qi[i+1])b++;else{int c=ci[i+1];if(c<=l)b++;else if(c<u)ms.insert(lower_bound(ms.begin(),ms.end(),c),c);}
 if(l>s.lo){int j=upper_bound(ms.begin(),ms.end(),l)-ms.begin();b+=j;ms.erase(ms.begin(),ms.begin()+j);}
 if(b>d||l>=u)continue;if((int)ms.size()>d-b){u=min(u,ms[d-b]);ms.resize(d-b);}if(l>=u)continue;
 vector<int> key={pp,l,u,b};key.insert(key.end(),ms.begin(),ms.end());int id;
 auto it=tab.find(key);if(it!=tab.end())id=it->second;else{id=layers[i+1].size();tab.emplace(key,id);layers[i+1].push_back({pp,l,u,b,ms,{}});}
 s.next.push_back({k,id});edges++;
 }total+=layers[i+1].size();
 }
 cerr<<"symbolic states="<<total<<" edges="<<edges<<" final="<<layers.back().size()<<"\n";
 loBound.resize(L+1);hiBound.resize(L+1);
 for(int j=0;j<=L;j++){U f=U(cuts[j])*Scale/H;U lf=f>1000000?f-1000000:0,uf=min(Scale,f+1000001);
 loBound[j]=M*p2(lf,false)/Scale;
 U upper=(M*p2(uf,true)+Scale-1)/Scale;
 hiBound[j]=(upper*capN+capD-1)/capD;
 }
 pow3.resize(L);pow3[0]=1;for(int i=1;i<L;i++)pow3[i]=3*pow3[i-1];
 inv.resize(L-1,vector<int>(d+3));
 for(int i=0;i<L-1;i++)for(int k=1;k<=d+2;k++){int m=1<<k,v=(3*pow3[i])&(m-1);for(int x=1;x<m;x+=2)if((x*v&(m-1))==1){inv[i][k]=x;break;}}
 for(int r=0;r<65536;r++){W x=r,a=1;for(int j=0;j<16;j++){if(x&1){x=(3*x+1)/2;a*=3;}else x/=2;}mult[r]=a;offset_[r]=U(x)*65536-U(a)*r;}
}
void actual(U seed,U y){
 tested++;if(seed%3==0){nonunit++;return;}
 W j=0;while(y>=M&&j<1024){int a=int(y&65535);
 if(y>(~U(0)-offset_[a])/mult[a]){
 fallback++;unresolved++;cerr<<"OVERFLOW "<<out(seed)<<"\n";return;
 }
 y=(mult[a]*y+offset_[a])>>16;j++;}
 if(y<M){descended++;maxBlocks=max(maxBlocks,j);}else{unresolved++;cerr<<"UNRESOLVED "<<out(seed)<<"\n";}
}
void dfs(int i,int id,U r,U E,U x){
 ++nodes;if(nodes%50000000ULL==0)cerr<<"progress nodes="<<nodes<<" tested="<<tested<<" descended="<<descended<<" unresolved="<<unresolved<<"\n";
 auto &s=layers[i][id];U mod=2*E,Lb=M,Hb=(M*capN*10115+U(capD)*10000-1)/(U(capD)*10000),seed=r>=Lb?r:r+((Lb-r+mod-1)&~(mod-1));
 if(seed>Hb){pruned++;return;}
 if(i==L-1||seed+mod>Hb){for(U v=seed;v<=Hb;v+=mod)actual(v,x+2*pow3[i]*((v-r)/mod));return;}
 U T=(3*x+1)/2;
 for(auto [k,next]:s.next){if(layers[i+1][next].lo!=0)continue;U bb=U(1)<<k,need=((bb>>1)-T)&(bb-1),sh=(need*inv[i][k])&(bb-1);
 dfs(i+1,next,r+mod*sh,E*bb,(3*(x+2*pow3[i]*sh)+1)>>k);}
}
int main(int argc,char**argv){if(argc>1)d=atoi(argv[1]);if(argc>2)capN=atoi(argv[2]);if(argc>3)L=atoi(argv[3]);compileObs();dfs(0,0,1,1,1);
 cout<<"{\"L\":"<<L<<",\"d\":"<<d<<",\"nodes\":"<<nodes<<",\"pruned\":"<<pruned<<",\"tested\":"<<tested<<",\"nonunit\":"<<nonunit<<",\"descended\":"<<descended<<",\"maxBlocks\":"<<maxBlocks<<",\"fallback\":"<<fallback<<",\"unresolved\":"<<unresolved<<"}\n";
}
```
