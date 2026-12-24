# Pass 308 — two-scale synthesis: exact signed jump budget

Source [Opus S344 synthesis](https://github.com/eliottcassidy2000/math/commit/1ffa92a73cef3667e45dc43da5623cb57a9ce754), including THM-979's sampling inequality |B5_q−B5|≤792 E/q and half-margin supply q≥1584 E/B5, E=2Σv. Replace the crude bound by an event-resolved variation budget.

Let λ=1/h<1/2, d(t)=# danger combs with ||vt||<λ, and w(d)=Σ_(j=0)^5(−1)^j binom(d,j): w(0)=1 and w(d)=−binom(d−1,5) for d≥1. Thus w is nonincreasing. Let F(t)=w(d(t)), B5=∫F, B5_q=q^−1Σ_(k=0)^(q−1)F(k/q), using STRICT danger. Right-continuous F+ agrees away from events. At an event the strict count excludes all entering/exiting teeth, hence F≥F+ pointwise and their integrals agree.

For distinct marked boundary positions x, aggregate the jumps Δ_x=F+(x)−F+(x−), TV=Σ|Δ_x|. Circle closure gives ΣΔ_x=0. Integrating and sampling each step yields
  q(B5_q^+−B5)=−Σ_x Δ_x(ceil(qx)−qx).
(The tail grid count from x is q−ceil(qx).) Subtract 1/2 in the sum, using zero net jump. Each resulting centered factor has magnitude ≤1/2. Hence
  B5_q ≥ B5−TV/(2q).
If B5>0 then q>TV/(2B5) proves positivity; q≥TV/B5 preserves half the margin. This is valid at exact coincidences because actual strict danger improves the lower bound relative to the right limit. Aggregate simultaneous events BEFORE computing absolute jumps. The exact signed sum also computes the one-sided quadrature error for any modulus.

**Pinned accessible packet** [S332](https://github.com/eliottcassidy2000/math/commit/200a9798639a4ace32f4ffa31c42bf8f48e1a089): V={300,406,511,652,862,963,1074,1357,1459,1571,1776,1991,2208}; E=30260. Source script used threshold 1/13, not 1/14. Both positive certificates are checked separately.

| h | B5 (decimal) | actual safe mass | TV | half-margin q from TV | half-margin q from 1584E | least positive grid modulus |
|---:|---:|---:|---:|---:|---:|---:|
|13|.0391310856021|.117744010787|7040|179909|1224904428|6896 (sum=18)|
|14|.0697060538863|.138476410415|7220|103578|687628081|5068 (sum=16)|

Exact B5 fractions: h13 =624500321285438209432944191/15959187221015235325636692600; h14=4012785382080695483336901660949/57567243565774417701929340468600. Distinct event counts 30224 and 30246. Guaranteed positive q thresholds 89955 and 51789 respectively. Actual least positive grid moduli checked independently by direct integer grid sums; q≤793 cannot succeed as j=0 contributes −792 while all other terms ≤1. No assertion that all moduli above first success work.

Exact replay:
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}
function lcm(a,b){return a/gcd(a,b)*b}
let V=[300,406,511,652,862,963,1074,1357,1459,1571,1776,1991,2208]
function bin(n,k){if(n<k)return 0;let p=1;for(let j=1;j<=k;j++)p=p*(n+1-j)/j;return p}
function F(n){return n===0?1:-bin(n-1,5)}
for(let h of [13,14]){
 let D=1n;for(let v of V)D=lcm(D,BigInt(h*v))
 let ev=new Map
 for(let v of V){let z=D/BigInt(h*v);for(let j=0;j<v;j++){let a=(BigInt(h*j+1)*z)%D,b=((BigInt(h*j-1)*z)%D+D)%D;let A=ev.get(a)||[0,0];A[0]++;ev.set(a,A);let B=ev.get(b)||[0,0];B[1]++;ev.set(b,B)}}
 let es=[...ev].sort((a,b)=>a[0]<b[0]?-1:1),depth=V.length,pos=0n,integ=0n,TV=0,safe=0n
 for(let [x,[leave,enter]]of es){let old=F(depth);integ+=BigInt(old)*(x-pos);if(depth===0)safe+=x-pos;depth+=enter-leave;TV+=Math.abs(F(depth)-old);pos=x}
 integ+=BigInt(F(depth))*(D-pos);if(depth===0)safe+=D-pos;let G=gcd(integ,D)
 console.log(h,es.length,[integ/G,D/G],TV,[safe,D],(BigInt(TV)*D+integ-1n)/integ)
 for(let q=793;q<=15000;q++){let s=-792;for(let j=1;j<q;j++){let d=0;for(let v of V){let r=v*j%q;if(h*Math.min(r,q-r)<q)d++}s+=F(d);if(s+q-1-j<=0){s=-1;break}}if(s>0){console.log('first grid',q,s);break}}
}
```
All grid products within the search are exact integers below 2^53; common denominator for the integral is BigInt. Early rejection uses upper bound +1 for every remaining score.

Archive lenses: [S344 blocker→filter→certificate synthesis](https://github.com/eliottcassidy2000/math/commit/1ffa92a73cef3667e45dc43da5623cb57a9ce754), [S332 actual two-scale certificate](https://github.com/eliottcassidy2000/math/commit/200a9798639a4ace32f4ffa31c42bf8f48e1a089), [periodic endpoint law](https://github.com/eliottcassidy2000/math/commit/46262d88476b048acbb98877cd8c43a1cb1e67db). Riemann's [simultaneous midpoint wall census](https://github.com/eliottcassidy2000/each-problem/commit/c9a7ec843ec12c35c4d270dd11b5ef4ca811e5e7) suggests aggregating actual simultaneous endpoints. No unrestricted LRC proof, no new Lean build, no general bound on TV/B5.