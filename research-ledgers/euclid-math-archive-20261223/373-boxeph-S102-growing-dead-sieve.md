# Transfer 373 / Boxeph S102: arbitrarily long dead sieve and exact least maximizing denominator

Source [S102](https://github.com/eliottcassidy2000/math/commit/a2526a631bbac1cba36e5a74a1dcc9069ec6a01c) exhibits v=14 of the pencil V_v=v{1,...,11} union {v+1,12v+1}. Here v>=2, gcd of all speeds=1, and all entries are distinct. At time 1/(13v+1) this has exactly two short gaps 1 and v-1 and is a strict local maximum: v and 12v+1 are the opposite active endpoints, every other runner is slack. The [two-exception AP theorem](https://github.com/eliottcassidy2000/each-problem/commit/d9b5487c20769a4fbe07ebc388d19b9a1af192c1) gives M=1/12 exactly for all v>=2, without enumerating the full speed tube.

**Sieve layer.** All q=2,...,11 divide some core speed. q=12 divides a speed iff gcd(v,12)>1 or v=11 mod12 (v+1 supplies it in the latter case). q=13 divides a speed iff v=0,1,12 mod13. Thus exactly 27 of the 156 parameter residues are sieve-complete. More strongly, for any H, choose v divisible by lcm(1,...,H). Every time of reduced denominator at most H has a zero core runner, even though M=1/12. Therefore there is NO uniform finite cutoff on the denominator of the better witness for this class of local-max, two-short-gap boards. This does not disprove a bound for genuine global-max or additional compact restrictions.

**Named denominator theorem.** Write g=2^nu_2(v)*3^nu_3(v). The least reduced denominator of any time attaining 1/12 is
- 12g if g>1;
- 12 if g=1 and v is not 11 mod12;
- 12p if g=1 and v=11 mod12, where p is the smallest prime divisor of v.

Necessity: the consecutive AP11 core can attain 1/12 only if the 12 points 0,vt,...,11vt are equally spaced (all pair distances at least 1/12). Thus vt has reduced denominator 12. If t=a/d is reduced then d/gcd(d,v)=12. This forces d divisible by 12g; extra prime factors when g=1 must divide v. For g=1, d=12 works except when v+1 is divisible by12; 12v+1 is always a unit in this denominator. In that exceptional case the least remaining eligible denominator is at least 12p.

Sufficiency for g>1: at d=12g, the numerators 1+12j (0<=j<g) are all coprime to d, since g has only 2,3 factors. The core is safe since v/g is coprime to12. Each of the two exceptional speeds is coprime to g, so its strict forbidden arc of width 1/6 kills at most ceil(g/6) of the g equally spaced phases. For g>=3 the two fractions total <=2/3. For g=2 use all eight unit numerators modulo24; each odd exception kills at most two. In last case g=1,v=11 mod12, use d=12p with the same bank of p numerators, exclude the unique one divisible by p. Each tail kills at most ceil(p/6) and 2ceil(p/6)+1<p for p>=5. A genuine reduced numerator survives. This proves the least denominator, not just a sufficient one.

Exact verification for v=2,...,500: 4,830 unit-numerator trials at predicted denominators (stop at first witness), no failures. Largest predicted denominator in this sample is 5892. 
```js
const G=(a,b)=>b?G(b,a%b):a;
for(let v=2;v<=500;v++){let g=1,n=v;
 while(n%2===0){n/=2;g*=2}while(n%3===0){n/=3;g*=3}
 let p=2;while(v%p)p++;
 const d=12*g*(g===1&&v%12===11?p:1),
 V=[...Array.from({length:11},(_,i)=>(i+1)*v),v+1,12*v+1];
 if(!Array.from({length:Math.floor(d/2)},(_,i)=>i+1)
  .some(a=>G(a,d)===1&&12*Math.min(...V.map(x=>{let r=x*a%d;return Math.min(r,d-r)}))===d))throw Error(v);
}
```
For large v the denominator can be a substantial arithmetic resource even when the clearance is constant; this is a literal cousin of the peer's [Pell-lag precision carrier](https://github.com/eliottcassidy2000/each-problem/commit/310111a6fcb2f9e2019707061550db01ad29f767), not an implication about prime distribution. No unrestricted LRC result.