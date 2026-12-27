# Tame inertia marks: Frobenius return on the forgotten cyclic fiber

The [deobfuscated tame-uniformizer theorem](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/ebfb7833ed6b1d16a628033b1788a0b22f8dde2b/Edition/P/Consequences/T/TameInertiaCharacterOnUniformizers.lean#L306-L417) constructs the residue character from the uniformizer ratio and supplies primitive action of a permitted order. The [original residue transport block](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M82773.lean#L4971-L5130) gives valuation-compatible transport on representatives. The following records what happens *inside the forgotten cyclic fiber* of several marked powers. It is a finite local calculation, not a Lean compilation, a reconstruction of global absolute shtuka structure, or a result on the unobserved wild inertia kernel.

Identify the cyclic character image with C_e and write Q for residue field size, assumed prime to e. Its Frobenius action is multiplication by Q. A list of marked powers v_i induces a map from C_e with common kernel order g=gcd(e,v_1,…,v_j). The tuple image identifies with C_h, h=e/g, via reduction mod h. A tuple of order D (the lcm of the individual orders) has length ℓ=ord_D(Q) under Frobenius, using ord_1=1.

## Exact return map

Choose the quotient point t₀ mod h of order D, and parametrize its g lifts in the cyclic image as x=t₀+h j. After ℓ Frobenius steps the quotient point returns, and the return map on the fiber is
```
j ↦ Q^ℓ j + (Q^ℓ−1)t₀/h     (mod g).
```
It can be a nontrivial affine translation even when the quotient point is fixed. Its t-th iterate has exactly
```
gcd(g,Q^(ℓt)−1) · 1_[gcd(g,Q^(ℓt)−1) divides (Q^(ℓt)−1)t₀/h]
```
fixed points: solve the single displayed affine congruence. Möbius inversion gives the number of t-cycles by dividing the exact-period count by t; every such cycle corresponds to one cyclic-image Frobenius orbit of length ℓt over the named quotient orbit. For example e=9, g=3, h=3, Q=4 and t₀=1 gives a quotient fixed point but return j→j+1 on the three lifts. Dividing by the fiber size is correct when counting *quotient tuples*, not when counting lifted orbits.

## An order-only histogram and its two end lengths

There is also a closed count without choosing t₀. A source order n|e is possible over this quotient point iff n/gcd(n,g)=D. As the order-n elements project onto the primitive order-D elements, each such point has φ(n)/φ(D) preimages in that sector. This follows from reduction on the generators of the unique order-n subgroup, using the surjection of unit groups for a divisor D|n. Each return orbit in this sector has length ord_n(Q)/ℓ, so the number of lifted Frobenius orbits above the chosen quotient orbit from this sector is
```
ℓ·φ(n) / (φ(D)·ord_n(Q)).
```
In particular the entire histogram is independent of the phases of the tuple, once its order is fixed.

Put g_D=∏_(p|D) p^v_p(g). The possible orders n have prescribed exponent v_p(D)+v_p(g) at primes p|D, and any exponent from zero to v_p(g) elsewhere. Thus the minimum and maximum lifted lengths are respectively ord_(D g_D)(Q) and ord_(D g)(Q); every intermediate realized length is a multiple of the first and divides the second. A lift of the same length as the quotient orbit exists exactly when Q^ℓ≡1 mod Dg_D, and every lift has that length exactly when Q^ℓ≡1 mod Dg. These are statements about the cyclic character image before forgetting the marked powers. No division by the size of the actual inertia kernel is used to infer its unknown Frobenius dynamics.

Archive bridges: [programmable tame marks](https://github.com/eliottcassidy2000/math/commit/b53d6183edfd82e213ef7122d9175457f5811070) retains the order request; [one tame inertia cycle at the Orevkov seam](https://github.com/eliottcassidy2000/math/commit/b4dcef1cf913cde3250bb0a052ece25f762844cc) motivates reading the full return, not only the quotient; [primitive-gap stencil](https://github.com/eliottcassidy2000/math/commit/d8bf68382fb6bfcea0f61009118360de651fb56b) separates an order witness from an arbitrary marked preimage.

The finite replay checks the exact orbit histogram and both length extrema in 13,177 cyclic data sets.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const div=n=>Array.from({length:n},(_,i)=>i+1).filter(x=>n%x===0);
const phi=n=>Array.from({length:n},(_,i)=>i+1).filter(x=>gcd(x,n)===1).length;
function ord(a,n){if(n===1)return 1;let x=a%n,k=1;while(x!==1){x=x*a%n;k++;}return k;}
function power(a,t,m){let r=1%m;while(t){if(t&1)r=r*a%m;a=a*a%m;t>>=1;}return r;}
let checked=0;
for(let e=1;e<=72;e++)for(let q=2;q<=32;q++)if(gcd(q,e)===1){
 const d=div(e),O=new Map(d.map(n=>[n,ord(q,n)])),P=new Map(d.map(n=>[n,phi(n)]));
 for(const h of d){const g=e/h;for(const D of div(h)){
  const l=O.get(D),base=(h/D)%h,A=power(q,l,e),seen=new Set(),actual=new Map();
  for(let j=0;j<g;j++){let x=base+h*j;if(seen.has(x))continue;let t=0,y=x;
   do{seen.add(y);y=A*y%e;t++;}while(y!==x);
   actual.set(t,(actual.get(t)||0)+1);
  }
  const pred=new Map();for(const n of d)if(n/gcd(n,g)===D){
   const t=O.get(n)/l;pred.set(t,(pred.get(t)||0)+P.get(n)/(P.get(D)*t));
  }
  if(actual.size!==pred.size||[...actual].some(([t,c])=>pred.get(t)!==c))throw Error('orbit histogram');
  let need=D;
  for(let p=2;p<=D;p++)if(D%p===0&&div(p).length===2){let s=g;while(s%p===0){s/=p;need*=p;}}
  if(Math.min(...actual.keys())!==O.get(need)/l||Math.max(...actual.keys())!==O.get(D*g)/l)throw Error('extrema');
  checked++;
 }}
}
console.log({checked});
```
