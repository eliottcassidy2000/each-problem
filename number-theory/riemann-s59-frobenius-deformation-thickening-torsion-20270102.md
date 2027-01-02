# S59 transfer 1125: the whole finite-thickening torsion clock of the multiplicative/additive deformation

Read [S59](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S59.md), [README and synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session59_f1_geometry_and_information_20261025/SYNTHESIS.md), [cyclic-unit theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session59_f1_geometry_and_information_20261025/cyclotomic-support/CYCLOTOMIC_SUPPORT_DYNAMICS.md), [incoming power bridge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session59_f1_geometry_and_information_20261025/incoming-power-bridge/BRIDGE.md), [cyclotomic audit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session59_f1_geometry_and_information_20261025/cyclotomic-audit/AUDIT.md). The source distinguishes same-base multiplication p from relative Frobenius (base t maps to t^p). Here we give all finite nilpotent thickening layers, not merely the two reduced specializations. No F1 descent of integer magic squares.

Let R=F_q[epsilon]/epsilon^E, E>=1, q=p^f. For t∈R let a=v_epsilon(t) capped at E (a=E for t=0). Define G_t={z∈R:1+tz is a unit}, operation z⊕w=z+w+tzw. For a=0 it is isomorphic to R^× by z→1+tz; for a>=1 all z are allowed.

## 1. Exact prime-power kernel and invariant factors

For r>=1 write r=p^m u, p∤u, m>=0. Then
- if a=0, |G_t|=(q−1)q^(E−1) and |ker[r]|=gcd(r,q−1) q^(E−ceil(E/p^m));
- if a>=1, |G_t|=q^E and |ker[r]|=q^(E−max(0,ceil((E−a(p^m−1))/p^m))).
Proof: [p^m]_t(z)= t^(p^m−1) z^(p^m) by binomial theorem in characteristic p, including m=0 meaning identity. Kernel is determined by epsilon-depth. On a nonunit deformation the group is a finite p-group (and killed by a sufficiently high p-power), so [u] invertible; on unit deformation use R^×=F_q^××U_1/U_E and the same Frobenius calculation on principal units. This proves sharp thresholds including t=0.

Stronger: a literal cyclic generator decomposition exists. Write U_j=1+epsilon^j F_q[[epsilon]]. If a>=1 choose a lift of t of exact valuation a (even if it vanishes mod epsilon^E, choose epsilon^E). Then z→1+t z defines an isomorphism G_t ≅ U_a/U_(a+E), because a change of lift of z does not affect the class, multiplication matches, and the map is bijective by dividing numerator by t upstairs. For a=0 the p-primary part is U_1/U_E separately from the cyclic F_q^× part.

Write interval [A,B)=[a,a+E) for a>=1, and [1,E) for a=0. Partition the positive integer depths in that interval into maximal chains j,pj,...,p^(ell−1)j, whose starting indices j satisfy j in interval and (p∤j or j/p<A). Each has length ell determined by p^(ell−1)j<B<=p^ell j. Fix any F_p basis beta_1,...,beta_f of F_q. The actual unit 1+beta_i epsilon^j is a generator of order p^ell in U_A/U_B, and all such generators give a direct product of f cyclic factors C_(p^ell) for each chain. Proof: the p^h-th power has first nonzero coefficient beta_i^(p^h) at depth p^h j; this is again an F_p basis. Expand proposed exponents in base p. If a signed product is trivial, the earliest depth with a nonzero digit must have nonzero total coefficient, a contradiction. Thus the product map is injective, and its size p^(f sum ell)=q^(B−A) is exactly the group size. For nonunit t with nontrivial unit factor, pull these explicit generators back by division by the chosen lift of t. This proves the entire invariant-factor multiset with no Gaussian elimination. For example p=2,E=5,a=1 lengths 3,1,1 for j=1,3,5 → C8×C2² (f=1). At a=2 lengths 2,2,1 for j=2,3,5 → C4²×C2. At a>=E/(p−1), every chain is singleton and G_t is elementary abelian, even though the pointwise group law need not literally be addition.

## 2. Full power dynamics and the relative Frobenius factorization

With F_r=[r]_t and r>=1, composition obeys F_r F_s=F_(rs). For tail bound b and period divisor n the count is the kernel of [r^b(r^n−1)]; evaluate by Section 1 (if argument 0, whole group). Difference in b and divisor Möbius inversion in n gives exact tail/period counts, with division by n only for periodic cycles. The projective cyclic-unit source's formula is recovered on the reduced unit fiber E=1; arbitrary thickening gives nontrivial p-primary tails.

On the actual characteristic-p family,
Frob_rel:G_t→G_(t^p), z↦z^p,
V_t:G_(t^p)→G_t, z↦t^(p−1)z,
and [p]_t=V_t ∘ Frob_rel (also Frob_rel ∘ V_t=[p]_(t^p)). The second formula uses multiplication of the two t parameters in the group law, and 1+tV_t(z)=1+t^p z. If t is nilpotent, the first map has kernel q^(E−ceil(E/p)), regardless of a; V_t has kernel q^min(E,a(p−1)); the compound kernel is the one in Section 1. At additive special fiber V_t is zero, not relative Frobenius. For t unit V_t is an isomorphism and the usual torus power is recovered. These are literal maps over the base including nilpotents.

## 3. Independent exact checks
C++17 prime-field polynomial rings p=2,3,5,7, E=1..5, every t=epsilon^a incl 0, r=1,2,3,4,5,6,7,8,9,12,16,25,27,49: 1,896,020 kernel checks plus 136,598 explicit generator product checks (all nonunit groups constructed and compared against complete enumeration). This is a finite test for f=1; the proof includes all extension fields. Replay:
```cpp
#include <bits/stdc++.h>
using namespace std;
int p,E,Q,pw[20];
int add(int x,int y){int z=0;for(int j=0;j<E;j++){z+=((x%p+y%p)%p)*pw[j];x/=p;y/=p;}return z;}
int mul(int x,int y){int a[20],b[20],c[20]={};for(int j=0;j<E;j++){a[j]=x%p;b[j]=y%p;x/=p;y/=p;}for(int i=0;i<E;i++)for(int j=0;i+j<E;j++)c[i+j]=(c[i+j]+a[i]*b[j])%p;int z=0;for(int j=0;j<E;j++)z+=c[j]*pw[j];return z;}
int grp(int x,int y,int t){return add(add(x,y),mul(t,mul(x,y)));}
int power(int x,int r,int t){int z=0;while(r){if(r&1)z=grp(z,x,t);x=grp(x,x,t);r>>=1;}return z;}
int main(){long long checks=0,gates=0;for(int pp:{2,3,5,7})for(int ee=1;ee<=5;ee++){p=pp;E=ee;pw[0]=1;for(int i=1;i<20&&i<=E+4;i++)pw[i]=pw[i-1]*p;Q=pw[E];for(int a=0;a<=E;a++){int t=a==E?0:pw[a],a0=a==0?1:a;vector<int> gp;for(int z=0;z<Q;z++)if(a||add(1,mul(t,z))%p!=0)gp.push_back(z);for(int r:{1,2,3,4,5,6,7,8,9,12,16,25,27,49}){int ppow=1,m=r;while(m%p==0){ppow*=p;m/=p;}int low=a==0?(E+ppow-1)/ppow:max(0,(E-a*(ppow-1)+ppow-1)/ppow);int exp=E-low;int expected=pw[exp]*(a==0?gcd(p-1,r):1),count=0;for(int z:gp){count+=power(z,r,t)==0;checks++;}if(count!=expected){cerr<<p<<" "<<E<<" "<<a<<" "<<r<<" "<<count<<" "<<expected<<"\n";return 1;}}
if(a){vector<int> bank{0}; for(int j=a;j<a+E;j++){if(j%p==0&&j/p>=a)continue;int ell=1,v=j;while(v*p<a+E){v*=p;ell++;}int g=pw[j-a],count=pw[ell];vector<int> out;for(int c=0;c<count;c++){int z=power(g,c,t);for(int x:bank)out.push_back(grp(x,z,t));}sort(out.begin(),out.end());if(adjacent_find(out.begin(),out.end())!=out.end())return 2;gates+=out.size();bank=move(out);}if(bank!=gp)return 3;}
}}
cout<<checks<<" kernel checks; "<<gates<<" explicit generator product checks\n";}

```

Three fresh archive lenses: [activity deformation and collapse of singleton register](https://github.com/eliottcassidy2000/abstract-structures/commit/5759a686fb929862dec13b6fd36cd18fb8717495); [7-adic period clock](https://github.com/eliottcassidy2000/numerology/commit/cefec629e7a0e4483059817880a80366d63b6bed); [retaining the shared valuation](https://github.com/eliottcassidy2000/math/commit/4556f033eba7a6165976f7b6b45c49a26d3e5eb8). Prior [critical mixed-characteristic p-adic unit clock](https://github.com/eliottcassidy2000/each-problem/commit/c50324573d45154c5b5897c0c75c9915afc2459a) depends on actual cyclotomic roots, unlike the present equal-characteristic explicit epsilon chains. Peer [Littlewood's sparse remote Toeplitz band](https://github.com/eliottcassidy2000/each-problem/commit/7d50a159bdfc0d4c76d888c67da464a02975ed25) separates support size from highest degree; here only chain starts are generators and all remote depths are forced by literal p-power transport. No LRC or integer magic equation follows.
