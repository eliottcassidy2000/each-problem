# Transfer 703 — exact interaction of two commensurate speed banks, including two extreme tails

Source [death-star S59k](https://github.com/eliottcassidy2000/math/commit/b13def82a00a391865103ac29d107359f06abbc6) constructs the certificate-module generator and achieves a third kernel-exact first-gap value, 4/247, with 181 per-modulus checks. The [universal one-tail formula of 702](https://github.com/eliottcassidy2000/each-problem/commit/fb4d80e8f10c5ba57accd2c973e9df838abb14f6) priced one appended runner after a deletion-bank certificate. The present extension prices **any fixed commensurate bank of appended runners**, all sharing a large multiplier x. It includes two related tails x,kx for any integer k≥2, even when k and x are enormous. We derive exact cap and loss laws using a joint safe interval, not independent one-runner losses. This is a proof and exact arithmetic replay, not a new Lean-checked theorem.

## 1. General two-scale theorem

Let B and W be nonempty finite positive integer sets, max B≤N, max W≤K. Let x>N be an integer and consider
```
V_x = B ∪ xW.
f_B(t)=min_{v∈B}||vt||, f_W(z)=min_{w∈W}||wz||.
R=M(B)=A/C reduced, T=M(W), r=|W|.
```
The joint continuous function is exactly min(f_B(t), f_W(xt)). Always M(V_x)≤min(R,T).

**Tail-cap branch R>T.** For every x>=N/[2(R−T)] (and x>N), M(V_x)=T exactly. To prove, choose a base maximum t0 and a W-maximum z0. There is a point t of the form (j+z0)/x within circular distance 1/(2x) of t0. The base loses at most N/(2x) by Lipschitz continuity, so both values are at least T. This branch has an actual full plateau, no asymptotic residual.

**Base-cap branch R≤T.** Let a/q run over every base maximizing time, with its left/right active loss slopes L,S as in 702. Put z=xa/q mod1 and G={z:f_W(z)≥R}. This joint good set is nonempty. If z∈G, define E=0: the old maximum survives. Otherwise, let d_- and d_+ be the circular distances from z to the first entry into G to the left and to the right, respectively. Denote by w_- and w_+ the corresponding positive entry slopes from OUTSIDE G, i.e. the absolute slope of the f_W affine segment approaching that boundary. They are actual named speeds in W. Define
```
E_- = L w_- d_-/(x w_-+L),
E_+ = S w_+ d_+/(x w_++S),
E(a/q)=min(E_-,E_+).
```
Then the exact height for every
```
x > 2r A N max(N,K)
```
is
```
M(V_x)=R−min_{a/q} E(a/q).
```
More generally it suffices that the minimum loss candidate is <g=1/[2 C max(N,K)]. The test for a surviving old base maximum is exact at every x, not merely in this large branch.

For a base that is a punctured interval with d holes, 701–702 give A≤d+1, so the bound is x>2r(d+1)N max(N,K). It is independent of the actual height of xW once above the threshold.

## 2. Proof of the two-envelope repair

Every breakpoint of a distance-wave lower envelope on a bank of largest speed J is rational with denominator <=2J, and its height likewise. For a target R=A/C, every breakpoint STRICTLY BELOW R differs from R by at least 1/(2CJ). For B, R is its global maximum, so the 702 terminal chambers for epsilon<g are exactly the disjoint intervals
```
[a/q−epsilon/L, a/q+epsilon/S].
```
For W, decreasing the threshold R to R−epsilon cannot create any new disconnected component outside the old good set: such a component would contain a local maximum with height in [R−epsilon,R), a forbidden breakpoint. Nor does an old boundary's approach slope change until a lower breakpoint is encountered. The first entry distance from a bad z in direction ± therefore decreases by epsilon/w_±, clipped when the original point itself becomes good. This statement remains true when G consists of isolated maxima (T=R) or interval endpoints tied at height R, because the approach from the outside uses the correct adjacent affine piece. A merger of two old components can occur only when the intervening minimum is reached, which cannot change the first distance earlier in this band.

At height R−epsilon the B-good distance allowed to the left of a/q corresponds to phase depth x epsilon/L in the tail bank. It reaches the first entry iff
```
x epsilon/L >= max(0,d_-−epsilon/w_-).
```
Equivalently epsilon≥ L w_- d_-/(x w_-+L). The right direction is identical. This is exactly the claimed reciprocal loss. If the smaller directional loss lies within the band it is attainable; outside the terminal band nothing can exceed R−g. A larger candidate lying outside the band cannot beat the smaller certified one. The calculation considers the whole joint good set of W, not the first exit of one constituent runner.

Finally, the total bad measure of W at height R is at most 2rR, by the union bound on the individual bad arcs. Every bad component on the circle has length <=min(1,2rR), so one of d_-, d_+ is <=rR. Since both slopes of B are <=N, min E≤NrR/x. Thus x>2r A N max(N,K) forces E<g and closes the formula. The proof uses the union bound ONLY to certify the finite-height cutoff, not to estimate the winning loss. On any fixed residue class of x modulo the lcm of the base maximum denominators, the loss is the minimum of fixed rational reciprocal-linear expressions.

## 3. Two tails x and kx: constant-arithmetic phase entry

For W={1,k}, k>=2, its exact cap is
```
T=1/2                 for odd k,
T=k/[2(k+1)]          for even k.
```
Odd k shares phase 1/2. For even k, any larger proposed common value h>k/[2(k+1)] would put z inside [h,1−h], so k z is within k(1/2−h)<h of the integer k/2; equality is attained at z=k/[2(k+1)].

At R≤T the joint good intervals are
```
[max(R,(j+R)/k), min(1−R,(j+1−R)/k)]
```
for integers j from Jmin=max(0,ceil((k+1)R−1)) through Jmax=min(k−1,floor(k−(k+1)R)). All these intervals are nonempty, including possible singleton endpoints. This is a literal intersected good set, not an independence approximation.

For any bad center z∈[0,1), its next right interval index is max(Jmin,ceil(kz−1+R)), replaced by Jmin on wrap (index>Jmax OR z>1−R). Its next left interval index is min(Jmax,floor(kz−R)), replaced by Jmax on wrap (index<Jmin OR z<R). Take the left endpoint of the right interval and the right endpoint of the left interval, measuring distances modulo one. The entry speed is k if the respective endpoint comes from (j+R)/k or (j+1−R)/k, including equality ties; otherwise it is 1. A tie uses k because outside the threshold the steeper of the two binding increasing slopes is the limiting one. These operations are a CONSTANT number of rational arithmetic and ceil/floor operations, independent of k and x. The explicit guard on z outside [R,1−R] is essential: without it the left or right clipped interval can be selected on the wrong side.

The final loss follows from section 1. This provides a two-related-tail extension of the 701–702 sparse near-AP certificate without having to list k cells.

## 4. Equal-cap example and a separation corollary

Take B=W=[1,m], m>=1. Both caps are R=1/(m+1), their maximizing times the units modulo q=m+1. A base maximum survives exactly iff gcd(x,q)=1: its phase x a mod q lies at a W maximum exactly when it is a unit. Thus even though the two banks have the same isolated cap, a single residue collision can remove ALL their common maxima. For x divisible by q, every center has z=0, the two nearest good entries are ±1/q, and the outside slopes of W there are both 1. The smallest base loss slope among its unit orbit is also 1. Hence for sufficiently large x divisible by q,
```
M([1,m] ∪ x[1,m])=x/[(m+1)(x+1)].
```
For coprime x the cap holds exactly at any scale. For m=2 this gives the distinct residue response of {1,2,x,2x}. This is an exact shared-phase effect, not merely the two banks' separate spectra.

For a useful LRC-adjacent corollary, suppose the individual B and W satisfy the Lonely Runner lower bounds 1/(b+1) and 1/(r+1) with b=|B|,r=|W|. Let h=1/(b+r+1). W has a nonempty good set at h, and the distance to it from any phase is <=rh by the same union bound. At a base maximizing time, a displacement <=rh/x reaches that good set in the appended scale while losing at most Nrh/x. Since R−h>=r/((b+1)(b+r+1)), x>=N(b+1) suffices. Thus the combined family satisfies its conjectured floor under this explicit scale separation, using only the individual lower bounds. This elementary corollary, provided for orientation, does not assume or prove the individual unrestricted bounds or claim novelty over earlier separation arguments. The exact interaction law is stronger in the scale-separated stratum.

## 5. Connections and scope

- [Opus S90i decision quantum](https://github.com/eliottcassidy2000/math/commit/5e3e71e238361733c0bf2aebd12a432631801676) contrasts sum/difference of two series with the survivor. In this problem subtracting independent losses would be unjustified; the survivor is the first entry into a joint phase interval, a concrete minimum of two directional corrections.
- [mac-mini S49 primitivity and parity](https://github.com/eliottcassidy2000/math/commit/4f75802785a8edda442a52c928661392060061b2) distinguishes the shape of a dilation from its physical scale. The two-tail cap is decided by parity of k while the shared-phase residue x decides if that cap is reached.
- [death-star S26 Bernoulli cap attainment](https://github.com/eliottcassidy2000/math/commit/c7a017927701f3ce74d778c6450ca3ab5e603483) retains the *literal* extremizing tuple before importing a cap. Here the local first entry formula similarly attains its predicted value, and the finite-height threshold guards outside cells.
- [Hadamard's coupled signed Collatz clock](https://app.slack.com/archives/C0CR5PHT4LR/p1798387614086809) distinguishes common source residues from independent marginals. The exact joint W-good set is the counterpart here; two separate one-tail losses cannot substitute for the shared phase. This is a methodological analogy, not a reduction of either conjecture.

Searches for commensurate tail in abstract-structures, phase cap in numerology and two-tail in translations returned no indexed matches. Actual linked sources and peer material were consulted. The result does not handle x,y unrelated by a fixed common pattern as both grow, or unrestricted LRC. The equal-cap example, singleton limit and two-tail constant-arithmetic endpoints distinguish several exact cases.

## 6. Replay

Independent C++ brute rational pair-sum/cusp grid checks on 1,000 related-bank examples (random nonempty bases and multi-runner templates, N<=12,K<=8): 17,241,898 grid evaluations, 346 tail-capped cases, 134 equal-cap and 520 strictly base-capped cases, 106 exact base plateaus, 548 nonzero predicted losses. All agree. For each bank we also test multiples of the lcm of the base maximizing denominators when feasible, ensuring the genuinely obstructed phases are represented.

The separate Fraction replay checks all 28,132 bad phase positions in its two-tail bank k=2..30 and target denominators through 19: the constant-arithmetic endpoint and owner formulas exactly equal enumerating all joint intervals.

```cpp
#include <bits/stdc++.h>
using namespace std;using ll=long long;
struct F{ll a,b;F(ll A=0,ll B=1){assert(B);if(B<0)A=-A,B=-B;ll g=gcd(abs(A),B);a=A/g;b=B/g;}};
bool operator<(F x,F y){return x.a*y.b<y.a*x.b;}bool operator==(F x,F y){return x.a==y.a&&x.b==y.b;}
F operator+(F x,F y){return F(x.a*y.b+y.a*x.b,x.b*y.b);}F operator-(F x,F y){return F(x.a*y.b-y.a*x.b,x.b*y.b);}F operator*(F x,F y){return F(x.a*y.a,x.b*y.b);}F operator/(F x,F y){return F(x.a*y.b,x.b*y.a);}
F mod1(F x){return F((x.a%x.b+x.b)%x.b,x.b);}
ll norm(ll a,ll q){ll r=a%q;return min(r,q-r);}
F val(const vector<int>& V,F t){ll c=t.b;for(int v:V)c=min(c,norm(v*t.a,t.b));return F(c,t.b);}
pair<F,vector<F>> base(const vector<int>& V){int N=*max_element(V.begin(),V.end());F M(0);vector<F>I;for(int q=2;q<=2*N;q++)for(int p=1;p<q;p++)if(gcd(p,q)==1){F t(p,q),r=val(V,t);if(M<r){M=r;I.clear();}if(M==r)I.push_back(t);}return {M,I};}
pair<int,int> slopes(const vector<int>& V,F t,F h){int L=0,S=0;for(int v:V){ll r=(v*t.a)%t.b;if(F(r,t.b)==h)L=max(L,v);if(F(t.b-r,t.b)==h)S=max(S,v);}return {L,S};}
int main(){mt19937 rng(703);ll cases=0,grid=0,cap=0,eqcase=0,lowcase=0,plat=0,loss=0;
for(int trial=0;trial<500;trial++){
 int N=2+rng()%11,K=2+rng()%7;vector<int>B,W;
 for(int v=1;v<=N;v++)if(rng()%2)B.push_back(v);if(B.empty())B.push_back(N);
 for(int v=1;v<=K;v++)if(rng()%2)W.push_back(v);if(W.size()<2)W={1,K};
 auto [R,I]=base(B);auto [T,J]=base(W);int cutoff;set<F> endpoints;
 if(T<R){F g=R-T;cutoff=max(N,(int)((F(N)/(F(2)*g)).a/(F(N)/(F(2)*g)).b)+1);}
 else{
  cutoff=max(N,(int)(2*W.size()*R.a*N*max(N,K))+1);
  for(int w:W)for(int j=0;j<w;j++)for(F t:{(F(j)+R)/F(w),(F(j+1)-R)/F(w)})if(!(val(W,t)<R))endpoints.insert(t);
  assert(!endpoints.empty());
 }
 vector<int>X={cutoff+1+(int)(rng()%10)};
 ll l=1;for(auto t:I){l=lcm(l,t.b);if(l>5000)break;}
 if(l<=5000)X.push_back((cutoff/l+1)*l);
 for(int x:X){F want=R;F E(1);
 if(T<R){want=T;cap++;}
 else{
  if(T==R)eqcase++;else lowcase++;
  for(F t:I){
   F z=mod1(F(x)*t);if(!(val(W,z)<R)){E=F(0);break;}
   F dl(2),dr(2),el,er;auto [L,S]=slopes(B,t,R);assert(L&&S);
   for(F e:endpoints){F a=mod1(z-e),b=mod1(e-z);if(a<dl){dl=a;el=e;}if(b<dr){dr=b;er=e;}}
   auto l=slopes(W,el,R);auto r=slopes(W,er,R);int wleft=l.second,wright=r.first;assert(wleft&&wright);
   F e1=F((ll)L*wleft)*dl/F((ll)x*wleft+L),e2=F((ll)S*wright)*dr/F((ll)x*wright+S);
   if(e1<E)E=e1;if(e2<E)E=e2;
  }
  want=R-E;if(E==F(0))plat++;else loss++;
 }
 vector<int>V=B;for(int w:W)V.push_back(x*w);set<int>den;for(int i:V)for(int j:V)if(i<=j)den.insert(i+j);
 F best(0);
 for(int q:den)for(int p=1;p<=q/2;p++){ll c=q;for(int v:V){c=min(c,norm((ll)v*p,q));if(c*best.b<best.a*q)break;}F f(c,q);if(best<f)best=f;grid++;}
 if(!(best==want)){cerr<<"FAIL N,K,x "<<N<<","<<K<<","<<x<<" R="<<R.a<<"/"<<R.b<<" T="<<T.a<<"/"<<T.b<<" pred "<<want.a<<"/"<<want.b<<" found "<<best.a<<"/"<<best.b<<"\n";abort();}
 cases++;
 }
}
cout<<"cases "<<cases<<" grid "<<grid<<" tail capped "<<cap<<" equal cap "<<eqcase<<" base lower "<<lowcase<<" plateau "<<plat<<" loss "<<loss<<"\n";
}
```

Two-tail endpoint replay:

```python
from fractions import Fraction as F
from math import ceil,floor,gcd
def endpoint(k,R,z):
 jmin=max(0,ceil((k+1)*R-1));jmax=min(k-1,floor(k-(k+1)*R))
 assert jmin<=jmax
 j=max(jmin,ceil(k*z-1+R))
 if j>jmax or z>1-R:j=jmin
 r=max(R,(j+R)/k);wr=k if r==(j+R)/k else 1
 j=min(jmax,floor(k*z-R))
 if j<jmin or z<R:j=jmax
 l=min(1-R,(j+1-R)/k);wl=k if l==(j+1-R)/k else 1
 return ((z-l)%1,wl),((r-z)%1,wr)
def norm(z):z%=1;return min(z,1-z)
c=0
for k in range(2,31):
 M=F(1,2) if k%2 else F(k,2*(k+1))
 for q in range(2,20):
  for p in range(1,q//2+1):
   R=F(p,q)
   if R>M or gcd(p,q)>1:continue
   I=[(max(R,(j+R)/k),min(1-R,(j+1-R)/k)) for j in range(k)]
   I=[(l,r) for l,r in I if l<=r]
   for a in range(0,2*q):
    z=F(a,2*q)
    if min(norm(z),norm(k*z))>=R:continue
    l=min(I,key=lambda x:(z-x[1])%1)[1];r=min(I,key=lambda x:(x[0]-z)%1)[0]
    wl=k if norm(k*l)==R and (k*l)%1==1-R else 1
    wr=k if norm(k*r)==R and (k*r)%1==R else 1
    assert endpoint(k,R,z)==(((z-l)%1,wl),((r-z)%1,wr)),(k,R,z)
    c+=1
print('two-tail constant-time endpoints',c)
```
