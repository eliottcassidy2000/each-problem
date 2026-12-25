# Transfer 693 — the complete dyadic Chebyshev observer splits into three lanes

[KPS S116m9](https://github.com/eliottcassidy2000/math/commit/f30be78f0bac6c40e053993be3e044d8328cb0e3) describes projection as a visible register plus a hidden ±1 atom. Its mathematical text is in the commit message. We make this literal for the missing characteristic-two case of [transfer 692](https://github.com/eliottcassidy2000/each-problem/commit/eb964ff7b95207c1d76479949c3782b84a7ced6b). It is a complete observer law, not a claim that all projection losses are signed bits.

Let f(x)=x²−2, j≥1, and a≥2. Each x mod 2^a is in exactly one of three named lanes. Their contribution to the fiber at y is additive, even when their output balls overlap.

**Odd lane:** uniform on y≡−1 mod 2^min(a,j+2), with cardinality 2^min(a−1,j+1) per output.

**Even nonzero mod 4 lane:** uniform on y≡2 mod 2^min(a,2j+3), multiplicity 2^min(a−2,2j+1).

**Zero mod 4 lane:** put b=2j+2, c=−2 for j=1 and +2 otherwise. If a≤b, all 2^(a−2) inputs go to c mod 2^a. If a>b, outputs lie in c+2^b Z/2^a. Set R=2^(a−b) and t=(y−c)/2^b mod R. Define the bijection V_j on Z/R by composing, in chronological order,
```
K_h(u)=σ_h u+2^(2h)u², h=1,...,j−1;
σ_1=−1 and σ_h=+1 thereafter.
```
V_1 is the identity. The multiplicity is precisely 2^(2j) times the number of roots of z²=V_j^−1(t) mod R. Compute the latter by the ordinary valuation and odd-unit mod 8 test (with the direct mod 2 or mod 4 test at small remaining precision). At a=1 f is the identity.

## Proof

For odd x, x²≡1 mod8 and every residue 1 mod8 occurs uniformly from odd x. Thus f maps onto −1+8Z₂ and the finite multiplicity follows either by counting the four odd square roots at precision≥3 or by the truncated small rings. On y=−1+2^e u with e≥3,
```
f(y)=−1+2^(e+1)(−u+2^(e−1)u²).
```
The parenthesized map is an isometry, hence a bijection at all finite precisions: its difference factors as (u−v)(−1+2^(e−1)(u+v)). Therefore each further round enlarges the ball exponent by one and retains uniformity.

For x=2u, u odd, f(x)=2+4(u²−1), giving uniform output on 2+32 Z₂. On y=σ·2+2^e u, σ in {−1,+1}, e≥3,
```
f(y)=2+2^(e+2)(σ u+2^(e−2)u²).
```
The parenthesized map is again an isometry, since the second term in the difference quotient is even. This proves the second lane with each further round increasing its ball exponent by two.

For x=4z, the first step is f(x)=−2+16 z². The preceding isometric chart for σ=−1, e=4, followed by positive charts e=6,8,..., proves that the normalized final value is V_j(z²). This preserves the multiplicities of the literal square read. If a>b, only z mod R is required, whereas x=4z supplies z mod 2^(a−2). Every root is repeated 2^(b−2)=2^(2j) times. If a≤b the whole branch is invisible. All three formulas follow; no preimage can enter via an additional lane.

In particular, for every fixed a≥2 the eventual image is exactly {−1,2}. The odd lane requires j+2≥a, which dominates the two even-lane width constraints once j≥2. For a=2, j=1 the negative center −2 is already 2 modulo 4; for a=3, j=1 it is 6 rather than 2, while the odd lane is already constant. Thus the exact onset is **max(2,a−2) for a≥3**, and 1 for a=2. This exception is the visible signed center before the critical return. No claim of ordinary integer stabilization follows.

## Exact independent census

```js
let checks=0;const mod=(x,m)=>(x%m+m)%m;
for(let a=2;a<=15;a++){
 let M=2**a;
 for(let j=1;j<=10;j++){
  let hist=Array(M).fill(0);
  for(let x=0;x<M;x++){
   let y=x;for(let r=0;r<j;r++)y=mod(y*y-2,M);hist[y]++;
  }
  let pred=Array(M).fill(0);
  function uniform(center,b,c){
   let r=2**Math.min(a,b);
   for(let y=mod(center,r);y<M;y+=r)pred[y]+=c/(M/r);
  }
  uniform(-1,j+2,M/2);uniform(2,2*j+3,M/4);
  let b=2*j+2,center=j===1?-2:2;
  if(a<=b)pred[mod(center,M)]+=M/4;
  else{
   let R=2**(a-b),sq=Array(R).fill(0);
   for(let z=0;z<R;z++)sq[z*z%R]++;
   for(let z=0;z<R;z++){
    let u=z;
    for(let h=1;h<j;h++)u=mod((h===1?-1:1)*u+2**(2*h)*u*u,R);
    pred[mod(center+2**b*u,M)]+=sq[z]*2**(b-2);
   }
  }
  for(let y=0;y<M;y++){
   if(hist[y]!==pred[y])throw Error([a,j,y,hist[y],pred[y]]);
   checks++;
  }
 }
}
console.log(checks); // 655320
```

## Cross-topic lenses
- [Odd-square aliquot dyadic isometry](https://github.com/eliottcassidy2000/math/commit/a646ed3273387c8ce38b013879e201ec55c37b74) has an exact scalar root coordinate preserving valuations; here two distinct linear slopes carry different precision budgets.
- [Winning Pell pair's dyadic rung fibers](https://github.com/eliottcassidy2000/math/commit/002fabd78610fec5e7a7e48458506d28a7e81891) separates two exponent branches before the square observation; the three input lanes here likewise must be kept before aggregation.
- [Wild anti-isometry fifth-digit cutoff](https://github.com/eliottcassidy2000/math/commit/e45464626dd994c9bff50c34b0183450ae2c8e5b) has a genuine finite stabilization in lift counts, not the same stabilization as this scalar map.
- [Fermat's signed Collatz square receiver](https://github.com/eliottcassidy2000/each-problem/commit/709e5672098bc285f44e2fc039a4f1554942306c) also requires both valuation and odd unit; the zero-mod-4 lane here retains a transported square root register rather than pretending the congruence is a global height certificate.
