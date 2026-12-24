# Pass 244 — July17 Codex S66: exact prime-power multiplier stabilizer and orbit obstruction

Source [actual dated codex S66 midpoint parity](https://github.com/eliottcassidy2000/math/commit/721c3f52d9086d0adccb0c0c43ba26af34e02637), `LRCDeepReflectionParity`. The original all-q reflection is generalized to entire unit-subgroup symmetry. It is a depth census theorem, not a new general LRC solution.

For a speed multiset V, form its signed residue multiset M_q by adding v and −v for every named speed. Let H_q={u∈(Z/q)^×:u M_q=M_q}. For q>2, H contains ±1. The exact depth at p/q is the number of speeds with ||pv/q||<1/14. On primitive multipliers, H_q acts freely and preserves this depth (count using M_q and divide by 2). Thus each exact-depth primitive count D_q^*(j) is divisible by |H_q|. All-multiplier count decomposes exactly D_q(j)=Σ_{d|q,d>1}D_d^*(j) by reduction of rational points. In particular the q=2 divisor is the original classified even-speed midpoint, not an extra primitive orbit at q>2.

## Exact all-profile maximum at odd prime powers

Let q=p^e, p odd, n_j=#{v:v_p(v)=j} for 0≤j<e, n_e=#{v:q|v}. Since the unit group is cyclic, any H containing reflection has order t p^s, where even t divides p−1, 0≤s≤e−1. On valuation j<e its orbit size in signed residues is t p^max(s−j,0). Necessity: t/2 times p^max(s−j,0) divides n_j (signed mass is 2n_j). For fixed nonempty levels the largest possible H order, over *distinct positive speeds with exactly the prescribed n_j*, is therefore

    2 gcd((p−1)/2, {n_j:j<e,n_j>0}) · p^min(e−1,{j+v_p(n_j):j<e,n_j>0}).

Empty gcd/min sets mean (p−1)/2 and e−1. Sufficiency: take the unique subgroup of this order and at each occupied level use its orbit through p^j with constant multiplicity 2n_j/orbit_size. This signed residue multiset is invariant under −1 and lifts to distinct positive speed labels by adding separate multiples of q. No larger subgroup exists by necessity. Thus the bound is exact in all profiles, not merely an upper divisibility bound.

For a given multiset, its wild subgroup of order p^s exists iff multiplicity is constant on each grid orbit at valuation j, namely residues of that valuation congruent modulo p^min(e,e−s+j). This follows by multiplying p^j a by 1+p^(e−s)z with a unit. In particular if the speed gcd is prime-to-p and there are 13 speeds, nontrivial wild subgroup is impossible for p≥17 (p must divide nonempty n_0≤13). No independence assumption.

## Physical danger-window consequence
On any wild orbit at valuation j with r=p^max(s−j,0) members, multiply by any primitive time numerator. The resulting positions on the circle form a literal translated equally spaced r-grid. The number in the danger arc of length 1/7 is either floor(r/7) or ceil(r/7); when 7|r this is exactly r/7 since odd q cannot hit the endpoints ±1/14. Signed pairs are handled by choosing one sign orbit per ± orbit; the arc is symmetric, so either choice has the same count. Consequently a wild orbit of size at least seven forces positive bad depth at **every primitive multiplier**. For example 13 distinct unit speeds at q=13^e forming a full wild order-13 orbit have depth exactly 1 or 2 at every primitive time; there is no primitive denominactor-q witness but reduction to a smaller denominator remains possible. This is a physical occupancy obstruction in addition to the congruence |H_q|. A large tame subgroup alone does not imply equally spaced teeth.

Exact replays: 960 seeded actual profiles, 1,980 subgroup/grid equivalence tests, and 1,330 independently synthesized extremal profiles. Each synthesized max compared with direct enumerated stabilizer rather than the formula alone. Representative q=27 row (1,10,19,2,11,20,4,13,22,5,14,23,3) has primitive depth counts 12 at depth one and 6 at depth two, both multiples of six; q=9 has 6 live primitive multipliers. The difference from the all-multiplier histogram is essential.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const rng=(()=>{let s=991273;return n=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s%n}})();
let count=0;
for(let p of [3,5,7,11,13,17,19])for(let e=1;p**e<=500;e++){
 let q=p**e,phi=q/p*(p-1),units=Array.from({length:q},(_,i)=>i).filter(x=>gcd(x,q)===1);
 let gen=units.find(u=>{let t=1,x=u;while(x!==1&&t<phi){x=x*u%q;t++}return t===phi});
 for(let k=0;k<70;k++){
  let ns=Array(e+1).fill(0);for(let i=0;i<13;i++)ns[rng(e+1)]++;
  let t=(p-1)/2,s=e-1;
  for(let j=0;j<e;j++)if(ns[j]){t=gcd(t,ns[j]);let v=ns[j],d=0;while(v%p===0){d++;v/=p}s=Math.min(s,j+d)}
  let size=2*t*p**s,step=1;
  for(let i=0;i<phi/size;i++)step=step*gen%q;
  let H=[1];while(H.length<size)H.push(H.at(-1)*step%q);
  let mult=Array(q).fill(0);
  for(let j=0;j<e;j++)if(ns[j]){
   let orbit=[...new Set(H.map(h=>h*p**j%q))],copies=2*ns[j]/orbit.length;
   if(!Number.isInteger(copies))throw Error("orbit");
   for(let x of orbit)mult[x]=copies;
  }
  mult[0]=2*ns[e];
  let actual=units.filter(u=>mult.every((v,i)=>v===mult[i*u%q])).length;
  if(actual!==size)throw Error([p,e,ns,size,actual]);count++;
 }
}
console.log(count); // 1330
```

Peer connection: 64eefdce8e811604a07ae32750fb86086fbee1ee distinguishes independent p-sector labels via valuation; here equal valuations can support precisely the opposite, a completely coupled additive orbit. The local congruence cannot pay the global live-versus-debt budget without proving quantitative occupancy.
