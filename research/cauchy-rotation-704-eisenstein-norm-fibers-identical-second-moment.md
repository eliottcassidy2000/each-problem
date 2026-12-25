# Transfer 704 — exact norm-fiber RIS observables: split and inert second moments coincide

Historical [KPS S116n5](https://github.com/eliottcassidy2000/math/commit/99d6b122dbcee9b97c70c65b4a8a1f68fd1274be) describes the three splitting types in Z[ω] and attempts to identify them with tournament invariance and the number of forbidden values. The arithmetic classification is genuine (discriminant −3, ramification at 3); the proposed Hamilton implication is not. In fact a natural *second-moment norm read* misses the split/inert distinction at every unramified precision, even though their actual norm fibers are very different.

## Complete norm histogram
Let R_a=Z/p^a, M=p^a, and E(x,y)=x²−xy+y². Write F(z)=#{(x,y)∈R_a²:E(x,y)=z}; define normalized density D(z)=F(z)/M, relative to uniform output z. For nonzero z let v=v_p(z)<a and u=z/p^v a unit.

* Split primes p≡1 mod3: F(z)=(v+1)(p−1)p^(a−1), and F(0)=M+a(p−1)p^(a−1).
* Inert primes p≡2 mod3 (including 2): F(z)=(p+1)p^(a−1) if v even, otherwise 0. F(0)=p^(2 floor(a/2)).
* At p=3: F(z)=2M if u≡1 mod3, otherwise 0. F(0)=M.

Proof. In the split case the two distinct roots of X²+X+1 lift by Hensel, giving two independent coordinates with norm their product. For v<a, choosing first coordinate of valuation i∈[0,v] gives (p−1)p^(a−i−1) options, each permitting p^i second coordinates. For zero, each i<a contributes the same (p−1)p^(a−1), and a zero first coordinate allows all M second coordinates.

In the inert case the norm is that of the unramified quadratic extension; if a pair is divisible by p^t but not p^(t+1), its norm valuation is exactly 2t (the residue field norm is nonzero on nonzero elements). The unit norm is surjective at every precision: the multiplicative finite-field norm is surjective, and lifting through 1+p^j w uses Tr(w) mod p, which is surjective even for the separable quadratic field at 2. For 2t=v<a the number of primitive scaled inputs is (p²−1)p^(2(a−t−1)); their norm targets at precision a−2t run uniformly through the (p−1)p^(a−2t−1) units, giving the stated count. The zero case is exactly input divisibility by p^ceil(a/2).

At 3 the local uniformizer π=1−ω has norm 3 and 3 is a unit times π². A nonzero norm target of valuation v means the input is π^v times a unit modulo π^(2a−v). The unit norm image consists precisely of units 1 mod3: reduction is (x+y)² mod3, and every 1 mod3 unit at any finite precision is the square of a rational local unit by Hensel. Thus the unit-group norm map to precision 3^(a−v) has image size 3^(a−v−1) and uniform fibers; the domain has 2·3^(2a−v−1) units. Their quotient gives 2·3^a. Zero is exactly divisibility by π^a, with 3^a possibilities.

## Exact collision identity and the third-moment separator

For *both* unramified types the exact relative second moment is
```
E_uniform D(z)^2 = 1+1/p−p^(−a−1).
```
Equivalently the actual probability that two independent uniform input pairs have the same norm modulo p^a is (1+1/p−p^(−a−1))/p^a. At the ramified prime 3 the exact relative second moment is 2−3^(−a).

Write u=1/p. The split expression is
```
(1−u)^3 Σ_(v=0)^(a−1) (v+1)^2 u^v + u^a [1+a(1−u)]².
```
The infinite sum is (1+u)/(1−u)^3; subtracting the tail and adding the zero term leaves 1+u−u^(a+1). In the inert case the nonzero term is (1+u)^2(1−u)Σ_(2t<a)u^(2t); the zero term is u^a for a even and u^(a+2) for a odd. Both simplify to the identical expression. At 3 the nonzero admissible fraction is (1−3^(−a))/2 and the density there is 2, with density1 at zero. This gives the third formula. Unlike equality of numerical values between *different* primes, the split and nonsplit quadratic models over the **same** unramified residue prime p have exactly the same second moment, but different third moments.

Indeed for any fixed integer r≥1 their respective limiting relative moments as a→∞ are
```
split:    (1−u)^(r+1) Σ_(j≥0)(j+1)^r u^j,
inert:    (1+u)^(r−1),
ramified: 2^(r−1).
```
The zero contribution vanishes at fixed r, even for the split density growing linearly with precision. These converge by geometric summation. At r=3 split gives 1+4/p+1/p², inert (1+1/p)²; the separation is exactly 2/p. Thus variance or collision counts alone cannot identify splitting even with arbitrarily high precision on this norm-only observer, whereas one more moment can distinguish the two unramified algebra types. None of these local measurements determines absolute integer norm representability, a tournament automorphism orbit, or a Hamilton forbidden value.

## Exact finite replay
```js
let checks=0;
for(let p of [2,3,5,7,11,13,17,19])for(let a=1;p**a<=250;a++){
 let M=p**a,c=Array(M).fill(0),mod=x=>(x%M+M)%M;
 for(let x=0;x<M;x++)for(let y=0;y<M;y++)c[mod(x*x-x*y+y*y)]++;
 for(let x=0;x<M;x++){
  let v=0,y=x;if(x===0)v=a;else while(y%p===0){v++;y/=p}
  let want;
  if(p===3)want=x===0?M:(y%3===1?2*M:0);
  else if(p%3===1)want=x===0?M+a*(p-1)*p**(a-1):(v+1)*(p-1)*p**(a-1);
  else want=x===0?p**(2*Math.floor(a/2)):v%2===0?(p+1)*p**(a-1):0;
  if(c[x]!==want)throw Error([p,a,x,c[x],want]);checks++;
 }
 let s=c.reduce((a,b)=>a+BigInt(b)**2n,0n),m=BigInt(M),P=BigInt(p);
 if(p===3){if(s!==2n*m**3n-m**2n)throw Error("moment")}
 else if(P*s!==(P+1n)*m**3n-m**2n)throw Error("moment");
}
console.log(checks); // 1178
```

## Connections
- [Tripartite integer book shells](https://github.com/eliottcassidy2000/math/commit/cf9ab0743fb6ca7671e976adcdd865ca2ba6ccda) use the actual Eisenstein norm and split prime allocations. That is a global positivity-and-norm count, whereas our histogram is finite residue data.
- [Gauss's ramified Pollock norm moment](https://github.com/eliottcassidy2000/math/commit/09fb9f9d108c70bb2e46157c8a050132255d511d) already gives the ramified basic density and then applies a marked center multiplication. Here the new statement compares split and inert raw norm densities and identifies their exact matching collision moment; do not confuse that with the more complicated center-conditioned Pollock distribution.
- [Pascal norm-digit basis](https://github.com/eliottcassidy2000/math/commit/c1ba89261e500f74bf4fd5ed477d3fe82b888afc) distinguishes local valuation from higher-digit recovery. The norm-only collision observes still less than the valuation-marked norm-digit basis.
- [Peer conductor variance comparison](https://github.com/eliottcassidy2000/each-problem/commit/8a754bc235aeff596f3a97fac2e295d343a363a9) keeps shared covariance charts separate from individuals. Equal second moments of raw norm densities are another precise example of an aggregate failing to distinguish a typed physical model. No Pollock, Fermat, LRC or Chan–Pak theorem is claimed.
