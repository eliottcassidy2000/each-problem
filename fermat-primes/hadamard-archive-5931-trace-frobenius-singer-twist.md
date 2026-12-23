# The 3→5 trace tower: exact Singer-normalizer obstruction and its affine repair

Source [S5931 recognition theorem for 3→5](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/three_to_five_trace_tower_20261208/README.md), [S5926 Singer inverse-pencil](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/singer_pencil_mirrors_chanpak_20261208/README.md), and the neighboring [S5932 geometric torsion and Ogg dictionaries](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/torsion_ogg_sporadic_tournament_dictionaries_20261208/README.md). The source separates trace, coordinate Frobenius and regular Singer rotation. Here we classify exactly when they can be made compatible by changing the affine chart. The [S5920 flat Eisenstein quotient](https://github.com/eliottcassidy2000/each-problem/commit/8e53b031ee23980beebf3c7cb3ef76ed8ee2dd2d) similarly distinguishes a field action from an abstract automorphism. Peer Shannon [S143 finite cyclotomic Smith register](https://github.com/eliottcassidy2000/each-problem/commit/31fe305a5398ad6a00ab02b735594666c024808d) retains the actual named operator after reduction; Fermat [S6015 fixed-upper frame lower entropy](https://github.com/eliottcassidy2000/each-problem/commit/cf0ef0ec53932d828112e805c2845b7e1bbe7c5d) shows why a frozen shore alone does not select the hidden transport.

## 1. Every coordinate-Frobenius orbit of Singer tori on a Fermat rung is free

Let Q=2^h and consider P¹(F_Q). A Singer torus is an order Q+1 non-split cyclic subgroup of PGL2(F_Q) acting regularly on the projective line. Such tori are naturally indexed by unordered pairs {z,z^Q} of non-rational points in P¹(F_(Q²)). Indeed any nonidentity torus element fixes exactly this pair over the quadratic extension, and the subgroup fixing the two points individually consists, in the corresponding quadratic field model, of multiplications modulo base-field scalars. It has order (Q²−1)/(Q−1)=Q+1. Thus there are Q(Q−1)/2 tori; two distinct tori have trivial intersection (a nonidentity Möbius transformation has at most two fixed points).

For coordinate Frobenius σ(x)=x² and any exponent d, set g=gcd(h,d), H=h/g. Then the number of these tori fixed by σ^d is
```
0                      if H even,
2^g(2^g−1)/2           if H odd.
```
Proof: pair preservation iff z^(2^d)=z or z^(2^d)=z^Q. These equations amount to z belonging to F_(2^gcd(2h,d)) or F_(2^gcd(2h,d−h)) respectively. If H even, both gcds equal g, so no non-rational point. If H odd, precisely one gcd equals 2g and the other g (including d=0 by the ordinary gcd convention). The former contributes 2^(2g)−2^g non-rational points, the latter zero. Divide by two for pairs.

At a Fermat rung h=2^j, j>=1, every nonidentity σ^d has even order, so every Frobenius orbit of tori has full length h, exactly Q(Q−1)/(2h) orbits. Thus **no nontrivial coordinate Frobenius normalizes ANY Singer clock** across these even-degree Fermat levels, even when Q+1 is actually prime. At Q=4 there are 3 orbit pairs of tori, at Q=16 there are 30 orbits of four, and at Q=256 there are 4080 orbits of eight. This is an obstruction already at F1=5, not a phenomenon that starts at the sixth Fermat number. A proof of Fermat finiteness cannot rest on incompatibility of those unaltered motions.

## 2. Full semilinear stabilizer of the marked trace

Let K=F_q, L=F_(q^m) with q=2^h and m>=2. On projective lines use tr_L/K on finite addresses and map the exceptional infinity to infinity, as in the source. A semilinear projective transformation on P¹(L) preserves the partition into trace fibers iff it has the form
```
x ↦ a x^(2^d)+b,    a in K^×, b in L,  d mod hm.
```
Infinity is the unique singleton fiber, so it is fixed, forcing affine semilinear form. Since Frobenius commutes with trace, the multiplier must preserve the trace-zero hyperplane V. The trace pairing is nondegenerate: the trace polynomial of degree q^(m−1) is not the zero function on L; multiplying by any nonzero scalar is invertible. Thus the two nonzero K-linear functionals tr(ax), tr(x) have the same kernel iff they differ by a factor in K^×; nondegeneracy then forces a in K^×. Conversely the displayed maps descend to y↦a y^(2^d)+tr(b).

The descent kernel consists exactly of a=1, d divisible by h, and b trace zero. It is (ker tr,+) semidirect C_m, of size m q^(m−1). The descended group is the full affine semilinear group of K, order q(q−1)h; the total order is q^m(q−1)hm. For the quadratic trace m=2, ker tr=K and the relative Frobenius acts trivially on those translations, so the kernel is C2^(h+1). This is the actual marked semilinear symmetry budget, as opposed to the enormous abstract permutations of all finite trace fibers.

## 3. The relative Frobenius can be repaired, but only by moving the lower address

Specialize m=2, so upper field L=F_(q²), lower trace tr(x)=x+x^q. Consider a semilinear transformation with relative-Frobenius field part that preserves the trace fibers:
```
g_{a,b}(x)=a x^q+b,  a in F_q^×, b in F_(q²).
```
Then **it normalizes a Singer torus on P¹(L) iff a=1 and tr(b)≠0**. In that case it normalizes exactly q Singer tori; its square is the nontrivial translation by tr(b), so its order is four. Its trace descent is the nontrivial translation y↦y+tr(b). In particular a relative Frobenius keeping the lower trace address fixed cannot normalize any upper Singer torus. The affine change of comparison frame repairs precisely by using a nonzero downstairs offset, not a scalar change of the field action.

Proof: let {z,z^(q²)} be a non-rational pair indexing an upper Singer torus; work over F_(q⁴). If g preserves the pair, its square as a semilinear function fixes z. Thus
```
z = a² z^(q²) + a b^q + b.
```
Apply q²-th power and substitute. If a^4≠1 this implies z in L, impossible. In characteristic two a^4=1 forces a=1. Write c=b+b^q. The condition is then z^(q²)+z=c, which for z outside L requires c≠0. Conversely for c≠0, the two possible relations for preservation of the pair reduce to
```
z^q+z=b,     or     z^q+z=b^q.
```
Each equation has exactly q solutions over F_(q⁴): the image of z↦z^q+z is the trace-zero subspace for F_(q⁴)/F_q, and both b,b^q have trace zero to F_q there because they lie in the quadratic subfield and the characteristic is two. All solutions have z^(q²)+z=c and are non-rational over L; the equations have disjoint solution sets since b≠b^q. They give 2q points, grouped into q conjugate pairs; equivalently the same torus is counted once for each of its two points. This proves the exact criterion and count. The square and descended translation follow directly.

This is an exact 3+1 transport distinction. The untwisted involution genuinely fails to preserve the cyclic clock; the extra affine mark repairs the compatibility at the expense of changing the lower trace rail and doubling the order. It is an all-rung finite comparison model, not a mechanism forcing a sixth Fermat prime to fail. The actual five known Fermat primes and the composite sixth rung remain as in the source; the question of other Fermat primes is not settled.

## Replay

Enumerate actual quadratic conjugate pairs for h=1,2,3,4,5,6,8 (276,273 pair/action checks). For q=2,4,8,16, enumerate all trace-compatible relative Frobenius maps by matching the two possible b values for each conjugate pair and a. There are 504,078 pair/multiplier checks and the counts agree exactly with sections 1 and 3. The code builds fields by finding irreducible binary polynomials, not by assuming a primitive label.

```js
function deg(x){return 31-Math.clz32(x)}
function rem(a,b){while(a&&deg(a)>=deg(b))a^=b<<(deg(a)-deg(b));return a}
function gcdpoly(a,b){while(b){let t=rem(a,b);a=b;b=t}return a}
function mul(a,b,p,n){let z=0;for(;b;b>>>=1){if(b&1)z^=a;a<<=1;if(a>>n&1)a^=p}return z}
function irr(n){let hi=1<<n;for(let p=hi+1;p<2*hi;p+=2){
 let x=2,good=true;for(let i=1;i<=n;i++){x=mul(x,x,p,n);if(i<=n/2&&gcdpoly(x^2,p)!==1){good=false;break}}
 if(good&&x===2)return p
 }throw Error("irreducible")}
function gcd(a,b){return b?gcd(b,a%b):a}
let checks=0;
for(let h of [1,2,3,4,5,6,8]){
 let n=2*h,p=irr(n),q=2**h,N=q*q;
 let S=Array.from({length:N},(_,i)=>mul(i,i,p,n)),F=(x,d)=>{while(d--)x=S[x];return x};
 let tor=[];for(let x=0;x<N;x++){let y=F(x,h);if(x<y)tor.push([x,y])}
 if(tor.length!==q*(q-1)/2)throw Error("torus");
 for(let d=0;d<h;d++){
  let count=tor.filter(([x,y])=>{let z=F(x,d);return z===x||z===y}).length;
  let g=gcd(h,d),H=h/g,b=2**g,pred=H%2?b*(b-1)/2:0;
  if(count!==pred)throw Error([h,d,count,pred]);checks+=tor.length;
 }
 console.log([h,q,tor.length])
}
console.log("pair/action checks",checks);
```
```js
function deg(x){return 31-Math.clz32(x)}
function rem(a,b){while(a&&deg(a)>=deg(b))a^=b<<(deg(a)-deg(b));return a}
function gcdpoly(a,b){while(b){let t=rem(a,b);a=b;b=t}return a}
function mul(a,b,p,n){let z=0;for(;b;b>>>=1){if(b&1)z^=a;a<<=1;if(a>>n&1)a^=p}return z}
function irr(n){let hi=1<<n;for(let p=hi+1;p<2*hi;p+=2){
 let x=2,good=true;for(let i=1;i<=n;i++){x=mul(x,x,p,n);if(i<=n/2&&gcdpoly(x^2,p)!==1){good=false;break}}
 if(good&&x===2)return p
 }throw Error("irreducible")}
function gcd(a,b){return b?gcd(b,a%b):a}
let checks=0;
for(let h of [1,2,3,4]){
 let n=4*h,p=irr(n),q=2**h,Q=q*q,N=Q*Q,S=Array.from({length:N},(_,i)=>mul(i,i,p,n));
 const F=(x,d)=>{while(d--)x=S[x];return x},A=[],B=[];
 for(let z=0;z<N;z++){if(z&&F(z,h)===z)A.push(z);if(F(z,2*h)===z)B.push(z)}
 let hits=new Map();for(let x=0;x<N;x++){let y=F(x,2*h);if(x>=y)continue;let z=F(x,h);
 for(let a of A){let u=mul(a,z,p,n);for(let b of [x^u,y^u])if(F(b,2*h)===b){let k=a+","+b;hits.set(k,(hits.get(k)||0)+1)}checks++}}
 for(let a of A)for(let b of B){let pred=a===1&&(b^F(b,h))!==0?q:0;if((hits.get(a+","+b)||0)!==pred)throw Error([h,a,b,hits.get(a+","+b),pred])}
 console.log([q,hits.size])
}
console.log(checks);
```
