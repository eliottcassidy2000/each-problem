# Exact C++ and Python replay
Save the four C++ blocks as beat.cpp, sweep.cpp, shrink.cpp, slots.cpp; compile each with g++ -O3 -std=c++17. Run ./slots 100 or ./shrink 100 (both completed). Other sizes optional. Python checks exact hill values and mask-antichain identity.
```cpp
#include <bits/stdc++.h>
using namespace std;using U=uint64_t;using I=long long;using Z=__uint128_t;
int H;vector<Z> masks;Z all;I nodes=0,dead=0,packdead=0,wild=0,leaf=0;set<vector<int>> hits;
int pc(Z x){return __builtin_popcountll((U)x)+__builtin_popcountll((U)(x>>64));}
int low(Z x){U l=(U)x;return l?__builtin_ctzll(l):64+__builtin_ctzll((U)(x>>64));}
void record(Z a){vector<int>v;while(a){int i=low(a);v.push_back(i+1);a&=a-1;}hits.insert(v);}
void fill(Z a,Z free,int k){if(!k){record(a);return;}while(pc(free)>=k){Z b=free&-free;free^=b;fill(a|b,free,k-1);}}
void go(Z chosen,Z free,int k,const vector<int>& todo){
 nodes++;if(pc(free)<k){dead++;return;}
 if(todo.empty()){if(k)wild++;fill(chosen,free,k);return;}
 if(!k){dead++;return;}
 int best=200;Z pivot=0,pack=0;int rank=0;
 // choose smallest remaining candidate set; also disjoint-mask greedy lower bound.
 for(int ix:todo){Z d=masks[ix]&free;int p=pc(d);if(!p){dead++;return;}if(p<best){best=p;pivot=d;}
  if(!(d&pack)){pack|=d;rank++;if(rank>k){packdead++;return;}}
 }
 while(pivot){Z b=pivot&-pivot;pivot^=b;free^=b;vector<int> t;t.reserve(todo.size());for(int ix:todo)if(!(masks[ix]&b))t.push_back(ix);
  go(chosen|b,free,k-1,t);
 }
}
void print(Z x){for(int a=0;a<H;a++)if((x>>a)&1)cout<<a+1<<",";}
int main(int argc,char**argv){H=atoi(argv[1]);assert(H<=128);all=H==128?~Z(0):((Z(1)<<H)-1);
 set<Z>uniq;I points=0;
 for(int q=2;q<=2*H;q++)for(int p=1;p*2<=q;p++)if(gcd(p,q)==1){Z m=0;points++;for(int v=1;v<=H;v++){int r=p*v%q;if(14*min(r,q-r)<=q)m|=Z(1)<<(v-1);}if(!m){cout<<"empty mask at "<<p<<"/"<<q<<"\n";return 0;}uniq.insert(m);}
 vector<Z> vs(uniq.begin(),uniq.end());sort(vs.begin(),vs.end(),[](Z a,Z b){int x=pc(a),y=pc(b);return x!=y?x<y:a<b;});
 for(Z m:vs){bool redundant=0;for(Z q:masks)if((q&m)==q){redundant=1;break;}if(!redundant)masks.push_back(m);}
 cout<<"H "<<H<<" points "<<points<<" unique "<<vs.size()<<" minimal "<<masks.size()<<" sizes ";map<int,int>hist;for(Z v:masks)hist[pc(v)]++;for(auto [x,n]:hist)cout<<x<<":"<<n<<",";cout<<flush<<"\n";
 vector<int>todo(masks.size());iota(todo.begin(),todo.end(),0);go(0,all,13,todo);
 cout<<"H "<<H<<" nodes "<<nodes<<" dead "<<dead<<" packdead "<<packdead<<" wildcard "<<wild<<" hits "<<hits.size()<<"\n";for(auto &v:hits){int d=0;for(int x:v){cout<<x<<",";d=gcd(d,x);}cout<<" gcd="<<d<<"\n";}cout<<flush;
}

```
```cpp
#include <bits/stdc++.h>
using namespace std;using U=uint64_t;using I=long long;using Z=__uint128_t;
int H;vector<Z> masks;Z all;I nodes=0,dead=0,packdead=0,wild=0,leaf=0;set<vector<int>> hits;
int pc(Z x){return __builtin_popcountll((U)x)+__builtin_popcountll((U)(x>>64));}
int low(Z x){U l=(U)x;return l?__builtin_ctzll(l):64+__builtin_ctzll((U)(x>>64));}
void record(Z a){vector<int>v;while(a){int i=low(a);v.push_back(i+1);a&=a-1;}hits.insert(v);}
void fill(Z a,Z free,int k){if(!k){record(a);return;}while(pc(free)>=k){Z b=free&-free;free^=b;fill(a|b,free,k-1);}}
void go(Z chosen,Z free,int k,const vector<int>& todo){
 nodes++;if(pc(free)<k){dead++;return;}
 if(todo.empty()){if(k)wild++;fill(chosen,free,k);return;}
 if(!k){dead++;return;}
 int best=200;Z pivot=0,pack=0;int rank=0;
 // choose smallest remaining candidate set; also disjoint-mask greedy lower bound.
 for(int ix:todo){Z d=masks[ix]&free;int p=pc(d);if(!p){dead++;return;}if(p<best){best=p;pivot=d;}
  if(!(d&pack)){pack|=d;rank++;if(rank>k){packdead++;return;}}
 }
 while(pivot){Z b=pivot&-pivot;pivot^=b;free^=b;vector<int> t;t.reserve(todo.size());for(int ix:todo)if(!(masks[ix]&b))t.push_back(ix);
  go(chosen|b,free,k-1,t);
 }
}
void print(Z x){for(int a=0;a<H;a++)if((x>>a)&1)cout<<a+1<<",";}
int main(int argc,char**argv){H=atoi(argv[1]);assert(H<=128);all=H==128?~Z(0):((Z(1)<<H)-1);
 set<Z>uniq;I points=0;
 struct Ev{int n,d,v;};vector<Ev> ev;
 for(int v=1;v<=H;v++)for(int j=0;j<=v;j++)for(int e:{-1,1}){int n=14*j+e,d=14*v;if(n>0&&2*n<d)ev.push_back({n,d,v});}
 sort(ev.begin(),ev.end(),[](Ev a,Ev b){return (I)a.n*b.d<(I)b.n*a.d;});
 Z act=all;uniq.insert(act);points++;
 for(int i=0;i<(int)ev.size();){int j=i;while(j<(int)ev.size()&&(I)ev[i].n*ev[j].d==(I)ev[j].n*ev[i].d){act^=Z(1)<<(ev[j].v-1);j++;}
  uniq.insert(act);points++;i=j;
 }
 vector<Z> vs(uniq.begin(),uniq.end());sort(vs.begin(),vs.end(),[](Z a,Z b){int x=pc(a),y=pc(b);return x!=y?x<y:a<b;});
 for(Z m:vs){bool redundant=0;for(Z q:masks)if((q&m)==q){redundant=1;break;}if(!redundant)masks.push_back(m);}
 cout<<"H "<<H<<" points "<<points<<" unique "<<vs.size()<<" minimal "<<masks.size()<<" sizes ";map<int,int>hist;for(Z v:masks)hist[pc(v)]++;for(auto [x,n]:hist)cout<<x<<":"<<n<<",";cout<<flush<<"\n";
 vector<int>todo(masks.size());iota(todo.begin(),todo.end(),0);go(0,all,13,todo);
 cout<<"H "<<H<<" nodes "<<nodes<<" dead "<<dead<<" packdead "<<packdead<<" wildcard "<<wild<<" hits "<<hits.size()<<"\n";for(auto &v:hits){int d=0;for(int x:v){cout<<x<<",";d=gcd(d,x);}cout<<" gcd="<<d<<"\n";}cout<<flush;
}

```
```cpp
#include <bits/stdc++.h>
using namespace std;using U=uint64_t;using I=long long;using Z=__uint128_t;
int H;vector<Z> masks;Z all;I nodes=0,dead=0,packdead=0,wild=0,leaf=0,shrink=0;set<vector<int>> hits;
int pc(Z x){return __builtin_popcountll((U)x)+__builtin_popcountll((U)(x>>64));}
int low(Z x){U l=(U)x;return l?__builtin_ctzll(l):64+__builtin_ctzll((U)(x>>64));}
void record(Z a){vector<int>v;while(a){int i=low(a);v.push_back(i+1);a&=a-1;}hits.insert(v);}
void fill(Z a,Z free,int k){if(!k){record(a);return;}while(pc(free)>=k){Z b=free&-free;free^=b;fill(a|b,free,k-1);}}
void go(Z chosen,Z free,int k,const vector<int>& todo){
 nodes++;if(pc(free)<k){dead++;return;}
 if(todo.empty()){if(k)wild++;fill(chosen,free,k);return;}
 if(!k){dead++;return;}
 int best;Z pivot;
 // Any disjoint packing of k live constraints uses all k slots: discard
 // every free site outside its union. Recompute until stable.
 while(true){
  best=200;pivot=0;Z pack=0;int rank=0;
  for(int ix:todo){Z d=masks[ix]&free;int p=pc(d);if(!p){dead++;return;}if(p<best){best=p;pivot=d;}
   if(!(d&pack)){pack|=d;rank++;if(rank>k){packdead++;return;}}
  }
  if(rank==k && pack!=free){free=pack;shrink++;continue;}
  pack=pivot;rank=1;
  for(int ix:todo){Z d=masks[ix]&free;if(!(d&pack)){pack|=d;rank++;if(rank>k){packdead++;return;}}}
  if(rank==k&&pack!=free){free=pack;shrink++;continue;}
  break;
 }
 if(k==1){Z both=free;for(int ix:todo)both&=masks[ix];while(both){Z b=both&-both;both^=b;record(chosen|b);}return;}
 while(pivot){Z b=pivot&-pivot;pivot^=b;free^=b;vector<int> t;t.reserve(todo.size());for(int ix:todo)if(!(masks[ix]&b))t.push_back(ix);
  go(chosen|b,free,k-1,t);
 }
}
void print(Z x){for(int a=0;a<H;a++)if((x>>a)&1)cout<<a+1<<",";}
int main(int argc,char**argv){H=atoi(argv[1]);assert(H<=128);all=H==128?~Z(0):((Z(1)<<H)-1);
 set<Z>uniq;I points=0;
 for(int q=2;q<=2*H;q++)for(int p=1;p*2<=q;p++)if(gcd(p,q)==1){Z m=0;points++;for(int v=1;v<=H;v++){int r=p*v%q;if(14*min(r,q-r)<=q)m|=Z(1)<<(v-1);}if(!m){cout<<"empty mask at "<<p<<"/"<<q<<"\n";return 0;}uniq.insert(m);}
 vector<Z> vs(uniq.begin(),uniq.end());sort(vs.begin(),vs.end(),[](Z a,Z b){int x=pc(a),y=pc(b);return x!=y?x<y:a<b;});
 for(Z m:vs){bool redundant=0;for(Z q:masks)if((q&m)==q){redundant=1;break;}if(!redundant)masks.push_back(m);}
 cout<<"H "<<H<<" points "<<points<<" unique "<<vs.size()<<" minimal "<<masks.size()<<" sizes ";map<int,int>hist;for(Z v:masks)hist[pc(v)]++;for(auto [x,n]:hist)cout<<x<<":"<<n<<",";cout<<flush<<"\n";
 vector<int>todo(masks.size());iota(todo.begin(),todo.end(),0);go(0,all,13,todo);
 cout<<"H "<<H<<" nodes "<<nodes<<" dead "<<dead<<" packdead "<<packdead<<" shrink "<<shrink<<" wildcard "<<wild<<" hits "<<hits.size()<<"\n";for(auto &v:hits){int d=0;for(int x:v){cout<<x<<",";d=gcd(d,x);}cout<<" gcd="<<d<<"\n";}cout<<flush;
}

```
```cpp
#include <bits/stdc++.h>
using namespace std;using U=uint64_t;using I=long long;using Z=__uint128_t;
int H;vector<Z> masks;Z all;I nodes=0,dead=0,packdead=0,wild=0,leaf=0,shrink=0,slotprune=0,slotreduce=0;set<vector<int>> hits;
int pc(Z x){return __builtin_popcountll((U)x)+__builtin_popcountll((U)(x>>64));}
int low(Z x){U l=(U)x;return l?__builtin_ctzll(l):64+__builtin_ctzll((U)(x>>64));}
void record(Z a){vector<int>v;while(a){int i=low(a);v.push_back(i+1);a&=a-1;}hits.insert(v);}
void fill(Z a,Z free,int k){if(!k){record(a);return;}while(pc(free)>=k){Z b=free&-free;free^=b;fill(a|b,free,k-1);}}
void go(Z chosen,Z free,int k,const vector<int>& todo){
 nodes++;if(pc(free)<k){dead++;return;}
 if(todo.empty()){if(k)wild++;fill(chosen,free,k);return;}
 if(!k){dead++;return;}
 int best;Z pivot;
 while(true){
  best=200;pivot=0;Z pack=0;int rank=0;array<Z,14> parts;
  for(int ix:todo){Z d=masks[ix]&free;int p=pc(d);if(!p){dead++;return;}if(p<best){best=p;pivot=d;}
   if(!(d&pack)){pack|=d;parts[rank++]=d;if(rank>k){packdead++;return;}}
  }
  if(rank<k){
   pack=pivot;parts[0]=pivot;rank=1;
   for(int ix:todo){Z d=masks[ix]&free;if(!(d&pack)){pack|=d;parts[rank++]=d;if(rank>k){packdead++;return;}}}
  }
  if(rank==k){
   // Each slot contains exactly one still-selected speed. A constraint
   // supported on just one slot restricts that slot to its intersection.
   bool change=true;
   while(change){change=false;for(int ix:todo){Z d=masks[ix]&pack;int only=-1;for(int j=0;j<rank;j++)if(d&parts[j]){if(only<0)only=j;else{only=-2;break;}}
    if(only==-1){slotprune++;return;}
    if(only>=0&& (parts[only]&d)!=parts[only]){pack^=parts[only];parts[only]&=d;pack|=parts[only];change=true;slotreduce++;}
   }}
   if(pack!=free){free=pack;shrink++;continue;}
  }
  break;
 }
 if(k==1){Z both=free;for(int ix:todo)both&=masks[ix];while(both){Z b=both&-both;both^=b;record(chosen|b);}return;}
 while(pivot){Z b=pivot&-pivot;pivot^=b;free^=b;vector<int> t;t.reserve(todo.size());for(int ix:todo)if(!(masks[ix]&b))t.push_back(ix);
  go(chosen|b,free,k-1,t);
 }
}
void print(Z x){for(int a=0;a<H;a++)if((x>>a)&1)cout<<a+1<<",";}
int main(int argc,char**argv){H=atoi(argv[1]);assert(H<=128);all=H==128?~Z(0):((Z(1)<<H)-1);
 set<Z>uniq;I points=0;
 for(int q=2;q<=2*H;q++)for(int p=1;p*2<=q;p++)if(gcd(p,q)==1){Z m=0;points++;for(int v=1;v<=H;v++){int r=p*v%q;if(14*min(r,q-r)<=q)m|=Z(1)<<(v-1);}if(!m){cout<<"empty mask at "<<p<<"/"<<q<<"\n";return 0;}uniq.insert(m);}
 vector<Z> vs(uniq.begin(),uniq.end());sort(vs.begin(),vs.end(),[](Z a,Z b){int x=pc(a),y=pc(b);return x!=y?x<y:a<b;});
 for(Z m:vs){bool redundant=0;for(Z q:masks)if((q&m)==q){redundant=1;break;}if(!redundant)masks.push_back(m);}
 cout<<"H "<<H<<" points "<<points<<" unique "<<vs.size()<<" minimal "<<masks.size()<<" sizes ";map<int,int>hist;for(Z v:masks)hist[pc(v)]++;for(auto [x,n]:hist)cout<<x<<":"<<n<<",";cout<<flush<<"\n";
 vector<int>todo(masks.size());iota(todo.begin(),todo.end(),0);go(0,all,13,todo);
 cout<<"H "<<H<<" nodes "<<nodes<<" dead "<<dead<<" packdead "<<packdead<<" shrink "<<shrink<<" slotprune "<<slotprune<<" slotreduce "<<slotreduce<<" wildcard "<<wild<<" hits "<<hits.size()<<"\n";for(auto &v:hits){int d=0;for(int x:v){cout<<x<<",";d=gcd(d,x);}cout<<" gcd="<<d<<"\n";}cout<<flush;
}

```
```python
from fractions import Fraction as F
from math import gcd
from itertools import combinations
from random import Random
def minimal(S):
 M=[]
 for m in sorted(S,key=lambda m:(m.bit_count(),m)):
  if not any(q&m==q for q in M):M.append(m)
 return M
def mask(H,t):return sum(1<<(v-1) for v in range(1,H+1) if 14*abs(v*t-round(v*t))<=1)
def banks(H):
 rat={mask(H,F(p,q)) for q in range(2,2*H+1) for p in range(1,q//2+1) if gcd(p,q)==1}
 # exact open-cell toggle, independently generated by fractions
 ev={}
 for v in range(1,H+1):
  for j in range(v+1):
   for s in (-1,1):
    t=F(14*j+s,14*v)
    if 0<t<F(1,2):ev[t]=ev.get(t,0)^(1<<(v-1))
 act=(1<<H)-1;s={act}
 for t,m in sorted(ev.items()):act^=m;s.add(act)
 R=minimal(rat);S=minimal(s)
 assert R==S
 print('antichain equality',H,len(R),flush=True)
def hill(V):
 Z=sorted({F(k,v) for v in V for k in range(v+1)})
 vals=[]
 for t,u in zip(Z,Z[1:]):
  m=(t+u)/2
  Q=[]
  for a in V:
   x=(a*m)//1
   Q.append((a,x))
  val,i,j=min((F(a*(y+1)-b*x,a+b),a,b) for a,x in Q for b,y in Q)
  aa=dict(Q);t0=F(aa[i]+aa[j]+1,i+j)
  assert t<t0<u
  assert min(abs(v*t0-round(v*t0)) for v in V)==val
  assert F(1,(i+j)//gcd(i,j))<=val
  vals.append(val)
 # pure sum bank (allow same speed)
 best=max(min(abs(v*t-round(v*t)) for v in V) for a in V for b in V if a<=b for p in range(1,a+b) for t in [F(p,a+b)])
 assert best==max(vals)
 return len(vals)
g=Random(546)
for i in range(100):
 V=sorted(g.sample(range(1,40),g.randrange(3,9)));hill(V)
print('100 exact active hill and sum-bank checks')
for h in [24,40,64,80,90,100]:banks(h)

```
```text
H 24 points 356 unique 205 minimal 50 sizes 1:3,2:28,3:19,
H 24 nodes 47 dead 2 packdead 16 wildcard 0 hits 2
1,2,3,4,5,6,7,8,9,10,11,12,13, gcd=1
1,2,3,4,5,6,7,8,9,10,11,13,24, gcd=1
H 30 points 551 unique 333 minimal 109 sizes 2:8,3:68,4:30,5:3,
H 30 nodes 537 dead 7 packdead 251 wildcard 0 hits 3
1,2,3,4,5,6,7,8,9,10,11,12,13, gcd=1
1,2,3,4,5,6,7,8,9,10,11,13,24, gcd=1
2,4,6,8,10,12,14,16,18,20,22,24,26, gcd=2
H 40 points 983 unique 604 minimal 226 sizes 3:7,4:73,5:128,6:16,7:2,
H 40 nodes 8040 dead 22 packdead 4810 wildcard 0 hits 4
1,2,3,4,5,6,7,8,9,10,11,12,13, gcd=1
1,2,3,4,5,6,7,8,9,10,11,13,24, gcd=1
2,4,6,8,10,12,14,16,18,20,22,24,26, gcd=2
3,6,9,12,15,18,21,24,27,30,33,36,39, gcd=3
H 50 points 1522 unique 966 minimal 344 sizes 3:2,4:9,5:39,6:215,7:78,8:1,
H 50 nodes 54164 dead 108 packdead 36739 wildcard 0 hits 5
1,2,3,4,5,6,7,8,9,10,11,12,13, gcd=1
1,2,3,4,5,6,7,8,9,10,11,13,24, gcd=1
2,4,6,8,10,12,14,16,18,20,22,24,26, gcd=2
2,4,6,8,10,12,14,16,18,20,22,26,48, gcd=2
3,6,9,12,15,18,21,24,27,30,33,36,39, gcd=3
H 64 points 2511 unique 1594 minimal 601 sizes 4:2,5:4,6:10,7:92,8:337,9:135,10:21,
H 64 nodes 954912 dead 229 packdead 708529 wildcard 0 hits 6
1,2,3,4,5,6,7,8,9,10,11,12,13, gcd=1
1,2,3,4,5,6,7,8,9,10,11,13,24, gcd=1
2,4,6,8,10,12,14,16,18,20,22,24,26, gcd=2
2,4,6,8,10,12,14,16,18,20,22,26,48, gcd=2
3,6,9,12,15,18,21,24,27,30,33,36,39, gcd=3
4,8,12,16,20,24,28,32,36,40,44,48,52, gcd=4

H 72 points 3165 unique 2024 minimal 754 sizes 5:3,6:4,7:24,8:67,9:407,10:216,11:17,12:12,13:4,
H 72 nodes 2608182 dead 238 packdead 2015769 wildcard 0 hits 8
1,2,3,4,5,6,7,8,9,10,11,12,13, gcd=1
1,2,3,4,5,6,7,8,9,10,11,13,24, gcd=1
2,4,6,8,10,12,14,16,18,20,22,24,26, gcd=2
2,4,6,8,10,12,14,16,18,20,22,26,48, gcd=2
3,6,9,12,15,18,21,24,27,30,33,36,39, gcd=3
3,6,9,12,15,18,21,24,27,30,33,39,72, gcd=3
4,8,12,16,20,24,28,32,36,40,44,48,52, gcd=4
5,10,15,20,25,30,35,40,45,50,55,60,65, gcd=5
H 80 points 3903 unique 2495 minimal 952 sizes 6:4,7:4,8:20,9:72,10:458,11:335,12:40,13:14,15:5,
H 80 nodes 11665068 dead 1716 packdead 9266708 wildcard 0 hits 9
1,2,3,4,5,6,7,8,9,10,11,12,13, gcd=1
1,2,3,4,5,6,7,8,9,10,11,13,24, gcd=1
2,4,6,8,10,12,14,16,18,20,22,24,26, gcd=2
2,4,6,8,10,12,14,16,18,20,22,26,48, gcd=2
3,6,9,12,15,18,21,24,27,30,33,36,39, gcd=3
3,6,9,12,15,18,21,24,27,30,33,39,72, gcd=3
4,8,12,16,20,24,28,32,36,40,44,48,52, gcd=4
5,10,15,20,25,30,35,40,45,50,55,60,65, gcd=5
6,12,18,24,30,36,42,48,54,60,66,72,78, gcd=6
H 90 points 4940 unique 3150 minimal 1206 sizes 6:2,7:2,8:5,9:9,10:75,11:289,12:654,13:137,14:10,15:17,16:6,
H 90 nodes 53295345 dead 6081 packdead 43463992 wildcard 0 hits 9
1,2,3,4,5,6,7,8,9,10,11,12,13, gcd=1
1,2,3,4,5,6,7,8,9,10,11,13,24, gcd=1
2,4,6,8,10,12,14,16,18,20,22,24,26, gcd=2
2,4,6,8,10,12,14,16,18,20,22,26,48, gcd=2
3,6,9,12,15,18,21,24,27,30,33,36,39, gcd=3
3,6,9,12,15,18,21,24,27,30,33,39,72, gcd=3
4,8,12,16,20,24,28,32,36,40,44,48,52, gcd=4
5,10,15,20,25,30,35,40,45,50,55,60,65, gcd=5
6,12,18,24,30,36,42,48,54,60,66,72,78, gcd=6

H 24 points 290 unique 253 minimal 50 sizes 1:3,2:28,3:19,
H 24 nodes 47 dead 2 packdead 16 wildcard 0 hits 2
1,2,3,4,5,6,7,8,9,10,11,12,13, gcd=1
1,2,3,4,5,6,7,8,9,10,11,13,24, gcd=1
H 50 points 1222 unique 1164 minimal 344 sizes 3:2,4:9,5:39,6:215,7:78,8:1,
H 50 nodes 54164 dead 108 packdead 36739 wildcard 0 hits 5
1,2,3,4,5,6,7,8,9,10,11,12,13, gcd=1
1,2,3,4,5,6,7,8,9,10,11,13,24, gcd=1
2,4,6,8,10,12,14,16,18,20,22,24,26, gcd=2
2,4,6,8,10,12,14,16,18,20,22,26,48, gcd=2
3,6,9,12,15,18,21,24,27,30,33,36,39, gcd=3
H 64 points 1988 unique 1922 minimal 601 sizes 4:2,5:4,6:10,7:92,8:337,9:135,10:21,
H 64 nodes 954912 dead 229 packdead 708529 wildcard 0 hits 6
1,2,3,4,5,6,7,8,9,10,11,12,13, gcd=1
1,2,3,4,5,6,7,8,9,10,11,13,24, gcd=1
2,4,6,8,10,12,14,16,18,20,22,24,26, gcd=2
2,4,6,8,10,12,14,16,18,20,22,26,48, gcd=2
3,6,9,12,15,18,21,24,27,30,33,36,39, gcd=3
4,8,12,16,20,24,28,32,36,40,44,48,52, gcd=4
H 80 points 3092 unique 3013 minimal 952 sizes 6:4,7:4,8:20,9:72,10:458,11:335,12:40,13:14,15:5,
H 80 nodes 11665068 dead 1716 packdead 9266708 wildcard 0 hits 9
1,2,3,4,5,6,7,8,9,10,11,12,13, gcd=1
1,2,3,4,5,6,7,8,9,10,11,13,24, gcd=1
2,4,6,8,10,12,14,16,18,20,22,24,26, gcd=2
2,4,6,8,10,12,14,16,18,20,22,26,48, gcd=2
3,6,9,12,15,18,21,24,27,30,33,36,39, gcd=3
3,6,9,12,15,18,21,24,27,30,33,39,72, gcd=3
4,8,12,16,20,24,28,32,36,40,44,48,52, gcd=4
5,10,15,20,25,30,35,40,45,50,55,60,65, gcd=5
6,12,18,24,30,36,42,48,54,60,66,72,78, gcd=6
H 90 points 3902 unique 3818 minimal 1206 sizes 6:2,7:2,8:5,9:9,10:75,11:289,12:654,13:137,14:10,15:17,16:6,
H 90 nodes 53295345 dead 6081 packdead 43463992 wildcard 0 hits 9
1,2,3,4,5,6,7,8,9,10,11,12,13, gcd=1
1,2,3,4,5,6,7,8,9,10,11,13,24, gcd=1
2,4,6,8,10,12,14,16,18,20,22,24,26, gcd=2
2,4,6,8,10,12,14,16,18,20,22,26,48, gcd=2
3,6,9,12,15,18,21,24,27,30,33,36,39, gcd=3
3,6,9,12,15,18,21,24,27,30,33,39,72, gcd=3
4,8,12,16,20,24,28,32,36,40,44,48,52, gcd=4
5,10,15,20,25,30,35,40,45,50,55,60,65, gcd=5
6,12,18,24,30,36,42,48,54,60,66,72,78, gcd=6

H 64 points 2511 unique 1594 minimal 601 sizes 4:2,5:4,6:10,7:92,8:337,9:135,10:21,
H 64 nodes 138974 dead 0 packdead 98188 shrink 90969 wildcard 0 hits 6
1,2,3,4,5,6,7,8,9,10,11,12,13, gcd=1
1,2,3,4,5,6,7,8,9,10,11,13,24, gcd=1
2,4,6,8,10,12,14,16,18,20,22,24,26, gcd=2
2,4,6,8,10,12,14,16,18,20,22,26,48, gcd=2
3,6,9,12,15,18,21,24,27,30,33,36,39, gcd=3
4,8,12,16,20,24,28,32,36,40,44,48,52, gcd=4
H 80 points 3903 unique 2495 minimal 952 sizes 6:4,7:4,8:20,9:72,10:458,11:335,12:40,13:14,15:5,
H 80 nodes 1214856 dead 0 packdead 950051 shrink 769280 wildcard 0 hits 9
1,2,3,4,5,6,7,8,9,10,11,12,13, gcd=1
1,2,3,4,5,6,7,8,9,10,11,13,24, gcd=1
2,4,6,8,10,12,14,16,18,20,22,24,26, gcd=2
2,4,6,8,10,12,14,16,18,20,22,26,48, gcd=2
3,6,9,12,15,18,21,24,27,30,33,36,39, gcd=3
3,6,9,12,15,18,21,24,27,30,33,39,72, gcd=3
4,8,12,16,20,24,28,32,36,40,44,48,52, gcd=4
5,10,15,20,25,30,35,40,45,50,55,60,65, gcd=5
6,12,18,24,30,36,42,48,54,60,66,72,78, gcd=6
H 90 points 4940 unique 3150 minimal 1206 sizes 6:2,7:2,8:5,9:9,10:75,11:289,12:654,13:137,14:10,15:17,16:6,
H 90 nodes 4842387 dead 0 packdead 3910700 shrink 3168907 wildcard 0 hits 9
1,2,3,4,5,6,7,8,9,10,11,12,13, gcd=1
1,2,3,4,5,6,7,8,9,10,11,13,24, gcd=1
2,4,6,8,10,12,14,16,18,20,22,24,26, gcd=2
2,4,6,8,10,12,14,16,18,20,22,26,48, gcd=2
3,6,9,12,15,18,21,24,27,30,33,36,39, gcd=3
3,6,9,12,15,18,21,24,27,30,33,39,72, gcd=3
4,8,12,16,20,24,28,32,36,40,44,48,52, gcd=4
5,10,15,20,25,30,35,40,45,50,55,60,65, gcd=5
6,12,18,24,30,36,42,48,54,60,66,72,78, gcd=6
H 100 points 6116 unique 3916 minimal 1475 sizes 7:2,8:3,9:3,10:16,11:25,12:202,13:757,14:368,15:69,16:20,18:8,19:2,
H 100 nodes 16421057 dead 0 packdead 13654655 shrink 10561270 wildcard 0 hits 11
1,2,3,4,5,6,7,8,9,10,11,12,13, gcd=1
1,2,3,4,5,6,7,8,9,10,11,13,24, gcd=1
2,4,6,8,10,12,14,16,18,20,22,24,26, gcd=2
2,4,6,8,10,12,14,16,18,20,22,26,48, gcd=2
3,6,9,12,15,18,21,24,27,30,33,36,39, gcd=3
3,6,9,12,15,18,21,24,27,30,33,39,72, gcd=3
4,8,12,16,20,24,28,32,36,40,44,48,52, gcd=4
4,8,12,16,20,24,28,32,36,40,44,52,96, gcd=4
5,10,15,20,25,30,35,40,45,50,55,60,65, gcd=5
6,12,18,24,30,36,42,48,54,60,66,72,78, gcd=6
7,14,21,28,35,42,49,56,63,70,77,84,91, gcd=7

H 80 points 3903 unique 2495 minimal 952 sizes 6:4,7:4,8:20,9:72,10:458,11:335,12:40,13:14,15:5,
H 80 nodes 1180298 dead 0 packdead 306242 shrink 7051 slotprune 643755 slotreduce 3269744 wildcard 0 hits 9
1,2,3,4,5,6,7,8,9,10,11,12,13, gcd=1
1,2,3,4,5,6,7,8,9,10,11,13,24, gcd=1
2,4,6,8,10,12,14,16,18,20,22,24,26, gcd=2
2,4,6,8,10,12,14,16,18,20,22,26,48, gcd=2
3,6,9,12,15,18,21,24,27,30,33,36,39, gcd=3
3,6,9,12,15,18,21,24,27,30,33,39,72, gcd=3
4,8,12,16,20,24,28,32,36,40,44,48,52, gcd=4
5,10,15,20,25,30,35,40,45,50,55,60,65, gcd=5
6,12,18,24,30,36,42,48,54,60,66,72,78, gcd=6
H 90 points 4940 unique 3150 minimal 1206 sizes 6:2,7:2,8:5,9:9,10:75,11:289,12:654,13:137,14:10,15:17,16:6,
H 90 nodes 4752713 dead 0 packdead 1190569 shrink 33774 slotprune 2727875 slotreduce 13801088 wildcard 0 hits 9
1,2,3,4,5,6,7,8,9,10,11,12,13, gcd=1
1,2,3,4,5,6,7,8,9,10,11,13,24, gcd=1
2,4,6,8,10,12,14,16,18,20,22,24,26, gcd=2
2,4,6,8,10,12,14,16,18,20,22,26,48, gcd=2
3,6,9,12,15,18,21,24,27,30,33,36,39, gcd=3
3,6,9,12,15,18,21,24,27,30,33,39,72, gcd=3
4,8,12,16,20,24,28,32,36,40,44,48,52, gcd=4
5,10,15,20,25,30,35,40,45,50,55,60,65, gcd=5
6,12,18,24,30,36,42,48,54,60,66,72,78, gcd=6
H 100 points 6116 unique 3916 minimal 1475 sizes 7:2,8:3,9:3,10:16,11:25,12:202,13:757,14:368,15:69,16:20,18:8,19:2,
H 100 nodes 16229889 dead 0 packdead 4344239 shrink 117414 slotprune 9343342 slotreduce 47599764 wildcard 0 hits 11
1,2,3,4,5,6,7,8,9,10,11,12,13, gcd=1
1,2,3,4,5,6,7,8,9,10,11,13,24, gcd=1
2,4,6,8,10,12,14,16,18,20,22,24,26, gcd=2
2,4,6,8,10,12,14,16,18,20,22,26,48, gcd=2
3,6,9,12,15,18,21,24,27,30,33,36,39, gcd=3
3,6,9,12,15,18,21,24,27,30,33,39,72, gcd=3
4,8,12,16,20,24,28,32,36,40,44,48,52, gcd=4
4,8,12,16,20,24,28,32,36,40,44,52,96, gcd=4
5,10,15,20,25,30,35,40,45,50,55,60,65, gcd=5
6,12,18,24,30,36,42,48,54,60,66,72,78, gcd=6
7,14,21,28,35,42,49,56,63,70,77,84,91, gcd=7

100 exact active hill and sum-bank checks
antichain equality 24 50
antichain equality 40 226
antichain equality 64 601
antichain equality 80 952
antichain equality 90 1206
antichain equality 100 1475

Follow-up of transfer 545: completed both cap-30 seven-replacement searches
founder 13 k 7 mode 3 cores 1716 calls 28248,326856,2132888,7742056,13664212,8623302, tests 11255956,110301128,409057602,873482567,491573859,19815579, candidates 326856,2132888,7742056,13664212,8623302,0, caps 356,672,588,350,231,109, rootBranches 28248 wildcard 0 hits 2
2,4,6,8,10,12,14,16,18,20,22,24,26,
2,4,6,8,10,12,14,16,18,20,22,26,48,
founder 24 k 7 mode 3 cores 1716 calls 28248,381185,2750858,11164713,21896215,14335108, tests 12669450,138407432,579740393,1392083185,879069027,39083576, candidates 381185,2750858,11164713,21896215,14335108,0, caps 378,690,605,352,243,124, rootBranches 28248 wildcard 0 hits 1
2,4,6,8,10,12,14,16,18,20,22,24,26,

```
