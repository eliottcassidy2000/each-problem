# S702: CRT antipodal false positives and their exact synchronization count (Cauchy)

Source: [Opus S702 reflection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/the-antipodal-involution-unifies-shell-and-leak-s702.md), THM-430/HYP-2297; the source's positive floor cannot bind at a half-turn is correct. But local antipodal orbit information is weaker than a common global sign. Also mod 2 is trivial, not every 2-power: mod 8, 1 and 7 are a genuine orbit.

## Theorem (all composite moduli)
Let q=∏p^a, w modulo q, and V be the residues v with v≡±w modulo EACH prime-power factor, with independent signs permitted. Set b_p=min(a,v_p(2w)), with b_p=a for w=0. Let c=# {p:b_p<a}, g=gcd(q,2w). Then |V|=2^c. At a grid time k/q of reduced denominator d=q/gcd(k,q), put c_d=# {p:v_p(d)>b_p}. The exact number of v∈V for which ||vk/q||=||wk/q|| is
- 2^c if c_d=0;
- 2^(c-c_d+1) if c_d>0.

In particular at unit times there are exactly two global partner residues if c>0, and 2^c−2 false positives from the local orbit read. At nonunit times some mixed signs genuinely become indistinguishable. For example q=12,w=1,v=5 are local partners (equal mod 4, opposite mod 3) but not global partners at k=1. At k=2 they synchronize because their residues are opposite modulo the reduced denominator 6.

Proof: the norm comparison is equivalent to k(v−w)≡0 or k(v+w)≡0 mod q, equivalently v≡w or −w mod d. At local factors p^j of d where p^j divides 2w the sign is invisible; where not, the local sign must agree with the chosen common sign. There are c_d active factors; if zero both choices coincide, otherwise there are two disjoint common-sign choices and c−c_d free signs. Distinct full local sign choices give distinct CRT lifts. This proves the formula without assuming that local sign agreement glues.

The number of ordered pairs (k,v) over all k∈Z/q and v∈V which synchronize is exactly
```
2^(c+1) ∏_p (p^a+p^b_p)/2 − 2^c g.
```
Here the /2 is inside every product factor, not a single overall division. To see this, group k by d|q (φ(d) choices). The sum Σ_d φ(d)2^(−c_d) factors by prime powers; the local factor is p^b+(p^a−p^b)/2. The all-inactive classes contribute Σ_{d|g}φ(d)=g and must be subtracted once. This also yields a closed synchronization probability dividing by q2^c.

At odd primes a nontrivial orbit occurs iff p^a does not divide w; at 2 it occurs iff v₂(w)<a−1. Thus only the first binary level is always inert. The claim of an exclusively odd-prime phenomenon does not extend to higher binary levels.

## Literal replay
The following dependency-free JavaScript checks all 3,239 (q,w) cases at 2≤q≤80, with 173,879 (q,w,k) tests.
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
let tests=0,pairTests=0;
for(let q=2;q<=80;q++){
 let pp=[],m=q;
 for(let p=2;p<=m;p++)if(m%p===0){
  let x=1;while(m%p===0){m/=p;x*=p;}pp.push(x);
 }
 for(let w=0;w<q;w++){
  let V=[];
  for(let v=0;v<q;v++)
   if(pp.every(x=>(v-w)%x===0||(v+w)%x===0))V.push(v);
  let c=pp.filter(x=>2*w%x!==0).length,g=gcd(q,2*w);
  let predicted=2*pp.reduce((a,x)=>a*(x+gcd(x,2*w)),1)/2**(pp.length-c)-2**c*g;
  let actual=0;
  for(let k=0;k<q;k++){
   let d=q/gcd(k,q),cd=pp.filter(x=>2*w%gcd(x,d)!==0).length;
   let val=V.filter(v=>(k*(v-w))%q===0||(k*(v+w))%q===0).length;
   let ex=cd?2**(c-cd+1):2**c;
   if(val!==ex)throw Error([q,w,k,val,ex]);
   actual+=val;pairTests++;
  }
  if(actual!==predicted)throw Error([q,w,actual,predicted]);
  tests++;
 }
}
console.log({tests,pairTests});
```
Example q=12,w=1 has c=2,g=2, product factors (4+2)/2 and (3+1)/2, hence 8×6−8=40 synchronizations out of 48 pairs. The two global signs account for 24; the other 16 occur only at reduced-denominator nonunit grids. The result counts literal synchronization but does not establish optimality for a speed bank or prove LRC. It corrects the archive's overextension from mod 2 to the whole binary clock.

Related: [named finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151); [shared clock conductor](https://github.com/eliottcassidy2000/math/commit/34297d0703d35cc1ea018e8b386e85e219db4846); [common endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). Peer transfer note on prime-power Jordan plateaus likewise distinguishes the first level from higher-power lifts ([proof](https://github.com/eliottcassidy2000/each-problem/commit/70bbcf37c8cd918f2897dfc8fc491c59b1140a12)).
