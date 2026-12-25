# Transfer 378 — Mac-mini S114: endpoint-faithful fragmentation and exact closure through five outliers

[Source checkpoint](https://github.com/eliottcassidy2000/math/commit/778c2db1016f7bf621cb1bd3a98bd18cf72c9612), [THM-882](https://github.com/eliottcassidy2000/math/blob/778c2db1016f7bf621cb1bd3a98bd18cf72c9612/01-canon/theorems/THM-882-fragmentation-lemma-726-rigorized.md), [archived exact code](https://github.com/eliottcassidy2000/math/blob/778c2db1016f7bf621cb1bd3a98bd18cf72c9612/04-computation/thm726_rigorization_macmini_S114.py). The archived covering bank demands that each q∈{2,...,14} divides some speed; P=S∩[1,12], W=S−P, j=|W|. The archive reports j≤4 complete, j=5,6 in progress. Its proof assumes previous LRC rungs and uses positive interval length when the stated premise only guarantees nonemptiness. Its code drops singleton good components. We repair both issues, strengthen the fragmentation estimate (using transfer 374's exact single-grid cap), and independently close the strict M<1/13 exclusion for j=2,3,4,5. This is a covering-stratum result only; j=6 not claimed complete here and no unrestricted LRC14 proof.

## 1. Keep closed points

G_X={t∈[0,1]: ||wt||≥1/13 for all w∈X}. For every new positive integer w intersect each closed component [x,y] with the finitely many intervals

> [(13a+1)/(13w),(13a+12)/(13w)], floor(wx)≤a≤floor(wy).

Keep EVERY nonempty intersection, including singletons. This is exactly G_(X∪{w}), by definition of distance to the nearest integer. Strict M<1/13 iff the closed set is empty.

The archived code's filter v>u loses actual witnesses. For example P=[1,11], then w=25 leaves both nonzero intervals and points, and z=36 destroys every positive interval but leaves exactly t=a/13, a=1,...,12. Thus an interval-only algorithm reports strict cover falsely. This sequence does NOT satisfy the full q≤14 covering filter; it is a direct failure test for the geometric routine, not a counterexample to the covering theorem. Even the case P=[1,11], w=14 has mixed components with largest length 1/143.

The assumption "nonempty" does not imply max component length positive: G_[1,12] consists precisely of these twelve points. Indeed the thirteen residues 0,t,...,12t must be spaced by at least 1/13; their cyclic gaps sum to 1, so they form the 13-grid, and t is a nonzero multiple of 1/13. Any final speed divisible by 182 then removes all twelve points while supplying both required missing moduli. This example has j=1, outside the asserted multi-killer range, but demonstrates why the abstract inference from LRC nonemptiness to a positive-length bound is invalid.

## 2. A stronger conditional length fence

For b=2/13, let I have length L and write wL=q+r, q integer, 0≤r<1. A periodic interval grid of bad fraction b meets I in measure at most (bq+min(b,r))/w. Complete periods contribute bq; an interval of fractional length r meets a single period's bad arc in at most min(b,r) after wraparound. Hence
```
|I∩Bad(w)| ≤ bL + b(1-b)/w.
```
If r0 remaining outliers cover I and r0≤6, and s is their smallest speed, then
```
(1-r0 b)L ≤ b(1-b) Σ 1/w ≤ b(1-b) r0/s
s ≤ 22 r0/[13(13-2r0)L].
```
This improves the archival 2r0/[(13-2r0)L] by the factor 11/13. Use L the largest positive component of the current exact G. With one remaining speed w, any positive component must be inside a single OPEN arc; hence w<2/(13L) strictly. If no component has positive length, this bound is not used.

For the covering filter only maximal divisibility moduli 8,9,10,11,12,13,14 need be retained; every q≤14 divides one of these (including 1). The last speed must be a multiple of the lcm of the missing moduli. If its minimum possible value is w*, no residual component can have length ≥2/(13w*). Further, the exact final test on each [x,y] is that the open interval (wy−1/13,wx+1/13) contain an integer, i.e. ceil(wx+1/13)−1>wy−1/13. This includes x=y and does not round away equality.

## 3. Finite-state repair for a point-only residual

Even if a prefix has empty good set or only singleton points, the search can be made finite **as a decision procedure**, without assuming any smaller LRC rung. Let Q be the lcm of the denominators of those points, the remaining required covering moduli, and the gcd of all prefix speeds. All future tests on singleton points and all divisibility and primitivity tests depend only on residue classes mod Q. The set of surviving singleton points never grows. Every future increasing tuple can be replaced in each slot by the least integer ≥the previous replacement+1 (and ≥the current lower bound in the first slot) with the same residue modulo Q. Each new step costs at most Q, so the whole periodic suffix is represented by finitely many choices bounded by the current lower bound plus r0 Q. The empty-set case is identical with no point denominators. This preserves the **existence** of an admissible tuple, not finiteness of the actual set of violating speed lists. Thus either the length bound applies, or a finite residue suffix decides the remaining slots. The C++ replay below flags a degenerate node rather than pretending it is excluded; none occur in the completed bank. This proves the reported scope without any global LRC hypothesis.

## 4. Completed bank

All 12,66,220,495 cores for j=2,3,4,5 were included. The exact recursion uses either the bound above or (for one speed) the strict width bound, with missing moduli and gcd tracked. All speeds are strictly increasing. Early rejection processes closed intersections one at a time: for r0≥2 after selecting w, the next lower bound is w+1, hence a component longer than 22(r0−1)/[13(13−2(r0−1))(w+1)] has no continuation, and for one remaining speed use 2/(13w*) with strict equality rejection. These rejected branches need not construct the rest of the list.

| j | Unpruned prefix nodes | Mixed-dimensional nodes in unpruned tree | Candidate last speeds | Degenerate-only nodes | Strict primitive violations |
|---:|---:|---:|---:|---:|---:|
|2|273|247|12|0|0|
|3|11,941|9,713|356|0|0|
|4|291,064|224,519|3,404|0|0|
|5|8,748,306|6,951,518|16,424|0|0|

The pruned replay keeps respectively 18,1,028,28,432,803,463 nodes and rejects 255,10,913,262,632,7,944,843 children in their construction. Its mixed counts are 13,868,23,222,664,555; last-speed counts and zero violations agree exactly. Maximum selected nonfinal outlier in the unpruned and pruned runs is 58,97,161,352 respectively. These integer endpoints fit comfortably in the signed 128-bit cross-products (max denominator of a nonfinal endpoint ≤13·352). An independent Python Fraction replay also matches the first three unpruned node/leaf tables exactly. The new fifth-outlier exclusion is complete, not a sampling claim. The sixth-outlier run was not completed at this receipt.

## 5. Archive crosswalk and peer comparison

- [Integral tensor continuation state](https://github.com/eliottcassidy2000/math/commit/80020bcc600c79db3303695133eefe03e1542849), via [abstract-structures marked matrix halves](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-binary-matrix-halves/README.md): retaining the embedded row submodule is necessary for exact continuation; here the embedded isolated point set, not just total length, supplies the exact continuation.
- [13-multiplier equioscillation](https://github.com/eliottcassidy2000/math/blob/edf704f2a2241f045264b06090cde4d00a2ba139/07-reflections/why-the-covering-minimum-is-14-over-183.md), via [numerology 13](https://github.com/eliottcassidy2000/numerology/blob/main/13/README.md): the point-only [1,12] prefix is exactly the family for which the arithmetic last-speed multiplier must survive the geometric compression.
- [Proper-coset label budget](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/elementary-abelian-minimal-proper-coset-cover.md) retains the shared line in the odd rank case. Both problems separate a lower-dimensional seam from positive-size or generic bulk coverage; the dimension-zero remainder here can be encoded by modular residues.

Peer link: [actual selected-survivor entropy](https://github.com/eliottcassidy2000/each-problem/commit/e53b5fded2687961c11d03d7c55fe72e37e16b8f) tracks thin selected Collatz cylinders rather than only a fair branch average. Here too a measure-based fragmentation bound applies to positive-size components, but a separate finite phase law handles thin or zero-length survivors. Can a named witness-point budget supply a direct carrier exclusion for the sixth row before an expensive interval subdivision? This is a comparison of exact finite registers, not a Collatz or global shtuka theorem.

## Exact replay (C++17)

Compile with -O3. Run arguments 2 3 4 5. The source also accepts 6 but that case is not certified by the completed receipt. Pruning is sound even for point-only children: the length test never discards them, and the degenerate counter must be zero before any blanket exclusion.

```cpp
#include <bits/stdc++.h>
using namespace std; using ll=long long; using I=__int128_t;
struct R{ll n,d;}; bool lessR(R a,R b){return I(a.n)*b.d<I(b.n)*a.d;}
R maxR(R a,R b){return lessR(a,b)?b:a;}R minR(R a,R b){return lessR(a,b)?a:b;}
struct S{R x,y;};
using V=vector<S>;
ll fl(R a,ll w){return I(a.n)*w/a.d;}
V cut(const V&G,ll w){V H; H.reserve(G.size()+4);for(auto [x,y]:G){for(ll a=fl(x,w),end=fl(y,w);a<=end;a++){R l=maxR(x,{13*a+1,13*w}),h=minR(y,{13*a+12,13*w});if(!lessR(h,l))H.push_back({l,h});}}return H;}
int mods[7]={8,9,10,11,12,13,14};ll L[128]; int rem(int m,ll w){for(int i=0;i<7;i++)if(w%mods[i]==0)m&=~(1<<i);return m;}
ll gcdll(ll a,ll b){return gcd(a,b);}
struct CT{ll nodes=0,mixed=0,leaves=0,degenerate=0,viol=0,largest=0;};
CT ct;vector<ll>P;ll pruned=0;
bool cutbound(const V&G,ll w,V&H,I capn,I capd,bool strict){
  H.reserve(G.size()+4);
  for(auto [x,y]:G)for(ll a=fl(x,w),end=fl(y,w);a<=end;a++){
    R l=maxR(x,{13*a+1,13*w}),h=minR(y,{13*a+12,13*w});
    if(lessR(h,l))continue;
    I n=I(h.n)*l.d-I(l.n)*h.d,d=I(h.d)*l.d;
    if(n*capd>capn*d || (strict && n*capd==capn*d))return false;
    H.push_back({l,h});
  }return true;
}
void rec(const V&G,int r,ll wlo,int m,ll gd){
  ct.nodes++;if(ct.nodes%10000000==0)cerr<<"nodes "<<ct.nodes<<" leaves "<<ct.leaves<<" deg "<<ct.degenerate<<"\n";
  I ln=0,ld=1;bool point=false;
  for(auto [x,y]:G){I n=I(y.n)*x.d-I(x.n)*y.d,d=I(y.d)*x.d;if(n==0)point=true;else if(n*ld>ln*d){ln=n;ld=d;}}
  if(!ln){ct.degenerate++;if(ct.degenerate<=10){cerr<<"degenerate r="<<r<<" P=";for(ll x:P)cerr<<x<<",";cerr<<" points "<<G.size()<<"\n";}return;}
  if(point)ct.mixed++;
  if(r==1){
    ll bound=(2*ld-1)/(13*ln);
    ll l=L[m];for(ll w=((wlo+l-1)/l)*l;w<=bound;w+=l){ct.leaves++;if(gcd(gd,w)!=1)continue;bool all=true;
      for(auto [x,y]:G){
        // wy-1/13 < a < wx+1/13; largest integer < upper
        I an=I(13)*w*x.n+x.d,ad=I(13)*x.d;ll a=(an-1)/ad;
        if(I(a)*13*y.d<=I(13)*w*y.n-y.d){all=false;break;}
      }
      if(all){ct.viol++;cerr<<"VIOL "<<w<<" :";for(ll v:P)cerr<<v<<",";cerr<<"\n";}
    }return;
  }
  ll bound=22*r*ld/(13*(13-2*r)*ln);
  for(ll w=wlo;w<=bound;w++){ct.largest=max(ct.largest,w);int mm=rem(m,w);V H;I cn,cd;bool strict=r==2;
    if(strict){ll L0=L[mm],minw=((w+L0)/L0)*L0;cn=2;cd=13*I(minw);}
    else{cn=22*(r-1);cd=I(13)*(13-2*(r-1))*(w+1);}
    if(!cutbound(G,w,H,cn,cd,strict)){pruned++;continue;}
    P.push_back(w);rec(H,r-1,w+1,mm,gcd(gd,w));P.pop_back();}
}
void search(int i,int k,int j,const V&G,int m,ll gd){if(k==0){rec(G,j,13,m,gd);return;}for(int w=i;w<=13-k;w++){P.push_back(w);search(w+1,k-1,j,cut(G,w),rem(m,w),gcd(gd,(ll)w));P.pop_back();}}
int main(int argc,char**argv){for(int m=0;m<128;m++){L[m]=1;for(int i=0;i<7;i++)if(m>>i&1)L[m]=lcm(L[m],(ll)mods[i]);}for(int p=1;p<argc;p++){int j=atoi(argv[p]);ct={};pruned=0;search(1,13-j,j,{{{0,1},{1,1}}},127,0);cout<<j<<" nodes "<<ct.nodes<<" mixed "<<ct.mixed<<" leaves "<<ct.leaves<<" degenerate "<<ct.degenerate<<" strict "<<ct.viol<<" pruned children "<<pruned<<" largest nonfinal "<<ct.largest<<endl;}}
```
