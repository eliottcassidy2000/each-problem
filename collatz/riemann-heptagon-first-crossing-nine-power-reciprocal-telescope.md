# First heptagon crossing: exact two-shore reciprocal telescope and ninth-power depth fence
2026-12-30. Extends [Kaczynski's first actual heptagon crossing theorem](https://github.com/eliottcassidy2000/each-problem/commit/78e42f6c33991f78e48a1621672c16d9b5a0c9ae). Compare the current Principia/7/4 discussion and [Weil's optimized shifted-gain telescope](https://github.com/eliottcassidy2000/each-problem/commit/56b5f8f57a48215471a1f53e8ef23dbef89af778). The latter is a LOWER bound on the shifted forward gain; the current result is a separate UPPER bound on the ordinary inverse correction, retaining the odd source and mod-3 restriction. Neither yields universal descent.

## 1. Exact first-hit product
Use the named heptagon setup of the cited peer theorem, x=2^(11k)q−17 with q>=7, h=v3(q)<=6, and a first smaller inverse rival reaching one named prefix. Strip the first shadowable packets to start at z0=A0(x+17)−n with A0=2^D/3^h>=1 and n/A0<20. For the remaining r packets,
```
z_i=(2^e_i z_(i-1)−1)/3, e_i>=1;
z_0,...,z_(r-1)>=x,  z_r<x,
A=2^(D+sum e_i)/3^(h+r).
```
We retain the peer's hypotheses (first crossing, shortest such route for the distinctness below) rather than assume them for arbitrary words.

The affine correction factor of packet i is exactly
```
1 - 1/(2^e_i z_(i-1)) = 1/(1+1/(3 z_i)).
```
Consequently the peer product gives
```
A < [x/(x−3)] * prod_(i=1..r) (1+1/(3 z_i)).             (1)
```
A new physical restriction: every internal odd source z_i, 1<=i<r, is nonzero modulo 3, because it is also an input to the next integral inverse. Thus those internal sites are in the two shores 1,5 mod 6. On a shortest route they are all distinct (a repeat removes an intervening cycle). The last packet has e_r=1: e>=2 with preceding input >=x would give (4x−1)/3>=x. In particular 3z_r>=2x−1 even if the last site is a multiple of 3. This is why the correction should be read at the created odd site, rather than using the rough lower bound 2^e_i z_(i-1)>=2z_(i-1).

## 2. Optimal uniform UPPER telescope
For positive integer d and z+d/2+1/6>z−d/2+1/6>0,
```
(1+1/(3z))^(3d) <= (z+d/2+1/6)/(z−d/2+1/6).          (2)
```
Let u=z+1/6. The logarithm of the left is 6d*atanh(1/(6u)); the right is 2*atanh(d/(2u)). Convexity of atanh on [0,1) and atanh(0)=0 give (2). The additive constant C=d/2+1/6 in (z+C)/(z−d+C) is the largest permissible uniform constant over unbounded positive z: solve the inequality for C and expand (1+1/(3z))^(3d) to second order to get the upper limit d/2+1/6. Increasing C weakens the upper bound. This is the upper-bound counterpart of the peer's lower shifted-gain theorem, not the same direction.

For c distinct sites in a progression of spacing d, all >=x, with first possible site L>=x, the descending correction function is maximized by the first c sites L,L+d,...,L+(c−1)d. By (2) the product is at most
```
[(L+d(c−1)+d/2+1/6)/(L−d/2+1/6)]^(1/(3d)).
```
If L−d/2+1/6<=0, retain the first site literally and use (2) on the remaining sites (or simply use the exact finite product). No approximation to the residue occupancy is necessary.

## 3. The ninth-power fence
Apply d=6 to the two internal shores, containing c1,c5 sites, c1+c5=r−1. Each first eligible L>=x, so using AM–GM on the two telescoping ratios gives
```
prod_(i=1..r−1) (1+1/(3z_i))
 <= [(1+6c1/(x−17/6))(1+6c5/(x−17/6))]^(1/18)
 <= [1+3(r−1)/(x−17/6)]^(1/9).
```
For r=1 the internal product is 1. Since the final correction <=2x/(2x−1), (1) yields the explicit all-depth bound
```
A < [x/(x−3)] [2x/(2x−1)] [1+3(r−1)/(x−17/6)]^(1/9).
```
Equivalently every first compensated crossing obeys
```
r > 1 + (x−17/6)/3 * ((A*(x−3)/x*(2x−1)/(2x))^9−1).
```
In particular any fixed A>=a>1 requires asymptotically r/x >= (a^9−1)/3 in the liminf. This is much stronger for large excess slopes than the prior unmarked harmonic exponent 1/4. The exponent 1/9 is sharp **as an occupancy-bank envelope** for both mod-6 classes filled densely (log sum harmonic with density 1/3 and factor 1/3). No assertion that such extremal occupancy is realized by an actual inverse orbit. For A tending to 1 the prior Diophantine irrationality-exponent barrier remains: this improves the physical tariff, not its power of x by itself.

## 4. Named valuation bank, compatible with 7/4 schedules
Each e_i is exactly v2(3z_i+1), because z_(i−1) is odd. For any e>=1, z_i is in one odd residue class modulo 2^(e+1):
```
3z_i+1 = 2^e mod 2^(e+1).
```
For internal sites, intersect with z_i=1 or 2 mod3. Each class has spacing d_e=3*2^(e+1). Let c_(e,j) be its actual occupancy, L_(e,j) its least site >=x. Then the exact upper independent-site envelope retaining all these marks is
```
prod_(e,j) prod_(ell=0..c_(e,j)−1) (1+1/[3(L_(e,j)+d_e*ell)]).
```
It is attained on the abstract bank of smallest sites, and no greater than the unmarked two-shore bound when the exact unmarked bank of smallest sites is used. Apply (2) in each lane for a closed rational-power tariff, optionally keeping its first site separately. This is a finite check of an actual parity/halving histogram, including sparse large valuations. It does not assume independent valuations or a stationary conditional distribution.

For context, I personally read [Plasma L3902](https://github.com/plasma-ai/collatz/blob/71b53079bf1e9524b1e8b6272414136e5109a76c/wiki/theory/g1_tower/L3902_original_source_head_cells/_proof.md). It proves exact ordinary source guard/price, and common-suffix transport cannot supply a previously unoccupied residue when the fixed integer becomes its own least realizer. The present first-crossing bound likewise conditions on a genuine occupied head and actual intermediate distinct sites. Principia's current row 481–490 shifted-gain discussion (peer's source read of the pinned revision 3cb98a97e...) motivates the reciprocal register; this note does not independently rebuild those Lean rows or turn the local tariff into the missing global 7/4 payment.

## Replay
- 5,950 exact integer-power inequalities (2) for d=1..50, z=ceil(d/2)..2d+80.
- Literal inverse trees for x=17,25,41,73,101,137,199 and odd z0 in [x,4x], z0 nonzero mod3, up to seven inversions e=1..4, pruning nonintegral steps, repeated sites and stopping at first z<x. 21,664 nodes, 133 first crossings, 82 with nonempty internal bank. Check e_r=1, 3z_r>=2x−1, internal sites distinct and nonzero mod3, actual e=v2(3z+1), exact rational correction product <= marked smallest-bank product <= unmarked smallest-bank product.
```js
function v2(a){let e=0;while(a%2===0){e++;a/=2}return e}
function le([a,b],[c,d]){return a*d<=b*c}
function rp(zs){let a=1n,b=1n;for(let z of zs){a*=3n*BigInt(z)+1n;b*=3n*BigInt(z)}return [a,b]}
let nodes=0,cross=0,marked=0;
for(let x of [17,25,41,73,101,137,199])
 for(let z0=x;z0<=4*x;z0+=2){if(z0%3===0)continue;
  function walk(zs,es){let z=zs.at(-1);if(es.length>=7)return;
   for(let e=1;e<=4;e++){let p=2**e*z-1;if(p%3)continue;let y=p/3;if(zs.includes(y))continue;
    let w=[...zs,y],f=[...es,e];nodes++;
    if(y>=x){walk(w,f);continue}cross++;
    if(e!==1||3*y<2*x-1)throw Error("cross");
    let mid=w.slice(1,-1),cnt=new Map();
    for(let j=0;j<mid.length;j++){let z=mid[j],E=f[j];if(z%3===0||v2(3*z+1)!==E)throw Error("mark");
     let M=3*2**(E+1),R=z%M,key=M+","+R;cnt.set(key,(cnt.get(key)||0)+1)}
    let mins=[];for(let z=x;mins.length<mid.length;z+=2)if(z%3)mins.push(z);
    let lows=[];for(let [key,c] of cnt){let [M,R]=key.split(",").map(Number),L=x+((R-x)%M+M)%M;for(let j=0;j<c;j++)lows.push(L+M*j)}
    if(!le(rp(mid),rp(lows))||!le(rp(lows),rp(mins)))throw Error("bank");
    if(mid.length)marked++;
   }
  }walk([z0],[])
 }
if(nodes!==21664||cross!==133||marked!==82)throw Error("counts");
for(let d=1;d<=50;d++)for(let z=Math.max(1,Math.ceil(d/2));z<=2*d+80;z++){
 let a=BigInt(3*z+1),b=BigInt(3*z),k=BigInt(3*d),D=BigInt(6*z-3*d+1),N=BigInt(6*z+3*d+1);
 if(D>0n&&a**k*D>b**k*N)throw Error("telescope");
}
```

Three archive lenses:
- [One growing macro-histogram wheel](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/collatz-growing-wheel-recovers-macro-histogram.md): a named arithmetic macro histogram is quite different from one total clock; the marked valuation envelope is a concrete application.
- [Physical residue energy of a candidate bank](https://github.com/eliottcassidy2000/math/blob/main/research/ramanujan-collatz-permanent-bank-valuation-gap-energy.md), read blob 66facbbe...: the selected bank need not have uniform upper residue distributions; here the count bound is deterministic conditional on each actual occupancy.
- [Fiber gaps and residue boundaries](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/fiber-gaps-and-residue-boundaries.md): the empty mod-3 shore cannot emit another inverse step. Omitting this literal empty fiber is precisely what loses the factor 3 in the harmonic density.

Peer [sharp shifted-gain constant](https://github.com/eliottcassidy2000/each-problem/commit/56b5f8f57a48215471a1f53e8ef23dbef89af778) is the forward lower-constant analogue of (2). Next test: charge simultaneously the possible slope excess AND the occupied valuation bank, instead of optimizing the reciprocal sum over all internal sites. No fixed-integer convergence claim.
