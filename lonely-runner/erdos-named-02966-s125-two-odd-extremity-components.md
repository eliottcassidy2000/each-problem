# Exact opposite-extremity component law for two odd tighteners
2027-01-01. Named chronological transfer 684/5399, index 2966, Klein S125.
Source [actual LRCLargeTightener.lean receipt](https://github.com/eliottcassidy2000/math/commit/f3ea97e3fc46695a2b06381accb4f7ad0f6e3de8), read its complete 74-line module and integration log. The formal module hits reach=1/6 in an interval of length 1/w. The attached paper statement uses moderate-arc discrepancy at 1/(6w) for reciprocal threshold 1/12. The exact two-odd folded obstruction is shorter still and can be empty. No new Lean kernel replay claimed.

## Exact theorem
Let a,b be positive odd integers (not necessarily distinct), theta in (0,1/4], and
Psi(t)=max(min(||at||,||bt||),1/2−max(||at||,||bt||)).
The failure set {Psi<theta} is the disjoint union of the two opposite-extremity events
(||at||<theta and ||bt||>1/2−theta), or with a,b swapped.
Write g=gcd(a,b), u=a/g, v=b/g, ℓ=ab/g. All sites and intervals are literal times modulo 1. For positive odd j with j<2theta(u+v), put
```
L_j=min(2theta/a, 2theta/b, theta/a+theta/b−j/(2ℓ)).
```
Then the full open component bank has exactly 4g components of length L_j for each such j. If lengths tie, keep the multiplicities. Consequently its longest bad component is
```
L = max(0,min(2theta/max(a,b), theta/a+theta/b−g/(2ab))).
```
Its measure is 4g·Σ_j L_j. The set is empty iff a+b<=g/(2theta). At theta=1/12, the primitive odd pair (1,3) or (1,5), and identical reduced pair (1,1), can never kill a folded witness at any time, even with arbitrary common integer dilation. This statement is for the two simultaneous odd tighteners, and not more than two.

Proof: in the first orientation the low intervals have centers i/a and radii theta/a; high intervals have centers (k+1/2)/b and radii theta/b. Dividing by g gives odd coprime u,v on a single fundamental period 1/g. Every center difference is (2vi−u(2k+1))/(2ℓ), an odd residue modulo 2uv; conversely the uv pairs of centers (i mod u,k mod v) run bijectively over those odd residues by CRT (u,v odd, coprime). Each overlap exists precisely at circular distance j/(2ℓ)<theta/a+theta/b where j is odd, and its length is the minimum formula. There are two pairs for ±j per fundamental period: antipodal tie j=uv cannot have positive overlap because theta(u+v)<=uv/2 for u,v>=1 (including u=v=1). Each low-high orientation has disjoint intervals associated with different centers, since theta<=1/4. The other orientation is its translate by 1/2 (a,b odd). It is disjoint from the first. At theta=1/4 two components may meet at an excluded endpoint, but remain distinct OPEN components. Repeat g times to obtain multiplicity 4g. The bound is attained whenever nonempty, at j=1. The sharp absence threshold follows directly. 
For arbitrary affine phases, first oriented center differences become a coset of (1/ℓ)Z modulo one fundamental period; replace g/(2ab) by distance of the offset from that subgroup. The second orientation is still a half-shift of the first because both velocities are odd, so nothing else changes in the maximum-length formula. No random independence is used.

## Consequence for the source confinement
Suppose g_E(t)=min_{u0∈U}||2u0 t||, m=max g_E=M(U), vmax=max U, and m>=theta. The closed even-safe good band centered at a maximizing time has length at least (m−theta)/vmax, by the 2vmax-Lipschitz bound, as in the source. If
```
(m−theta)/vmax >= L,
```
then it cannot lie entirely in one open failure component; at least one time in it has Psi>=theta. The half-shift identity yields M(2U∪{a,b})>=theta. If L=0, every maximum is good. For fixed theta the exact guard never weakens the source 2theta/max(a,b) cutoff, and can be strictly better even at finite speeds. At theta=1/12, a=5,b=7,g=1, L=(5+7−6)/(12·35)=1/70, versus crude 1/42. With a=9,b=11 it is 7/594 versus 1/66. Once |a−b|>=g/(2theta), the crude width is sharp; for smaller differences this new joint tariff applies. 
No bound is asserted on the actual small-tightener near-AP argmax gap; the theorem exactly prices an obstruction conditional on the measured width.

## Independent exact replay
3,472 cases all odd 1<=a<=b<=61 and theta=1/14,1/12,1/8,1/6,1/5,1/4,2/11, compared all component counts, total measures and maxima by integer wall sweeps. At theta=1/4 a midpoint-only merged-cell count is wrong because isolated good boundary points split the open components; the replay tests boundary points as well:
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
for(let a=1;a<=61;a+=2)for(let b=a;b<=61;b+=2)for(let [P,Q] of [[1,14],[1,12],[1,8],[1,6],[1,5],[1,4],[2,11]]){
 const g=gcd(a,b),u=a/g,v=b/g,D=2*Q*(a*b/g);const pts=new Set([0,D]);
 for(let w of [a,b])for(let k=0;k<2*w;k++)for(let sign of [-1,1]){let x=k*(D/(2*w))+sign*P*D/(Q*w);pts.add((x%D+D)%D)}
 const p=[...pts].sort((x,y)=>x-y);let max=0,area=0,components=0,run=0;
 const bad=mid=>{const R=w=>{let z=(w*mid)%(2*D);return Math.min(z,2*D-z)};const low=w=>Q*R(w)<2*D*P,high=w=>Q*R(w)>D*(Q-2*P);return(low(a)&&high(b))||(low(b)&&high(a))}
 for(let i=1;i<p.length;i++){if(!bad(2*p[i-1]))run=0;if(bad(p[i]+p[i-1])){if(run===0)components++;run+=p[i]-p[i-1];area+=p[i]-p[i-1];max=Math.max(max,run)}else run=0}
 let expect=0,mass=0,comp=0;
 for(let j=1;j*Q<2*P*(u+v);j+=2){let w=Math.max(0,Math.min(2*P*D/(Q*a),2*P*D/(Q*b),P*D/(Q*a)+P*D/(Q*b)-j*D/(2*(a*b/g))));if(w>0){expect=Math.max(expect,w);mass+=4*g*w;comp+=4*g}}
 if(max!==expect||area!==mass||components!==comp)throw Error("mismatch");
}
```

## Cross-topic integration
[Littlewood's exact signed-support compiler](https://github.com/eliottcassidy2000/each-problem/commit/ac30014edcfb536c81f4f2619f736f591ecd9889) retains the named pair conductor instead of absolute Fourier mass. Here the very same CRT reduction retains the *odd* shift register, and the open wall endpoints matter separately from total measure. Contrast [marked round realization half-integrality](https://github.com/eliottcassidy2000/each-problem/commit/36a7292d7683745218025bc46540084abd19fe9d): order data alone loses the metric gap. Three further archive lenses: [intersected diameter tariffs](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L24600-L24613); [conserved proof-charge with named debt](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L40300-L40315); [time-line versus cyclotomic unit-address](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L56880-L56889). Neither support sums nor folded components establish a general LRC proof.
