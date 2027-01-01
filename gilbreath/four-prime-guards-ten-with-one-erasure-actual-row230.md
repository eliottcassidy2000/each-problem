# A sharp four-guard decoder and a ten-guard one-erasure decoder for the actual row 230

This is a finite result, with the [six-region row certificate](https://github.com/eliottcassidy2000/each-problem/commit/b23139713e110de6a013f3040aebdd7aa988428e) as input. Use the first 2²⁴ consecutive half-gaps beginning at prime 3, retaining each parity and least dyadic ceiling. A tape starts at 3, uses positive half-gaps in the prescribed bands and avoids endpoints divisible by any guard unless the endpoint is the guard itself. Always keep 3,5,7,17,53. Count **additional distinct prime guards**, each applied to the whole tape. The target is the actual depth-230 word of ordinary absolute differences, not an all-binary word.

* Exactly **four** additional guards are needed. There are precisely **35** minimum sets: take 11 and 31, one of {47,67,103,1217,1531,2864363,4083241}, and one of {19,397,1249,8087,483407}. Minimum sum 108 at {11,19,31,47}.
* If any one additional guard can disappear, exactly **ten** are needed. One optimal set is {11,19,23,31,43,47,67,397,6190747,17446651}. This is erasure of an entire prime test, not of one site and not erasure of a mandatory guard.
* Even with all additional primes available, two erasures cannot be tolerated.

All statements also hold with final endpoint 310248343 required. The actual row 237 is **not binary**: at right gap index 10655497 it has value 2. The four lower witnesses below change it to 0. No statement here proves the infinite Gilbreath conjecture.

## From phases to literal endpoint positions

First certify the absolute starts of the six regions. Use M=94605. Starting from a known cut, propagate reachable endpoint residues through 65536 bands or to EOF. Trim backwards from a free exit. Every singleton through the last singleton in this block is forced on the whole tape. Restart at that last singleton, not at an unverified block boundary. The actual tape is a witness throughout. An interior nonsingleton before a forced cut really is ambiguous: the candidate path reaches that singleton, where the actual suffix can be spliced. At startup the first 16 bands are small enough that residues equal the actual integers (16·256+3<M); after 16 bands the minimum is 61, so all equality exceptions are over.

The output has 11019260 singleton cuts including 0. The maximum distance between successive forced cuts is **113**, attained from 10124748 to 10124861. The last singleton is 16777215; the free final band has seven exits. Since all these increments are at most 113·256<M, matching endpoint residues fixes exact displacement. In particular all twelve listed cuts below, checked in the output, force the actual integers. Any legal local path between those integers splices into the real tape even with a fixed terminal prime. New guard tests thus act on exact numbers, not an arbitrary translate.

## Four disjoint sets of primes

Call the regions in increasing reference-index order A to F. The earlier certificate localizes every possible deviation at depth 230 inside these regions. In A, starting at prime index 10655258, change only the following **endpoint** offsets, keeping all others literal. Each line describes a separate tape.

| Offsets and replacements | Complete prime divisors of changed composite endpoints |
|---|---|
| 213→191913157 | 31,6190747 |
| 213→191913161 | 11,17446651 |
| 173→191912321; 174→191912327; 178→191912381 | 47,67,103,1217,1531,2864363,4083241 |
| 186→191912563; 187→191912579; 188→191912597 | 19,397,1249,8087,483407 |

The last line also reuses an actual prime at a new index; that endpoint contributes no rejecting prime. All four preserve the bands and mandatory guards. Each changes the actual depth-237 cell above, hence changes row 230. Write U for the union of the four disjoint sets. Four tests are necessary. All 140 transversals suffice **in A**, by the exact recursion below.

For B,C,D,E,F respectively, the following individual guards each suffice (a row lists alternatives, not joint requirements):

    B: 11 or 31
    C: 31 or 47
    D: 11 or 67
    E: 31
    F: 11

Let E*,F* be the unions of prime divisors of all composite endpoints individually possible in E,F before adding guards. They have sizes 236,298, and their intersections with U are both {11,19,31,47,67,103}. Put e=(E*∩U) minus 31 and f=(F*∩U) minus 11. Even **all of e** fail in E; all of f fail in F. Thus any transversal working everywhere has to include both 31 and 11. Conversely they handle every other region. This proves the exact list.

## Why the erasure cost is ten, not eight or nine

Each of the four rows needs two hits. In particular both primes of each of the first two rows are mandatory. With at most nine extra guards there is room for at most one prime q outside U. After erasing 31, even e needs outside help in E. After erasing 11, even f needs outside help in F. Thus q belongs to (E*∩F*) minus U, a list of 49. The [literal F witness](six-witness-row230-complete-erasure-curve.md) forces that common prime to be 43 or 181. The E witness survives even both together. This corrects the earlier erroneous assertion that only 181 rescued F. This proves the lower bound by monotonicity, including the case of nine inside U.

For the ten displayed guards at least one transversal survives any one erasure. B,C,D are covered by their two alternatives. If 31 is lost, {11,19,47,67,23} works in E. If 11 is lost, {31,19,47,67,43} works in F. Otherwise the individual guards suffice. Erasing 31 and 6190747 together always permits the first witness.

## Replay

The first program is C++17 with assertions enabled. It writes one cut index per line; check both cuts of each region against that list. The second is a Python reference implementation with SymPy; for speed the larger B–F tests were run with the equivalent [column trie](https://github.com/eliottcassidy2000/each-problem/commit/dff216540f9d9473ed107869e63025f5cba735f2) at D=230, absolute positions, fixed ends, trimming and early rejection on any high apex there (the true B–F values are binary). The direct version can take substantially longer. The trie is not used to decide A by a binary test.

The local state keeps the exact endpoint and right column up to its final nonbinary entry. Trailing binary entries are forced by XOR, so ending an update early when both tails are binary is exact. Only compare completed depth-230 cells. Each viable transition has a legal future by the backwards trim. If a reachable completed value differs, the alternative is a genuine witness. The reference x is the prime at I−237 as in the previous certificate.

~~~cpp
#include<bits/stdc++.h>
using namespace std;
using B=unsigned char;
const int N=1<<24;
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
constexpr int M=94605;
bool good[M];
int vis[M],ok[M];
int main(){
 init(); for(int i=0;i<M;i++)good[i]=gcd(i,M)==1;
 long long n=0;int last=0,best=0,widest=0,ci=0;
 ofstream file("pins70x");file<<0<<'\n';
 for(int l=0;l<N;){
 memset(vis,0,sizeof vis);memset(ok,0,sizeof ok);int r=min(l+65536,N);vector<vector<int>> A(r-l+1); A[0]={pr[l]%M};
 for(int j=l;j<r;j++){
  auto &w=A[j-l+1];
  for(int x:A[j-l])for(int d=lo[j];d<=hi[j];d+=2){
    int y=(x+2*d)%M;
    if((good[y]||(j<16 && (y==5||y==7||y==17||y==53)))&&vis[y]!=j+1)vis[y]=j+1,w.push_back(y);
  }
  n+=w.size();
 }
 for(int j=r-1;j>=l;j--){
   for(int y:A[j+1-l])ok[y]=j+1;
   auto &w=A[j-l]; int cnt=0;
   for(int x:w){
    for(int d=lo[j];d<=hi[j];d+=2)if(ok[(x+2*d)%M]==j+1){w[cnt++]=x;break;}
   }
   w.resize(cnt);assert(cnt && find(w.begin(),w.end(),pr[j]%M)!=w.end());
 }
 int z=l;
 for(int j=l+1;j<=r;j++){
   auto &w=A[j-l];widest=max(widest,(int)w.size());
   if(w.size()==1){
    if(j-last>best)best=j-last,ci=last,cerr<<last<<" "<<j<<" "<<best<<endl;
    assert(pr[j]-pr[last]<M && 256*(j-last)<4*M);
    file<<j<<'\n';last=j;z=j;
   }
 }
 if(r==N){cout<<"terminal "<<N-z<<" "<<n<<" "<<widest<<" "<<best<<" "<<ci<<" "<<A.back().size()<<endl;break;}
 assert(z>l);l=z;
 }
}
~~~

~~~python
from sympy import primerange, factorint
from math import gcd
from collections import defaultdict
from functools import lru_cache
def setup(I,x,a,b,mark):
 P=list(primerange(x-60000,x+60000))
 k=P.index(x)+237+a-I; P=P[k:][:b-a+1]
 W=[]
 for p,q in zip(P,P[1:]):
  g=(q-p)//2;t=1<<(g-1).bit_length()
  W.append([i for i in range(t//2+1,t+1) if (g-i)%2==0])
 A=[{P[0]}]
 for w in W:A.append({x+2*y for x in A[-1] for y in w if gcd(x+2*y,94605)==1})
 A[-1]={P[-1]}
 for i in reversed(range(b-a)):A[i]={j for j in A[i] if any(j+2*y in A[i+1] for y in W[i])}
 factors={y:set(factorint(y)) if y not in P else set() for w in A for y in w}
 return P,W,A,factors

regions=[(10655497, 191909149, 10655258, 10655551, [-5, -3, 11, 13, 49]), (11765470, 213137633, 11765161, 11765500, [-79, -17, -15, -1, 27]), (11911924, 215949031, 11911687, 11911943, [-4, 0, 2, 4, 6, 8, 10, 12, 14]), (13799023, 252311819, 13798793, 13799043, [0, 8]), (15952841, 294151069, 15952604, 15952848, [0, 2, 6]), (16653434, 307829413, 16653203, 16653467, [0, 6, 26, 30, 32])]
from itertools import product
def wins(data, guards):
 P,W,A,F=data
 T=[{y for y in w if not F[y].intersection(guards)} for w in A]
 for i in reversed(range(len(W))):
  T[i]={x for x in T[i] if any(x+2*y in T[i+1] for y in W[i])}
 true=[(q-p)//2 for p,q in zip(P,P[1:])]
 for depth in range(230):true=[abs(v-u) for u,v in zip(true,true[1:])]
 states={(P[0],b'')};par=bytes(230)
 for i,w in enumerate(W):
  u=w[0]%2;nxt=bytearray()
  for z in par:nxt.append(u);u^=z
  out=set()
  for x,c in states:
   for j in w:
    y=x+2*j
    if y not in T[i+1]:continue
    v=bytearray();h=j;m=0
    for d in range(230):
     if d>=len(c) and h<=1:break
     v.append(h)
     if h>1:m=d+1
     h=abs(h-(c[d] if d<len(c) else par[d]))
    if i>=230 and (h//2 if len(v)==230 else 0)!=true[i-230]//2:
     return False
    out.add((y,bytes(v[:m])))
  states=out;par=nxt
  assert states
 return True

D=[setup(*r) for r in regions]
edits=[[(213,191913157)],[(213,191913161)],
 [(173,191912321),(174,191912327),(178,191912381)],
 [(186,191912563),(187,191912579),(188,191912597)]]
P,W,A,F=D[0]
rows=[]
for changes in edits:
 Z=P[:]
 for j,v in changes:Z[j]=v
 assert all((y-x)%2==0 and (y-x)//2 in w for x,y,w in zip(Z,Z[1:],W))
 assert all(gcd(x,94605)==1 for x in Z)
 R=set().union(*(F[v] for j,v in changes))
 assert R and all(R.isdisjoint(r) for r in rows)
 rows.append(R)
def height(P):
 z=[(y-x)//2 for x,y in zip(P,P[1:])]
 for _ in range(237):z=[abs(y-x) for x,y in zip(z,z[1:])]
 return z[10655497-10655258-237]
assert height(P)==2
for changes in edits:
 Z=P[:]
 for j,v in changes: Z[j]=v
 assert height(Z)==0
assert all(wins(D[0],set(t)) for t in product(*rows))

for i,p in [(1,11),(1,31),(2,31),(2,47),(3,11),(3,67),(4,31),(5,11)]:
 assert wins(D[i],{p})
U=set.union(*rows)
E,F=[set().union(*d[-1].values()) for d in D[4:]]
assert E&U==F&U=={11,19,31,47,67,103}
e=(E&U)-{31};f=(F&U)-{11}
assert not wins(D[4],e) and not wins(D[5],f)
S=(E&F)-U
assert len(S)==49
assert wins(D[5],f|{43}) and wins(D[5],f|{181})
assert not wins(D[4],e|{43,181})
assert wins(D[4],{11,19,47,67,23})
assert wins(D[5],{31,19,47,67,43})
~~~
