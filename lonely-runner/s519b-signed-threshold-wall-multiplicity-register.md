# S519b: exact signed threshold-wall multiplicity register

Source audit: chronological manifest's [S519b commit](https://github.com/eliottcassidy2000/math/commit/b9faea3b784dffb556e4cf2c8f2ef613cfbf72b7) is indexed as “tighten two-gap audit metadata,” but the pinned content returned GitHub 422 unavailable on two reads. We use the accessible [S519 audit](https://github.com/eliottcassidy2000/math/commit/6127017719cc22a32c4086f1647ef7d09b28f434) and [pinned historical two-gap session](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L58868-L58877) to recover the topic without asserting unavailable details. The new result is an exact threshold-event histogram independent of the geometric no-swap approximation. It includes simultaneous walls, where a tight Lonely Runner witness may live.

Let n≥3 (total including observer), moving positive integer speeds v_1,...,v_(n−1). At t, a runner enters its **closed** safe arc [1/n,1−1/n] when its phase reaches +1/n in the forward direction; it leaves just after phase reaches −1/n. Denote by E(t),X(t) the counts of such entry and exit events at a common threshold wall. The two threshold values are distinct for n≥3. Observer collision events at phase zero are not threshold events.

## Exact arithmetic register

For every positive d dividing at least one speed and unit u modulo n define
```
c[d,u] = #{ i : d divides v_i, gcd(v_i/d,n)=1, v_i/d≡u mod n }.
```
Then every threshold wall has reduced denominator n d for some such d. At a reduced t=a/(n d) (0<a<nd, gcd(a,nd)=1),
```
E(t)=c[d,a^(-1)],
X(t)=c[d,−a^(-1)].
```

Proof: the reduced denominator of v_i a/(nd) is nd/gcd(v_i,nd), since a is a unit. To equal ±1/n modulo 1, it must have denominator n, equivalent to gcd(v_i,nd)=d. Thus v_i=d b and gcd(b,n)=1. Its threshold side is determined precisely by ab≡±1 mod n. Conversely every such marked slot gives that threshold event. This proves the formula.

The reduction map (Z/nd)^×→(Z/n)^× is surjective: for each unit residue mod n, choose a lift avoiding the remaining prime divisors of d using CRT, while primes shared with n are automatically avoided. Every fiber therefore has φ(nd)/φ(n) elements. Consequently the complete signed wall histogram, with z marking entries and w exits, is the finite polynomial

```
H(z,w)= sum_d [φ(nd)/φ(n)] *
        sum_{u∈(Z/n)^×, c[d,u]+c[d,−u]>0}
          z^(c[d,u]) w^(c[d,−u]).
```

No zero-event times are included. Its coefficient of z^e w^x counts **distinct wall times** with exactly e entries and x exits, not pair collisions counted multiple times. Unlike a time grid it needs only divisor buckets. Symmetry H(z,w)=H(w,z) is immediate by u↔−u. Its value H(1,1) counts all threshold wall times, and the sum of first derivatives at (1,1) is 2Σ_i v_i. The latter also follows directly from the identity Σ_{d|v,gcd(v/d,n)=1} φ(nd)/φ(n)=v: factor v into its n-supported part V0 and coprime part V1, so d=V0 e with e|V1, reduce the quotient to V0 φ(e), and use Σ_{e|V1}φ(e)=V1.

In particular at any marked wall with blocker count B, if B_- and B_+ are its one-sided limits then
B_- = B(t)+E(t), B_+ = B(t)+X(t).
Both arriving and departing runners are safe *at* threshold, and all other blockers are unchanged locally. A wall-only safe witness necessarily has E(t)>0 and X(t)>0; conversely a mixed wall is such a witness iff its nonactive runners are all safe. Thus H exactly records the candidate cells for tight isolated hits, but does not by itself prove these hits are safe. This distinguishes a wall arithmetic certificate from the actual inequalities on the rest of the row.

## A sharp denominator cutoff and exact initial row

Every mixed wall needs a positive and a negative marked speed, say v=d b,w=d c, with b+c≡0 mod n, both positive. Therefore v+w≥nd. For distinct speeds with two largest V_1,V_2, every isolated safe witness has denominator nd≤V_1+V_2. This is a wall-only bound; it does not restrict all possible continuous safe times in this manner.

For the initial row {1,...,n−1}, any d≥2 has V_1+V_2<2n≤nd, so cannot support a mixed wall. At d=1 every unit bucket is occupied exactly once, so the mixed term is precisely φ(n) z w. Each of those φ(n) wall times is safe because all phases are a permutation of the nonzero 1/n grid. The signed register thereby accounts for every tight witness, consistent with the [Farey saturation theorem](https://github.com/eliottcassidy2000/each-problem/commit/43d492a5730f9bd4222371312a97c511d7528859). For a general row the same arithmetic register can contain many mixed walls which are unsafe due to nonactive runners (including the zero-speed residue embryo at a denominator n wall). Do not confuse the candidate count with actual hits.

The old gap-race flow language is thereby refined: threshold coincidences are exactly indexed by their reduced denominator and unit pair, rather than by a generic ordering of two envelopes. This is compatible with [S519's owner-swap debt](https://github.com/eliottcassidy2000/each-problem/commit/8e41214eb8e37263595ee2244c0af2a648613c43), [S518's CRT unit corrections](https://github.com/eliottcassidy2000/each-problem/commit/5bc0ba8333a82b8732226f40d2f28f69e8a2159e), and [S517's marked blocker count](https://github.com/eliottcassidy2000/each-problem/commit/63ce68d76a3e0312c2bbc1943a6e10ff8d1ca722). No global forcing proof is claimed.

## Exact replay

For 926 primitive speed rows with n=3,...,8, distinct speeds ≤10, the divisor-bucket polynomial was compared to direct generation of every signed threshold event using reduced rational time keys. All 46,648 distinct wall times in those rows and multiplicity distributions agree, with the exact first-moment check. Reproduce:

```javascript
const gcd=(a,b)=>b?gcd(b,a%b):a;
const phi=n=>{let s=0;for(let i=1;i<=n;i++)if(gcd(i,n)===1)s++;return s};
let rows=0,walls=0;
function check(n,v){
 let hist=new Map(),b=new Map();
 const add=(m,k,e=1)=>m.set(k,(m.get(k)||0)+e);
 for(let a of v)for(let k=0;k<a;k++)for(let z of [1,n-1]){
  let x=n*k+z,y=n*a,g=gcd(x,y),key=`${x/g}/${y/g}`;
  if(!b.has(key))b.set(key,[0,0]);
  b.get(key)[z===1?0:1]++;
 }
 for(let q of b.values())add(hist,q.join(","));
 let c=new Map();
 for(let a of v)for(let d=1;d<=a;d++)
  if(a%d===0&&gcd(a/d,n)===1){
   if(!c.has(d))c.set(d,Array(n).fill(0));
   c.get(d)[a/d%n]++;
  }
 let H=new Map();
 for(let[d,C]of c)for(let u=1;u<n;u++)
  if(gcd(u,n)===1&&(C[u]+C[n-u]))
   add(H,`${C[u]},${C[n-u]}`,phi(n*d)/phi(n));
 if(hist.size!==H.size||[...hist].some(([k,x])=>H.get(k)!==x))
  throw Error("histogram");
 if([...H].reduce((s,[k,x])=>s+k.split(",").map(Number)
  .reduce((a,b)=>a+b)*x,0)!==2*v.reduce((a,b)=>a+b))
  throw Error("mass");
 rows++;walls+=b.size;
}
function rec(n,v,k,start,max){
 if(!k){if(v.reduce(gcd)===1)check(n,v);return}
 for(let a=start;a<=max-k+1;a++)rec(n,[...v,a],k-1,a+1,max);
}
for(let n=3;n<=8;n++)rec(n,[],n-1,1,10);
console.log({rows,walls});
```
