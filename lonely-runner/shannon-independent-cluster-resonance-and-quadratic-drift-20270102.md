# Independently translated clusters: resonance classification and exact square-root half-deficit

Jan 2, 2027. The [common-translation peak law](https://github.com/eliottcassidy2000/each-problem/commit/d5005620f660459d9d403e1d1d2c489516c69c8f) and contemporaneous [rank-two affine shear law](https://app.slack.com/archives/C0CR5PHT4LR/p179890232286589) concern one linear height parameter. Here T,U are genuinely independent integer translations.

Let fixed integer clusters V,W each be finite, at least one having more than one distinct speed. Put A=min V,B=min W, g=gcd of all within-cluster differences >0. Let M(T,U) be the maximum of min circle distances of the speeds V+T and W+U (large positive T,U). Use the three-torus coordinates x=Tt,y=Ut,t; objective F(x,y,t)=min of ||x+v t||,||y+w t||. Its half-centers are exactly
```
P_j=(1/2−Aj/g,1/2−Bj/g,j/g) mod 1, j=0,...,g−1.
```

## 1. Complete subsequential resonance classification

For ANY sequence T_i,U_i→∞, choose a subsequence on which every fixed integer relation h1 T_i+h2 U_i+h3=0 either holds eventually or fails eventually. This diagonal subsequence is possible because the relation bank is countable. The eventually true relations form a saturated subgroup L of Z³ of rank at most one. Two independent relations would either fix the two translations or have incompatible constant terms; neither is possible. The time-uniform measures on the graphs (T_i t,U_i t,t) have Fourier coefficient at integer h exactly 1[h1 T_i+h2 U_i+h3=0], so on the subsequence converge weakly to Haar on the annihilator L^perp. The graphs are eventually contained in that subtorus (or L=0), and every relatively open set there has positive Haar mass. Consequently maxima converge exactly to max_{L^perp} F. This is compact torus Fourier algebra, not a Diophantine distribution heuristic.

If L=0 the limit is 1/2. If L=Z h for primitive h=(a,b,c), the half-limit is attained iff a P_j lies on h·P=0 mod1, equivalently
```
a+b even OR g/gcd(g,c−aA−bB) even.
```
Indeed the condition is (a+b)/2+(c−aA−bB)j/g≡0 mod1. If it fails the limiting maximum is strictly below 1/2 by compactness. In particular for g=1 it is precisely the parity of a+b.

It follows that M(T_i,U_i)→1/2 iff NO fixed primitive relation failing the displayed parity test recurs infinitely often. Necessity by restriction to that fixed subtorus; sufficiency by taking any subsequence with a gap bounded away from zero and applying the classification again. In particular irrational limiting slope U/T gives the half-limit, as does a rational limiting slope b/a with |aU−bT|→∞. A bounded rational drift instead selects one of the fixed resonant subtorus problems. This distinguishes genuine incommensurate height sequences from commensurate affine laws without assuming equidistribution of integer translation parameters.

## 2. A literal finite local lattice minimax for the deficit

Choose a Bezout representation of g by all within-cluster differences from A,B, with coefficient L1 norm C, and let Dmax be the larger cluster spread. Set epsilon0=min(1/4,g/(4 C Dmax)). Whenever all phases are within epsilon<epsilon0 of 1/2, the marked differences give ||g t||<=2C epsilon, hence t=j/g+delta, |delta|<=2C epsilon/g. Every within-cluster difference has |(v−A)delta|<1/2; because actual lifted residuals differ by at most 2epsilon<1/2, each cluster uses one common integer lift. Write u in Z+1/2−(T+A)j/g and w in Z+1/2−(U+B)j/g. The constraints are |v_i delta−u_i|<=epsilon, with u_i=u on V+T and w on W+U. Their intervals in delta have common intersection iff all pairs satisfy
```
epsilon >= |v_j u_i−v_i u_j|/(v_i+v_j).
```
Only each cluster's extreme speeds are needed, four speeds total, since residuals between them are convex combinations. Thus the actual deficit is exactly the minimum over j,u,w of the maximum of these pair tariffs, provided that minimum is <epsilon0; equivalently if the true deficit is <epsilon0 the formula applies. If local minimum is >=epsilon0 the global deficit cannot be <epsilon0. All tests finite: for any admissible solution the within-cluster spread implies |delta|<=2epsilon/Dmax<1/2, hence |u_i|<=vmax_i/2+1/4. Conversely every candidate with sufficiently small tariff produces a genuine time by interval intersection. This is an exact two-integer lattice problem rather than a rational one-parameter formula.

## 3. A new exact ladder with genuinely unbounded rational drift

Take V=W={1,2}, T=m², U=2m²+m, m integer. For m>=9 odd or m>=10 even,
```
1/2−M =
  (2m−1)/(2(3m²+m+3))     m odd,
  (2m+5)/(2(3m²+m+3))     m even.
```
Thus the deficit is asymptotic to 1/(3sqrt(T)), not 1/T; the rational slope limit 2 does not force the affine obstruction because the physical drift U−2T=m diverges. For U=2T with these same clusters a fixed double-speed relation forces <=1/3, by contrast. The explicit formulas show how a second changing translation clock defeats reciprocal-affine ladders.

Proof. Set S=3m²+m+3. Reflection allows the local delta>=0, so u,w are positive half-integers. Put c=w−2u, also half-integral. The cross extreme residual numerators are
```
P=m u−(m²+1)c,
Q=(m−3)u−(m²+2)c,
```
both with denominator S. Construct the candidate c=1/2, u=(m+2)/2 for odd m, u=(m+1)/2 for even m. Its epsilon<=1/(2m) as checked below, so the true optimum is localized (<1/4). Its within-first-cluster tariff gives u<=m+3/(2m); the bound |P|<=S/(2m) then rules out c<=−1/2 and c>=3/2 for m>=9. Since c is half-integral, c=1/2.

For fixed c=1/2, P>Q and both increase in u. Their maximum absolute value as a function of u is minimized at or on either side of the balance
u_*=(2m²+3)/(4m−6)=m/2+3/4+7.5/(4m−6).
For odd m>=9 compare u=m/2 and m/2+1; the latter has max |P|,|Q|=(2m−1)/2, smaller than (3m+2)/2 at the former. At m=9 it lies on the balance; no other half-integer is better. For even m>=10 compare u=(m+1)/2 and (m+3)/2. Their maxima are (2m+5)/2 versus (3m−1)/2, so the former wins. Thus the two cross extrema force exactly the stated lower bounds.

At the candidates the remaining cross numerators are P−u and Q+u, with denominators S−1 and S+1. They lie between Q and P and their absolute values are <=M0−u with M0=max(|P|,|Q|); S u>=M0 handles the smaller denominator. Intra tariffs are u/(2m²+3) and w/(4m²+2m+3). For the odd case the difference after cross-multiplying the first inequality is (m−9)(m²+1), and for the second 2m³−17m²−7m−18, both nonnegative for m>=9. In the even case the two differences are m³+6m²+2m+12 and 2m³+13m²+7m+6, positive. All remaining constraints therefore fit the lower bound. Finally (2m+5)m<=S for m>=3 proves epsilon<=1/(2m), confirming the localization used above. QED.

## Exact replay

Enumerated 295 distinct-speed translated quadruples from pairs of clusters ({1,2},{1,2}), ({1,3},{1,3}), ({1,3},{2,5}), T=8,10,...,28, U=9,12,...,36. For 201 below the explicit cutoff, the integer-lattice minimax exactly matched full rational pair-sum peak search; 94 outside cutoff intentionally left unasserted. All 18 quadratic-drift tuples m=3..20 also matched the local compiler; the stated formulas agree for m>=9. Replay kernel (all pair fractions cross-multiplied as integers):

```js
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a}
function eg(a,b){if(!b)return [a,1,0];let [g,x,y]=eg(b,a%b);return [g,y,x-Math.floor(a/b)*y]}
function local(V,W,T,U){
 let A=V[0],B=W[0],d1=V.at(-1)-A,d2=W.at(-1)-B,[g,c1,c2]=eg(d1,d2),C=Math.abs(c1)+Math.abs(c2),D=Math.max(d1,d2),z=[T+A,T+V.at(-1),U+B,U+W.at(-1)],best=[1,2];
 for(let j=0;j<g;j++){let h=g-2*((T+A)*j%g),l=g-2*((U+B)*j%g);
 for(let k=-Math.ceil(z[1]/2)-1;k<=Math.ceil(z[1]/2)+1;k++)for(let m=-Math.ceil(z[3]/2)-1;m<=Math.ceil(z[3]/2)+1;m++){
 let us=[h+2*g*k,h+2*g*k,l+2*g*m,l+2*g*m],n=0,d=1;
 for(let i=0;i<4;i++)for(let p=i+1;p<4;p++){let nn=Math.abs(z[p]*us[i]-z[i]*us[p]),dd=2*g*(z[i]+z[p]);if(nn*d>n*dd)[n,d]=[nn,dd]}
 if(n*best[1]<best[0]*d)best=[n,d]}}
 return {best,e0:Math.min(.25,g/(4*C*D))}
}
function brute(v){let best=[0,1];for(let i=0;i<v.length;i++)for(let j=i;j<v.length;j++){let d=v[i]+v[j];for(let a=0;a<d;a++){let n=d;for(let s of v){let r=a*s%d;n=Math.min(n,r,d-r)}if(n*best[1]>best[0]*d)best=[n,d]}}return [best[1]-2*best[0],2*best[1]]}
let checks=0,localchecks=0,skip=0;
for(let [V,W] of [[[1,2],[1,2]],[[1,3],[1,3]],[[1,3],[2,5]]])for(let T=8;T<=28;T+=2)for(let U=9;U<=36;U+=3){
 let v=[...V.map(x=>x+T),...W.map(x=>x+U)];if(new Set(v).size!==v.length)continue;let r=local(V,W,T,U),b=brute(v);
 if(r.best[0]/r.best[1]<r.e0||b[0]/b[1]<r.e0){if(b[0]*r.best[1]!==r.best[0]*b[1])throw Error('local');localchecks++}else skip++;checks++}
if(checks!==295||localchecks!==201||skip!==94)throw Error('census')
for(let m=3;m<=20;m++){let T=m*m,U=2*T+m,r=local([1,2],[1,2],T,U),b=brute([T+1,T+2,U+1,U+2]);if(b[0]*r.best[1]!==r.best[0]*b[1])throw Error('drift');if(m>=9&&b[0]*2*(3*m*m+m+3)!==(m%2?2*m-1:2*m+5)*b[1])throw Error('closed form')}
```

Three archive lenses: [threshold chamber covering radius](https://github.com/eliottcassidy2000/math/blob/7039a4050559edadd95a1284970fce1c8f28fbe9/05-knowledge/results/riemann_threshold_chamber_covering_radius_second_order_20261211.md) shows why a scalar radius has a separate correction scale; [Nim affine phase observer](https://github.com/eliottcassidy2000/math/blob/7039a4050559edadd95a1284970fce1c8f28fbe9/05-knowledge/results/nim39_fraction_dynamics_20261210/AFFINE-PHASE-OBSERVERS.md) distinguishes exact Fourier-support compatibility from arbitrary physical seams; [torus mirror stable-plane dual gauge](https://github.com/eliottcassidy2000/math/blob/7039a4050559edadd95a1284970fce1c8f28fbe9/07-reflections/knot-torus-mirror-selector-stable-plane-opus-20260725.md) keeps a two-gauge max rather than one aggregate. These are structural parallels only. Nothing asserts an unrestricted Lonely Runner theorem, a relation to elliptic rank, or a new transcendence result.
