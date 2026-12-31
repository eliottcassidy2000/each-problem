# S400: exact adelic frontier mass under full scale lifts

**PROVED** for rational endpoint frontiers under the specified full inverse scaling. No global Lonely Runner theorem. This formalizes the [S400 reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc-bruhat-tits-frontier-s400.md) and its [actual computational probe](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc_bruhat_tits_frontier_s400.py), source codex:2026-05-31:S400.

For reduced x=a/b modulo one, base n≥1, define h_p=[v_p(b)−v_p(n)]_+ and weight W_n(x)=∏p p^(-h_p)=gcd(b,n)/b. The full inverse scale lift L_d(x) consists of (x+j)/d for 0≤j<d; multiplicity is retained for marked frontiers.

## Exact factorization

For every p^e||d put B=v_p(b), E=v_p(n). Then

    Σ_{y∈L_d(x)} W_n(y) = W_n(x) ∏_{p^e||d} F_p(B,E,e),

where

    B>0: F=p^[e−(B+e−E)_++(B−E)_+];
    B=0, e≤E: F=p^e;
    B=0, e>E: F=p^E+(e−E)(p−1)p^(E−1).

The ratio is independent of the reduced numerator a. Every local factor is at least one. Equality (for e>0) holds exactly when B>0 and B≥E. In particular, the full marked frontier is nondecreasing in weighted mass, and a single-prime translation entirely inside that cusp conserves it exactly.

Proof: y=(a+bj)/(bd). If p|b, the numerator never cancels p, so all p^e local lifts have exactly B+e denominator valuation. If p∤b, varying j mod p^e gives every numerator residue once. The valuation v<e occurs (p−1)p^(e−v−1) times, and the vanishing residue once. For e>E, every v<e−E contributes a total (p−1)p^(E−1), and the remaining p^E entries have weight one. Chinese remaindering gives the product; primes not dividing d leave the old weight unchanged. All claims, including strict inequality cases, follow directly from these formulas.

A clean scale translation of a good interval divides its maximum component length by d, but if the whole pattern is replicated it multiplies the *raw* endpoint count by d, so the raw gap/debt product is unchanged. The exact weighted factorization explains when this replication also maintains the proposed cusp mass. **Adding a new protector may delete lift children**, and the formula makes no claim about a pruned frontier. Indeed one child out of p^e in a saturated cusp has fraction p^(-e) of the parent weight, so (without another hypothesis) a repeated one-child repair can drive the weight to zero. The missing proof is a retention estimate on literal surviving children, not a formal analogy between p-adic depth and real gap.

## A physical-height counterpart to full lifting

[Euclid's exact six-rail quantile proof](https://github.com/eliottcassidy2000/each-problem/commit/d0dfcdd68749bde1fa71447a39e8eafddec15e85) exposes a complementary phenomenon: a full residue frontier does not supply low physical height. Here is an exact refinement of his result. Fix w having at least one odd step, a named lane mod7, and the canonical one/two-odd repair and unique seed s from the six-rail chart. Write D=3^(a+m), C for the affine constant, Q_i=3^d_i 7^b_i, b_i≥1, with Q_{i+1}=p_i Q_i, p_i∈{3,7}. Let L_i=2·3^(a+m−1) Q_i/7. A coherent target (nested residues r_i) has an exponent J_i which is its least physically valid representative modulo L_i. Given J_i, the p_i possible child minima are exactly

    J_i + t L_i, t=0,...,p_i−1.

Indeed they are all distinct exponent classes over the unique parent congruence, and the positivity and parity guards are upward closed and identical at all depths. This gives an explicit necessary and sufficient membership criterion in the fixed rail chart: the coherent target is the actual profinite image of a positive integer in that chart iff J_i is bounded, equivalently eventually constant. If J_i=o(Q_i) at **every sufficiently fine refinement**, it must be eventually constant: any positive step costs L_i, so J_{i+1}/Q_{i+1}≥L_i/(p_i Q_i)≥2·3^(a+m−1)/49. Conversely actual fixed-chart integers give an eventually constant J_i. In physical height x_i=(s·2^J_i−C)/D, this says log x_i=o(Q_i) at all sufficiently fine levels is already equivalent to actual integer membership in that **specific** chart. This is stronger than arbitrary finite-level coverage, and it fails as a criterion if one demands the bound merely on a sparse subsequence. A nonstabilizing path can insert isolated nonzero refinement digits with arbitrarily long zeros between.

The distinction is the same in both settings: a full lifting law counts all descendants, but a selected compatible path can carry very little normalized mass or enormous height. It cannot certify global Collatz convergence or full LRC. 

Archive crosswalk: [residue-tree precision](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md) retains actual lift occupancy, [height-volume envelope](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/height-volume-envelope/README.md) warns not to interchange physical slices and total normalized volume, and [S398 signed endpoint correction](https://github.com/eliottcassidy2000/each-problem/commit/98717621ae4507a3dd6b02487804caea6d1550b8) explains why a new gate genuinely prunes/creates boundaries.

## Exact rational replay (103,680 checks)

```js
let checks=0;
const gcd=(a,b)=>b?gcd(b,a%b):a;
const vp=(n,p)=>{let k=0;while(n%p===0){k++;n/=p}return k};
function fact(n){let a=[];for(let p=2;p<=n;p++){if(n%p)continue;let e=0;while(n%p===0){n/=p;e++}a.push([p,e])}return a}
for(let n=1;n<=24;n++)for(let b=1;b<=24;b++)for(let a=0;a<b;a++)if(gcd(a,b)===1)for(let d=1;d<=24;d++){
 let sum=0n;
 for(let j=0;j<d;j++){let den=b*d/gcd(a+b*j,b*d);sum+=BigInt(gcd(den,n)*(b*d/den))}
 let numerator=BigInt(gcd(b,n)),denominator=BigInt(b);
 for(let [p,e] of fact(d)){
  let B=vp(b,p),E=vp(n,p),P=BigInt(p);
  if(B>0)numerator*=P**BigInt(e-Math.max(0,B+e-E)+Math.max(0,B-E));
  else if(e<=E)numerator*=P**BigInt(e);
  else{numerator*=P**BigInt(E)*(P+BigInt((e-E)*(p-1)));denominator*=P}
 }
 if(sum*denominator!==numerator*BigInt(b*d))throw Error("formula");
 checks++;
}
console.log(checks);
```
