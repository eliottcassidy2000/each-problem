# Affine return centralizer versus native-step symmetry on prime-power Collatz pages

Corpus pass 53, chunk 25. The source's order-twenty affine action on five modular return addresses and binary-dihedral order-twenty group are distinct. We prove exactly when the affine symmetry is a return-only symmetry, generalizing to every odd prime power. This is a modular affine theorem, not a claim that all native integer Collatz orbits follow the specified branch.

Let p be odd, Q=p^k, T(x)=ax+b with a a unit mod Q. Set A=min(k,v_p(a−1)), B=min(k,v_p(b)), taking v_p(0)=∞. An affine map U(x)=ux+v, u unit, commutes with T iff
(a−1)v=(u−1)b (mod Q).

## Fixed versus fixed-point-free strata

If A≤B, T has a fixed point x0 and is conjugate by translation to multiplication by a. Its affine centralizer is exactly
C_(p^A) ⋊ (Z/Q)^×,
with translation subgroup p^(k−A)Z/Q. Its order is p^A φ(Q). On the p^A fixed addresses x0+p^(k−A)t, its action is the *entire* AGL_1(Z/p^A), with kernel the scalar units congruent to 1 mod p^A (kernel all units if A=0). Thus at p=5,k=2,A=1, the centralizer has 100 elements while its faithful five-address action has just 20. The latter is centerless, not the binary dihedral group.

If A>B, the commutation equation requires u≡1 mod p^(A−B); there are p^(k−A+B) such units, and each allows p^A choices of v. The order of the affine centralizer is p^(k+B), a p-group. Here all T-orbits have length p^(k−B). Indeed T^n(x)−x=(1+a+…+a^(n−1))((a−1)x+b); the second factor has valuation exactly B, the first valuation v_p(n) by LTE for a≡1 mod p (also valid for a=1). Thus T has p^B cycles and full permutation centralizer C_(p^(k−B)) wr S_(p^B). The fixed-point-free branch may have vastly more permutation symmetry than affine symmetry.

For completeness, in the fixed-point stratum the valuation-h layer after shifting x0 has φ(p^(k−h)) points, each of orbit length d p^max(0,k−h−w), where d=ord_p(a), w=v_p(a^d−1) (capped at k for a residue). This is the exact named cycle deck. Include the zero shifted point separately, and combine equal lengths to get the corresponding product of cyclic wreath products for the full permutation centralizer.

## Native versus return centralizer: exact lost translations

In the fixed-point stratum let C=min(k,v_p(a^r−1))≥A. The r-th return T^r has fixed addresses x0+p^(k−C)t. Its own affine centralizer induces the entire AGL_1(Z/p^C). But the centralizer of T itself induces only the transformations
t↦ut+p^(C−A)w,
with u unit and w mod p^A. For C≥1 the index in the full return action is p^(C−A). The extra affine return translations fail to commute with the native step. This follows directly by restricting the translation subgroup p^(k−A)Z/Q to the larger return fiber; the remaining unit scalars all lift.

**A literal Collatz page.** For O(x)=(3x+1)/2 mod 5^k, y=x+1 conjugates O to multiplication by 3/2. The native A=0 since 3/2−1=1/2. Its even returns O^(2·5^t) have C=min(k,t+1) by v5((3/2)^2−1)=1 and LTE. In particular mod25, O² has five fixed addresses x≡−1 mod5 and the whole return-induced action has order 20; the native-step commuting group induces only C4, with one distinguished fixed address and four permuted others. At deeper returns of size 5^C the translation index is 5^C, not a constant normalizer cost. All of this is exact on the repeated affine odd branch; it does not assert the parity restrictions of actual positive trajectories are preserved by these affine translations.

Three archive lenses: [two CRT factors](https://github.com/eliottcassidy2000/math/commit/eed7c7c8c28f37cbec1d4f5c4bd60e24ef76a62f), [local symmetry lifts](https://github.com/eliottcassidy2000/math/commit/11b2d8e8b0507f4986ed5ba9d8c67d5a047d2c67), [retained signed phase](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418). The peer's degree-optimal S6 outer twist likewise distinguishes a faithful return permutation from compatibility with a named local carrier. The next problem is a parity/height guard for which any extra centralizer symmetry genuinely preserves descent, rather than just the modular return.

## Exact replay

The following enumerates all affine maps at p=3,5,7 for depths 1–3 with Q≤125; checks centralizer cardinality, induced fixed-fiber action size, and the fixed-point-free orbit lengths. 15,666 cardinality checks, 12,444 induced actions, 3,826 individual fixed-point-free orbits.

```js
function gcd(a,b){return b?gcd(b,a%b):a}
function val(x,p,k){let a=0;while(a<k&&x%p===0){x/=p;a++}return a}
let checks=0,restr=0,orbit=0;
for(let p of [3,5,7])for(let k=1;k<=3;k++){
 let q=p**k;if(q>125)continue;
 let U=[];for(let u=0;u<q;u++)if(gcd(u,p)===1)U.push(u);
 let phi=U.length;
 for(let a of U)for(let b=0;b<q;b++){
  let A=val(a-1,p,k),B=val(b,p,k),cnt=0,fix=[];
  for(let x=0;x<q;x++)if((a*x+b-x)%q===0)fix.push(x);
  let set=new Set;
  for(let u of U)for(let v=0;v<q;v++)if(((a-1)*v-(u-1)*b)%q===0){
   cnt++;if(fix.length)set.add(fix.map(x=>(u*x+v)%q).join(","))
  }
  if(cnt!==(A<=B?phi*p**A:p**(k+B)))throw Error("count");checks++;
  if(A<=B){let qa=p**A,exp=A===0?1:(qa-qa/p)*qa;if(set.size!==exp)throw Error("action");restr++}
  else{let seen=new Uint8Array(q);for(let x=0;x<q;x++)if(!seen[x]){
   let t=x,L=0;do{seen[t]=1;t=(a*t+b)%q;L++}while(t!==x);
   if(L!==p**(k-B))throw Error("orbit");orbit++
  }}
 }
}
console.log(checks,restr,orbit);
```
