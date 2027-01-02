# All-height LRC(14) and tight-locus classification for the literal six-speed prefix

Chronological transfer 2572. [Actual S51](https://github.com/eliottcassidy2000/math/commit/11bae40062193513b827cb5c365beeb2d94e7e64) reported a bounded single-swap census and left the multi-swap/all-height problem open. The preceding [seven-of-fourteen theorem](https://github.com/eliottcassidy2000/each-problem/commit/1f22f9457204379021c8846e3581fb454e91090a) covers the literal [1..6] prefix whenever its first additional speed is <=14. Gauss's older [seven-tail finite cutoff](https://github.com/eliottcassidy2000/each-problem/commit/6ae1033fb3f0ab585a651b1354eafa1027ab4dba) gives 5545, but explicitly leaves the full census open. Here a new exact logarithmic-time pair-overlap calculation and physical retained-union prune close the missing 15..5545 interval.

## Theorem

Every 13-element set of distinct positive integers containing {1,...,6} satisfies M>=1/14. Equality holds if and ONLY if the entire set is {1,...,13} or {1,...,11,13,24}. No bound on the other seven speeds is assumed. This does not prove unrestricted LRC(14) or the full global tight-locus conjecture.

## 1. First exterior cutoff, independently audited

The six open half-circle core-safe intervals G for the literal first six speeds at height h=1/14 are
(1/14,13/84),(15/84,13/70),(15/70,13/56),(15/56,13/42),(15/42,27/70),(29/70,13/28).
Their total length L=8/35. Write m for the smallest of the seven exterior speeds. Each bad restriction B_w inside G has mass L/7+E(w)/(5880w), where E(w) is the signed 840-residue primitive sum, exactly as in [Gauss transfer 2027](https://github.com/eliottcassidy2000/each-problem/commit/8e17be93df7ee54b66ecf5f10d20e03b513209e1). Independently replayed all 840 residues: max3000 uniquely at750, min-3000. Thus its excess is <=25/(49w). If seven bad clocks cover G then at every t its multiplicity k>=1 gives binom(k,2)<=(7/2)(k-1); integrating yields sum of the 21 pair overlaps <=25/(2m). In particular coverage is impossible if every pair overlap >25/(42m).

Here are the actual constants and hypotheses behind the previous 5545 cap, with independent rational replay below. For u<=v choose coprime a>=b, 1<=b<=18 with |d|=|bv-au|<=u/18 by Dirichlet approximation. Divide the half-circle time axis into cells of length b/u, all with a common translated origin. On a complete cell, freeze the second phase's slow correction (d/b)t at its midpoint; the resulting pair runs once through a primitive positive rank-one fiber. The actual phase differs by <=|d|/(2u). Comparing the frozen fiber with the slowly moving fiber costs another |d|/(2u). Thus the actual pair integral on complete cells is at least the moving fiber integral with x bad half-width h, y half-width h-|d|/u. Translation of cells can be chosen so omitted endpieces across the six G intervals cost total length <=6b/u by averaging. Fiber bad masses are bounded by the narrower marginal width.

Take p=1/7, p'=2/63 (=p-2/18), S=25/42.
- If a>=7, the narrowed fiber bad-pair mass is >=floor(a/7)p'/a (for each allowed y, count the equally spaced x choices). Integrated over G and accounting for omitted cells, this is >= L floor(a/7)p'/a -6b p'/u. For fixed b<=18 the minimum floor(a/7)/a over a>=max(7,b) is k/(7k+6) where k=max(1,ceil((b-6)/7)).
- If a<=6 and |d|>=29, the moving fiber winds through complete slow periods, whose mean mass is p p'. Keep length at least sum max(|J_i|-1/29,0)=83/1160. Omitted cell fragments cost <=36p'/u.
- If a<=6 and |d|<=28, use the full-width exact conditional pair function c(a,b,d). Narrowing the y width costs <=2|d|L/u, and fragments cost <=6bp/u. For primitive positive a,b<=6, the full conditional fiber is the periodic trapezoid sum of overlap of [-a/14,a/14] and [s-k-b/14,s-k+b/14], divided by ab; it is exactly piecewise linear, so c is obtained by exact trapezoid integration on G. Symmetry handles either sign of d.

In the three cases the thresholds for u>=m making pair mass strictly greater than S/m respectively maximize at 88725/16=5545.3125, 444570/83 and 123340/23. Every pair has this lower bound when m>=5546, contradicting the integrated whole-pair budget. These are the Gauss 2028 constants, independently verified via exact Python Fraction arithmetic (348 small-winding integrations and finite other case bank). No reliance on a sampled 78000 height sweep.

Thus a nonstrict board has first exterior m<=5545. By the previous all-height seven-of-fourteen theorem the m<=14 cases are already classified. It remains to check each literal m=15,...,5545 with six arbitrary greater speeds.

## 2. Fast, exact interval pair measure

Ordinary stripe intersection would manufacture thousands of intervals for each of about 77 million candidate second speeds. Instead compute the pair overlap on each marked G interval by a generalized Euclidean floor-sum.

Define floor moments for integers n,m>0, a,b>=0:
S0=Σ f_i, S1=Σ i f_i, S2=Σ f_i², i=0..n-1, f_i=floor((ai+b)/m).
With a=q_a m+a', b=q_b m+b', expand (q_a i+q_b+g_i) and its square to reduce to a',b'<m. For the reduced problem, put Y=floor((a(n-1)+b)/m). Each level j=1..Y first appears at i_j=ceil((mj-b)/a)=floor((m(j-1)+m-b+a-1)/a). Thus the three moments T0,T1,T2 of the i_j sequence have smaller denominator a<m; reindexing the threshold sums gives
S0=nY-T0,
S1=Y n(n-1)/2-(T2-T0)/2,
S2=nY²-2T1-T0.
The base cases are empty n=0 or no positive level. This is an exact Euclidean recursion, logarithmic in the modulus (up to integer arithmetic).

For residues r_i=(ai+b) mod m, let f'_i=floor((ai+b+m-c)/m) and denote differences of its moments by ΔS. Then f'_i-f_i is the indicator r_i>=c. From f_i'^2-f_i²=2 f_i(f'_i-f_i)+(f'_i-f_i) one obtains the literal clipped-residue sum
 Σ(r_i-c)_+ = a ΔS1+(b-c) ΔS0 - m(ΔS2-ΔS0)/2.
This handles residue sums, not just counts, without iterating i.

Let P(x)=2h floor(x)+min({x},h)+max(0,{x}-(1-h)), the exact primitive of the centered bad indicator. A speed v's bad mass on [l,r] is (P(vr)-P(vl))/v. For complete u-bad intervals with endpoints (14k±1)/(14u), their v-bad overlap sum is a difference of sums of P along two arithmetic sequences. Put m'=14u, a'=14v, b'=v(14k0±1). In units 1/m', each sum is
2u S0 + Σr_i - Σ(r_i-u)_+ + Σ(r_i-(m'-u))_+.
Every term is available from the floor moments. Divide by m'v to obtain the actual integral. At most two clipped boundary intervals use the elementary primitive directly. The implementation conservatively rounds each integrated quantity below or above, as required: overlaps down, single bad masses up, root lengths down. All calls are exact integer; some terms have nonintegral physical lengths but their SCALE=10^12 roundings are rigorous rational inequalities. 100,000 random floor-moment/clipped residue controls and 6,000 pair-root integration checks against literal intervals verified the arithmetic.

## 3. Branch pruning and full enumeration

After choosing first exterior u and a candidate second exterior v>u, five tails remain. On any original G interval J the two selected bad clocks leave mass exactly
s_J=|J|-|B_u∩J|-|B_v∩J|+|B_u∩B_v∩J|.
If the lower bound for s_J exceeds 5|J|/7+30/[49(v+1)], the branch is impossible. Indeed each remaining speed w>=v+1 has bad mass <=|J|/7+6/(49w), and their union cannot cover s_J. The comparison in the code is integer, using an upper rounded first term, no numerical tolerance.

Only when no marked interval prunes the pair do we construct actual surviving strict intervals. The subsequent recursion uses the retained-union/longest-strip bounds established in the previous session. At each r<=6 stage, if S_i is actual surviving mass in original J_i, any completion's next speed w satisfies w<=r(6/49)/(S_i-r|J_i|/7) when that gap is positive. Any individual surviving strip length l gives w<=6r/[7(7-r)l]. Take minimum over valid caps, enumerate increasing choices, retain early empty banks. At r=1 an additional rigorous sieve requires the last speed be divisible by every still-uncovered q<=13 (otherwise t=1/q gives strict >1/14). This is solely an acceleration and not the source of the first/second cap.

Primary exact result:
```
firsts 5531 pair tests 76880933 pair prunes 76825116 nodes [5531, 55817, 7159835, 3792082, 173480, 1281, 0] sum 11188026 caps [33270, 2157, 618, 193, 67, 22] last surviving pair first 1707 early 0 leaves 0
digest 89b9a72e95c5174b915148a0806f72c23ca9bc932eec9908f6b9fa93a5cefc89
```
The first 236 branches m=15..250 were also separately scanned with the literal recursion AND NO fast pair prune (9,630,109 nodes, zero terminal or premature-empty banks). Thus every first m=15..5545 is excluded. On the high end the last first exterior permitting even one candidate pair through the quick test was 1707, and none of those pairs led to a nonstrict completion.

The entire 5531-first-exterior search was independently repeated with weaker rounding SCALE=10^6 for branch caps and P_SCALE=10^9 for pair bounds. The exact overlap tests prune the same 76,825,116 second phases; later rounding changes the node counts but not any terminal incidence:
```
firsts 5531 pair tests 76880933 pair prunes 76825116 nodes [5531, 55817, 7557290, 3832816, 174236, 1281, 0] sum 11626971 caps [33270, 2697, 623, 194, 67, 22] last surviving pair first 1707 early 0 leaves 0
digest 102f36e0283daa0132c166363cf9872178188180b012df613c1f541d5ec597d1
```
Both have zero early empty banks and zero terminal rows.

Combining with the independently audited cutoff and the previously proved m<=14 bank establishes the theorem. The two named terminal sets both have clearance exactly 1/14 at t=1/14, and their global maximum no larger than 1/14 by the previous exact interval test.

## 4. Reproduction

The cutoff replay uses literal Fraction trapezoids:
```python
from fractions import Fraction as F
from math import floor,gcd,ceil
G=[(F(1,14),F(13,84)),(F(15,84),F(13,70)),(F(15,70),F(13,56)),(F(15,56),F(13,42)),(F(15,42),F(27,70)),(F(29,70),F(13,28))]
L=sum(y-x for x,y in G);p=F(1,7);p2=F(2,63);S=F(25,42)
def Fint(x):
 t,r=divmod(x,840);return 120*t+min(r,60)+max(0,r-780)
E=[sum(7*(Fint(int(840*w*b))-Fint(int(840*w*a)))-int(840*w*(b-a)) for a,b in G) for w in range(840)]
assert (L,max(E),min(E),E.index(max(E)))==(F(8,35),3000,-3000,750)
def h(a,b,s):
 A,B=F(a,14),F(b,14)
 return sum(max(F(0),min(A,s-k+B)-max(-A,s-k-B)) for k in range(floor(s-A-B)-1,floor(s+A+B)+2))/(a*b)
def integral(a,b,d):
 if d==0:return h(a,b,F(0))*L
 out=F(0)
 for lo,hi in G:
  cuts={lo,hi}
  for k in range(floor(lo*d)-2,floor(hi*d)+3):
   for j in (a+b,a-b,b-a,-a-b):
    t=(F(k)+F(j,14))/d
    if lo<t<hi:cuts.add(t)
  cuts=sorted(cuts)
  for x,y in zip(cuts,cuts[1:]):out+=(y-x)*(h(a,b,d*x)+h(a,b,d*y))/2
 return out
bank=[((2*d*L+6*b*p+S)/integral(a,b,d),a,b,d) for a in range(1,7) for b in range(1,a+1) if gcd(a,b)==1 for d in range(29)]
large=[]
for b in range(1,19):
 k=max(1,ceil(F(b-6,7)));large.append(((6*b*p2+S)/(L*p2*F(k,7*k+6)),b))
Ld=sum(max(F(0),y-x-F(1,29)) for x,y in G)
print('E',max(E),min(E),'small',len(bank),max(bank),'large',max(large),'distant',Ld,(36*p2+S)/(p*p2*Ld))
assert max(bank)==(F(123340,23),1,1,6) and max(large)==(F(88725,16),18) and Ld==F(83,1160)

```
The compiler below runs one supplied first exterior (15..5545). Compile C++17 with optimization. All conservative roundings are described above, and largest cap33270 keeps the integer floor moments well within int64; interval cross-products and rounding use int128. Use the second rounded replay by changing SCALE to 10^6 and P_SCALE to 10^9. Capture complete logs for each first exterior and verify every first occurs exactly once, and every output contains no terminal rows; the SHA256 digest of sorted (first, pairTests, pairPrune, nodes, caps) records is above. The finite proof is the all-branch recursion, not the log hash alone.
```cpp
#include <bits/stdc++.h>
using namespace std;using ll=long long;using i128=__int128_t;
constexpr ll SCALE=1000000000;
struct F{ll a,b;};struct I{F l,r;int id;};
bool lessf(F a,F b){return (i128)a.a*b.b<(i128)b.a*a.b;}
F lo(F a,F b){return lessf(a,b)?a:b;}F hi(F a,F b){return lessf(a,b)?b:a;}
pair<i128,i128> len(I i){return {(i128)i.r.a*i.l.b-(i128)i.l.a*i.r.b,(i128)i.r.b*i.l.b};}
ll flen(I i){auto [n,d]=len(i);return (ll)(n*SCALE/d);}
vector<I> add(const vector<I>& A,ll v){vector<I>B;for(auto i:A){ll k0=(i128)v*i.l.a/i.l.b,k1=(i128)v*i.r.a/i.r.b;for(ll k=k0;k<=k1;k++){F l=hi(i.l,{14*k+1,14*v}),r=lo(i.r,{14*k+13,14*v});if(lessf(l,r))B.push_back({l,r,i.id});}}return B;}
vector<I> roots; vector<ll> S;
ll nodes[20]={},maxcap[20]={},early=0,leaves=0,prune=0;int core,N;
struct Mom{ll a,b,c;}; // sum f, sum i*f, sum f^2
Mom moments(ll n,ll m,ll a,ll b){
 if(n==0)return {0,0,0};
 ll qa=a/m,qb=b/m; a%=m;b%=m;Mom G{0,0,0};
 ll I=n*(n-1)/2,I2=n*(n-1)*(2*n-1)/6;
 if(a){ll Y=(a*(n-1)+b)/m;
  if(Y){Mom z=moments(Y,a,m,m-b+a-1);
   G={n*Y-z.a,I*Y-(z.c-z.a)/2,n*Y*Y-2*z.b-z.a};
  }
 }
 return {qa*I+qb*n+G.a,qa*I2+qb*I+G.b,qa*qa*I2+2*qa*qb*I+qb*qb*n+2*qa*G.b+2*qb*G.a+G.c};
}
ll clipsum(ll n,ll m,ll a,ll b,ll c,Mom base){
 Mom z=moments(n,m,a,b+m-c);
 ll d0=z.a-base.a,d1=z.b-base.b,d2=z.c-base.c;
 return a*d1+(b-c)*d0-m*((d2-d0)/2);
}
ll sumprim(ll count,ll u,ll v,ll start,ll sign){
 if(count<=0)return 0;
 ll m=14*u,a=14*v,b=v*(14*start+sign);
 Mom f=moments(count,m,a,b);
 ll r=a*count*(count-1)/2+b*count-m*f.a;
 return 2*u*f.a+r-clipsum(count,m,a,b,u,f)+clipsum(count,m,a,b,m-u,f);
}
pair<i128,i128> prim(ll v,F t){
 i128 w=(i128)v*t.a, f=w/t.b,z=w%t.b;
 return {2*(i128)t.b*f+min((i128)t.b,14*z)+max((i128)0,14*z-13*(i128)t.b),14*(i128)t.b*v};
}
constexpr ll P_SCALE=1000000000000LL;
ll fp(ll v,F t){auto [a,b]=prim(v,t);return (ll)(a*P_SCALE/b);}
ll cp(ll v,F t){auto [a,b]=prim(v,t);return (ll)((a*P_SCALE+b-1)/b);}
ll badUpper(ll v,I i){return cp(v,i.r)-fp(v,i.l);}
ll overlapLower(ll u,ll v,I J){
 ll first=(ll)(((i128)14*u*J.l.a-J.l.b)/(14*J.l.b))+1;
 ll last=(ll)(((i128)14*u*J.r.a+J.r.b+14*J.r.b-1)/(14*J.r.b))-1;
 ll f=(ll)(((i128)14*u*J.l.a+J.l.b+14*J.l.b-1)/(14*J.l.b));
 ll l=(ll)(((i128)14*u*J.r.a-J.r.b)/(14*J.r.b));
 ll total=0;
 if(f<=l){ll x=sumprim(l-f+1,u,v,f,1)-sumprim(l-f+1,u,v,f,-1);total=(ll)((i128)x*P_SCALE/(14*(i128)u*v));}
 auto addpart=[&](ll j){if(j<first||j>last||(f<=j&&j<=l))return;F a=hi(J.l,{14*j-1,14*u}),b=lo(J.r,{14*j+1,14*u});if(lessf(a,b))total+=fp(v,b)-cp(v,a);};
 if(first<=last){addpart(first);if(last!=first)addpart(last);}
 return total;
}
ll pairPrune=0,pairTests=0;
bool quickReject(ll u,ll v,const vector<ll>&ubad){
 pairTests++;
 for(int i=0;i<(int)roots.size();i++){
  auto J=roots[i];auto [n,d]=len(J);
  ll g=(ll)(n*P_SCALE/d)-ubad[i]-badUpper(v,J)+overlapLower(u,v,J);
  ll upper=(ll)((5*n*P_SCALE+7*d-1)/(7*d));
  if((i128)(g-upper)*49*(v+1)>(i128)30*P_SCALE){pairPrune++;return true;}
 }
 return false;
}

void dfs(const vector<I>& A,int r,ll mask,ll last){
 int dep=N-core-r;nodes[dep]++;
 if(A.empty()){if(r)early++;else leaves++;cout<<(r?"EARLY ":"END ");for(ll v:S)cout<<v<<" ";cout<<" remaining="<<r<<"\n";return;}
 if(!r)return;
 ll cap=LLONG_MAX;vector<ll> mass(roots.size());
 for(auto i:A){auto [n,d]=len(i);ll b=(ll)((i128)6*r*d/((i128)7*(7-r)*n));cap=min(cap,b);mass[i.id]+=flen(i);}
 for(int j=0;j<(int)roots.size();j++){auto [n,d]=len(roots[j]);ll upper=(ll)(((i128)r*n*SCALE+7*d-1)/(7*d));ll gap=mass[j]-upper;if(gap>0)cap=min(cap,(ll)((i128)6*r*SCALE/(49*(i128)gap)));}
 maxcap[dep]=max(cap,maxcap[dep]);ll step=1;
 if(r==1){for(int d=2;d<14;d++)if(!(mask>>d&1))step=lcm(step,(ll)d);}
 ll v=(last/step+1)*step;
 if(v>cap)prune++;
 vector<ll> ubad;if(dep==0)for(auto J:roots)ubad.push_back(badUpper(last,J));
 for(;v<=cap;v+=step){if(dep==0&&quickReject(last,v,ubad))continue;if(find(S.begin(),S.begin()+core,v)!=S.begin()+core)continue;ll m=mask;for(int d=2;d<14;d++)if(v%d==0)m|=1ll<<d;S.push_back(v);dfs(add(A,v),r-1,m,v);S.pop_back();}
}
int main(int argc,char**argv){core=7;int first=atoi(argv[1]);N=13;vector<I>A={{{0,1},{1,2},0}};ll mask=0;for(int v=1;v<=6;v++){A=add(A,v);S.push_back(v);for(int d=2;d<14;d++)if(v%d==0)mask|=1ll<<d;}for(int j=0;j<(int)A.size();j++)A[j].id=j;roots=A;sort(roots.begin(),roots.end(),[](I a,I b){auto [x,y]=len(a);auto [u,v]=len(b);return x*v>u*y;});A=roots;for(int i=0;i<(int)A.size();i++)A[i].id=i;roots=A;S.push_back(first);for(int d=2;d<14;d++)if(first%d==0)mask|=1ll<<d;A=add(A,first);dfs(A,6,mask,first);
 cerr<<"pairTests="<<pairTests<<" pairPrune="<<pairPrune<<"\n";cerr<<"first="<<first<<" roots="<<roots.size()<<" early="<<early<<" leaves="<<leaves<<" prune="<<prune<<"\nnodes ";for(int i=0;i<=N-core;i++)cerr<<nodes[i]<<" ";cerr<<"\ncaps ";for(int i=0;i<N-core;i++)cerr<<maxcap[i]<<" ";cerr<<endl;
}
```

This closes the whole literal [1..6] six-prefix family and supplies a reusable overlap integral in logarithmic time. No unrestricted equality classification, census completeness for all primitive 13-speed sets, or new Lean verification is claimed.
