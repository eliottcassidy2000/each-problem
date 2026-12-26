# Transfer 562 exact replay

Compile three.cpp with g++ -O3 -std=c++17; run with arguments d and auxiliary flag as listed in the output headings. Python scripts use only the standard library.

## three.cpp

```
#include<bits/stdc++.h>
using namespace std;using I=long long;using Z=__int128_t;struct Q{I p,q;};bool operator<(Q a,Q b){return (Z)a.p*b.q<(Z)b.p*a.q;}Q sub(Q b,Q a){Z p=(Z)b.p*a.q-(Z)a.p*b.q,q=(Z)b.q*a.q;assert(p>=0&&p<LLONG_MAX&&q<LLONG_MAX);return{(I)p,(I)q};}using G=vector<pair<Q,Q>>;
G add(const G&g,I v){G out;for(auto[a,b]:g){I k0=max(0LL,(I)((Z)a.p*v/a.q)-1),k1=min(v-1,(I)((Z)b.p*v/b.q)+1);for(I k=k0;k<=k1;k++){Q l=max(a,Q{13*k+1,13*v}),r=min(b,Q{13*k+12,13*v});if(!(r<l))out.push_back({l,r});}}return out;}Q longest(const G&g){Q L{0,1};for(auto[a,b]:g)L=max(L,sub(b,a));return L;}
int scale,total;bool aux,oddonly;I tests=0,hits=0,wild=0;array<I,4>counts{},caps{};set<vector<I>> wildsets,hitsets;int bit(I v){int m=0;for(int d=2;d<=14;d++)if(v%d==0)m|=1<<(d-2);return m;}void printv(vector<I>C){sort(C.begin(),C.end());for(I a:C)cout<<a<<",";}
void rec(vector<I>&C,const G&g,int k,I last,int miss,I cg){counts[k]++;if(k==0){tests++;if(g.empty()){hits++;auto v=C;sort(v.begin(),v.end());hitsets.insert(v);}return;}Q L=longest(g);if(!L.p){auto v=C;sort(v.begin(),v.end());wild++;wildsets.insert(v);return;}I U=(Z)22*k*L.q/((Z)13*(13-2*k)*L.p);if(k==1)U=(Z)2*L.q/((Z)13*L.p);caps[k]=max(caps[k],U);assert(U<100000000);I mult=1;if(k==1&&!aux)for(int d=2;d<=14;d++)if(miss>>(d-2)&1)mult=lcm(mult,(I)d);for(I v=(last/mult+1)*mult;v<=U;v+=mult){if(find(C.begin(),C.end(),v)!=C.end()||(oddonly&&v%2==0))continue;I ng=gcd(cg,v);if(!aux&&k==1&&ng!=1)continue;C.push_back(v);rec(C,add(g,v),k-1,v,miss&~bit(v),ng);C.pop_back();}}
int main(int argc,char**argv){scale=atoi(argv[1]);aux=atoi(argv[2]);oddonly=aux&&scale==2;total=aux?2:3;int seen=0;for(int R=0;R<(1<<13);R++)if(__builtin_popcount((unsigned)R)==3){G g={{{0,1},{1,2}}};vector<I>C;int miss=(1<<13)-1;I cg=0;for(int i=1;i<=13;i++)if(!(R>>(i-1)&1)){I v=scale*i;C.push_back(v);g=add(g,v);miss&=~bit(v);cg=gcd(cg,v);}rec(C,g,total,0,miss,cg);if(++seen%50==0)cout<<"progress "<<seen<<" tests "<<tests<<" hits "<<hits<<" wild "<<wild<<endl;}
cout<<"DONE d="<<scale<<" aux="<<aux<<" counts ";for(auto a:counts)cout<<a<<",";cout<<" caps ";for(auto a:caps)cout<<a<<",";cout<<" tests="<<tests<<" hits="<<hits<<" wild="<<wild<<" distinctwild="<<wildsets.size()<<" distincthits="<<hitsets.size()<<endl;for(auto &v:wildsets){cout<<"WILD ";printv(v);cout<<endl;}for(auto &v:hitsets){cout<<"HIT ";printv(v);cout<<endl;}}

```

## d1-a1.out

```
progress 50 tests 641 hits 0 wild 0
progress 100 tests 1198 hits 0 wild 0
progress 150 tests 1439 hits 0 wild 0
progress 200 tests 1899 hits 0 wild 0
progress 250 tests 2717 hits 0 wild 0
DONE d=1 aux=1 counts 3177,2936,286,0, caps 0,44,61,0, tests=3177 hits=0 wild=0 distinctwild=0 distincthits=0

```

## d2-a1.out

```
progress 50 tests 2169 hits 0 wild 0
progress 100 tests 3736 hits 0 wild 0
progress 150 tests 5082 hits 0 wild 0
progress 200 tests 7073 hits 0 wild 0
progress 250 tests 9237 hits 0 wild 0
DONE d=2 aux=1 counts 10728,5760,286,0, caps 0,50,122,0, tests=10728 hits=0 wild=0 distinctwild=0 distincthits=0

```

## d1-a0.out

```
progress 50 tests 3456 hits 0 wild 0
progress 100 tests 4806 hits 0 wild 0
progress 150 tests 5421 hits 0 wild 0
progress 200 tests 5942 hits 0 wild 0
progress 250 tests 6447 hits 0 wild 30
DONE d=1 aux=0 counts 6551,52095,8096,286, caps 0,272,161,118, tests=6551 hits=0 wild=66 distinctwild=1 distincthits=0
WILD 1,2,3,4,5,6,7,8,9,10,11,12,

```

## d2-a0.out

```
progress 50 tests 52417 hits 0 wild 0
progress 100 tests 92765 hits 0 wild 0
progress 150 tests 110500 hits 0 wild 0
progress 200 tests 145731 hits 0 wild 0
progress 250 tests 190380 hits 0 wild 30
DONE d=2 aux=0 counts 200523,228892,19152,286, caps 0,544,322,237, tests=200523 hits=0 wild=66 distinctwild=1 distincthits=0
WILD 2,4,6,8,10,12,14,16,18,20,22,24,

```

## d3-a0.out

```
progress 50 tests 45840 hits 0 wild 0
progress 100 tests 66678 hits 0 wild 0
progress 150 tests 70852 hits 0 wild 0
progress 200 tests 97113 hits 0 wild 0
progress 250 tests 109116 hits 0 wild 30
DONE d=3 aux=0 counts 111955,544866,30243,286, caps 0,816,483,355, tests=111955 hits=0 wild=66 distinctwild=1 distincthits=0
WILD 3,6,9,12,15,18,21,24,27,30,33,36,

```

## d4-a0.out

```
progress 50 tests 400795 hits 0 wild 0
progress 100 tests 683832 hits 0 wild 0
progress 150 tests 797025 hits 0 wild 0
progress 200 tests 1052454 hits 0 wild 0
progress 250 tests 1356801 hits 0 wild 30
DONE d=4 aux=0 counts 1413317,1000250,41339,286, caps 0,1088,644,474, tests=1413317 hits=0 wild=66 distinctwild=1 distincthits=0
WILD 4,8,12,16,20,24,28,32,36,40,44,48,

```

## recursive.py

```
from fractions import Fraction as F
from math import lcm,gcd
from itertools import product
from collections import Counter
from sympy import divisors
G={()}
for r in range(1,7):
 E=[q for q in range(1,int(F(13*r,13-2*r))+1) if r*((2*q+12)//13)>=q]
 C=set()
 for q in E:
  ds=list(map(int,divisors(q)))
  for b in G:
   for gs in product(*[[g for g in ds if gcd(x*g,q)==g] for x in b]):
    C.add(tuple(sorted((q,*(x*g for x,g in zip(b,gs))))))
 def ok(q):
  d=lcm(*q)
  if any(lcm(*(q[:i]+q[i+1:]))!=d for i in range(r)):return False
  for mask in range((1<<r)-1):
   A=lcm(*(q[i] for i in range(r) if mask>>i&1));H=d//A
   if H==1:continue
   ws=[q[i]//gcd(q[i],A) for i in range(r) if not(mask>>i&1)]
   if sum(H//v*((2*v+12)//13) for v in ws)<H:return False
  return True
 G={q for q in C if ok(q)};h=Counter(lcm(*q) for q in G);print('r',r,'candidates',len(C),'survive',len(G),'scales',sorted(h.items()),flush=True)
 if r<=4:print('tuples',sorted(G),flush=True)

```

## recursive.out

```
r 1 candidates 1 survive 1 scales [(1, 1)]
tuples [(1,)]
r 2 candidates 3 survive 2 scales [(1, 1), (2, 1)]
tuples [(1, 1), (2, 2)]
r 3 candidates 11 survive 5 scales [(1, 1), (2, 2), (3, 1), (4, 1)]
tuples [(1, 1, 1), (1, 2, 2), (2, 2, 2), (2, 4, 4), (3, 3, 3)]
r 4 candidates 117 survive 21 scales [(1, 1), (2, 3), (3, 2), (4, 4), (6, 4), (7, 1), (8, 4), (9, 1), (14, 1)]
tuples [(1, 1, 1, 1), (1, 1, 2, 2), (1, 2, 2, 2), (1, 2, 4, 4), (1, 3, 3, 3), (2, 2, 2, 2), (2, 2, 4, 4), (2, 3, 3, 6), (2, 3, 6, 6), (2, 4, 4, 4), (2, 4, 8, 8), (2, 6, 6, 6), (3, 3, 3, 3), (3, 3, 6, 6), (3, 9, 9, 9), (4, 4, 4, 4), (4, 4, 8, 8), (4, 8, 8, 8), (7, 7, 7, 7), (7, 7, 14, 14), (8, 8, 8, 8)]
r 5 candidates 4522 survive 206 scales [(1, 1), (2, 4), (3, 3), (4, 8), (5, 1), (6, 15), (7, 2), (8, 12), (9, 4), (10, 4), (12, 25), (14, 9), (15, 3), (16, 11), (18, 14), (20, 8), (21, 5), (24, 31), (27, 2), (28, 15), (30, 1), (32, 2), (36, 2), (42, 14), (56, 9), (63, 1)]
r 6 candidates 1007581 survive 18405 scales [(1, 1), (2, 5), (3, 4), (4, 13), (5, 2), (6, 34), (7, 3), (8, 25), (9, 8), (10, 14), (11, 1), (12, 111), (14, 24), (15, 11), (16, 36), (17, 1), (18, 81), (20, 44), (21, 17), (22, 5), (23, 1), (24, 241), (25, 1), (27, 10), (28, 77), (29, 1), (30, 118), (32, 36), (33, 4), (34, 5), (35, 6), (36, 271), (40, 82), (41, 1), (42, 224), (44, 10), (45, 19), (46, 5), (47, 1), (48, 353), (49, 2), (50, 9), (51, 1), (53, 1), (54, 107), (55, 1), (56, 154), (58, 1), (59, 1), (60, 436), (63, 34), (64, 29), (66, 34), (68, 10), (69, 1), (70, 60), (72, 596), (75, 7), (80, 116), (81, 8), (82, 1), (84, 821), (85, 1), (87, 1), (88, 12), (90, 181), (92, 10), (94, 1), (96, 209), (98, 19), (99, 5), (100, 31), (102, 11), (105, 44), (106, 1), (108, 277), (112, 216), (118, 1), (120, 822), (126, 450), (128, 17), (132, 69), (135, 16), (136, 3), (138, 11), (140, 219), (144, 653), (147, 9), (150, 53), (160, 86), (162, 36), (168, 1438), (176, 8), (180, 608), (184, 3), (189, 36), (192, 53), (196, 48), (198, 35), (210, 495), (216, 475), (224, 148), (240, 707), (243, 3), (252, 1033), (256, 2), (264, 26), (270, 72), (280, 290), (288, 138), (294, 89), (300, 28), (315, 20), (320, 22), (324, 4), (336, 1098), (360, 432), (378, 288), (392, 37), (396, 2), (405, 2), (420, 1100), (432, 156), (441, 1), (448, 35), (480, 86), (504, 688), (540, 112), (560, 96), (567, 6), (588, 95), (630, 22), (672, 58), (756, 83), (784, 16), (840, 372), (882, 23), (1008, 12), (1120, 4)]

```

## tariff.py

```
from fractions import Fraction as F
from math import lcm,gcd,prod
from itertools import combinations_with_replacement
from sympy import divisors
D={1};E={}
for r in range(1,6):
 E[r]=[q for q in range(1,int(F(13*r,13-2*r))+1) if r*((2*q+12)//13)>=q];D={d*q for d in D for q in E[r]}
 keep=[];tuplecount=0;tested=0
 for d in sorted(D):
  dv=list(map(int,divisors(d)));num=0
  for q in combinations_with_replacement(dv,r):
   if lcm(*q)!=d:continue
   # every maximum prime layer must occur in at least two orders
   if any(lcm(*(q[:i]+q[i+1:]))!=d for i in range(r)):continue
   tested+=1
   # Every remaining subset has a duty sum at least one on the residual grid.
   ok=True
   for mask in range((1<<r)-1):
    A=lcm(*(q[i] for i in range(r) if mask>>i&1));H=d//A
    if H==1:continue
    ws=[q[i]//gcd(q[i],A) for i in range(r) if not(mask>>i&1)]
    if sum(H//v*((2*v+12)//13) for v in ws)<H:ok=False;break
   if ok:num+=1
  if num:keep.append((d,num));tuplecount+=num
 print(r,'E',E[r],'product bank',len(D),max(D),'tested',tested,'tuples',tuplecount,'retained',keep,flush=True)

```

## tariff.out

```
1 E [1] product bank 1 1 tested 1 tuples 1 retained [(1, 1)]
2 E [1, 2] product bank 2 2 tested 2 tuples 2 retained [(1, 1), (2, 1)]
3 E [1, 2, 3] product bank 5 6 tested 13 tuples 5 retained [(1, 1), (2, 2), (3, 1), (4, 1)]
4 E [1, 2, 3, 4, 7, 8] product bank 18 48 tested 457 tuples 21 retained [(1, 1), (2, 3), (3, 2), (4, 4), (6, 4), (7, 1), (8, 4), (9, 1), (14, 1)]
5 E [1, 2, 3, 4, 5, 7, 8, 9, 10, 14, 15, 20] product bank 88 960 tested 313277 tuples 206 retained [(1, 1), (2, 4), (3, 3), (4, 8), (5, 1), (6, 15), (7, 2), (8, 12), (9, 4), (10, 4), (12, 25), (14, 9), (15, 3), (16, 11), (18, 14), (20, 8), (21, 5), (24, 31), (27, 2), (28, 15), (30, 1), (32, 2), (36, 2), (42, 14), (56, 9), (63, 1)]

```
