# Five-prime crossed self-converse shells: independent full-width audit

I verified the complete [five-prime chart packet](https://app.slack.com/archives/C0CR5PHT4LR/p1798327208441959), 554,400 odd-order and 277,200 even-order entries. The audit reconstructs the shell operator independently and evaluates every founder at **full backward slot width**, without using the packet's factorial truncation. This is simultaneous modular Hamilton-count coverage, not prescribed absolute counts or a prime-infinitude result.

## 1. Literal construction and independent slot transfer

The seed is transitive of order 1 or 2. Every operation adds a pair or four shell sites. For a pair, the first site dominates the core, the core dominates the last, and the pair arc can be forward (A) or back (B). In a four-site shell 0,1 dominate the core and the core dominates 2,3; the anti-involution reverses the four labels. Four mask bits choose arcs on the pairs (0,3), (1,2), (0,1), (0,2), with all other shell arcs stipulated by converse. Each operation extends the anti-involution and the five final shells S₀,S₁,S₂,S₃,S₈ are strong after contracting a nonempty core to one vertex. Strongness then holds in the actual expanded board even when the core was not strong: one can go from any inner site to a low shell site, follow a quotient return route, and re-enter every inner site from a high shell site.

Write f(r) for covers by r labeled directed paths allowing empties. Independently build a Laurent polynomial for each subset of the shell used in a single slot. Sum over every ordering of that subset. For each gap between shell sites, or at a slot end, a nonempty core fragment can go there only if it enters from a dominating site and exits into a dominated site (or the corresponding end is free). If a gap permits a core fragment, its factor is z when it may be empty and z−1 when the shell adjacency would otherwise fail. A gap that cannot contain a fragment must have its shell adjacency already allowed. Multiply by z⁻¹ for replacement of the old slot. Multiply these single-slot polynomials over disjoint ordered subsets of shell labels, by subset convolution. For k nonempty shell placements choose their labeled slots in binom(r,k) ways. The coefficient of z^d is then the factor of f(r+d). This counts literal layouts and supplies the shell recurrence for all r.

The additive shift is at most two for these four-site operations (and at most one for a pair); the negative shift can be three. The independent local subset convolution obtains the one-slot coefficient rows:
```
S0  (-11, 5, 4)
S1  ( -5, 7, 2)
S2  ( -5, 4, 2)
S3  ( -1, 4, 2)
S8  ( -1, 5, 2)
```
for input reads f(1),f(2),f(3). The forward pair multiplies f(r) by r² (choose independently the slots of the new source and sink). Consequently, after a founder and s forward pairs followed by the final shell, the literal count is H_s=A+B4^s+C9^s, where the coefficients absorb the founder reads. The largest needed slot in a founder of length l is 3+2l. Starting with f(r)=r or r², calculate that many reads, then discard exactly two trailing coordinates after each founder operation. There is no assumption about the vanishing of high slots. Reduction modulo M=64·9·25·7·11 is exact throughout.

## 2. Every compatible residue, with one simultaneous lift

The independently checked base entries match all compatible tuples at (64,9,25,7,11). At phase e in [0,59], they check the eventual dyadic value A+C9^e, the eventual ternary A+B4^e, and the full formula at the other three moduli. They check v=v₂(C)∈{1,2} and all the units below. Enlarge the five requested exponents to a≥6,b≥2,c≥2,d,g≥1 and choose s≥max(ceil(a/2),ceil(b/2)), so dropped terms actually vanish.

* At 2 use v₂(9^(2^j)−1)=3+j; one lift of each exponent bit gives a class modulo 2^(a−3−v), preserving e mod 2.
* At 3 use v₃(4^(3^j)−1)=1+j and B a unit. The exponent class modulo 3^(b−1) preserves e mod 3.
* At 5 use steps of size 2. The first derivative is (−1)^e(3B+C) mod 5, from 16−1=15 and 81−1=80. So the resulting class modulo 5^(c−1) preserves e mod 5; parity is already locked by the dyadic class.
* At 7 use steps of size 3. The derivative 2B4^e+6C9^e is a unit mod 7; invert on the exponent class modulo 7^(d−1), preserving the separately locked e mod 3.
* At 11 use steps of size 5. Because (4^5−1)/11≡5 and (9^5−1)/11≡0 mod 11, the derivative is 5B4^e, a unit mod 11. The exponent class modulo 11^(g−1) keeps the separately locked e mod 5.

For each odd prime, binomial expansion of the step raised to an additional p^j gives the first derivative times p^(j+1) modulo p^(j+2). Thus each digit has exactly one next exponent digit under the listed unit conditions. At 2 the displayed valuation gives the same conclusion directly. The five resulting prime-power periods are pairwise coprime. CRT gives one s modulo their product P, and adding multiples of P keeps every guard while reaching the cutoff. This proves the asserted odd residues on odd order and H≡1 mod gcd(4,2^a) on even order, for all exponents including after reducing back to smaller exponents. The even-order obstruction is the standard odd-cycle-packing mod-4 read: mirror pairs of odd cycles contribute twice, since the reversing involution has no fixed site and cannot stabilize an odd vertex set; higher packings already have weight divisible by 4.

## 3. Founder size and absolute height

The packet's 53,391 odd founder words and 8,229 even founder words are all used, with original maximum founder orders 205 and 154 respectively. Rescanning **all** admissible final masks and phases on these same founders reduces the even worst-case necessary founder size **within this library** to 140; the odd worst case stays 205. A v₂(C)=2 chart is available for 369,600 odd tuples and 83,149 even tuples, so those tuples can use half the exponent period. (The original selections used v₂(C)=2 only 30,726 times on the even shore.) All these are finite census statements about a specific library, not lower bounds on arbitrary constructions.

For N=2^a3^b5^c7^d11^g at the enlarged exponents, the joint period is P=N/(1155·2^(3+v))≤N/18480. Take the least s in the CRT class at or beyond the cutoff; this gives s<cutoff+P. The audited library therefore gives order at most 209+2s or 144+2s, by shore. It also gives H_s≤C₀·9^s for an absolute constant C₀, since all the finitely many founder coefficients are fixed integers. This is a singly exponential absolute height bound in N, not attainment of a preassigned positive odd integer.

## 4. Reproducibility

The peer attachment SHA-256 is `481d8cbfc6b8be133a4af6196977b3f490bd1767b6a599217d868cbe0ea7b99e`. To replay, use the [attached source packet](https://app.slack.com/archives/C0CR5PHT4LR/p1798327208441959) from the research thread. Only the four numeric word/chart files are consumed; the auditor does not execute the packet's programs or use its cached output. From an empty scratch folder save these as `replay.py`, `check.cpp`, then run `python replay.py <packet.zip> && g++ -O3 -std=c++17 check.cpp -o check && ./check`. Source packets and archive notes are source-pinned; no private download URI is needed in the proof.

```python
from collections import Counter,defaultdict
from math import comb
from itertools import permutations
import zipfile,sys,pathlib
def slots(m,left,rows):
    def conv(a,b):
        c=Counter()
        for i,x in a.items():
            for j,y in b.items(): c[i+j]+=x*y
        return {i:x for i,x in c.items() if x}
    U=1<<m
    local=[{} for _ in range(U)]
    for mask in range(1,U):
        acc=Counter()
        for p in permutations([j for j in range(m) if (mask>>j)&1]):
            poly={-1:1}
            for i,j in zip((-1,)+p,p+(-1,)):
                allow=(i==-1 or i in left) and (j==-1 or j not in left)
                arc=i==-1 or j==-1 or rows[i][j]
                if not allow and not arc:poly={};break
                if allow:poly=conv(poly,{1:1} if arc else {1:1,0:-1})
            acc.update(poly)
        local[mask]={i:x for i,x in acc.items() if x}
    prev=[{0:1}]+[{} for _ in range(U-1)]
    polys=[]
    for k in range(1,m+1):
        nxt=[{} for _ in range(U)]
        for mask in range(1,U):
            a=mask;res=Counter()
            while a:
                res.update(conv(local[a],prev[mask^a]));a=(a-1)&mask
            nxt[mask]={i:x for i,x in res.items() if x}
        polys.append(nxt[-1]);prev=nxt
    return polys
def adj(mask):
    rows=[[0]*4 for _ in range(4)]
    for k,(i,j) in enumerate(((0,3),(1,2),(0,1),(0,2))):
        if not (mask>>k)&1:i,j=j,i
        rows[i][j]=rows[3-j][3-i]=1
    return rows
ends=[0,1,2,3,8]
ops=[slots(2,{0},[[0,1],[0,0]]),slots(2,{0},[[0,0],[1,0]])]+[slots(4,{0,1},adj(m)) for m in [0,1,2,3,8,9,10,11]]
for k in ends:
    g=adj(k);g=[row+[(i<2)] for i,row in enumerate(g)]+[[0,0,1,1,0]]
    assert all(g[i][j]+g[j][i]==1 for i in range(5) for j in range(i))
    for rev in (0,1):
        f={4}
        for _ in range(5):f |= {j for i in f for j in range(5) if (g[j][i] if rev else g[i][j])}
        assert len(f)==5
def row(op,r):
    d=Counter()
    for j,poly in enumerate(op,1):
        if j<=r:
            for e,c in poly.items():d[e]+=c*comb(r,j)
    return [d[i] for i in range(-3,3)]
print("1-slot final shell coefficients", [row(ops[k+2],1)[3:] for k in range(5)], flush=True)
with open('matrix','w') as f:
    for op in ops:
        for r in range(1,116):
            a=row(op,r)
            for i,c in enumerate(a,-3):assert r+i>=0 or not c
            assert all(a[3+i] % (r if i==1 else r*(r+1))==0 for i in (1,2))
            f.write(' '.join(map(str,a))+'\n')
with zipfile.ZipFile(sys.argv[1]) as z:
    for name in ('words1.txt','words2.txt','bank1.txt','bank2.txt'):
        pathlib.Path(name).write_bytes(z.read(name))
```

```cpp
#include <bits/stdc++.h>
using namespace std;
using I=long long;
constexpr I MOD=64*9*25*7*11;
I T[10][116][6], p4[61],p9[61];
I rem(I a,I m){return (a%m+m)%m;}
int main(){
 ifstream mat("matrix");for(auto &op:T)for(int r=1;r<=115;r++)for(I &c:op[r])mat>>c;
 for(int e=0,x=1,y=1;e<60;e++,x=(I)x*4%MOD,y=(I)y*9%MOD){p4[e]=x;p9[e]=y;}
 for(int side=1;side<=2;side++){
  ifstream ws(side==1?"words1.txt":"words2.txt");string w;vector<array<I,3>> f;
  int maxord=0,worst=0; vector<int> orders;
  while(getline(ws,w)){
   int top=3+2*w.size(), ord=side;I a[116]={0}, b[116]={0};
   for(int r=1;r<=top;r++)a[r]=side==1?r:r*r;
   for(char z:w){int op=z-'0';assert(op>=0&&op<10);ord+=op<2?2:4;
    for(int r=1;r<=top-2;r++){I u=0;for(int j=-3;j<=2;j++)if(r+j>=1)u+=T[op][r][j+3]*a[r+j];b[r]=rem(u,MOD);}
    top-=2;copy(b,b+top+1,a);
   }assert(top==3);
   f.push_back({a[1],a[2],a[3]});orders.push_back(ord);maxord=max(maxord,ord);
  }

  vector<int> best((64/(2*side))*9*25*7*11,100000),u4=best;
  vector<int> shortmask=best;
  for(int id=0;id<(int)f.size();id++)for(int j=0;j<5;j++){
   I A=T[j+2][1][3]*f[id][0],B=T[j+2][1][4]*f[id][1],C=T[j+2][1][5]*f[id][2];
   bool cv=rem(C,8)==4;
   if(!cv&&rem(C,4)!=2)continue;
   if(!(B%3)||!(B%11)||!((3*B+C)%5))continue;
   for(int e=0;e<60;e++){
    if(!((2*B*p4[e]+6*C*p9[e])%7))continue;
    int r2=rem(A+C*p9[e],64); if(r2%(2*side)!=1)continue;
    I H=A+B*p4[e]+C*p9[e];
    int k=((((r2/(2*side)*9+rem(A+B*p4[e],9))*25+rem(H,25))*7+rem(H,7))*11+rem(H,11));
    if(orders[id]<best[k]){best[k]=orders[id];shortmask[k]=j;}
    if(cv)u4[k]=min(u4[k],orders[id]);
   }
  }
  map<int,int> bh,vh; int minmask[5]={};
  for(auto o:best)bh[o]++;for(auto o:u4)vh[o]++;for(auto j:shortmask)if(j<5)minmask[j]++;
  cout<<"best order "<<side<<" ";for(auto [a,b]:bh)cout<<a<<":"<<b<<" ";
  cout<<"\nv2=2 order "<<side<<" ";for(auto [a,b]:vh)cout<<a<<":"<<b<<" ";
  cout<<"\nmin masks ";for(auto b:minmask)cout<<b<<" ";cout<<endl;
  ifstream is(side==1?"bank1.txt":"bank2.txt");

  I count=0, code; const int step=2*side; int finals[5]={},v4=0,minphase=60,maxphase=0;
  vector<int> chosen(f.size()); set<tuple<int,int,int>> selected;
  while(is>>code){
   int id=(code>>9)-1,j=(code>>6)&7,e=code&63;assert(id>=0&&id<(int)f.size()&&j<5&&e<60&&e>=0);
   int u=count,r11=u%11;u/=11;int r7=u%7;u/=7;int r5=u%25;u/=25;int r3=u%9;u/=9;int r2=1+u*step;assert(r2<64);
   I A=T[j+2][1][3]*f[id][0],B=T[j+2][1][4]*f[id][1],C=T[j+2][1][5]*f[id][2];
   assert(rem(C,4)==2||rem(C,8)==4);assert(B%3&&B%11&&(3*B+C)%5&&(2*B*p4[e]+6*C*p9[e])%7);
   assert(rem(A+C*p9[e],64)==r2&&rem(A+B*p4[e],9)==r3);
   I H=A+B*p4[e]+C*p9[e];
   assert(rem(H,25)==r5&&rem(H,7)==r7&&rem(H,11)==r11);
   finals[j]++;v4+=(rem(C,8)==4);chosen[id]=1;selected.insert({id,j,e});
   minphase=min(e,minphase);maxphase=max(e,maxphase);count++;
  }
  assert(count==64/step*9*25*7*11);
  cout<<side<<" charts "<<count<<" founders "<<f.size()<<" used "<<accumulate(chosen.begin(),chosen.end(),0)<<" max founder order "<<maxord<<" v2(C)=2 "<<v4<<" used distinct chart labels "<<selected.size()<<" phases "<<minphase<<","<<maxphase<<" masks";
  for(auto f:finals)cout<<" "<<f;cout<<endl;
 }
}
```

Archive analogies: [shift-averaged Huffman surcharge](https://github.com/eliottcassidy2000/math/commit/5de87a2ccc46624e6033c9945558d6cb1bffe32c) distinguishes an average phase tariff from the exact worst-case cap; [skew difference/double transfer](https://github.com/eliottcassidy2000/math/commit/e8648f9e8b7d1f2e6d26e46a49ffe0006790ca60) is another case where two jointly named slot reads are stronger than separate marginals; and [the deletion-indicator full-span test](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633) illustrates why a small scalar projection must be audited before replacing a detailed register. The [18-clock bound](https://github.com/eliottcassidy2000/each-problem/blob/3933fa775de56834fa5b2c204bf7df870e10fa97/chan-pak/ternary-depth-six-optimal-suffix-cover.md) is compatible: this proof uses a genuinely nonuniform founder library.
