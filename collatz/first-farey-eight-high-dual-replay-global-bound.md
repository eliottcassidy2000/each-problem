# Eight highs in every 48-site low-start window: two exact physical replays

The [monotone phase-interval observer](https://github.com/eliottcassidy2000/each-problem/commit/cba4022c15255c1177807a9a604f0465431287a8) and [seven-high bank](https://github.com/eliottcassidy2000/each-problem/commit/07768cfecf2875a9c668a786f10b9eda5c9e5d2d) now yield the next actual integer certificate for the first 012 Farey candidate, h=72057431991, K=114208327604, M=2^71. **Every low-start 48-site window has at least eight high sites**. The cyclic gap lemma then forces global high fraction ≥1/6. Combining legal valuation pairs and the independently certified [near-minimum nine-high strip](https://github.com/eliottcassidy2000/each-problem/commit/92df240e8af9de8a69a2dd5766b94b5a23745c2d) gives the necessary bound **μ<1.232363 M**. This is a partial candidate obstruction, not exclusion or an all-seed verification range.

## Two separate exact replays
Compile the 93,221-state mechanical observer for L=48,d=7, with 190,843 edges. Each actual valuation prefix determines one odd seed residue mod 2E. Its available mechanical phase is one interval, and widening by 10^-9 covers the tiny rational-phase perturbation. A singleton class or completed tape is tested by actual physical descent from its exact affine endpoint. Multiples of three cannot be accelerated cyclic odd vertices. The observer merges common phase information, without merging distinct actual residue classes.

Use the 16-shortcut-step table of [the nine-high actual-minimum replay](https://github.com/eliottcassidy2000/each-problem/commit/c73cbb61a52a81d404f0e96fb942a1e6af8d7177). The exact map T^16(x)=(a x+c)/65536 uses the actual low16 bits, with a a power of 3. Every checkpoint below M certifies an odd vertex below M as well if the checkpoint is even. A missed intermediate crossing cannot falsely certify a seed. Maximal observed tail length is 24 blocks (384 shortcut steps) following a certified prefix. Both runs have zero unresolved or overflow encounter.

JavaScript BigInt replay, using earlier μ cap 1.245258M:
```json
{
  "L": 48,
  "d": 7,
  "stop": 1,
  "symbolicStates": 93221,
  "symbolicEdges": 190843,
  "nodes": 709510125,
  "pruned": 28135134,
  "tested": 99970291,
  "nonunit": 33324851,
  "descended": 66645440,
  "maxBlocks": 24,
  "hit": 2961,
  "unresolved": []
}
```
Independent native unsigned-128 replay, using tighter cap 1.244843M from [the compensated phase premium](https://github.com/eliottcassidy2000/each-problem/commit/ca215074649b477a821dc473e5274770ad05222a):
```json
{"L":48,"d":7,"nodes":709261115,"pruned":28079352,"tested":99987446,"nonunit":33330322,"descended":66657124,"maxBlocks":24,"fallback":0,"unresolved":0}
```
The native upper endpoint is rounded upward in two stages, versus the one-stage integer floor of the rational upper in JavaScript. Both contain every necessary seed class. The starter count can increase slightly under a tighter cap because a singleton is tested before later constraints are applied; this is not a monotonic census of full necessary tapes. No tested seed count is claimed for the entire height interval. The exact symbolic state counts agree. The two algorithmic replays agree on the conclusion.

Native exactness: total prefix valuation P_i≤floor(iK/h)+1≤76 for i≤47, and from z_i≤d the complementary lower bound P_i≥floor(iK/h)−d holds. Thus all canonical residue and endpoint lift quantities fit well within unsigned128 (3^47<2^75, multipliers for a single transition at most 2^9). A physical endpoint x_i from a permitted starter is bounded by 3^i·seed/2^P_i plus (3^i−1)/2, less than 2^83. Taylor bound fixed-point products are <2^123, and the native height-cap multiplication is performed only after dividing by its fixed-point scale. For actual shortcut tails the code guards multiplication against the unsigned128 maximum and would mark overflow unresolved; none occur. The shortcut table itself uses uint64 values with size <2^53 during its construction.

## Exact global consequence
The seven-high forced-pair proof applies with h0=8/48=1/6. Set λ=(5/16)2^(h0/2)≈.3310822169; it is still strictly below the unpaired price (1/3)2^(-10^-9). Global pair loss is g(h0)=(5/8)(2^(1/12)−1)/ln2≈.05361694459. The nine-high near-minimum strip of phase mass S>.0164 gives H≥h0+(S−H_S)/48; each high in the strip pays at least λ/48 extra by the disjoint-pair argument of the compensated premium proof. Thus normalized reciprocal loss is at least g(h0)+λ S/48−10^-8. With required normalized mean >.54174 μ/M and upper unpenalized mean .72135:
  μ/M < (.72135−.0536169445925424−.3310822169872797·.0164/48+10^-8)/.54174 <1.232363.

## Full exact replay, JavaScript
```js
function compiler(L,d){
const K=114208327604n,h=72057431991n;
let raw=Array.from({length:L},(_,i)=>(h-K*BigInt(i)%h)%h),cuts=[...raw].sort((a,b)=>a<b?-1:1);cuts.push(h);let q=Array.from({length:L},(_,i)=>Number(K*BigInt(i)/h)),ci=raw.map(x=>cuts.indexOf(x));
let layers=[new Map],all=[[]],root={P:0,lo:0,hi:L,base:0,marks:[],next:[]};layers[0].set("0,0,"+L+",0",root);all[0].push(root);let counts=[1],edges=0;
for(let i=0;i<L-1;i++){let map=new Map,list=[];for(let st of all[i]){let {P,lo,hi,base,marks}=st;for(let k=1;k<=Math.min(d+2,q[i+1]+1-P);k++){
let pp=P+k,l=lo,u=hi,b=base,ms=marks;
if(pp===q[i+1]+1)l=Math.max(l,ci[i+1]);
else if(pp<q[i+1])b++;
else {let c=ci[i+1];if(c<=l)b++;else if(c<u){ms=marks.slice();let ix=0;while(ix<ms.length&&ms[ix]<c)ix++;ms.splice(ix,0,c)}}
if(l>lo){let idx=0;while(idx<ms.length&&ms[idx]<=l)idx++;b+=idx;if(idx)ms=ms.slice(idx)}
if(b>d||l>=u)continue;
if(ms.length>d-b){u=Math.min(u,ms[d-b]);ms=ms.slice(0,d-b)}
if(l>=u)continue;
let key=[pp,l,u,b,...ms].join(","),next=map.get(key);if(!next){next={P:pp,lo:l,hi:u,base:b,marks:ms,next:[]};map.set(key,next);list.push(next)}st.next.push([k,next]);edges++;
}}
all.push(list);layers.push(map);counts.push(list.length);
if(list.length>1000000)break;
}
return {root,all,counts,edges,cuts}}

function scan(L,d,stop=1){
const K=114208327604n,h=72057431991n,M=1n<<71n,B=Array.from({length:L},(_,i)=>3n**BigInt(i));
const S=10n**15n,eps=1000000n;
function pow2bound(f,upper){let q=f*(upper?693147180560n:693147180559n)/10n**12n+(upper?1n:0n),term=S,sum=S;for(let j=1n;j<=20n;j++){let den=S*j;term=(term*q+(upper?den-1n:0n))/den;sum+=term}return sum+(upper?2n:0n)}
let comp=compiler(L,d),cuts=comp.cuts,symbolicStates=comp.counts.reduce((a,b)=>a+b,0),symbolicEdges=comp.edges;
let lows=cuts.map(x=>{let f=x*S/h-eps;return M*pow2bound(f<0n?0n:f,false)/S});
let highs=cuts.map(x=>{let f=x*S/h+eps+1n;return 1245258n*M*pow2bound(f>S?S:f,true)/(1000000n*S)});
let maxK=d+2;
let inv=Array.from({length:L-1},(_,i)=>Array.from({length:maxK+1},(_,k)=>{let mod=1<<k,v=Number(3n*B[i]%BigInt(mod));for(let a=1;a<mod;a+=2)if(v*a%mod===1)return a;return 0}));
let twos=Array.from({length:maxK+1},(_,k)=>1n<<BigInt(k));
const width=16,mask=(1<<width)-1,mult=[],offset=[];
for(let r=0;r<=mask;r++){let x=r,a=1;for(let j=0;j<width;j++){if(x&1){x=(3*x+1)/2;a*=3}else x/=2}mult.push(BigInt(a));offset.push(BigInt(x*(1<<width)-a*r))}
let nodes=0,pruned=0,tested=0,nonunit=0,descended=0,maxBlocks=0,unresolved=[],hit=0,cache=new Map;
function actual(seed,x){tested++;if(seed%3n===0n){nonunit++;return}let y=x,j=0;
while(y>=M&&j<1024){let c=cache.get(y);if(c!==undefined){j+=c;hit++;y=0n;break}let i=Number(y&65535n);y=(mult[i]*y+offset[i])>>16n;j++}
if(y<M){descended++;if(j>maxBlocks)maxBlocks=j;if(cache.size>=250000)cache.clear();cache.set(x,j)}else unresolved.push(String(seed))}
function dfs(i,st,r,E,x){nodes++;
let mod=2n*E,LO=lows[st.lo],HI=highs[st.hi],seed=r>=LO?r:r+((LO-r+mod-1n)/mod)*mod;if(seed>HI){pruned++;return}
if(i===L-1||seed+BigInt(stop)*mod>HI){for(let s=seed;s<=HI;s+=mod)actual(s,x+2n*B[i]*((s-r)/mod));return}
let T=(3n*x+1n)/2n;
for(let [k,next] of st.next){let MM=1<<k,bb=twos[k],need=((BigInt(MM/2)-T)%bb+bb)%bb,shift=Number(need)*inv[i][k]%MM;
let rr=r+mod*BigInt(shift),EE=E*bb,xx=(3n*(x+2n*B[i]*BigInt(shift))+1n)/bb;dfs(i+1,next,rr,EE,xx)
}}
dfs(0,comp.root,1n,1n,1n);
return {L,d,stop,symbolicStates,symbolicEdges,nodes,pruned,tested,nonunit,descended,maxBlocks,hit,unresolved}
}
let r=scan(48,7,1);
if(r.tested!==99970291||r.descended!==66645440||r.nonunit!==33324851||r.unresolved.length)throw Error(JSON.stringify(r));
```

## Native replay (C++17)
Run with argument 7 1244843 48. Only integer arithmetic is used; `unsigned __int128` is the checked native type extension.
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
 auto &s=layers[i][id];U mod=2*E,Lb=loBound[s.lo],Hb=hiBound[s.hi],seed=r>=Lb?r:r+((Lb-r+mod-1)&~(mod-1));
 if(seed>Hb){pruned++;return;}
 if(i==L-1||seed+mod>Hb){for(U v=seed;v<=Hb;v+=mod)actual(v,x+2*pow3[i]*((v-r)/mod));return;}
 U T=(3*x+1)/2;
 for(auto [k,next]:s.next){U bb=U(1)<<k,need=((bb>>1)-T)&(bb-1),sh=(need*inv[i][k])&(bb-1);
 dfs(i+1,next,r+mod*sh,E*bb,(3*(x+2*pow3[i]*sh)+1)>>k);}
}
int main(int argc,char**argv){if(argc>1)d=atoi(argv[1]);if(argc>2)capN=atoi(argv[2]);if(argc>3)L=atoi(argv[3]);compileObs();dfs(0,0,1,1,1);
 cout<<"{\"L\":"<<L<<",\"d\":"<<d<<",\"nodes\":"<<nodes<<",\"pruned\":"<<pruned<<",\"tested\":"<<tested<<",\"nonunit\":"<<nonunit<<",\"descended\":"<<descended<<",\"maxBlocks\":"<<maxBlocks<<",\"fallback\":"<<fallback<<",\"unresolved\":"<<unresolved<<"}\n";
}
```
