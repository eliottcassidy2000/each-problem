# Transfer 508 — division-free folded telescope; exact high-pattern blocker and shared-interval dual

Frozen source [opus S345](https://github.com/eliottcassidy2000/math/commit/35e2d57cb1b168c0ada1aba8d22daf0610403653), HYP-7290, index 4072. The historical Lean draft explicitly contains three unfinished Gauss-tail proof holes; it is not a kernel theorem. The following division-free arithmetic closes the mathematical tail and gives a simpler transcription route. No Lean executable was found in this environment, so no new build or sorry-free Lean result is claimed.

## 1. Division-free telescope at every rational margin

Use integer denominator d>=2, margin r/(2d), 0<r<d, with reduced positive speeds a<=b. Put M=2d, S=r(a+b), D=r(b-a). Define

    F(N)=N+2 sum_{j=1}^{floor(N/M)} (N-Mj).

The pointwise cap identity is min(S-Mj,2ra)=(S-Mj)_+-(D-Mj)_+ for every j>=0, interpreting negative terms as zero. Hence the synthetic normalized numerator U of the pair overlap satisfies U=F(S)-F(D), with j=0 counted once and j>=1 twice. (The actual overlap of arbitrary speeds first reduces the gcd. Do not equate the synthetic numerator at unreduced a,b with its physical overlap.)

The finite telescope needs no division of integers: 2j=j(j+1)-(j-1)j. Thus for A=floor(D/M), B=floor(S/M),

    sum_{j=A+1}^B 2(S-Mj) = 2S(B-A)-M[B(B+1)-A(A+1)].

The endpoints Q=0 are included automatically. Writing N=MQ+s, the analogous identity F(N)=(2Q+1)N-MQ(Q+1) gives, by multiplication and substitution,

    M F(N)=N²+s(M-s).

Subtract the values at S and D to obtain

    M U=4r²ab+fold_M(S mod M)-fold_M(D mod M).

This is exactly the archived a,b cap-boundary expression when d=7,r=1; more generally divide by M²ab to obtain rational-margin pair overlap. This is the same fold as 505, now with an elementary division-free proof tailored to S345's remaining formal step. For Lean, prove the telescoping interval sum in Z by induction on B starting at A, using the interval append lemma and ring. Then replace both quotients with the Euclidean quotient identities in integers. One no longer needs to rewrite divided Gauss sums in Nat or to use Nat subtraction as an integer difference before casting. 10,000 exact integer tests cover arbitrary rational margins and both cap and tail identities (replay below). The historical draft is staged, not declared newly checked.

## 2. Exact normalized blocker of a high-pattern family

Input [507 bank](https://github.com/eliottcassidy2000/each-problem/blob/ceb0e9a22c83408ec56b622dffcb219e156ace3f/research-ledgers/riemann-math-archive-20261223/507-six-anchor-high-pattern-bank.txt), 26,949 pairs in 149 types. Transfer 507's high patterns G are minimal retained masks (including budget-unknown patterns); use exactly that *relaxed* family. Physical states dominate a member of G. The positive-width inequalities are lambda dot H>=min_{g in G}lambda dot g for lambda>=0. Previously weights in {0,1,2} were tried. To compute the exact finite normalized list, consider the blocker polyhedron

    P_G={lambda>=0 : g dot lambda >=1 for every g in G}.

There is no zero member of G (sum of low mask capacities is <1). This polyhedron is nonempty and pointed with recession cone the nonnegative orthant. For nonnegative H, all positive-right-side valid lower inequalities are equivalent to those at the vertices of P_G. Indeed a separating inequality for conv(G)+R_+^6 must have nonnegative coefficients, can be normalized to right-hand side 1 when positive, and a linear objective H over P_G attains its infimum at a vertex. Zero-right-side inequalities already follow from H>=0. This describes the exact lower hull of the relaxation, not realizability of all minimum masks.

Enumeration proof: for every nonempty support S of size k, project the patterns to S and retain distinct inclusion-minimal masks. If a projected zero occurs, there is no positive-right-side weight on that support. Otherwise at a vertex with support S precisely k independent active rows can be chosen (the other 6-k independent constraints are the zero coordinates). A dominated projected row cannot be newly binding against strictly positive weights on S. Enumerate all k-row subsets and solve the k×k binary system M lambda=1 by exact fraction-free determinants/Cramer's rule. Require positive coefficients, check every original g inequality, then divide weights and RHS by their common gcd. Conversely a solution with full active rank is a vertex. Canonicalize by sorting weights in identical-order groups; ALL permutations of those weights are allowed, not just one numerical labeling.

All 149 types: 229,323 candidate active bases, 121,747 independent, 118,242 valid before deduplication, 736 distinct canonical vertices. Maximum primitive weight 4, maximum RHS 7. Distribution of maximum weights: 504 with max1, 174 max2, 45 max3, 13 max4. In particular the complete lower hull needs weights beyond the 507 finite test. Examples include (4,2,2,1,1,1) with RHS 7 for a suitable type. Independent full active-rank and inequality replay of all 736 vertices, plus 596 numerical objective LP comparisons (numerics only an audit, not the proof).

## 3. Exact positive-width facet pruning

Use 507's periodic mass upper bounds for each order group m, with u<=128 exact integrals, tail u>128 at the centered primitive upper bound, upward Q-grid rounding. Preserve the 269 finite-numerator banks already certified in 507. For any facet weight vector, sorted descending inside each order group, the group's largest possible weighted mass is the weighted sum of the largest allowed mass values (distinct finite numerator, tail dummy when allowed). Assign the largest weight to any actual owner in that group and bound the others by the correspondingly shortened weight list: group permutation symmetry makes this an exact necessary lower bound on this owner's mass. Iterate finite candidate intersection and tail removal until no change. In addition to the prior full union, component and two-longest-union cards, use every contiguous block of the ordered base-live intervals and every longest-first prefix. All positive-width sets are inside the strict base-good set except null endpoints. Record: 26,949 -> 21,720 pairs, 149 -> 115 types; 5,229 excluded, including 4,910 order-one pairs. 10,393,039 constraint tests, 60,626 fixed-point iterations. 281 surviving root/type cases have some whole group bounded, 163 have order-one bounded, and one has all owners bounded. Its 210 exact tuples are all rejected.

For the 163 bounded order-one cases use the actual 507 continuum branch with known order-one numerators, excluding their bad arcs and applying weighted inequalities on the new positive-width windows. 668 tuples, 161 root cases closed by the conditional fixed point, only 2 tuples survive. They both share root 821 and order-one numerator 21, at scales 4 and 6 with two order-two and three order-c owners. As in 507, because the three order-c owners cannot alone cover all c sheets, their remaining two order-two high strips must cover the strict live set. The exact first-numerator cap is 47; four first candidates checked, no surviving pair. This closes all 163 order-one-bounded roots. Remaining 21,556 pairs before the next test.

## 4. Joint component certificate using one common numerator mixture

Even full facet inequalities can lose the fact that every interval uses the same actual u. For each order m of multiplicity s define 0<=z_u<=1 for each finite allowed numerator and s virtual tail coordinates if allowed; sum z_u=s. Every physical family is represented by a 0/1 vector (choose distinct numerators, tail dummy per large numerator). A necessary relaxation averages all permutations of each facet's weights within equal-order groups. For each individual live component I_j with Q-scaled length W_j and upper integral U_{u,j}, the averaged facet inequality is

    sum_m (sum of lambda in group m)/s_m * sum_u z_u U_{u,j} >= tau W_j.

Unlike separate maxima, one z vector serves all component/facet rows. Multiply by lcm of group multiplicities to clear denominators and obtain integer matrix A and RHS b. A certificate of infeasibility is a nonnegative integer combination of rows theta such that

    max_{groups of s distinct allowed choices} theta A z < theta b.

This exact maximum is the sum of the s largest entries of theta A per group. We used a slack LP (floating point) only to *propose* nonnegative dual weights, converted to integers, then checked every exclusion by exact Python integers via this top-s formula. No solver infeasibility status or tolerance is used as a proof. A solver failure would retain the row. Replaying certificate files independently does not invoke the optimizer.

All 21,556 remaining roots tested; 180 exact certificates, 21,376 retained. Independent full certificate replay reproduces every gap, smallest positive gap 621,574 in the chosen integer scale. The certificate is for the shared fractional choice relaxation, so an affirmative LP need not be realized by physical integer speeds. This is the interval counterpart of a named-common-residue test, not a claim about the unrestricted LRC.

## 5. Finer intervals and final bank

On the remaining 21,376 roots, split every base-live interval into halves, thirds and quarters (integer interior endpoints), retain each positive-width piece and union synchronized fractions across the separate components. Keep the original union/component/contiguous/longest-first cards. Repeat the exact facet fixed point initialized by the surviving finite numerator banks. This removes another 561, including 539 order-one pairs. No further order-one group is bounded by this particular pass; 35 residual cases have some completely finite group.

Final **20,815 root/order pairs, 111 types, 27 scales, max42**, 18,186 with order one. Total number excluded from transfer 507 is 6,134 = 5,229 + 1 + 163 + 180 + 561. [Verified root bank](https://github.com/eliottcassidy2000/each-problem/blob/6ee958ce75e0514cf5a68bd7fb6bb0e4850df13e/research-ledgers/riemann-math-archive-20261223/508-six-anchor-facet-bank.txt), SHA256 b91f01e531cc1c16b74c78c791ab3480d207242606ffac184ffb0f0037adf912. [Finite-numerator bank](https://github.com/eliottcassidy2000/each-problem/blob/7ac98a00f4626a0c3b16812539636c066b6666f2/research-ledgers/riemann-math-archive-20261223/508-finite-numerator-bank.txt), SHA256 a7c5a2c856b9c63803bb4e55b66b9483bf629dd0b5d913a32d14ed441cca809a. [High patterns, exact facets and integer LP certificates](https://github.com/eliottcassidy2000/each-problem/blob/c3ef8b9cd98e7d6a33d9a7e02fcc24edd974bfb5/research-ledgers/riemann-math-archive-20261223/508-facet-and-lp-registries.txt), SHA256 753a7eb69da26a02c3005df4058d520eb8a69b7f313563fd81ff88d75f2ef1ed.

Next: extend the shared-mixture LP to the subdivided cards, or keep joint support between *physical* owners instead of averaging their permutations; price the tail beyond 128 more tightly using a larger cutoff with explicit bounds. There is still no complete six-anchor classification.

## 6. Archive lenses and peer connections

- [Baby Hodge moment-region framing](https://github.com/eliottcassidy2000/math/commit/004bc6efb6e9704e957d0d7092effd2b3a63f506): the actual realizable invariant-vector problem differs from its convex outer region. Here the high-pattern blocker is an exact hull only of a relaxed incidence family; the shared mass point must still come from physical numerators. This is an exact finite moment relaxation, not a Hodge theorem.
- [Telescoping butterflies](https://github.com/eliottcassidy2000/math/commit/579aac5492bbddde10874e0aadc3212752a669b7): the source's geometric overlap story is not a proof of Hamilton forbidden counts by itself. In contrast the present fold really telescopes the two literal integer sums and all endpoint terms survive. Can an equivalent pairwise cancellation be extracted from a named butterfly incidence register?
- [Twin separator / dual-polytope analogy](https://github.com/eliottcassidy2000/math/commit/87323cdf574e2942f15f37144dbc93ad55f90976): shared scalar invariants do not specify a common realization. Here all 149 lower blockers require explicit active binary rows; a common moment mixture can fail even when each individual interval passes its lower facets.

Supporting layers consulted: [shared-witness probes](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/shared-witness-multiscale-probes/archive-notes.md), [4 atlas](https://github.com/eliottcassidy2000/numerology/blob/main/4/README.md) (the maximum facet coefficient 4 is a numerical adjacency to those independent occurrences), [one-sided identity-prime read](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/one-sided-identity-prime-knot.md). The last supplies a different one-sided-certificate setting; the common mechanism is reduced sufficient data with a proof of scope, not a transfer of GRH.

Peer [six-dimensional regular-five orientation polytope](https://github.com/eliottcassidy2000/each-problem/commit/fc06a6cf6034740fb17c7196a15e7eafa22b9aff) distinguishes the true physical moves from a polytope's vertices. Our blocker likewise has explicit incidence rather than inferred dimension. The [nine-vertex boundary extension](https://github.com/eliottcassidy2000/each-problem/commit/7ee4431e9cb563ab3bba74c4aef04b09a8e6bc97) shows why an admissible boundary can be checked without a list of old odd cycles; here the exact facet basis avoids choosing arbitrary weight cutoffs. No unrestricted #151 or global number theoretic conclusion follows.

## Replay

Save transfer 507 root bank as input.out, and its finite numerator bank as input507-bounds.txt. From the registry, extract high input lines to high-all.out, facets to facets508.out, and LP certificates to lpall508-0.out (or use the partitioned generation below). Recompute facets with facet508.cc; verifyfacets508.py audits the certificates. Compile/run facets-fixed508.cc, finish508.py, branch508.cc (includes facets-fixed508.cc), and pair508.py. For LP generation run lpall508.py with half-open ranges [0,3000), [3000,6000), [6000,9000), [9000,12000), [12000,15000), [15000,18000), [18000,21556). Certified weights may differ across numerical solver versions; the committed weights are independently replayable using replay-lp508.py, importing only definitions from lpall508.py. Then compile/run sub508.cc. telescope508.py is separate. All proof-relevant comparisons of LP certificates are integer exact. No new Lean build.


### telescope508.py

```python
from math import gcd
from random import Random
def Fnum(N,M):
 return N+2*sum(N-M*j for j in range(1,N//M+1))
def fold(N,M):
 r=N%M;return r*(M-r)
def split(a,b,d,t=1):
 S=t*(a+b);D=t*(b-a);M=2*d
 return sum((min(S,2*t*a) if j==0 else 2*min(S-M*j,2*t*a)) for j in range(S//M+1))
rng=Random(508);n=0
for _ in range(10000):
 d=rng.randint(2,50);t=rng.randint(1,d-1);a,b=sorted(rng.sample(range(1,200),2));M=2*d;S=t*(a+b);D=t*(b-a)
 assert M*Fnum(S,M)==S*S+fold(S,M)
 assert Fnum(S,M)-Fnum(D,M)==split(a,b,d,t)
 assert M*split(a,b,d,t)==4*t*t*a*b+fold(S,M)-fold(D,M)
 # division-free tail identity
 A=D//M;B=S//M
 assert sum(2*(S-M*j) for j in range(A+1,B+1))==2*S*(B-A)-M*(B*(B+1)-A*(A+1))
 n+=1
print(n,'exact rational-margin, division-free taper checks')

```

### facet508.cc

```cpp
#include <bits/stdc++.h>
using namespace std;
long long det(vector<vector<long long>> A){
 int n=A.size();if(n==0)return 1;long long p=1,sign=1;
 for(int k=0;k<n-1;k++){int i=k;while(i<n&&!A[i][k])i++;if(i==n)return 0;if(i!=k){swap(A[i],A[k]);sign=-sign;}long long q=A[k][k];
  for(int i=k+1;i<n;i++)for(int j=k+1;j<n;j++){long long num=A[i][j]*q-A[i][k]*A[k][j];assert(num%p==0);A[i][j]=num/p;}
  for(int i=k+1;i<n;i++)A[i][k]=0;p=q;
 }
 return sign*A[n-1][n-1];
}
using Key=array<int,7>;
int main(){
 map<Key,vector<int>> H;ifstream h("high-all.out"),in("input.out");ofstream out("facets508.out");string l;
 while(getline(h,l)){istringstream s(l);Key K;for(int&i:K)s>>i;string p;s>>p;stringstream ss(p);string z;while(getline(ss,z,','))H[K].push_back(stoi(z));}
 long long bases=0,indep=0,feas=0,vertices=0;int maxw=0,maxt=0,types=0;
 while(getline(in,l)){istringstream s(l);Key K;for(int&i:K)s>>i;auto G=H[K];set<array<int,7>> F;
  for(int S=1;S<64;S++){
   vector<int>I;for(int j=0;j<6;j++)if(S>>j&1)I.push_back(j);int k=I.size();
   set<int>P;for(int g:G)P.insert(g&S);
   if(P.count(0))continue;
   vector<int> V(P.begin(),P.end()),M;sort(V.begin(),V.end(),[](int a,int b){return __builtin_popcount((unsigned)a)<__builtin_popcount((unsigned)b);});
   for(int x:V){bool ok=true;for(int y:M)if((x&y)==y){ok=false;break;}if(ok)M.push_back(x);}
   vector<int>C;
   function<void(int)> rec=[&](int a){
    if((int)C.size()==k){
     bases++;vector<vector<long long>> A(k,vector<long long>(k));
     for(int i=0;i<k;i++)for(int j=0;j<k;j++)A[i][j]=(C[i]>>I[j])&1;
     long long D=det(A);if(!D)return;indep++;
     array<int,7> f{};long long sign=D<0?-1:1;D=abs(D);
     for(int j=0;j<k;j++){auto B=A;for(int i=0;i<k;i++)B[i][j]=1;long long z=det(B)*sign;if(z<=0)return;f[I[j]]=z;}
     for(int g:G){int v=0;for(int j=0;j<6;j++)if(g>>j&1)v+=f[j];if(v<D)return;}
     feas++;f[6]=D;int d=0;for(int v:f)d=gcd(d,v);for(int&v:f)v/=d;
     // Canonicalize within equal-order slots; all permutations valid.
     for(int j=0;j<6;){int a=j+1;while(a<6&&K[a+1]==K[j+1])a++;sort(f.begin()+j,f.begin()+a,greater<int>());j=a;}
     for(int j=0;j<6;j++)maxw=max(maxw,f[j]);maxt=max(maxt,f[6]);F.insert(f);return;
    }
    for(int j=a;j+(k-C.size())<=M.size();j++){C.push_back(M[j]);rec(j+1);C.pop_back();}
   };rec(0);
  }
  assert(!F.empty());types++;vertices+=F.size();for(int j:K)out<<j<<" ";bool first=true;for(auto f:F){if(!first)out<<";";first=false;for(int j=0;j<7;j++){if(j)out<<",";out<<f[j];}}out<<"\n";
 }
 cerr<<"types "<<types<<" bases "<<bases<<" independent "<<indep<<" feasible "<<feas<<" canonical "<<vertices<<" maxw "<<maxw<<" maxt "<<maxt<<"\n";
}

```

### verifyfacets508.py

```python
from fractions import Fraction as F
from collections import Counter
from math import gcd
from random import Random
from itertools import permutations,product
import numpy as np
from scipy.optimize import linprog
def rank(A):
 A=[list(map(F,r)) for r in A];n=len(A);m=len(A[0]) if n else 0;k=0
 for j in range(m):
  i=next((i for i in range(k,n) if A[i][j]),None)
  if i is None:continue
  A[k],A[i]=A[i],A[k];d=A[k][j];A[k]=[v/d for v in A[k]]
  for i in range(k+1,n):
   d=A[i][j]
   if d:A[i]=[u-d*v for u,v in zip(A[i],A[k])]
  k+=1
  if k==n:break
 return k
D={tuple(map(int,z[:7])):[int(x) for x in z[7].split(',')] for l in open('high-all.out') if(z:=l.split())}
rng=Random(508);n=0;trials=0
for l in open('facets508.out'):
 z=l.split();key=tuple(map(int,z[:7]));G=D[key];M=key[1:];Fs=[tuple(map(int,p.split(','))) for p in z[7].split(';')];full=set()
 for f in Fs:
  w,t=f[:6],f[6];assert gcd(*f)==1
  S=[j for j in range(6) if w[j]];A=[]
  for g in G:
   dot=sum(w[j] for j in range(6) if g>>j&1);assert dot>=t
   if dot==t:A.append([(g>>j)&1 for j in S])
  assert rank(A)==len(S)
  n+=1
  groups=[]
  for m in sorted(set(M)):
   groups.append(set(permutations([w[i] for i,x in enumerate(M) if x==m])))
  for p in product(*groups):full.add(tuple(F(v,t) for a in p for v in a))
 # separate numerical audit only, exact proof is the exhaustive active-set enumeration
 A=np.array([[(g>>j)&1 for j in range(6)] for g in G],dtype=float)
 for _ in range(4):
  x=np.array([rng.randint(1,100) for _ in range(6)],dtype=float)
  y=linprog(x,A_ub=-A,b_ub=-np.ones(len(G)),bounds=[(0,None)]*6,method='highs')
  assert y.success and abs(y.fun-min(sum(float(v)*u for v,u in zip(f,x)) for f in full))<1e-7
  trials+=1
print(n,'exact active rank/inequality checks;',trials,'independent LP comparisons')

```

### facets-fixed508.cc

```cpp
#include <bits/stdc++.h>

using namespace std;using Mask=bitset<924>;
const int Q=693000,U=128;
using I=pair<int,int>;
struct Card{vector<I> v;int len;};
vector<array<int,6>> bases; vector<vector<Card>> cards;
void gen(int start,vector<int>&v){
 if(v.size()==6){array<int,6>b;copy(v.begin(),v.end(),b.begin());bases.push_back(b);return;}
 for(int i=start;i<=12;i++){v.push_back(i);gen(i+1,v);v.pop_back();}
}
int mod(int x,int q){return (x%q+q)%q;}
long long divceil(long long x,long long y){return (x+y-1)/y;}
long long prim(long long x,int f){return (x/Q)*f+min<long long>(x%Q,f);}
void setup(){
 vector<int>v;gen(1,v);
 for(auto B:bases){
  set<int> e={0,Q/2};
  for(int b:B)for(int k=0;k<=b;k++)for(int s:{-2,2}){int z=(25*k+s)*(Q/(25*b));if(0<=z && z<=Q/2)e.insert(z);}
  vector<int> E(e.begin(),e.end());vector<I>A;
  for(int i=1;i<(int)E.size();i++){int a=E[i-1],b=E[i];bool ok=true;
   for(int w:B){int r=w*(a+b)%(2*Q);if(25*min(r,2*Q-r)<=4*Q){ok=false;break;}}
   if(ok){if(!A.empty()&&A.back().second==a)A.back().second=b;else A.emplace_back(a,b);}
  }
  vector<Card>C;int len=0;for(auto [a,b]:A)len+=b-a;C.push_back({A,len});
  for(auto [a,b]:A)C.push_back({{{a,b}},b-a});
  // Include unions of two longest intervals, when distinct.
  auto V=A;sort(V.begin(),V.end(),[](I a,I b){return a.second-a.first>b.second-b.first;});
  if(V.size()>2)C.push_back({{V[0],V[1]},V[0].second-V[0].first+V[1].second-V[1].first});
  // Adjacent blocks and largest-component prefixes; retain original cards.
  for(int a=0;a<(int)A.size();a++)for(int b=a+2;b<=(int)A.size();b++){
   if(a==0&&b==(int)A.size())continue;vector<I> W(A.begin()+a,A.begin()+b);int l=0;for(auto [x,y]:W)l+=y-x;C.push_back({W,l});
  }
  for(int k=3;k<(int)V.size();k++){vector<I>W(V.begin(),V.begin()+k);int l=0;for(auto [x,y]:W)l+=y-x;C.push_back({W,l});}
  cards.push_back(move(C));
 }
}
struct Data{array<int,7> sums;vector<pair<int,int>> vals;int tail;};
Data evaluate(const Card&C,int m){
 int f=(4*m%25)*(Q/25),sh=(2*m%25)*(Q/25),len=C.len;
 vector<pair<int,int>> V;
 for(int u=(m==1?13:1);u<=U;u++)if(gcd(u,m)==1){
  long long D=0;for(auto [a,b]:C.v)D+=prim((long long)u*b+sh,f)-prim((long long)u*a+sh,f);
  int M=divceil(D,u);V.push_back({M,u});
 }
 // periodic centered primitive oscillation f*(Q-f)/Q. All Q quantities exact.
 long long den=(long long)Q*(U+1);
 int tail=min<long long>(len,divceil((long long)f*len*(U+1)+(long long)C.v.size()*f*(Q-f),den));
 Data R;R.vals=V;R.tail=tail;
 for(int j=0;j<6;j++)V.push_back({tail,0});sort(V.rbegin(),V.rend());
 R.sums[0]=0;for(int k=1;k<=6;k++)R.sums[k]=R.sums[k-1]+V[k-1].first;
 return R;
}
vector<map<int,vector<Data>>> cache(924);
const vector<Data>& get(int i,int m){
 auto&cx=cache[i];auto it=cx.find(m);if(it!=cx.end())return it->second;
 vector<Data>D;for(auto&C:cards[i])D.push_back(evaluate(C,m));
 return cx.emplace(m,move(D)).first->second;
}
string hexout(Mask x){string s;for(int i=0;i<924;i+=4){int v=0;for(int j=0;j<4;j++)if(i+j<924 && x[i+j])v|=1<<j;s.push_back("0123456789abcdef"[v]);}while(s.size()>1&&s.back()=='0')s.pop_back();reverse(s.begin(),s.end());return s;}
Mask hexin(string s){Mask x;reverse(s.begin(),s.end());for(int i=0;i<(int)s.size();i++){int v=isdigit(s[i])?s[i]-'0':s[i]-'a'+10;for(int j=0;j<4;j++)if(v>>j&1)x.set(4*i+j);}return x;}
int main(int argc,char**argv){
 setup();ifstream in("input.out"),h("facets508.out");ofstream out("facets-fixed508.out"), bounded("facets-fixed508-bounds.txt");
 long long tested=0,rm=0,checks=0,roots=0;int types=0,high=0,one=0,oneRm=0;long long forced=0,allforced=0,m1forced=0,m1cases=0,rounds=0;string line, hl;
 struct Initial{vector<bitset<U+1>> a;vector<bool> tail;};map<array<int,8>,Initial> init;
 {ifstream ii("input507-bounds.txt");string l;while(getline(ii,l)){istringstream st(l);int c,i;array<int,8>K;st>>c>>i;K[0]=c;K[1]=i;for(int j=2;j<8;j++)st>>K[j];Initial v;size_t p=l.find('|');while(p!=string::npos){size_t n=l.find('|',p+1);string z=l.substr(p+1,n-p-1);replace(z.begin(),z.end(),':',' ');replace(z.begin(),z.end(),',',' ');istringstream ss(z);int m,k,t,u;ss>>m>>k>>t;bitset<U+1>b;while(ss>>u)b.set(u);v.tail.push_back(t);v.a.push_back(b);p=n;}init[K]=move(v);}}
 while(getline(in,line)&&getline(h,hl)){
  istringstream s(line), t(hl);int c,cc;array<int,6>M,N;s>>c;t>>cc;assert(c==cc);for(int i=0;i<6;i++){s>>M[i];t>>N[i];assert(M[i]==N[i]);}string mask,facets;s>>mask;t>>facets;
  Mask x=hexin(mask),y;bool m1=M[0]==1;
  vector<pair<int,int>> typesM;for(int m:M){if(typesM.empty()||typesM.back().first!=m)typesM.emplace_back(m,1);else typesM.back().second++;}
  struct Test{int tau;array<array<int,6>,6>w;};vector<Test>TT;
  {stringstream ss(facets);string p;while(getline(ss,p,';')){replace(p.begin(),p.end(),',',' ');istringstream z(p);Test t;t.w={};array<int,6>count{};for(int j=0;j<6;j++){int w;z>>w;int k=0;while(typesM[k].first!=M[j])k++;t.w[k][count[k]++]=w;}z>>t.tau;TT.push_back(t);}}
  for(int i=0;i<924;i++)if(x.test(i)){
   tested++;if(m1)one++;
   vector<const vector<Data>*> V;for(auto [m,k]:typesM)V.push_back(&get(i,m));bool ok=true;
   int G=V.size(), J=cards[i].size();
   vector<bitset<U+1>> allowed(G);vector<bool> tail(G,true);
   for(int k=0;k<G;k++)for(auto [mass,u]:(*V[k])[0].vals)allowed[k].set(u);
   array<int,8>K;K[0]=c;K[1]=i;for(int j=0;j<6;j++)K[j+2]=M[j];if(init.count(K)){allowed=init[K].a;tail=init[K].tail;}
   bool change=true;
   while(ok&&change){
    rounds++;change=false;
    vector<vector<array<int,7>>> top(G,vector<array<int,7>>(J));
    for(int k=0;k<G&&ok;k++){
     if(!tail[k] && (int)allowed[k].count()<typesM[k].second){ok=false;break;}
     for(int j=0;j<J;j++){
      vector<int> a;const auto&D=(*V[k])[j];for(auto [mass,u]:D.vals)if(allowed[k][u])a.push_back(mass);
      if(tail[k])for(int z=0;z<6;z++)a.push_back(D.tail);
      sort(a.rbegin(),a.rend());a.resize(6,0);top[k][j][0]=0;for(int z=1;z<=6;z++)top[k][j][z]=top[k][j][z-1]+a[z-1];
     }
    }
    if(!ok)break;
    for(int j=0;j<J&&ok;j++){
     int L=cards[i][j].len;
     for(auto&t:TT){
      int sum=0;array<int,6> con{},other{};for(int k=0;k<G;k++){for(int z=0;z<typesM[k].second;z++){int v=top[k][j][z+1]-top[k][j][z];con[k]+=t.w[k][z]*v;if(z+1<typesM[k].second)other[k]+=t.w[k][z+1]*v;}sum+=con[k];}
      checks++;
      if(sum<t.tau*L){ok=false;break;}
      for(int k=0;k<G;k++)if(t.w[k][0]){
       int numerator=t.tau*L-sum+con[k]-other[k];
       if(numerator<=0)continue;int need=divceil(numerator,t.w[k][0]);
       const auto&D=(*V[k])[j];
       if(tail[k]&&D.tail<need){tail[k]=false;change=true;}
       for(auto [mass,u]:D.vals)if(mass<need&&allowed[k][u]){allowed[k].reset(u);change=true;}
      }
     }
    }
   }
   if(ok){
    int f=0;for(int k=0;k<G;k++)if(!tail[k])f+=typesM[k].second;
    if(f){forced++;if(f==6)allforced++;bounded<<c<<" "<<i;for(int m:M)bounded<<" "<<m;
      for(int k=0;k<G;k++){bounded<<" | "<<typesM[k].first<<":"<<typesM[k].second<<":"<<tail[k]<<":";for(int u=1;u<=U;u++)if(allowed[k][u])bounded<<u<<",";}bounded<<"\n";}
    if(m1){m1cases++;if(!tail[0])m1forced++;}
   }
   if(ok){y.set(i);roots++;}else{rm++;if(m1)oneRm++;}
  }
  if(y.any()){out<<c;for(int m:M)out<<" "<<m;out<<" "<<hexout(y)<<"\n";types++;}
 }
 cerr<<"tested "<<tested<<" removed "<<rm<<" remaining "<<roots<<" types "<<types<<" checks "<<checks<<" order1 "<<one<<" order1removed "<<oneRm<<" forced "<<forced<<" allforced "<<allforced<<" m1forced "<<m1forced<<" m1cases "<<m1cases<<" rounds "<<rounds<<"\n";
}

```

### finish508.py

```python
from fractions import Fraction as F
from itertools import combinations,product
from collections import Counter
B=list(combinations(range(1,13),6));Q=693000
def good(v,t):return 25*min((t*v).numerator%(t*v).denominator,(-(t*v).numerator)%(t*v).denominator)>2*(t*v).denominator
# base intervals, integer endpoints
def intervals(B):
 E={0,Q//2}
 for v in B:
  for k in range(v+1):
   for s in [-2,2]:
    z=(25*k+s)*(Q//(25*v))
    if 0<=z<=Q//2:E.add(z)
 E=sorted(E)
 return [(a,b) for a,b in zip(E,E[1:]) if all(25*min(w*(a+b)%(2*Q),-w*(a+b)%(2*Q))>4*Q for w in B)]
def full(V):
 E={F(0),F(1,2)}
 for v in V:
  for k in range(v//2+1):
   for s in [-2,2]:
    z=F(25*k+s,25*v)
    if 0<=z<=F(1,2):E.add(z)
 E=sorted(E)
 for a,b in zip(E,E[1:]):
  t=(a+b)/2
  if all(good(v,t) for v in V):return t
 return None
stats=Counter();closed=[]
for line in open('facets-fixed508-bounds.txt'):
 h,*G=line.strip().split(' | ');c,i,*ms=map(int,h.split());G=[p.split(':') for p in G]
 if not all(g[2]=='0' for g in G):continue
 marks=[]
 for a,b in intervals(B[i]):
  for j in range(c):
   for k in [1,2,3]:marks.append((a*(4-k)+b*k+4*Q*j,4*Q*c))
 allcomb=[]
 for m,k,_,us in G:allcomb.append(list(combinations([int(u) for u in us.split(',') if u],int(k))))
 survive=[]
 for groups in product(*allcomb):
  V=tuple(c*b for b in B[i])+tuple(c//int(g[0])*u for g,group in zip(G,groups) for u in group)
  assert len(set(V))==12
  stats['tuples']+=1
  for x,d in marks:
   if all(25*min(v*x%d,-v*x%d)>2*d for v in V):break
  else:
   stats['full']+=1
   t=full(V)
   if t is None:survive.append(V)
 stats['survive']+=len(survive)
 print(c,i,ms,'survive',survive,flush=True)
 if not survive:closed.append((c,*ms,i))
print(stats)
open('closed508.txt','w').writelines(' '.join(map(str,x))+'\n' for x in closed)

```

### branch508.cc

```cpp
#define main old_main
#include "facets-fixed508.cc"
#undef main
struct Opt{int m,s;bool tail;bitset<U+1> allowed;};
struct Test{int tau,sum;array<int,6>w,ct,ct2;};
vector<Card> mkcards(array<int,6>B,vector<int>u){
 vector<int> V(B.begin(),B.end());V.insert(V.end(),u.begin(),u.end());vector<I>D;
 for(int v:V)for(int k=0;k<=v/2+1;k++){
  long long a=(long long)(25*k-2)*Q,b=(long long)(25*k+2)*Q,den=25*v;
  int lo=max(0LL,a<0?0:a/den),hi=min((long long)Q/2,divceil(b,den));
  if(lo<hi)D.emplace_back(lo,hi);
 }
 sort(D.begin(),D.end());vector<I>A;int x=0;
 for(auto [a,b]:D){if(a>x)A.emplace_back(x,a);x=max(x,b);}if(x<Q/2)A.emplace_back(x,Q/2);
 vector<Card>C;int len=0;for(auto [a,b]:A)len+=b-a;if(!len)return C;C.push_back({A,len});
 sort(A.begin(),A.end(),[](I a,I b){return a.second-a.first>b.second-b.first;});
 for(int j=0;j<min(3,(int)A.size());j++)C.push_back({{A[j]},A[j].second-A[j].first});
 if(A.size()>3)C.push_back({{A[0],A[1]},A[0].second-A[0].first+A[1].second-A[1].first});
 for(int n=3;n<=(int)A.size()&&n<=8;n++){vector<I>W(A.begin(),A.begin()+n);int l=0;for(auto [x,y]:W)l+=y-x;C.push_back({W,l});}
 return C;
}
vector<Test> tests(vector<Opt>&O,vector<int>&Gs,int n1){
 vector<int>M,gid;for(int j=1;j<(int)O.size();j++)for(int k=0;k<O[j].s;k++){M.push_back(O[j].m);gid.push_back(j-1);}
 int n=M.size(),cap=1;for(int i=0;i<n;i++)cap*=3;vector<Test>T;
 for(int code=1;code<cap;code++){
  int z=code;Test t;t.w.fill(0);t.ct.fill(0);t.ct2.fill(0);t.sum=0;bool ok=true,odd=false;
  for(int j=0;j<n;j++){t.w[j]=z%3;z/=3;t.sum+=t.w[j];if(t.w[j]==1)odd=true;if(j&&M[j]==M[j-1]&&t.w[j]>t.w[j-1])ok=false;}
  if(!ok||!odd)continue;
  t.tau=100;for(int g:Gs){int v=0;for(int j=0;j<n;j++)if(g>>(j+n1)&1)v+=t.w[j];t.tau=min(t.tau,v);}
  if(!t.tau)continue;
  for(int j=0;j<n;j++)if(t.w[j]){t.ct[gid[j]]++;if(t.w[j]==2)t.ct2[gid[j]]++;}
  T.push_back(t);
 }
 sort(T.begin(),T.end(),[](Test&a,Test&b){return a.sum*b.tau<b.sum*a.tau;});vector<Test>TT;
 for(auto t:T){bool dominated=false;for(auto u:TT){bool yes=true;for(int j=0;j<n;j++)if(u.w[j]*t.tau>t.w[j]*u.tau)yes=false;if(yes){dominated=true;break;}}if(!dominated)TT.push_back(t);}
 return TT;
}
bool test(array<int,6>B,vector<int>u,vector<Opt> O,vector<Test>&T,long long&checks,ostream&detail,bool noPattern){
 auto C=mkcards(B,u); if(C.empty())return true;
 if(noPattern)return false; if(T.empty())return true;
 O.erase(O.begin());int G=O.size(),J=C.size();
 vector<vector<Data>> V(G);for(int k=0;k<G;k++)for(auto&c:C)V[k].push_back(evaluate(c,O[k].m));
 bool ok=true,change=true;
 while(ok&&change){
  change=false;vector<vector<array<int,7>>> top(G,vector<array<int,7>>(J));
  for(int k=0;k<G&&ok;k++){
   if(!O[k].tail&&(int)O[k].allowed.count()<O[k].s){ok=false;break;}
   for(int j=0;j<J;j++){
    vector<int>a;for(auto [mass,v]:V[k][j].vals)if(O[k].allowed[v])a.push_back(mass);
    if(O[k].tail)for(int z=0;z<6;z++)a.push_back(V[k][j].tail);
    sort(a.rbegin(),a.rend());a.resize(6,0);top[k][j][0]=0;for(int z=1;z<=6;z++)top[k][j][z]=top[k][j][z-1]+a[z-1];
   }
  }
  for(int j=0;j<J&&ok;j++)for(auto&t:T){
   int L=C[j].len,sum=0;for(int k=0;k<G;k++)sum+=top[k][j][t.ct[k]]+top[k][j][t.ct2[k]];
   checks++;if(sum<t.tau*L){ok=false;break;}
   for(int k=0;k<G;k++)if(t.ct[k]){
    int num=t.tau*L-sum+top[k][j][t.ct[k]]+top[k][j][t.ct2[k]]-top[k][j][t.ct[k]-1]-(t.ct2[k]?top[k][j][t.ct2[k]-1]:0);
    if(num<=0)continue;int need=divceil(num,t.ct2[k]?2:1);
    if(O[k].tail&&V[k][j].tail<need){O[k].tail=false;change=true;}
    for(auto [mass,v]:V[k][j].vals)if(mass<need&&O[k].allowed[v]){O[k].allowed.reset(v);change=true;}
   }
  }
 }
 if(ok){for(auto&o:O){detail<<" | "<<o.m<<":"<<o.s<<":"<<o.tail<<":";for(int u=1;u<=U;u++)if(o.allowed[u])detail<<u<<",";}}return ok;
}
int main(){
 setup();map<array<int,7>,vector<int>> H;{ifstream q("high-all.out");string l;while(getline(q,l)){istringstream s(l);array<int,7>K;for(int&i:K)s>>i;string p;s>>p;stringstream ss(p);string z;while(getline(ss,z,','))H[K].push_back(stoi(z));}}
 ifstream in("facets-fixed508-bounds.txt");ofstream out("branch508-closed.txt"),sur("branch508-surviving-tuples.txt");string l;
 long long cases=0,tuples=0,passed=0,closed=0,checks=0;
 while(getline(in,l)){
  istringstream s(l);int c,i;array<int,7>K;s>>c>>i;K[0]=c;for(int j=1;j<7;j++)s>>K[j];if(K[1]!=1)continue;
  vector<Opt>O;size_t st=l.find('|');
  while(st!=string::npos){size_t next=l.find('|',st+1);string g=l.substr(st+1,next-st-1);replace(g.begin(),g.end(),':',' ');replace(g.begin(),g.end(),',',' ');istringstream a(g);Opt o;a>>o.m>>o.s>>o.tail;int u;while(a>>u)o.allowed.set(u);O.push_back(o);st=next;}
  if(O[0].tail)continue;int n1=O[0].s;vector<int>Gs;for(int g:H[K])if((g&((1<<n1)-1))==0)Gs.push_back(g);
  vector<Test>T=Gs.empty()?vector<Test>{}:tests(O,Gs,n1);bool any=false;vector<int>u;
  function<void(int)> rec=[&](int start){if((int)u.size()==n1){tuples++;stringstream detail;if(test(bases[i],u,O,T,checks,detail,Gs.empty())){any=true;passed++;sur<<c<<" "<<i;for(int j=1;j<7;j++)sur<<" "<<K[j];sur<<" | ";for(int z:u)sur<<z<<",";sur<<detail.str()<<"\n";}return;}for(int j=start;j<=U;j++)if(O[0].allowed[j]){u.push_back(j);rec(j+1);u.pop_back();}};
  cases++;rec(1);if(!any){closed++;out<<c;for(int j=1;j<7;j++)out<<" "<<K[j];out<<" "<<i<<"\n";}
 }
 cerr<<"cases "<<cases<<" tuples "<<tuples<<" passed "<<passed<<" closed "<<closed<<" checks "<<checks<<"\n";
}

```

### pair508.py

```python
from fractions import Fraction as F
from itertools import combinations
from math import floor,ceil,gcd
B=list(combinations(range(1,13),6));h=F(2,25)
def intersect(A,B):
 O=[];i=j=0
 while i<len(A) and j<len(B):
  a,b=A[i];c,d=B[j];l=max(a,c);r=min(b,d)
  if l<r:O.append((l,r))
  if b<d:i+=1
  else:j+=1
 return O
def subtract(A,B):
 O=[];i=0
 for a,b in A:
  while i<len(B) and B[i][1]<=a:i+=1
  j=i;l=a
  while j<len(B) and B[j][0]<b:
   c,d=B[j]
   if l<c:O.append((l,min(c,b)))
   l=max(l,d)
   if l>=b:break
   j+=1
  if l<b:O.append((l,b))
 return O
def bad(u):
 return [(max(F(0),(F(k)-h)/u),min(F(1,2),(F(k)+h)/u)) for k in range(u//2+2) if F(k)-h<F(u,2) and F(k)+h>0]
f=F(8,25);sh=F(4,25)
def high(u):
 return [(max(F(0),(F(k)-sh)/u),min(F(1,2),(F(k)+f-sh)/u)) for k in range(u//2+2) if F(k)-sh<F(u,2) and F(k)+f-sh>0]
def count(A):return sum((b-a for a,b in A),F(0))
from collections import Counter
stats=Counter();survivors=[];failed=[]
for line in open('branch508-surviving-tuples.txt'):
 a,us,g2,g3=line.strip().split(' | ');c,i,*ms=map(int,a.split());u1=int(us.rstrip(','));m,n,tail,bank=g2.split(':');assert m=='2' and n=='2'
 bank=set(int(x) for x in bank.split(',') if x);tail=int(tail)
 def allowed(u):return u%2==1 and (u in bank or (u>128 and tail))
 A=[(F(0),F(1,2))]
 for b in (*B[i],u1): A=subtract(A,bad(b))
 assert A
 W=max(b-a for a,b in A);L=count(A)
 cap=min(floor(2*f*(1-f)/((1-2*f)*W)),floor(2*len(A)*f*(1-f)/((1-2*f)*L)))
 keep=[]
 for u in range(1,cap+1):
  if not allowed(u):continue
  stats['first']+=1
  R=subtract(A,high(u))
  if not R:keep.append((u,0));continue
  bound=floor(f/max(b-a for a,b in R))
  if bound>1000000:keep.append((u,-1));continue
  for v in range(u+2,bound+1,2):
   if not allowed(v):continue
   stats['second']+=1
   if not subtract(R,high(v)):keep.append((u,v))
 print(c,i,u1,'cap',cap,'survive',keep,flush=True)
 if keep:survivors.append((c,i,*ms,u1,keep))
 else:failed.append((c,i,*ms,u1))
print(stats,'surviving',len(survivors))
open('pair508-surviving.txt','w').writelines(str(x)+'\n' for x in survivors)

```

### lpall508.py

```python
from itertools import combinations
from functools import lru_cache
from math import gcd,lcm
from collections import Counter
from pathlib import Path
import sys, numpy as np
from scipy.optimize import linprog
Q=693000;U=128;B=list(combinations(range(1,13),6))
def read(p):
 return {tuple(map(int,z[:-1])):int(z[-1],16) for l in open(p) if(z:=l.split())}
rows=read('facets-fixed508.out')
closed=set()
for p in ['closed508.txt','branch508-closed.txt']:
 for l in open(p):
  z=tuple(map(int,l.split()));closed.add((z[:-1],z[-1]))
assert not open('pair508-surviving.txt').read()
for l in open('branch508-surviving-tuples.txt'):
 a,*_=l.split(' | ');c,i,*ms=map(int,a.split());closed.add(((c,*ms),i))
for k,i in closed:
 assert rows[k]>>i&1
 rows[k]&=~(1<<i)
rows={k:v for k,v in rows.items() if v}
F={}
for l in open('facets508.out'):
 z=l.split();F[tuple(map(int,z[:7]))]=[tuple(map(int,p.split(','))) for p in z[7].split(';')]
A={}
for l in open('facets-fixed508-bounds.txt'):
 a,*g=l.strip().split(' | ');c,i,*ms=map(int,a.split());key=(c,*ms)
 if rows.get(key,0)>>i&1:
  A[key,i]={int(p[0]):(int(p[1]),int(p[2]),tuple(int(v) for v in p[3].split(',') if v)) for g0 in g if (p:=g0.split(':'))}
@lru_cache(None)
def intervals(i):
 E={0,Q//2}
 for b in B[i]:
  for k in range(b+1):
   for s in [-2,2]:
    z=(25*k+s)*(Q//(25*b))
    if 0<=z<=Q//2:E.add(z)
 E=sorted(E);R=[]
 for a,b in zip(E,E[1:]):
  if all(25*min(w*(a+b)%(2*Q),-w*(a+b)%(2*Q))>4*Q for w in B[i]):
   if R and R[-1][1]==a:R[-1]=(R[-1][0],b)
   else:R.append((a,b))
 return R
@lru_cache(maxsize=4000)
def mass(i,m):
 V=tuple(u for u in range(13 if m==1 else 1,U+1) if gcd(u,m)==1)
 A=np.array(intervals(i),dtype=np.int64);L=A[:,1]-A[:,0]
 f=4*m%25*(Q//25);sh=2*m%25*(Q//25);u=np.array(V,dtype=np.int64)
 def G(z):return z//Q*f+np.minimum(z%Q,f)
 D=(G(A[:,1,None]*u+sh)-G(A[:,0,None]*u+sh)+u-1)//u
 T=np.minimum(L,(f*L*(U+1)+f*(Q-f)+Q*(U+1)-1)//(Q*(U+1)))
 return V,D,T
def solve(key,i):
 ms=key[1:];types=list(sorted(set(ms)));sizes=[ms.count(m) for m in types];l=lcm(*sizes)
 I=intervals(i);L=np.array([b-a for a,b in I],dtype=np.int64);G=len(types)
 blocks=[];labels=[]
 for m,s in zip(types,sizes):
  V,D,T=mass(i,m)
  allowed=A.get((key,i),{}).get(m,(s,1,V))
  inds=[j for j,u in enumerate(V) if u in set(allowed[2])]
  V2=[V[j] for j in inds];D2=D[:,inds]
  if allowed[1]:D2=np.column_stack((D2,np.tile(T[:,None],(1,s))));V2 += [0]*s
  if len(V2)<s:return (0,None,0)
  blocks.append(D2);labels.append(V2)
 cuts=[];rhs=[]
 for facet in F[key]:
  groups=[sum(facet[j] for j,m1 in enumerate(ms) if m1==m)*(l//s) for m,s in zip(types,sizes)]
  cuts.append(np.concatenate([w*D for w,D in zip(groups,blocks)],axis=1))
  rhs.extend((facet[6]*l*L).tolist())
 raw=np.concatenate(cuts,axis=0);rhs=np.array(rhs,dtype=np.int64)
 den=np.tile(l*L,len(F[key]))
 N=raw.shape[1];eq=np.zeros((G,N+1))
 j=0
 for k,D in enumerate(blocks):eq[k,j:j+D.shape[1]]=1;j+=D.shape[1]
 c=np.zeros(N+1);c[-1]=1
 Aub=np.column_stack((-raw/den[:,None],-np.ones(len(den))))
 res=linprog(c,A_ub=Aub,b_ub=-rhs/den,A_eq=eq,b_eq=sizes,bounds=[(0,1)]*N+[(0,None)],method='highs',options={'time_limit':0.3})
 if not res.success:return -1,None,0
 if res.fun<1e-9:return 1,None,0
 # dual proposes nonnegative real weights on normalized inequalities.
 w=np.maximum(0,-res.ineqlin.marginals)/den
 for scale in [10**9,10**11,10**13]:
  t=np.rint(w*scale).astype(np.int64)
  # exact Python integer support, since scale may exceed native int64 bounds.
  jj=np.flatnonzero(t);assert all(t[j]>=0 for j in jj)
  v=[sum(int(t[j])*int(raw[j,k]) for j in jj) for k in range(N)]
  b=sum(int(t[j])*int(rhs[j]) for j in jj)
  support=0;j=0
  for s,D in zip(sizes,blocks):
   support+=sum(sorted(v[j:j+D.shape[1]],reverse=True)[:s]);j+=D.shape[1]
  if support<b:
   return 0,[(int(j),int(t[j])) for j in jj],b-support
 return -2,None,0
# sample at most 18 per type, include every surviving bounded group.
cases=[]
for key,mask in rows.items():
 ids=[i for i in range(924) if mask>>i&1]
 chosen=set(ids)
 chosen|={i for i in ids if (key,i) in A}
 for i in sorted(chosen):cases.append((key,i))
lo,hi=map(int,sys.argv[1:3]);stat=Counter();f=open(f'lpall508-{lo}.out','w')
if lo==0:print('total cases',len(cases),flush=True)
for j,(key,i) in enumerate(cases[lo:hi],lo):
 r,w,gap=solve(key,i);stat[r]+=1
 if r==0:
  f.write(' '.join(map(str,(*key,i)))+' | '+str(w)+' | '+str(gap)+'\n');f.flush()
 if j%50==0:print(j,stat,flush=True)
print('FINAL',stat,flush=True)

```

### replay-lp508.py

```python
# Independent integer certificate replay, without calling linprog.
from ast import literal_eval
import sys
sys.argv=['verify','0','0']
exec(open('lpall508.py').read().split('# sample at most')[0])
from pathlib import Path
n=0;mins=None
for p in sorted(Path('.').glob('lpall508-*.out')):
 for line in p.read_text().splitlines():
  h,cert,gap=line.split(' | ');*key,i=map(int,h.split());key=tuple(key);w=literal_eval(cert);gap=int(gap)
  assert rows[key]>>i&1 and w and all(t>=0 for _,t in w)
  ms=key[1:];types=sorted(set(ms));sizes=[ms.count(m) for m in types];ell=lcm(*sizes)
  I=intervals(i);J=len(I);target=0;coeff=[]
  for j,t in w:
   f=F[key][j//J];a,b=I[j%J];target+=t*f[6]*ell*(b-a)
   coeff.append((j%J,t,[sum(f[k] for k,m1 in enumerate(ms) if m1==m)*(ell//s) for m,s in zip(types,sizes)]))
  support=0
  for k,(m,s) in enumerate(zip(types,sizes)):
   V,D,T=mass(i,m);lookup={u:j for j,u in enumerate(V)}
   allowed=A.get((key,i),{}).get(m,(s,1,V));v=[]
   for u in allowed[2]:
    v.append(sum(t*c[k]*int(D[r,lookup[u]]) for r,t,c in coeff))
   if allowed[1]:
    z=sum(t*c[k]*int(T[r]) for r,t,c in coeff);v.extend([z]*s)
   assert len(v)>=s
   support+=sum(sorted(v,reverse=True)[:s])
  assert target-support==gap>0
  rows[key]&=~(1<<i);n+=1;mins=gap if mins is None else min(mins,gap)
rows={k:v for k,v in rows.items() if v}
def dump(p,R):open(p,'w').writelines(' '.join(map(str,k))+f' {v:x}\n' for k,v in R.items())
dump('lp508-bank.out',rows)
b=[]
for l in open('facets-fixed508-bounds.txt'):
 a,*_=l.split(' | ');c,i,*ms=map(int,a.split())
 if rows.get((c,*ms),0)>>i&1:b.append(l)
open('lp508-bounds.txt','w').writelines(b)
print('verified',n,'minimum positive integer gap',mins,'remaining',sum(v.bit_count() for v in rows.values()),'types',len(rows),'bounded',len(b))

```

### sub508.cc

```cpp
#include <bits/stdc++.h>

using namespace std;using Mask=bitset<924>;
const int Q=693000,U=128;
using I=pair<int,int>;
struct Card{vector<I> v;int len;};
vector<array<int,6>> bases; vector<vector<Card>> cards;
void gen(int start,vector<int>&v){
 if(v.size()==6){array<int,6>b;copy(v.begin(),v.end(),b.begin());bases.push_back(b);return;}
 for(int i=start;i<=12;i++){v.push_back(i);gen(i+1,v);v.pop_back();}
}
int mod(int x,int q){return (x%q+q)%q;}
long long divceil(long long x,long long y){return (x+y-1)/y;}
long long prim(long long x,int f){return (x/Q)*f+min<long long>(x%Q,f);}
void setup(){
 vector<int>v;gen(1,v);
 for(auto B:bases){
  set<int> e={0,Q/2};
  for(int b:B)for(int k=0;k<=b;k++)for(int s:{-2,2}){int z=(25*k+s)*(Q/(25*b));if(0<=z && z<=Q/2)e.insert(z);}
  vector<int> E(e.begin(),e.end());vector<I>A;
  for(int i=1;i<(int)E.size();i++){int a=E[i-1],b=E[i];bool ok=true;
   for(int w:B){int r=w*(a+b)%(2*Q);if(25*min(r,2*Q-r)<=4*Q){ok=false;break;}}
   if(ok){if(!A.empty()&&A.back().second==a)A.back().second=b;else A.emplace_back(a,b);}
  }
  vector<Card>C;int len=0;for(auto [a,b]:A)len+=b-a;C.push_back({A,len});
  for(auto [a,b]:A)C.push_back({{{a,b}},b-a});
  // Include unions of two longest intervals, when distinct.
  auto V=A;sort(V.begin(),V.end(),[](I a,I b){return a.second-a.first>b.second-b.first;});
  if(V.size()>2)C.push_back({{V[0],V[1]},V[0].second-V[0].first+V[1].second-V[1].first});
  // Adjacent blocks and largest-component prefixes; retain original cards.
  for(int a=0;a<(int)A.size();a++)for(int b=a+2;b<=(int)A.size();b++){
   if(a==0&&b==(int)A.size())continue;vector<I> W(A.begin()+a,A.begin()+b);int l=0;for(auto [x,y]:W)l+=y-x;C.push_back({W,l});
  }
  for(int k=3;k<(int)V.size();k++){vector<I>W(V.begin(),V.begin()+k);int l=0;for(auto [x,y]:W)l+=y-x;C.push_back({W,l});}
  // Positive subintervals, and synchronized phase fractions of every component.
  for(int div:{2,3,4}){
   vector<vector<I>> W(div);
   for(auto [a,b]:A)for(int j=0;j<div;j++){int x=a+(b-a)*j/div,y=a+(b-a)*(j+1)/div;if(x<y){C.push_back({{{x,y}},y-x});W[j].emplace_back(x,y);}}
   for(auto V:W){int L=0;for(auto [a,b]:V)L+=b-a;if(L)C.push_back({V,L});}
  }
  cards.push_back(move(C));
 }
}
struct Data{array<int,7> sums;vector<pair<int,int>> vals;int tail;};
Data evaluate(const Card&C,int m){
 int f=(4*m%25)*(Q/25),sh=(2*m%25)*(Q/25),len=C.len;
 vector<pair<int,int>> V;
 for(int u=(m==1?13:1);u<=U;u++)if(gcd(u,m)==1){
  long long D=0;for(auto [a,b]:C.v)D+=prim((long long)u*b+sh,f)-prim((long long)u*a+sh,f);
  int M=divceil(D,u);V.push_back({M,u});
 }
 // periodic centered primitive oscillation f*(Q-f)/Q. All Q quantities exact.
 long long den=(long long)Q*(U+1);
 int tail=min<long long>(len,divceil((long long)f*len*(U+1)+(long long)C.v.size()*f*(Q-f),den));
 Data R;R.vals=V;R.tail=tail;
 for(int j=0;j<6;j++)V.push_back({tail,0});sort(V.rbegin(),V.rend());
 R.sums[0]=0;for(int k=1;k<=6;k++)R.sums[k]=R.sums[k-1]+V[k-1].first;
 return R;
}
vector<map<int,vector<Data>>> cache(924);
const vector<Data>& get(int i,int m){
 auto&cx=cache[i];auto it=cx.find(m);if(it!=cx.end())return it->second;
 vector<Data>D;for(auto&C:cards[i])D.push_back(evaluate(C,m));
 return cx.emplace(m,move(D)).first->second;
}
string hexout(Mask x){string s;for(int i=0;i<924;i+=4){int v=0;for(int j=0;j<4;j++)if(i+j<924 && x[i+j])v|=1<<j;s.push_back("0123456789abcdef"[v]);}while(s.size()>1&&s.back()=='0')s.pop_back();reverse(s.begin(),s.end());return s;}
Mask hexin(string s){Mask x;reverse(s.begin(),s.end());for(int i=0;i<(int)s.size();i++){int v=isdigit(s[i])?s[i]-'0':s[i]-'a'+10;for(int j=0;j<4;j++)if(v>>j&1)x.set(4*i+j);}return x;}
int main(int argc,char**argv){
 setup();ifstream in("lp508-bank.out"),h("facets508.out");ofstream out("sub508.out"), bounded("sub508-bounds.txt");
 long long tested=0,rm=0,checks=0,roots=0;int types=0,high=0,one=0,oneRm=0;long long forced=0,allforced=0,m1forced=0,m1cases=0,rounds=0;string line, hl;
 struct Initial{vector<bitset<U+1>> a;vector<bool> tail;};map<array<int,8>,Initial> init;
 {ifstream ii("lp508-bounds.txt");string l;while(getline(ii,l)){istringstream st(l);int c,i;array<int,8>K;st>>c>>i;K[0]=c;K[1]=i;for(int j=2;j<8;j++)st>>K[j];Initial v;size_t p=l.find('|');while(p!=string::npos){size_t n=l.find('|',p+1);string z=l.substr(p+1,n-p-1);replace(z.begin(),z.end(),':',' ');replace(z.begin(),z.end(),',',' ');istringstream ss(z);int m,k,t,u;ss>>m>>k>>t;bitset<U+1>b;while(ss>>u)b.set(u);v.tail.push_back(t);v.a.push_back(b);p=n;}init[K]=move(v);}}
 map<array<int,7>,string> fm;while(getline(h,hl)){istringstream z(hl);array<int,7>K;for(int&v:K)z>>v;fm[K]=hl;}
 while(getline(in,line)){istringstream zz(line);array<int,7>K0;for(int&v:K0)zz>>v;hl=fm.at(K0);
  istringstream s(line), t(hl);int c,cc;array<int,6>M,N;s>>c;t>>cc;assert(c==cc);for(int i=0;i<6;i++){s>>M[i];t>>N[i];assert(M[i]==N[i]);}string mask,facets;s>>mask;t>>facets;
  Mask x=hexin(mask),y;bool m1=M[0]==1;
  vector<pair<int,int>> typesM;for(int m:M){if(typesM.empty()||typesM.back().first!=m)typesM.emplace_back(m,1);else typesM.back().second++;}
  struct Test{int tau;array<array<int,6>,6>w;};vector<Test>TT;
  {stringstream ss(facets);string p;while(getline(ss,p,';')){replace(p.begin(),p.end(),',',' ');istringstream z(p);Test t;t.w={};array<int,6>count{};for(int j=0;j<6;j++){int w;z>>w;int k=0;while(typesM[k].first!=M[j])k++;t.w[k][count[k]++]=w;}z>>t.tau;TT.push_back(t);}}
  for(int i=0;i<924;i++)if(x.test(i)){
   tested++;if(m1)one++;
   vector<const vector<Data>*> V;for(auto [m,k]:typesM)V.push_back(&get(i,m));bool ok=true;
   int G=V.size(), J=cards[i].size();
   vector<bitset<U+1>> allowed(G);vector<bool> tail(G,true);
   for(int k=0;k<G;k++)for(auto [mass,u]:(*V[k])[0].vals)allowed[k].set(u);
   array<int,8>K;K[0]=c;K[1]=i;for(int j=0;j<6;j++)K[j+2]=M[j];if(init.count(K)){allowed=init[K].a;tail=init[K].tail;}
   bool change=true;
   while(ok&&change){
    rounds++;change=false;
    vector<vector<array<int,7>>> top(G,vector<array<int,7>>(J));
    for(int k=0;k<G&&ok;k++){
     if(!tail[k] && (int)allowed[k].count()<typesM[k].second){ok=false;break;}
     for(int j=0;j<J;j++){
      vector<int> a;const auto&D=(*V[k])[j];for(auto [mass,u]:D.vals)if(allowed[k][u])a.push_back(mass);
      if(tail[k])for(int z=0;z<6;z++)a.push_back(D.tail);
      sort(a.rbegin(),a.rend());a.resize(6,0);top[k][j][0]=0;for(int z=1;z<=6;z++)top[k][j][z]=top[k][j][z-1]+a[z-1];
     }
    }
    if(!ok)break;
    for(int j=0;j<J&&ok;j++){
     int L=cards[i][j].len;
     for(auto&t:TT){
      int sum=0;array<int,6> con{},other{};for(int k=0;k<G;k++){for(int z=0;z<typesM[k].second;z++){int v=top[k][j][z+1]-top[k][j][z];con[k]+=t.w[k][z]*v;if(z+1<typesM[k].second)other[k]+=t.w[k][z+1]*v;}sum+=con[k];}
      checks++;
      if(sum<t.tau*L){ok=false;break;}
      for(int k=0;k<G;k++)if(t.w[k][0]){
       int numerator=t.tau*L-sum+con[k]-other[k];
       if(numerator<=0)continue;int need=divceil(numerator,t.w[k][0]);
       const auto&D=(*V[k])[j];
       if(tail[k]&&D.tail<need){tail[k]=false;change=true;}
       for(auto [mass,u]:D.vals)if(mass<need&&allowed[k][u]){allowed[k].reset(u);change=true;}
      }
     }
    }
   }
   if(ok){
    int f=0;for(int k=0;k<G;k++)if(!tail[k])f+=typesM[k].second;
    if(f){forced++;if(f==6)allforced++;bounded<<c<<" "<<i;for(int m:M)bounded<<" "<<m;
      for(int k=0;k<G;k++){bounded<<" | "<<typesM[k].first<<":"<<typesM[k].second<<":"<<tail[k]<<":";for(int u=1;u<=U;u++)if(allowed[k][u])bounded<<u<<",";}bounded<<"\n";}
    if(m1){m1cases++;if(!tail[0])m1forced++;}
   }
   if(ok){y.set(i);roots++;}else{rm++;if(m1)oneRm++;}
  }
  if(y.any()){out<<c;for(int m:M)out<<" "<<m;out<<" "<<hexout(y)<<"\n";types++;}
 }
 cerr<<"tested "<<tested<<" removed "<<rm<<" remaining "<<roots<<" types "<<types<<" checks "<<checks<<" order1 "<<one<<" order1removed "<<oneRm<<" forced "<<forced<<" allforced "<<allforced<<" m1forced "<<m1forced<<" m1cases "<<m1cases<<" rounds "<<rounds<<"\n";
}

```
