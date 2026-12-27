# Transfer 704 — K-ladder ceiling by Farey geometry, and exact two aligned tails at every multiplier

Source [death-star S59l supplement / HYP-8045](https://github.com/eliottcassidy2000/math/commit/ee534c6fa458bc24c3fc37dd108ed2f488b4db74), with [actual THM-1295 proof](https://github.com/eliottcassidy2000/math/commit/d7a8687ecfd0d2a7005487b02a3f478ecf48e2af): the K-ladder c/(cN+1) was verified on 696 pairs and its remaining ceiling labeled the e>=2,m>=2 ghost corner. The K-ladder is already a specialization of the all-upper-single-hole theorem [Transfer 696](https://github.com/eliottcassidy2000/each-problem/commit/d1af2d3cb4ebb709c2e88ae9644df9db7ab8eb2d) (i=N, s=1). We isolate the short direct Farey proof that closes the archived residual and then make the genuinely new extension: **two aligned tails cN and kcN at EVERY N,c,k**, not just the large-scale regime of [703](https://github.com/eliottcassidy2000/each-problem/commit/2a49067e45a8cc1322f96c49eaabc2dd25c76041). Arbitrarily many aligned multiples preserving the K value are also characterized exactly.

## 1. The complete prefix and its virtual center

Let B=[1,N−1], N>=2, R=1/N, h0=1/(N+1). Its maximum is R by circular packing, with maxima at reduced p/N. For any h>h0 all good points lie in the order-(N−1) Farey gaps whose endpoint denominators b,c sum to N. Indeed neighboring reduced fractions a/b,d/c have gap 1/(bc) and b+c>=N. The endpoint danger radii h/b and h/c cover a gap if h(b+c)>1. Thus gaps of sum >=N+1 are entirely covered when h>h0. For each retained gap of sum N its mediant p/N has distances 1/(bN),1/(cN) to the endpoints, and the remaining good interval is contained in
```
[p/N−(R−h)/b, p/N+(R−h)/c].
```
Among other consequences every good time lies at distance <=R−h from its mediant. This is an upper containment and does not depend on additional arcs not crossing centers.

For a lower witness, EVERY point t∈[h,R] is good for the entire B whenever h≤R: for all 1≤v≤N−1 the actual product vt lies in [h,(N−1)/N]⊆[h,1−h]. This simple one-sided physical witness makes an exact converse possible.

Append x=cN and any positive integer template W of multiples, c>=1. Let G_W(h)={z: min_{w∈W}||wz||>=h}, and let ell_W(h) be its first nonnegative point modulo one (infinity if empty). For h∈(h0,R], the following criterion is EXACT:
```
M(B ∪ cN W) >= h  iff  ell_W(h) <= cN(R−h).
```
Necessity: at every base-good mediant all cN phases are zero before displacement. A base-good time has |displacement|<=R−h. The tail function is even about this zero phase, so the first positive good point is no farther than cN(R−h). No assumption about the number of wraps is needed because G is periodic. Sufficiency: t=R−ell_W(h)/(cN) lies in [h,R], hence is good for B, and the signed tail phase is −ell_W(h). This sufficient direction even works at h=h0.

Equivalently optimize the tilted W profile
```
max_{0<=z<=1/2} min( min_w ||wz||, (c−z)/(cN)).
```
If this value is >=h0, it is the exact full maximum (if smaller the criterion only says M<=h0). Reflection permits restriction to z≤1/2. For example whenever T_W=M(W)>=h0 and c>=|W|, the value is >=h0: the symmetric bad component around zero has half-length at most |W|h0 by the union measure bound, so ell_W(h0)<=|W|h0<=c h0=cN(R−h0).

## 2. K-ladder and arbitrary many aligned tails at its exact value

Take W={1}, so ell_W(h)=h (h≤1/2). The criterion gives immediately
```
M({1,...,N−1,cN}) = c/(cN+1).
```
The explicit witness t=c/(cN+1) attains it even when c=1 and height equals h0. For c>1 the upper equality can only hold at a mediant having a loss slope 1, since the displacement bound must attain R−h. These are precisely the two reflected centers ±1/N, and the repaired times are ±c/(cN+1). For N=2 the center 1/2 is itself reflected; the two repaired times are still distinct. For c=1 the family is the whole AP [1,N] and all unit times modulo N+1 maximize. This closes THM-1295's remaining ceiling geometrically, without modular channel enumeration, while crediting the earlier 696 specialization.

Write Q=cN+1 and A=c/Q. For ANY W containing 1, because this family contains K_c(N), we have
```
M(B∪cNW)=A   iff   every w∈W has |cw|_Q>=c.
```
For c>1 this follows from the two exact maximizing times (tail w phase is ±wA). For c=1, each old optimum is a unit p/(N+1), and all tail phases are nonzero iff | w |_Q>=1 for every w; the same condition holds. Thus a whole extra bank preserves the exact K cap iff it avoids the following residue classes:
```
w ≡ 0, ±N, ±2N,..., ±(c−1)N   (mod Q).
```
These 2c−1 classes are distinct because cN≡−1 mod Q, so multiplication by c bijects them with the centered residues of magnitude <c. If any one forbidden class occurs the maximum is strictly below A by compactness. A simple sufficient family is ANY W⊆[1,N−1] containing 1, all of whose products wA lie between A and 1−A. It handles arbitrarily many aligned tails in that whole finite template for each N and arbitrarily large c without additional loss. Illustrative exact echo: c=4,N=31 gives a seven-class obstruction modulo 125 for the K-ladder (not the distinct F_4(31) denominator 127). Its forbidden-multiplier density is precisely 7/125, not a primality claim.

## 3. All two-aligned-tail maxima, without a large multiplier assumption

Let N>=2,c>=1,k>=2, and V=[1,N−1]∪{cN,kcN}.

### The c>=2 formula: at most two integer candidates

For W={1,k}, T_W≥1/3≥h0; as |W|=2 and c>=2 the exact criterion is valid at the optimum. The joint conditions for z are
```
h<=z<=1−h,
(j+h)/k<=z<=(j+1−h)/k,   0<=j<=k−1,
z<=c−cNh.
```
The last inequality is the complete-prefix first-entry distance budget. Eliminating z by comparing every lower/upper endpoint gives EXACTLY
```
F(j)=min( c/(cN+1), (kc−j)/(kcN+1),
          (j+1)/(k+1), (k−j)/(k+1) ).
M(V)=max_{j=0,...,k−1} F(j).
```
The h<=1/2 comparison is redundant because c/(cN+1)<1/2. No hidden congruence search remains. Even though z may be beyond 1/2, reflection to 1−z gives a smaller equally good phase when needed, so the earliest-good-point criterion is unchanged.

Only TWO j need checking. Put
```
j0=[kc(k+1−N)−1]/[kcN+k+2],
j1=(k−1)/2,
J=clamp(min(j0,j1),0,k−1).
```
Then M=max(F(floor J),F(ceil J)). This is because the increasing affine bound (j+1)/(k+1) crosses the two decreasing affine bounds at j0 and j1; their minimum gives the peak at the smaller crossing, clamped to the allowed segment. The constant cap does not change an optimizing choice. This is a constant number of rational arithmetic operations in all N,c,k; the actual speeds can be enormous. In particular no asymptotic scale or integer grid enumeration is needed.

### The c=1 case

Now V=[1,N]∪{kN}. If N+1∤k, every unit time mod N+1 still satisfies all speeds at margin 1/(N+1), so M=1/(N+1). If N+1|k, put x=kN. This is exactly the K-ladder for prefix [1,N] with multiplier x/(N+1). Thus
```
M = x/[(N+1)(x+1)]    when N+1 divides k.
```
The c=1 branch is thereby solved completely, even when the optimum is below the first-entry band h0 used for the (N−1)-prefix.

## 4. Connections and precision of the result

- [Opus S51 Fibonacci fan and repunit rarity](https://github.com/eliottcassidy2000/math/commit/aad89757d4ff1f79b09e9f4c080aea60bdb9ce27): a small named feedback support changes attainable values. In our aligned ladder, precisely the 2c−1 named residue classes break an otherwise unchanged cap. The mechanisms are independent, not a proof that the integer 7 has a common origin in both.
- [Klein S11 genus local/global distinction](https://github.com/eliottcassidy2000/math/commit/5f4ae0a6fb11be12bec50635ff547bc3159ec1ee) separates boundary data from a global obstruction. Here the full-prefix Farey boundary really DOES give complete information because its one-sided physical witness realizes the upper bound; that converse is essential, and fails for an arbitrary incomplete base.
- [mac-mini S34b translated block reach](https://github.com/eliottcassidy2000/math/commit/085c91cbf57526ab7d50cbfd900b14759df00f31) keeps the entire interval of actual products; [702](https://github.com/eliottcassidy2000/each-problem/commit/fb4d80e8f10c5ba57accd2c973e9df838abb14f6) had a general terminal cutoff. The uninterrupted prefix supplies the exact interval [h,R] so here we need no large-tail assumption at all.
- [Gauss shell-count law](https://github.com/eliottcassidy2000/each-problem/commit/7e5846fc683f746112ab7f265537d91bd6e0cd0d) retains antipodal unit ranks instead of merely a pass/fail sieve; the K-cap residue condition here likewise counts exactly all loss-inducing multiplier classes. [Gauss's concurrent two-torus limit](https://app.slack.com/archives/C0CR5PHT4LR/p1798388271893549) concerns almost-commensurate offsets; the exact first-variable price above is the aligned case, with offset effects a distinct next task.

Supporting searches for K ladder (abstract-structures), Kravitz rung (numerology), aligned tails (translations) yielded no indexed matches. Actual archive proofs and peer sources were read. This settles the archived K-ladder ceiling and the aligned two-tail family; generic offset tails and unrestricted LRC are not proved here. No new Lean verification claimed.

## 5. Exact replay

152 single ladders (N=2..20,c=1..8), 3,648 two aligned tails (same N,c,k=2..25), of which 753 really lower the K cap; 4,088 template subsets W⊆[1,N−1] containing 1 (N<=10). All exact matches, 43,241,645 rational grid candidate evaluations. This includes the c=1 missing-modulus branch and N=2 cusp boundary. The upper proof independently handles arbitrarily large heights.

```cpp
#include <bits/stdc++.h>
using namespace std;using ll=long long;
struct F{ll a,b;F(ll A=0,ll B=1){ll g=gcd(abs(A),B);a=A/g;b=B/g;}};bool operator<(F x,F y){return x.a*y.b<y.a*x.b;}bool operator==(F x,F y){return x.a==y.a&&x.b==y.b;}
ll norm(ll a,ll q){ll r=a%q;return min(r,q-r);}
F exact(const vector<int>&V,ll &grid){set<int>Q;for(int v:V)for(int w:V)if(v<=w)Q.insert(v+w);F M;for(int q:Q)for(int p=1;p<=q/2;p++){ll y=q;for(int v:V){y=min(y,norm((ll)v*p,q));if(y*M.b<M.a*q)break;}F f(y,q);if(M<f)M=f;grid++;}return M;}
F formula(ll N,ll c,ll k){
 if(c==1){if(k%(N+1))return F(1,N+1);ll x=k*N;return F(x,(N+1)*(x+1));}
 F A(c,c*N+1),j0(k*c*(k+1-N)-1,k*c*N+k+2),j1(k-1,2),J=min(j0,j1);
 if(J<F(0))J=F(0);if(F(k-1)<J)J=F(k-1);
 F best;for(ll j:{J.a/J.b,(J.a+J.b-1)/J.b}){
  F f=min({A,F(k*c-j,k*c*N+1),F(j+1,k+1),F(k-j,k+1)});
  if(best<f)best=f;
 }
 return best;
}
int main(){ll grids=0,tests=0,singles=0,fullW=0,exceptions=0;for(int N=2;N<=20;N++){
 vector<int>B;for(int v=1;v<N;v++)B.push_back(v);
 for(int c=1;c<=8;c++){auto V=B;V.push_back(c*N);assert(exact(V,grids)==F(c,c*N+1));singles++;
 for(int k=2;k<=25;k++){V.push_back(c*N*k);auto f=formula(N,c,k),e=exact(V,grids);if(!(f==e)){cerr<<"FAIL "<<N<<" "<<c<<" "<<k<<" "<<f.a<<"/"<<f.b<<" vs "<<e.a<<"/"<<e.b<<"\n";abort();}
 tests++;if(!(f==F(c,c*N+1)))exceptions++;V.pop_back();}
 if(N<=10)for(int D=0;D<(1<<(N-2));D++){V=B;V.push_back(c*N);for(int j=2;j<N;j++)if(D>>(j-2)&1)V.push_back(c*N*j);assert(exact(V,grids)==F(c,c*N+1));fullW++;}
 }
}
cout<<"single "<<singles<<" two aligned "<<tests<<" reduced from K cap "<<exceptions<<" full template "<<fullW<<" grid "<<grids<<"\n";
}
```
