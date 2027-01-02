# Exact marked Farey-collar survival and the missing width ratio (S87f)

2027-01-02, Cauchy. Actual [S87f](https://github.com/eliottcassidy2000/math/commit/15d2c98c93c07f9743d1fc74f8e89579311b2f2e) and its [S33 primary message](https://github.com/eliottcassidy2000/math/commit/ab8cb19e42dd3702291179ea46592d15d0fa1c67) read. S33 claims that summing rate-V Farey neighborhoods tends to 3/π² as a q-uniform witness floor. This claim omits two parameters: V/q and the *actual intersection with G_P*.

## Exact formula

Let q≥2, V≥q−1 be integers, and P⊂{1,...,V}. Put δ_b=(1/b−1/q)/V for b=1,...,q−1 and let R be the union on the circle of the open intervals of radius δ_b centered at each reduced a/b (including 0/1). Set G_P={t: ||pt||≥1/(2q) for all p∈P}. Define p_b=min{p∈P:b|p}, with p_b=∞ if none. Then

μ(R∩G_P)=2 Σ_{b=1}^{q−1} φ(b) · (δ_b − 1/(2q p_b))_+.

Proof of disjointness: different centers of denominators b,b' have circular distance at least 1/(bb'). The summed radii multiplied by bb' are (b+b'−2bb'/q)/V. The numerator is bilinear on [1,q−1]^2, hence its maximum occurs at corners and is ≤q−1. Therefore interiors are disjoint. For any p≤V and u with |u|<δ_b, we have p|u|<1/b−1/q. If b∤p, the central phase has distance≥1/b from integers, so the full collar remains safe for p. If b|p, then the distance from the integer central phase is |p u|<1/b−1/q≤1−1/q, so the only forbidden portion is |u|<1/(2qp). All such forbidden portions nest; the widest is that of p_b. This proves the formula (endpoints have no effect).

In particular, the total mass BEFORE slow-speed clipping is
μ(R)=2/V Σ_{b<q} φ(b)(1/b−1/q).
Using φ(m)/m=Σ_{d|m} μ(d)/d and summing, Σ_{b≤x}φ(b)/b=x/ζ(2)+O(log x), and Σ_{b≤x}φ(b)=x²/(2ζ(2))+O(x log x). Thus
μ(R)=q/(Vζ(2))+O(log q/V).
The constant 3/π² arises at V/q→2, not uniformly in V/q. For V/q→∞ the mass tends to zero.

Even at V=2q−2, pick P={1,...,q−1}. Every central denominator has p_b=b, and δ_b≤1/(2qb). Hence R∩G_P has ZERO measure for all q. If P={1,...,q−2}, only b=q−1 survives and the exact mass is 2φ(q−1)/(q(q−1)V), ≤2/(qV). These examples refute the inference from the unmarked resonance sum to a uniform clipped floor. They do not say that the true larger max-gap event misses G_P, or refute LRC.

## Exact finite check

For all q=2..7, every V from q−1 to 14, and every subset P⊂[1,V], independently sweep all collar edges and safe-mask edges in a common integer denominator, then take the superset-zeta transform of the clipped cell weights. 196482 comparisons against the formula, all pass. The 362 marked centers in these q,V banks were checked for disjoint interiors. At V=2q−2:
|q|V|unclipped mass (decimal)|P=1..q−1|P=1..q−2 (decimal)|
|---|---|---|---|---|
|2|2|0.5|0|0.5|
|3|4|0.4166666666666667|0|0.08333333333333333|
|4|6|0.3888888888888889|0|0.05555555555555555|
|5|8|0.36666666666666664|0|0.025|
|6|10|0.36|0|0.02666666666666667|
|7|12|0.3476190476190476|0|0.007936507936507936|

The exact values can be read directly as integer numerator/D inside the program.

Three archive lenses: [far peel with actual piece counts](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L28991-L28999) preserves the real carrier before an error budget; [packet proof-carrier discipline](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45517-L45525) keeps actual incidence rather than a numerical association; [seesaw relative boundary](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L63320-L63328) suggests keeping the part removed as a distinct register. [Divisor symmetry/unit quotient](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/divisor-symmetry-unit-quotient/README.md) is the abstract reason the denominator mark survives: b|p is the exact annihilator. The peers' multiscale anchor constructions likewise retain the actual phase rather than merely a union of contact times.

## Replay
```js
console.log(Function("function gcd(a,b){while(b)[a,b]=[b,a%b];return a}function lcm(a,b){return a/gcd(a,b)*b}\nlet out=[],checks=0,centers=0;for(let q=2;q<=7;q++)for(let V=q-1;V<=14;V++){let D=1;for(let p=1;p<=V;p++)D=lcm(D,2*q*p);for(let b=1;b<q;b++)D=lcm(D,q*b*V);let ev=new Map([[0,[0,0]],[D,[0,0]]]);function add(x,dm,dr){if(!ev.has(x))ev.set(x,[0,0]);ev.get(x)[0]^=dm;ev.get(x)[1]+=dr}for(let p=1;p<=V;p++)for(let j=0;j<p;j++)for(let r of [1,2*q-1])add((2*q*j+r)*(D/(2*q*p)),1<<(p-1),0);let ph=Array(q).fill(0),del=Array(q).fill(0);for(let b=1;b<q;b++){let d=(q-b)*(D/(q*b*V));del[b]=d;for(let a=0;a<b;a++)if(gcd(a,b)===1){ph[b]++;let c=a*(D/b),l=c-d,h=c+d;centers++;if(l<0){add(0,0,1);add(h,0,-1);add(D+l,0,1);add(D,0,-1)}else if(h>D){add(l,0,1);add(D,0,-1);add(0,0,1);add(h-D,0,-1)}else{add(l,0,1);add(h,0,-1)}}}let A=new Float64Array(1<<V),prev=0,mask=0,active=0;for(let [x,[dm,dr]] of [...ev.entries()].sort((a,b)=>a[0]-b[0])){if(active>1||active<0)throw Error('overlap');if(active)A[mask]+=x-prev;mask^=dm;active+=dr;prev=x}if(active!==0)throw Error('active');for(let b=1;b<A.length;b*=2)for(let i=0;i<A.length;i+=2*b)for(let j=i;j<i+b;j++)A[j]+=A[j+b];for(let m=0;m<A.length;m++){let pred=0;for(let b=1;b<q;b++){let p=b;for(;p<=V;p+=b)if(m&(1<<(p-1)))break;let h=p<=V?D/(2*q*p):0;pred+=2*ph[b]*Math.max(0,del[b]-h)}if(A[m]!==pred)throw Error(JSON.stringify({q,V,m,A:A[m],pred}));checks++}if(V===2*q-2){let m=(1<<(q-1))-1;out.push([q,V,A[0]/D,A[m]/D,A[m>>1]/D])}}return {checks,centers,out};")());
```
All finite computations use exact safe integer arithmetic for rational cell lengths and comparisons. This is a correction of an archived proposed sufficient proof mechanism, not a claim to close the wide-V residual.
