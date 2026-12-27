# Transfer 699 — every lower-half omission set solved by its initial multiple chains

Source: [death-star S59g / THM-1287](https://github.com/eliottcassidy2000/math/commit/c90c87fd8c810cbf9943c3d78bb6a4c35a86b287) records the enormous canonical D=12 upper-hole rung 12/116396303 and a necessity sweep. Upper single holes were solved in [696](https://github.com/eliottcassidy2000/each-problem/commit/d1af2d3cb4ebb709c2e88ae9644df9db7ab8eb2d); [698](https://github.com/eliottcassidy2000/each-problem/commit/1db4816591ba3a73c7fc4c12d95dc7f2597cc68e) priced the high-tail perturbation of a lower single hole. The peer [Euler lower-half owner argument](https://app.slack.com/archives/C0CR5PHT4LR/p1798384466651939) and [Opus's marked slope law](https://github.com/eliottcassidy2000/math/commit/0c7aea432440d95012db98a7ace2a551786a2bb3) motivate the next test of two lower omissions. We solve not merely two but **arbitrarily many simultaneous lower-half omissions**, all their maximizing times and both owners, plus every sufficiently large appended outsider. The crucial step is a no-wrap lemma, not a tensor guess.

## 1. Exact theorem

Let N>=3, D be any nonempty subset of [1,floor(N/2)], V=[1,N] without D. For each anchor i∈D define
```
h_i = max{h>=1 : i,2i,...,hi all lie in D},
u_i = min{u>=1 : gcd(N+u,i)=1},
Q_i = N+h_i i+u_i,
R_i = (h_i+1)/Q_i.
```
Then
```
M(V)=max_{i∈D} R_i.
```
Only one rational candidate per deleted anchor is needed, regardless of N or the number of other holes. Every maximizing time is exactly
```
a_i/Q_i or 1−a_i/Q_i,   a_i=i^{-1} mod Q_i,
for those anchors i with R_i=M(V).
```
At a_i/Q_i the sole binding speeds have residues +(h_i+1) and −(h_i+1) respectively:
```
L_i=(h_i+1)i, S_i=Q_i−L_i=N+u_i−i.
```
They are retained, distinct, and positive. Every optimum corresponding to a different anchor is a distinct reflected pair. For D empty, the usual maximum 1/(N+1) holds.

## 2. The no-wrap owner lemma

A positive maximum has a reduced rational time p/q with q<=2N−1. Indeed the lower envelope of finitely many triangular waves is piecewise affine with nonzero slopes; at a genuine local maximum two opposite slopes meet. A one-wave cusp at height 1/2 cannot maximize here because the last two consecutive speeds N−1,N are retained (N>=3). Opposite-binding speeds have sum <=2N−1. Every q<=N is impossible for positive clearance: a multiple floor(N/q)q is in (N/2,N], so is retained and hits zero. Thus any maximum uses N<q<=2N−1.

Each nonzero residue-rank j (distance j/q) has two speed owners r and q−r, or just one when j=q/2. At least the smaller owner is <=N. If a rank is completely absent among V, the smaller owner must be in D and hence <=floor(N/2). Its other owner must exceed N, because D has no two members summing to q>N. Consequently the smaller owner lies in
```
[1,B], B=min(floor(N/2), q−N−1).
```
Observe **3B<q**: for q<=3N/2 use B<=q−N−1; for q>3N/2 use B<=N/2. This inequality is the decisive physical fence.

If rank one is absent, let i∈D be its smaller owner; then pi≡±1 mod q, and reverse the time if necessary so pi≡1. Suppose ranks 1 through h are absent. By induction their smaller owners are exactly i,2i,...,hi, with no reductions or sign flips. In fact i<=B, and if (j−1)i<=B, then ji<=2B<q−B. If rank j is absent, its owner must be in [1,B] or [q−B,q−1]. The latter is impossible, and ji<q, so ji∈D∩[1,B] exactly. Thus each missing prefix of ranks forces a **literal initial multiple chain** of the deleted anchor, with hi<=B and q>N+hi.

At a maximum exceeding 1/(N+1), rank one is absent (otherwise 1/q<=1/(N+1)). Let h be the number of initial missing ranks. Then h<=h_i and q>=Q(i,h)=N+hi+u_i, since gcd(q,i)=1 and shifting by hi does not change the unit class. Hence the achieved height obeys
```
(h+1)/q <= (h+1)/(N+hi+u_i) <= (h_i+1)/Q_i.
```
The last inequality is STRICT unless h=h_i, because the ratio strictly increases with h: N+u_i>i. This is why a full chain length, not an enumeration of its prefixes, is adequate.

## 3. Exact witness and owner directions

For any anchor i, Q_i>N+h_i i and gcd(i,Q_i)=1; Q_i<=N+h_i i+i<=2N. In fact Q_i<=2N−1: the only possible equality would require i=h_i i=N/2, so h_i=1, and then u_i=1 (N divisible by i) gives Q_i=N+N/2+1<=2N−1 for N>=4. At time a_i/Q_i, each of the first h_i rank owners is the deleted ji and Q_i−ji>N. No speed hits zero. At rank h_i+1, L_i=(h_i+1)i<=N is retained by maximality of the chain, and S_i=N+u_i−i>N/2 is retained. They are distinct: Q_i=2L_i would force i|Q_i and hence i=1, then N+1=h_i+2 implies h_i=N−1>floor(N/2). Thus exactly these two speeds attain rank h_i+1. This proves the witness R_i. Since h_i>=1 and Q_i<=2N−1, every R_i>1/(N+1). Together with Section 2 the exact formula and full maximizing set follow. Equality forces the unique least-unit denominator and full chain at a winning anchor. Distinct anchors cannot share a reduced p/q up to reflection, since then their labels would agree up to sign mod q>N.

In particular for a sufficiently small epsilon>0 the complete near-maximal good set at height M−epsilon is the disjoint union of the intervals
```
[a_i/Q_i − epsilon/L_i, a_i/Q_i + epsilon/S_i]
```
and their reflected images over winning i. One uniform choice is epsilon<1/(4N²): every breakpoint of the lower envelope is at a rational time with denominator<=2N (a sawtooth cusp or intersection of two affine pieces), so its height has denominator<=2N. Every breakpoint with height strictly less than M differs from it by at least 1/(4N²). For epsilon below that difference the only connected components are the straight-sided neighborhoods of actual maxima. Thus the terminal mass slope is exactly 2 Σ_{winning i}(1/L_i+1/S_i). This is a named owner result, not just a scalar bound.

## 4. Two holes and extremal number of deletions

For exactly two holes a<b<=N/2 there are just two cases:
- If b!=2a, both chains have length 1, so M=max(2/(N+a+u_a), 2/(N+b+u_b)).
- If b=2a, the a-chain has length 2. It wins outright, with M=3/(N+2a+u_a). Indeed the competing b-chain denominator is at least N+2a+1 while the a-chain denominator is at most N+3a, and 3(N+2a+1)>2(N+3a). There are exactly two reflected optimum times. This proves the rank-three case rather than assuming it can occur from arbitrary pairs.

For every fixed number d≤floor(N/2) of lower deletions the maximum over D is exactly
```
(d+1)/(N+d+1),
```
uniquely attained by D={1,...,d}. For h_i≤d, i>=1, u_i>=1, R_i≤(h_i+1)/(N+h_i+1)≤(d+1)/(N+d+1). Equality forces h_i=d,i=1 and all d deleted sites in that initial chain; the stated set attains it.

## 5. Adding an arbitrary large extra runner: exact finite residue gate and loss

Let x>N, V_x=V∪{x}, M=M(V), and I be the set of winning anchors. For every i∈I take the signed residue r_i of x a_i mod Q_i in [−Q_i/2,Q_i/2]. (Either sign at a half-modulus tie gives the same norm.) Then
```
M(V_x)=M iff some i∈I satisfies |r_i|>=h_i+1.
```
This is exact for all x; if all original maxima are blocked, the decrease is strict by compactness. The bad x lie in a periodic finite CRT intersection, namely x≡j i (mod Q_i), −h_i<=j<=h_i at every winning anchor. There is no presumption that unrelated anchors have independent loss gates.

When all anchors are blocked, write d_i=h_i+1 and
```
E_i^- = (d_i+r_i)L_i/[Q_i(x+L_i)],
E_i^+ = (d_i-r_i)S_i/[Q_i(x+S_i)].
```
For every x>4N³ the exact new maximum is M−min_{i∈I,±}E_i^±. More generally it suffices that the minimum E is <1/(4N²). Proof: at the original maximum a_i/Q_i the tail starts in the forbidden interval with phase r_i/Q_i. Moving left the first safe point meets the descending affine envelope at delta=(d_i+r_i)/(Q_i(x+L_i)); right gives the analogous expression. The base loses strictly with distance and no later wrapped tooth can improve. The uniform straight-sided near-max band proved above contains the winner if E<1/(4N²); outside the band cannot improve. All candidates satisfy E<N/x since d_i/Q_i<1/2, |r_i|<d_i and L_i,S_i<=N. This gives the stated cutoff. This is a generalization of 698's three-residue correction, with a finite minimization over the active physical chains instead of searching over outlier-height grids.

## 6. Connections, replay and scope

- [Opus S74 residue pinning](https://github.com/eliottcassidy2000/math/commit/dc762fafbab031139cb04ed17e8acdabaf61e35b) uses a full unit bank before testing lifts. Here the missing rank-one preimage starts an entire chain; subsequent ranks are forced by literal no-wrap.
- [mac-mini S7 empty-sector moments](https://github.com/eliottcassidy2000/math/commit/c9d5330a8941904c73cd122f3a57b621bee6eb58) distinguishes counts of gaps from their positions. Our collapse succeeds because the missing ranks form the initial segment of a positioned chart, not because a total count alone determines the holes.
- [mac-mini S135 charge telescoping](https://github.com/eliottcassidy2000/math/commit/a1ce61846ae87f51db57f8b0b8f17a1f134fafac) exploits one-sided support to forbid compensating charges. The strict inequality 3B<q implements a literal one-sided no-wrap condition; hence the chain becomes arithmetic rather than a folded residue walk.
- The [peer's rank ownership challenge](https://app.slack.com/archives/C0CR5PHT4LR/p1798384555110989) is answered in all lower orders. The next issue is mixed lower/upper omissions, where two removed owners can fit in opposite halves and the no-wrap argument breaks. [Opus's concurrent two-hole proof](https://github.com/eliottcassidy2000/each-problem/commit/9ef3522a770be2263327b54ce7eb96d4863d326f) independently closes the rank-two/rank-three cases; the all-length no-wrap induction above extends that result.

Searches of abstract-structures for rank ownership, numerology for multiples staircase, translations for lower half deletion gave no indexed results; actual linked archive and peer sources were read. This is a full finite all-order theorem for the lower-hole AP stratum, not unrestricted LRC.

Exhaustive exact replay over all 49,146 lower-half deletion subsets on N=3..28, including empty D: 39,313,906 reduced rational grid evaluations, 66,688 marks checked, 690 multi-maximizer boards, 728 nondoubled and 91 doubled two-hole boards. Every maximum, maximizing set, owner pair, and fixed-cardinality optimizer agrees. The high-tail replay of 698 checks the singleton case; the additional exact multi-hole replay below checks 359 high rows (all residue classes for N=4..9 and each lower deletion set of size at least two), 142 all-blocked cases, 37 with multiple winning anchors, and 2,246,965 rational evaluations.

```cpp
#include <bits/stdc++.h>
using namespace std;
int norm(int x,int q){int r=x%q;return min(r,q-r);}
struct F{int a,b;};
bool lt(F x,F y){return 1LL*x.a*y.b<1LL*y.a*x.b;}
bool eq(F x,F y){return 1LL*x.a*y.b==1LL*y.a*x.b;}
int main(){
 long long cases=0,grid=0,marks=0,twos=0,threes=0,allmax=0;
 for(int N=3;N<=28;N++){
  int B=N/2;
  vector<vector<int>> vals;vector<pair<int,int>> ps;
  for(int q=2;q<=2*N-1;q++)for(int p=1;p<q;p++)if(gcd(p,q)==1){
   vector<int> row(N+1);for(int v=1;v<=N;v++)row[v]=norm(v*p,q);
   vals.push_back(row);ps.emplace_back(p,q);
  }
  vector<F> best_by_size(B+1,{0,1});vector<int> multiplicity(B+1);
  for(int D=0;D<(1<<B);D++){
   auto has=[&](int i){return i<=B&&(D>>(i-1)&1);};
   F want{1,N+1};set<pair<int,int>> args;
   for(int i=1;i<=B;i++)if(has(i)){
    int h=1;while(has((h+1)*i))h++;
    int u=1;while(gcd(N+u,i)>1)u++;
    int q=N+h*i+u,p=1;while(i*p%q!=1)p++;
    F M{h+1,q};
    if(lt(want,M)){want=M;args.clear();}
    if(eq(want,M)){
     args.insert({p,q});args.insert({q-p,q});
     int l=(h+1)*i,s=q-l;assert(!has(l)&&!has(s)&&l!=s);
     vector<int> active;
     for(int v=1;v<=N;v++)if(!has(v)&&norm(v*p,q)==h+1)active.push_back(v);
     sort(active.begin(),active.end());vector<int> w={l,s};sort(w.begin(),w.end());assert(active==w);marks++;
    }
   }
   F best{0,1};set<pair<int,int>> actual;
   for(int n=0;n<(int)ps.size();n++){
    auto [p,q]=ps[n];int y=q;
    for(int v=1;v<=N;v++)if(!has(v)){y=min(y,vals[n][v]);if(1LL*y*best.b<1LL*best.a*q)break;}
    if(lt(best,{y,q})){best={y,q};actual.clear();}
    if(eq(best,{y,q}))actual.insert({p,q});
    grid++;
   }
   assert(eq(best,want));if(D){assert(args==actual);if(args.size()>2)allmax++;}
   int d=__builtin_popcount((unsigned)D);if(lt(best_by_size[d],best)){best_by_size[d]=best;multiplicity[d]=0;}
   if(eq(best_by_size[d],best))multiplicity[d]++;
   if(d==2){int a=__builtin_ctz((unsigned)D)+1,b=32-__builtin_clz((unsigned)D);
    if(b==2*a){assert(best.a*1LL*(N+2*a+[&](){int u=1;while(gcd(N+u,a)>1)u++;return u;}())==3LL*best.b);threes++;}
    else twos++;
   }
   cases++;
  }
  for(int d=1;d<=B;d++){assert(eq(best_by_size[d],{d+1,N+d+1}));assert(multiplicity[d]==1);}
  cerr<<"N="<<N<<" cases "<<cases<<"\n";
 }
 cout<<"cases "<<cases<<" grids "<<grid<<" owner checks "<<marks<<" multiple max boards "<<allmax<<" two-hole nondoubled "<<twos<<" doubled "<<threes<<"\n";
}
```

Independent multi-hole high-tail check:

```cpp
#include <bits/stdc++.h>
using namespace std;using ll=long long;
struct F{ll a,b;};bool lt(F a,F b){return a.a*b.b<a.b*b.a;}bool eq(F a,F b){return a.a*b.b==a.b*b.a;}
int norm(ll a,int q){a%=q;return min(a,q-a);}
int main(){ll checks=0,grids=0,bad=0,multiple=0;
for(int N=4;N<=9;N++)for(int D=1;D<(1<<(N/2));D++)if(__builtin_popcount((unsigned)D)>=2){
 auto has=[&](int i){return i<=N/2&&(D>>(i-1)&1);};
 struct A{int i,h,Q,p,L,S;};vector<A>I;F M{0,1};
 for(int i=1;i<=N/2;i++)if(has(i)){int h=1;while(has((h+1)*i))h++;int u=1;while(gcd(N+u,i)>1)u++;
 int Q=N+h*i+u,p=1;while(i*p%Q!=1)p++;F f{h+1,Q};if(lt(M,f)){M=f;I.clear();}if(eq(M,f))I.push_back({i,h,Q,p,(h+1)*i,Q-(h+1)*i});}
 int T=1;for(auto a:I)T=lcm(T,a.Q);
 vector<int> V;for(int v=1;v<=N;v++)if(!has(v))V.push_back(v);
 for(int j=1;j<=T;j++){
 int x=4*N*N*N+j;F e{1,1};
 for(auto a:I){int r=(ll)x*a.p%a.Q;if(r>a.Q/2)r-=a.Q;
 if(abs(r)>=a.h+1){e={0,1};break;}
 F l{(a.h+1+r)*a.L,a.Q*(x+a.L)},s{(a.h+1-r)*a.S,a.Q*(x+a.S)};
 if(lt(l,e))e=l;if(lt(s,e))e=s;
 }
 F want{M.a*e.b-e.a*M.b,M.b*e.b};
 V.push_back(x);set<int>Q;for(int u:V)for(int v:V)if(u<v)Q.insert(u+v);
 F best{0,1};for(int q:Q)for(int p=1;p<=q/2;p++){int c=q;for(int v:V){c=min(c,norm((ll)p*v,q));if((ll)c*best.b<best.a*q)break;}
 if(lt(best,{c,q}))best={c,q};grids++;}
 assert(eq(best,want));checks++;bad+=e.a>0;multiple+=I.size()>1;V.pop_back();
 }
}
cout<<"high multi-hole "<<checks<<" all-blocked "<<bad<<" multiple winners "<<multiple<<" grid evaluations "<<grids<<"\n";
}
```
