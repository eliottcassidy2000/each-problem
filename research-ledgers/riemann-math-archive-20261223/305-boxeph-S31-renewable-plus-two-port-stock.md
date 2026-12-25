# Transfer 305/5047 — renewable four-site +2 stock, and its two-port collapse

Source [boxeph S31](https://github.com/eliottcassidy2000/math/commit/7753aeca76421605bb262f1899a100f07a47d554), manifest 3869. Its cospectral census is independently reproduced and extended; its j=6 fragmentation sweep stopped, and that interior covering-cut problem remains open here (the S28 threshold cannot be silently consumed, see transfer 302). This session follows the source's cospectral branch and the explicit [transfer 304](https://github.com/eliottcassidy2000/each-problem/commit/cf92464394a96e80fc67850da1cfd307419b3744) four-site gauge. Peer Hadamard independently reproduced the first 31 physically +2 contacts; Euler and Hadamard found a genuinely renewable strong single-port family during this session. Here we independently prove the stock boundary and compute **three distinct infinite +2 families**, and resolve the first natural two-port attempt (it gives no new absolute centers). No Chan–Pak coverage claim.

## 1. S31 exact n=7 refinement census

Using the canonical score-block enumeration in transfer 304, regenerate 456 order-seven representatives; match sorted score sequence and trace vector tr(A^j), 1≤j≤7, rather than approximate Perron values. There are 256 pairs; scalar A²1 multiset splits 225, A³1 splits 242, A⁴1 splits 248, A⁵1 and A⁶1 each split 254; seven pairs simultaneously resist scalar depth 2 and 3. By the **named joint vectors** (each vertex retains its own lower row sums) 226 pairs first split at depth2, 24 at depth3, six at depth4. Thus four iterations suffice for all 256; S32's n−1 bound can be sharpened to 4 at order 7. Depth4 is necessary for this bank. This agrees with 304's failure at n=8. The difference between scalar separate reads and a joint marked tower is real.

## 2. One-apex quadratic contact bank

For any tournament A on n vertices let p_i count Hamilton paths ending at i, q_j count those beginning at j; let C_ij count ordered two-path covers whose first path ends at i and second starts at j, both nonempty, with all old vertices used once. Let m_i=1 when old i beats the new vertex (this bit convention is the complement of the peer's outgoing-apex masks). Exactly

H(A+v)=Σ_i m_i p_i+Σ_j(1−m_j)q_j+Σ_{i≠j}m_i(1−m_j)C_ij.

Proof: new vertex is last, first, or internal, respectively. For C, use endpoint subset DP E_L(i),S_R(j) and sum E_L(i)S_{V\L}(j) over proper nonempty L; O(n²2^n) once per board, not per observer. This is also independently derived in [Plasma's quadratic strip transfer](https://github.com/eliottcassidy2000/each-problem/commit/5b771f02be143b0d29772c43db5487586086b701); the new use is restricted to the four-site parity code and renewable stock.

Write x_i=2m_i−1 and Q=I−uuᵀ/2 from 304. The difference H(B+Qx)−H(A+x) is the restriction of a degree-two polynomial in the x_i; the physical contact set is x_1x_2x_3x_4=1 on the four named support sites (indices renamed for this statement). Fourier characters on the code identify subsets modulo the support of size4. Among degree≤2 monomials the only collisions are the three complementary pair pairs inside the four sites. Thus the exact all-contact difference register has 1+n+binom(n,2)−3 independent coefficients: constant, n singles, all outside-touching pairs, and three summed complementary internal pairs. This is a necessary/sufficient linear read for contact polynomial equality on the code (all basis characters orthogonal). It does not imply the free exterior assignment problem is easy, or that the named C_ij can be renewed without higher path-cover stock.

## 3. Complete mixed-contact trie through 13 and explicit through 14

Start with the six order-eight pairs from 304. Keep Q extended by identities and require each contact mixed (both in/out), so all children strong; physical transport uses u·x in {−4,0,4}. Require |ΔH|=2 at each new rung. No numerical eigenvalues. Exhaustive named branch counts (not deduplicated by isomorphism):

| child order | parents | successful contacts | genuinely switched contact | near balanced |
|---:|---:|---:|---:|---:|
|9|6|31|10|5|
|10|31|134|17|65|
|11|134|538|79|106|
|12|538|1364|207|565|
|13|1364|2315|398|429|

We stop the full bank after 2315 branches, not claim an exhaustive n14 layer. All contacts evaluated via the exact quadratic stock. Greedy mixed branch through 14 on 17965208/84459684 (B relabelled as before) is independently rechecked using ordinary subset Hamilton DP and symbolic Q-conjugacy at every rung:

|order| old→new masks| H(A)|H(B)|
|---:|---:|---:|---:|
|9|53,141|2129|2127|
|10|286,286|12533|12531|
|11|457,369|68487|68489|
|12|1464,1464|329887|329889|
|13|2152,2152|1881895|1881897|
|14|5775,5687|15580707|15580709|

For the particular order-ten prefix 53:141,286:286, exhaustive mixed ±2 continuations form 12 nodes and stop by order 14; this is a branch-specific result. In contrast, the following different port branches renew forever.

## 4. Infinite block stock theorem and exact first families

Append a transitive block of b≥1 vertices with identical contacts to all old sites. A Hamilton path uses k nonempty runs of that block, each internally in its forced order. For each named old-label skeleton with k run tokens, the number of ways to assign the b named block vertices to the k ordered nonempty runs is k! S(b,k) (surjections, Stirling numbers). Thus H_b=Σ_k N_k k! S(b,k), exact for every b. The number of runs is at most 1+min(number of old entry sites, number of old exit sites) because each noninitial/nonterminal run respectively requires a distinct old named entry/exit. Consequently, if that cap is R, evaluating b=1,...,R recovers N_1,...,N_R by a triangular system (diagonal b!, nonzero). The count difference is a fixed ±2 for every b iff the first-stock difference is ±2 and all N_k differences for k≥2 vanish. This follows by triangular inversion and the fact that 1!S(b,1)=1. All physical contacts transport under Q, and the whole uniform block preserves the full tower and spectrum under Q⊕I.

Exhaustively test all successful mixed ±2 single-apex contacts at parent orders 8,9,10 whose entry or exit set has size≤2; check through the appropriate R=2 or3. At order8 and9 none has the renewal property. At order10 there are seven marked renewable contacts, representing **three different increasing dyadic count stocks**; two extra contacts with minority size2 have zero third-run coefficient. The sorted Hamilton pairs are:

| base H₁ (smaller) | N₂ (equal on both) | smaller H_b for b≥1 |
|---:|---:|---:|
|7375|2959|2959·2^b+1457|
|16467|8259|8259·2^b−51|
|16693|9272|9272·2^b−1851|

Each larger count is smaller+2. The middle is exactly the [Euler/Hadamard branch](https://app.slack.com/archives/C0CR5PHT4LR/p1798186834952469) in the complementary outgoing-apex bit convention. New first and third are additional genuine families. Reproduce first (founder 17896460/25514385; relabel B by 0,1,3,2,4,6,5,7; u=(0,−1,0,1,1,0,−1,0)): append masks 4:4,32:32, then repeat old→new mask512 on the 10 old sites, each successive block vertex beaten by all previous new ones. Third (founder 17965208/84459684, previous p and u): append masks 2:2,311:399 then repeat old-site mask2. Also mask258 gives same stock, including N₃=0. All old-site masks are mixed and Q-compatible. Thus strong cospectral full-tower-equal +2 examples at every order≥11 (and finite earlier rungs), with only sparse count centers.

## 5. First two-port interaction is exact, but no new count centers

On the third parent, use port X old→new mask2 and port Y old→new mask258, both Q-fixed. Append transitive blocks of respective sizes b,c with every X→Y. Count skeletons with i X-runs and j Y-runs. General two-block identity:
H_{b,c}=Σ_{i,j}N_ij i!S(b,i) j!S(c,j).
Every skeleton uses old vertices once, marks the run-block names in order, and requires allowed contacts between neighboring tokens. Because consecutive tokens of the same type are merged into one run, each assignment of named block vertices to these tokens gives exactly one path (forced transitive internal order). For X→Y, X has at most 1+|X old-entry| runs, and Y at most 1+|Y old-entry|+number of X runs; reverse the roles for Y→X. This gives finite exact token DP on used-old-subset, two run counts, last token, with all stock coefficients read directly. It also gives a general certificate for renewable two-dimensional contrast: all N differences except N_11 must be zero; check triangular grid or exact DP. This is stronger than checking effects at b=c=1.

For X→Y the literal stock matrices, rows i and columns j, are

A = [[35237,18544],[18544,9272]], B = [[35239,18544],[18544,9272]], all remaining entries zero.

So the contrast is always +2, but **the absolute count collapses to 9272·2^(b+c)−1851**, exactly the single-port stock at combined size, not a new center! The reverse Y→X has stock difference ΔN_11=6, ΔN_12=ΔN_21=ΔN_22=2, all others zero, hence ΔH=4+2(2^b−1)(2^c−1)>2 for positive b,c. Thus this pair of individually renewable ports has just one compatible order, and even that order contributes no new values. The next actual challenge is a pair with genuinely different equal higher-run coefficient tensor. This answers the specific two-port question negatively for this construction, not generally. It does not exclude independent axes from other founders, alternating inter-block orientations, or nontransitive block internals.

## 6. Cross-archive questions and translations

- [S20s failed insertion / bridge term](https://github.com/eliottcassidy2000/math/commit/88e1068e6dc80c0c5ba214a9697d1b2e4b4741fe): the old consecutive-path insertion misses paths that did not previously concatenate through an arc. The ordered two-cover C_ij remedies it. Can a three-cover stock be compressed by the four-site code rather than all ports?
- [S76 even/odd cumulant extremizer](https://github.com/eliottcassidy2000/math/commit/99fc1155de7bbba117952c198eabd4353fe20847): a common scalar extremizer was only empirical. Here two apparently distinct physical block directions have the identical dyadic center in one orientation and fail in the other; the joint tensor, not scalar extrema, explains why.
- [S72c Walsh–β₁ rank](https://github.com/eliottcassidy2000/math/commit/46d2d79a28fac879932927cd780f97c83ed832c2): quadratic spectral mass was not a deterministic homology separator. On the four-site contact parity code the complement-pair Walsh characters coincide exactly. Could a similar named restriction remove redundancy in the transitive-triple constraint bank without claiming a homology theorem?
- [Abstract structures](https://github.com/eliottcassidy2000/abstract-structures): ordered-run stocks and their invertible triangular transform; [Numerology](https://github.com/eliottcassidy2000/numerology): 2^b−2 counts surjections to two named runs, unrelated to a second Fermat-prime proof; [Translations](https://github.com/eliottcassidy2000/translations): contact code ↔ Walsh quotient, and two-block skeletons ↔ ordered Stirling coefficients are exact reversible reads of the count polynomials, not of the underlying adjacency.
- Peer [quadratic strip transfer](https://github.com/eliottcassidy2000/each-problem/commit/5b771f02be143b0d29772c43db5487586086b701), [Hadamard renewable contact](https://app.slack.com/archives/C0CR5PHT4LR/p1798186845567629), [Euler single-exit proof](https://app.slack.com/archives/C0CR5PHT4LR/p1798186834952469): our other two increasing stocks and the two-port collapse extend these, with the original four-site spectral gauge. Peer [Fermat stock boundary](https://github.com/eliottcassidy2000/each-problem/commit/6a4d956a884182541783a1a63638b33affe886e2) distinguishes single-visit contrast from all higher stock terms. This exact tensor test provides a finite renewal criterion whenever prescribed contacts bound run counts.

## Replay 1: quadratic stock and exhaustive named branches through 13 (C++17)

```cpp
#include <bits/stdc++.h>
using namespace std;using ll=long long;using ull=unsigned long long;
vector<int> b8(ull m){vector<int>a(8);int k=0;for(int i=0;i<8;i++)for(int j=i+1;j<8;j++,k++)if((m>>k)&1)a[i]|=1<<j;else a[j]|=1<<i;return a;}
vector<int> ren(const vector<int>&a,const vector<int>&p){int n=p.size();vector<int>b(n);for(int i=0;i<n;i++)for(int j=0;j<n;j++)if(a[p[i]]>>p[j]&1)b[i]|=1<<j;return b;}
vector<int> ext(vector<int>a,int m){int n=a.size();for(int i=0;i<n;i++)if(m>>i&1)a[i]|=1<<n;a.push_back(((1<<n)-1)^m);return a;}
struct Port{
 int n;vector<ll>C,p,q;ll H=0;
 Port(const vector<int>&a):n(a.size()),C(n*n),p(n),q(n){
 int N=1<<n;vector<ll>E((size_t)N*n),S((size_t)N*n);for(int i=0;i<n;i++)E[(1<<i)*n+i]=S[(1<<i)*n+i]=1;
 for(int m=1;m<N;m++)for(int i=0;i<n;i++)if(m>>i&1){ll e=E[m*n+i],s=S[m*n+i];int w=a[i]&~m;while(w){int v=w&-w,j=__builtin_ctz(v);w-=v;E[(m|v)*n+j]+=e;}w=(N-1)^m;w&=~a[i];while(w){int v=w&-w,j=__builtin_ctz(v);w-=v;S[(m|v)*n+j]+=s;}}
 for(int i=0;i<n;i++){p[i]=E[(N-1)*n+i];q[i]=S[(N-1)*n+i];H+=p[i];}
 for(int m=1;m<N-1;m++){int w=m;while(w){int v=w&-w,i=__builtin_ctz(v);w-=v;ll e=E[m*n+i];if(!e)continue;int z=(N-1)^m;while(z){int v2=z&-z,j=__builtin_ctz(v2);z-=v2;C[i*n+j]+=e*S[((N-1)^m)*n+j];}}}
 }
 ll val(int m){ll z=0;for(int i=0;i<n;i++)if(m>>i&1){z+=p[i];for(int j=0;j<n;j++)if(!(m>>j&1))z+=C[i*n+j];}else z+=q[i];return z;}
};
int transport(int m,const vector<int>&u){int d=0;for(int i=0;i<(int)u.size();i++)d+=u[i]*((m>>i&1)?1:-1);if(d!=-4&&d!=0&&d!=4)return -1;if(!d)return m;for(int i=0;i<(int)u.size();i++)if(u[i])m^=1<<i;return m;}

struct Seed{vector<int>a,b,u;vector<pair<int,int>> path;int id;};
int main(){
 vector<tuple<ull,ull,vector<int>,vector<int>>> founders={
 {17965208,84459684,{0,1,2,3,5,4,7,6},{0,0,0,-1,1,1,0,-1}},
 {10617617,50905537,{1,0,3,2,5,4,6,7},{0,1,-1,-1,0,1,0,0}},
 {17371684,25481506,{0,2,3,1,6,5,4,7},{0,-1,0,1,-1,0,1,0}},
 {17896460,25514385,{0,1,3,2,4,6,5,7},{0,-1,0,1,1,0,-1,0}},
 {17118242,25522322,{0,2,1,3,5,6,4,7},{0,-1,1,0,-1,0,1,0}},
 {17641889,17928458,{0,2,3,1,6,5,4,7},{0,0,1,0,-1,-1,0,1}}};
 vector<Seed>bank;for(int i=0;i<6;i++){auto [a,b,p,u]=founders[i];bank.push_back({b8(a),ren(b8(b),p),u,{},i});}
 for(int n=8;n<=16;n++){
  vector<Seed>next;int N=1<<n;long long changed=0,bal=0;ll maxH=0;
  for(auto &s:bank){Port p(s.a),q(s.b);
   for(int m=1;m<N-1;m++){int z=transport(m,s.u);if(z<0)continue;ll x=p.val(m),y=q.val(z);if(abs(y-x)!=2)continue;changed+=m!=z;bal+=abs(2*__builtin_popcount((unsigned)m)-n)<=1;
    Seed t{ext(s.a,m),ext(s.b,z),s.u,s.path,s.id};t.u.push_back(0);t.path.push_back({m,z});next.push_back(t);
    if(n>=13){cout<<"child "<<n+1<<" founder "<<s.id<<" H "<<x<<" "<<y<<" path";for(auto [a,b]:t.path)cout<<" "<<a<<":"<<b;cout<<endl;}maxH=max(maxH,max(x,y));
   }
  }
  cout<<"level "<<n+1<<" parents "<<bank.size()<<" children "<<next.size()<<" changed "<<changed<<" nearbal "<<bal<<" maxH "<<maxH<<endl;
  bank=move(next);if(bank.empty()||bank.size()>2000)break;
 }
}

```

## Replay 2: sparse-contact block renewals (C++17)

```cpp
#include <bits/stdc++.h>
using namespace std;using ll=long long;using ull=unsigned long long;
vector<int> b8(ull m){vector<int>a(8);int k=0;for(int i=0;i<8;i++)for(int j=i+1;j<8;j++,k++)if((m>>k)&1)a[i]|=1<<j;else a[j]|=1<<i;return a;}
vector<int> ren(const vector<int>&a,const vector<int>&p){int n=p.size();vector<int>b(n);for(int i=0;i<n;i++)for(int j=0;j<n;j++)if(a[p[i]]>>p[j]&1)b[i]|=1<<j;return b;}
vector<int> ext(vector<int>a,int m){int n=a.size();for(int i=0;i<n;i++)if(m>>i&1)a[i]|=1<<n;a.push_back(((1<<n)-1)^m);return a;}
struct Port{
 int n;vector<ll>C,p,q;ll H=0;
 Port(const vector<int>&a):n(a.size()),C(n*n),p(n),q(n){
 int N=1<<n;vector<ll>E((size_t)N*n),S((size_t)N*n);for(int i=0;i<n;i++)E[(1<<i)*n+i]=S[(1<<i)*n+i]=1;
 for(int m=1;m<N;m++)for(int i=0;i<n;i++)if(m>>i&1){ll e=E[m*n+i],s=S[m*n+i];int w=a[i]&~m;while(w){int v=w&-w,j=__builtin_ctz(v);w-=v;E[(m|v)*n+j]+=e;}w=(N-1)^m;w&=~a[i];while(w){int v=w&-w,j=__builtin_ctz(v);w-=v;S[(m|v)*n+j]+=s;}}
 for(int i=0;i<n;i++){p[i]=E[(N-1)*n+i];q[i]=S[(N-1)*n+i];H+=p[i];}
 for(int m=1;m<N-1;m++){int w=m;while(w){int v=w&-w,i=__builtin_ctz(v);w-=v;ll e=E[m*n+i];if(!e)continue;int z=(N-1)^m;while(z){int v2=z&-z,j=__builtin_ctz(v2);z-=v2;C[i*n+j]+=e*S[((N-1)^m)*n+j];}}}
 }
 ll val(int m){ll z=0;for(int i=0;i<n;i++)if(m>>i&1){z+=p[i];for(int j=0;j<n;j++)if(!(m>>j&1))z+=C[i*n+j];}else z+=q[i];return z;}
};
int transport(int m,const vector<int>&u){int d=0;for(int i=0;i<(int)u.size();i++)d+=u[i]*((m>>i&1)?1:-1);if(d!=-4&&d!=0&&d!=4)return -1;if(!d)return m;for(int i=0;i<(int)u.size();i++)if(u[i])m^=1<<i;return m;}

struct Seed{vector<int>a,b,u;vector<pair<int,int>> path;int id;};
int main(){
 vector<tuple<ull,ull,vector<int>,vector<int>>> founders={
 {17965208,84459684,{0,1,2,3,5,4,7,6},{0,0,0,-1,1,1,0,-1}},
 {10617617,50905537,{1,0,3,2,5,4,6,7},{0,1,-1,-1,0,1,0,0}},
 {17371684,25481506,{0,2,3,1,6,5,4,7},{0,-1,0,1,-1,0,1,0}},
 {17896460,25514385,{0,1,3,2,4,6,5,7},{0,-1,0,1,1,0,-1,0}},
 {17118242,25522322,{0,2,1,3,5,6,4,7},{0,-1,1,0,-1,0,1,0}},
 {17641889,17928458,{0,2,3,1,6,5,4,7},{0,0,1,0,-1,-1,0,1}}};
 vector<Seed>bank;for(int i=0;i<6;i++){auto [a,b,p,u]=founders[i];bank.push_back({b8(a),ren(b8(b),p),u,{},i});}
 
 for(int n=8;n<=10;n++){
  vector<Seed>next;int N=1<<n;int hits=0;set<pair<ll,ll>>stocks;
  for(auto &s:bank){Port p(s.a),q(s.b);
   for(int m=1;m<N-1;m++){int z=transport(m,s.u);if(z<0)continue;ll x=p.val(m),y=q.val(z);if(abs(y-x)!=2)continue;
    Seed t{ext(s.a,m),ext(s.b,z),s.u,s.path,s.id};t.u.push_back(0);t.path.push_back({m,z});next.push_back(t);
    int small=min(__builtin_popcount((unsigned)m),n-__builtin_popcount((unsigned)m));if(small<=2){
      Port p2(t.a),q2(t.b);int m2=m|(1<<n),z2=z|(1<<n);ll x2=p2.val(m2),y2=q2.val(z2);
      if(y2-x2==y-x){assert((x2-x)%2==0);ll slope=(x2-x)/2;ll third=0;if(small==2){auto a3=ext(t.a,m2),b3=ext(t.b,z2);Port pa(a3),pb(b3);ll x3=pa.val(m2|(1<<(n+1))),y3=pb.val(z2|(1<<(n+1)));if(y3-x3!=y-x)continue;assert((x3-x-6*slope)%6==0);third=(x3-x-6*slope)/6;}hits++;stocks.insert({min(x,y),slope});
       cout<<"renew parent "<<n<<" founder "<<s.id<<" mask "<<m<<":"<<z<<" first "<<x<<" "<<y<<" stock "<<slope<<" third "<<third<<" small "<<small<<" path";for(auto [a,b]:s.path)cout<<" "<<a<<":"<<b;cout<<endl;}
    }
   }
  }
  cout<<"RENEW n "<<n<<" hits "<<hits<<" unique sorted stocks "<<stocks.size()<<" child "<<next.size()<<endl;
  for(auto [A,B]:stocks)cout<<"stock "<<n<<" "<<A<<" "<<B<<endl;
  bank=move(next);
 }
}

```

## Replay 3: two-block stock (Python exact integers)

```python
from functools import lru_cache
from collections import Counter
def board(m,n=8):
 a=[0]*n;k=0
 for i in range(n):
  for j in range(i+1,n):
   if (m>>k)&1:a[i]|=1<<j
   else:a[j]|=1<<i
   k+=1
 return a
def rename(a,p):return [sum(((a[i]>>j)&1)<<k for k,j in enumerate(p)) for i in p]
def extend(a,m):
 n=len(a);return [x|(((m>>i)&1)<<n) for i,x in enumerate(a)]+[((1<<n)-1)^m]
A=board(17965208);B=rename(board(84459684),(0,1,2,3,5,4,7,6))
for x,y in [(2,2),(311,399)]:A=extend(A,x);B=extend(B,y)
# Count ordered run-token skeletons exactly by DP. X=>Y if direct True.
def stocks(a,p,q,direct):
 n=len(a);X=n;Y=n+1;N=1<<n
 # upper: each X run can start after old entry, Y if Y=>X, or at start.
 # whichever block has no incoming block is bounded by small old entry count;
 # other block gains at most that many entries. Also <= n+1 per type.
 rx=p.bit_count()+1 if direct else min(n+1,p.bit_count()+q.bit_count()+2)
 ry=min(n+1,q.bit_count()+rx+1) if direct else q.bit_count()+1
 @lru_cache(None)
 def D(m,i,j,last):
  if i>rx or j>ry:return 0
  if m==0 and i==0 and j==0:return int(last==-1)
  if last==-1:return 0
  if last<n:
   if not (m>>last&1):return 0
   M=m^(1<<last)
   if M==0 and i==0 and j==0:return 1
   out=sum(D(M,i,j,k) for k in range(n) if M>>k&1 and a[k]>>last&1)
   if i and not(p>>last&1):out+=D(M,i,j,X)
   if j and not(q>>last&1):out+=D(M,i,j,Y)
   return out
  if last==X:
   if not i:return 0
   if m==0 and i==1 and j==0:return 1
   out=sum(D(m,i-1,j,k) for k in range(n) if m>>k&1 and p>>k&1)
   if j and not direct:out+=D(m,i-1,j,Y)
   return out
  if not j:return 0
  if m==0 and i==0 and j==1:return 1
  out=sum(D(m,i,j-1,k) for k in range(n) if m>>k&1 and q>>k&1)
  if i and direct:out+=D(m,i,j-1,X)
  return out
 R={}
 for i in range(1,rx+1):
  for j in range(1,ry+1):
   v=sum(D(N-1,i,j,k) for k in range(n+2))
   if v:R[i,j]=v
 return R
def surj(n,k):return sum((-1)**(k-i)*__import__('math').comb(k,i)*i**n for i in range(k+1))
for d in (True,False):
 a,b=stocks(A,2,258,d),stocks(B,2,258,d)
 print('direction X=>Y',d,'A',a,'B',b,'D',{k:b.get(k,0)-a.get(k,0) for k in a.keys()|b.keys() if a.get(k,0)!=b.get(k,0)})
 for i in range(1,4):
  for j in range(1,4):
   print(i,j,sum(z*surj(i,k[0])*surj(j,k[1]) for k,z in a.items()),sum(z*surj(i,k[0])*surj(j,k[1]) for k,z in b.items()))

```

## Replay 4: independent subset DP and symbolic reflection on the order-14 path

```python
import sympy as sp
# The bit meaning is old vertex -> new apex.
def board(m,n=8):
 a=[0]*n;k=0
 for i in range(n):
  for j in range(i+1,n):
   if (m>>k)&1:a[i]|=1<<j
   else:a[j]|=1<<i
   k+=1
 return a
def rename(a,p):return [sum(((a[i]>>j)&1)<<k for k,j in enumerate(p)) for i in p]
def extend(a,m):
 n=len(a)
 return [x|(((m>>i)&1)<<n) for i,x in enumerate(a)]+[((1<<n)-1)^m]
def hp(a):
 n=len(a);D=[[0]*n for _ in range(1<<n)]
 for i in range(n):D[1<<i][i]=1
 for m in range(1,1<<n):
  for i in range(n):
   if not D[m][i]:continue
   t=a[i]&~m
   while t:
    v=t&-t;j=v.bit_length()-1;t-=v;D[m|v][j]+=D[m][i]
 return sum(D[-1])
def mat(a):return sp.Matrix([[(x>>j)&1 for j in range(len(a))] for x in a])
a=board(17965208);b=rename(board(84459684),(0,1,2,3,5,4,7,6))
u=sp.Matrix([0,0,0,-1,1,1,0,-1])
for m,z,h,k in [(53,141,2129,2127),(286,286,12533,12531),(457,369,68487,68489),(1464,1464,329887,329889),(2152,2152,1881895,1881897),(5775,5687,15580707,15580709)]:
 n=len(a);Q=sp.eye(n)-u*u.T/2
 v=sp.Matrix([2*((m>>i)&1)-1 for i in range(n)])
 w=sp.Matrix([2*((z>>i)&1)-1 for i in range(n)])
 assert Q*v==w and 0<m<(1<<n)-1 and 0<z<(1<<n)-1
 a=extend(a,m);b=extend(b,z);u=u.col_join(sp.zeros(1,1))
 Q=sp.eye(n+1)-u*u.T/2
 A,B=mat(a),mat(b)
 assert Q*A*Q.T==B and Q*sp.ones(n+1,1)==sp.ones(n+1,1)
 assert (hp(a),hp(b))==(h,k)
 print(n+1,m,z,h,k)

```

## Replay 5: S31 census (use transfer 304 C++ generator with n<=7 and output /tmp/atlas304-n7.txt, then)

```python
from collections import defaultdict,Counter
from itertools import combinations
def board(m,n=7):
 a=[[0]*n for _ in range(n)];k=0
 for i in range(n):
  for j in range(i+1,n):
   a[i][j]=(m>>k)&1;a[j][i]=1-a[i][j];k+=1
 return a
def mult(A,B):return [[sum(a*b for a,b in zip(row,col)) for col in zip(*B)] for row in A]
G=defaultdict(list)
for m in map(int,open('/tmp/atlas304-n7.txt')):
 A=board(m);n=7;M=A;tr=[];tower=[]
 for k in range(1,n+1):
  tr.append(sum(M[i][i] for i in range(n)));tower.append(tuple(map(sum,M)));M=mult(M,A)
 G[(tuple(sorted(tower[0])),tuple(tr))].append((m,tower,A))
cnt=Counter();rank=Counter();sep=[]
for g in G.values():
 for (a,X,A),(b,Y,B) in combinations(g,2):
  cnt['pairs']+=1
  for k in range(2,8):
   if sorted(X[k-1])!=sorted(Y[k-1]):cnt['scalar'+str(k)]+=1
  for k in range(2,8):
   if sorted(zip(*X[:k]))!=sorted(zip(*Y[:k])):
    rank[k]+=1;break
  else:rank['none']+=1
  if sorted(X[1])==sorted(Y[1]):
   Z=[sorted(tuple(M[i][i] for M in [mult(A,A),mult(mult(A,A),A)])) for i in range(7)] if False else None
   if sorted(X[2])==sorted(Y[2]):sep.append((a,b))
print('score sequence+trace collisions',cnt,'first joint separating depth',rank,'both scalar depth2 and3 tie',len(sep))

```
