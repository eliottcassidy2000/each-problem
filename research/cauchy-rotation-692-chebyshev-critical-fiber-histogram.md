# Transfer 692 — every odd-prime-power fiber of the Chebyshev squaring clock

Historical source [KPS S116m8](https://github.com/eliottcassidy2000/math/commit/e91d7a5ea8ec637c87de85d5e5cb3d7b0ff1cfa6) proposes common discretization errors for Cassini, forbidden Hamilton counts, and Lucas–Lehmer. Its narrative is in the commit message, not the status-only file diff. The difference of two iterates of x²−2 actually equals the previous difference times the previous sum, not the square of the previous difference. Here is the exact finite-resolution alias law for the literal Lucas–Lehmer map; no claim that this implies the Hamilton forbidden values.

## Complete distribution at odd primes

Fix odd prime p, a≥1, j≥1, and let f(x)=x²−2 on Z/p^a. Write s=max(v₂(p−1),v₂(p+1)) and define S(c)=#{z mod p^a : p|z, z²=c mod p^a}. For every output y, its multiplicity under f^j is:

* y≡2 mod p: 2+(2^min(j−1,s−1)−1) S(2−y).
* y≡−2 mod p: 2^(j−1) S(y+2) if j≤s−1, otherwise 0.
* y not congruent to either: choose λ with λ+λ^−1=y mod p. It lies either in F_p^× (size M=p−1) or in the norm-one group of F_(p²)^× (size M=p+1). Put d=gcd(2^j,M). The count is d if λ^(M/d)=1, else 0.

The elementary square cardinality S(c) is p^floor(a/2) if c=0. For c nonzero with valuation v<a, it is 2p^(v/2) if v is positive even (at least 2) and c/p^v is a quadratic residue unit mod p, and 0 otherwise. At a=1 the sole multiple of p is zero.

Thus at y=2 the critical alias multiplicity saturates exactly at j=s: 2+(2^(s−1)−1)p^floor(a/2). At y=−2 the last nonzero critical rung is j=s−1; it disappears completely on the next step. At other outputs every finite lift has precisely the field fiber cardinality, even when a increases arbitrarily. The lost information is governed by one quadratic critical event and the size of a 2-primary torus, not by ongoing squaring of an error.

## Proof

Write f^r for r-fold composition, including f^0=x. The factorization
```
f^j(x)−2 = (x²−4) ∏_(r=0)^(j−2) f^r(x)^2,
f^j(x)+2 = f^(j−1)(x)^2
```
follows by induction. Over F_p the two linear factors and all f^r have disjoint zero sets: an orbit through 0 proceeds to −2, then 2 forever, with all three distinct at odd p. All roots of f^r are simple since the derivative is 2^r ∏_(h<r) f^h(x). The roots of f^r(x)=0 correspond by x=u+u^−1 to u of exact order 2^(r+2) (use f^r(u+u^−1)=u^(2^r)+u^(−2^r)). Such u lie in the split or nonsplit norm-one group; exactly one of their orders p±1 is divisible by 4. There are therefore 2^r trace roots iff 0≤r≤s−2, and none otherwise.

Each mod-p root of f^j(x)=2 at x=±2 has unit derivative (the orbit is fixed at 2 after one step), so has a unique preimage for every lift y≡2. Each other mod-p root belongs to exactly one r≤min(j−2,s−2); on its residue ball the coordinate g=f^r(x) is a bijection to pZ/p^a by Hensel. The remaining iterate has form f^(j−r)(g)−2=−4^(j−r−1)g² U(g), U(0)=1, because the first critical return through −2 contributes −4 and every subsequent derivative at 2 multiplies by 4. For g≡0 mod p, U(g)≡1 mod p and has a unique square root congruent to 1. The coordinate z=2^(j−r−1)g sqrt(U(g)) is a bijection of pZ/p^a: its derivative is a unit, or equivalently the associated formal series has invertible linear coefficient and integral coefficients at odd p. Hence each such ball has S(2−y) preimages. Summing 1+2+...+2^min(j−2,s−2) yields the first formula (the sum is empty for j=1).

For the other critical value, use f^j+2=f^(j−1)^2 and each of the 2^(j−1) simple zero balls of f^(j−1). These exist precisely when j≤s−1. The coordinate f^(j−1)(x) is again bijective on each ball, giving the second formula.

Outside the critical values no orbit encountered zero before the last step, so every mod-p root is simple and lifts uniquely to the specified y at every precision. For the mod-p count, y≠±2 gives λ≠λ^−1. If x=u+u^−1 maps to y, u^(2^j) belongs to {λ,λ^−1}; u must belong to the same split or nonsplit torus as λ because the intersection of the two tori is {±1}. In that cyclic group each of λ and its inverse has d roots if in the image of the power map and none otherwise. Division by 2 pairs u with u^−1 (none fixed), giving exactly d or zero. This proves the remaining formula. The square count follows by extracting the exact even valuation and lifting the two unit roots. Everything is a finite residue-ring claim and does not certify a real descent, a prime test, or a tournament Hamilton count.

## Replay

Exact direct tabulation checks 458,521 output multiplicities across p=3,5,...,31, powers ≤3 with p^a≤30000, and j=1,...,s+2. The regular-fiber test below obtains the field baseline by enumeration independently of the cyclic-group proof.
```js
const primes=[3,5,7,11,13,17,19,23,29,31], mod=(x,m)=>(x%m+m)%m;
const v2=x=>{let s=0;while(x%2===0){s++;x/=2}return s};
let checks=0;
for(let p of primes)for(let a=1;a<=3;a++){
 let M=p**a;if(M>30000)continue;
 let s=Math.max(v2(p-1),v2(p+1)),sq=Array(M).fill(0);
 for(let z=0;z<M;z+=p)sq[z*z%M]++;
 for(let j=1;j<=s+2;j++){
  let cnt=Array(M).fill(0),base=Array(p).fill(0);
  for(let x=0;x<M;x++){
   let y=x;for(let r=0;r<j;r++)y=mod(y*y-2,M);
   cnt[y]++;if(x<p)base[y%p]++;
  }
  for(let y=0;y<M;y++){
   let want=y%p===2%p?2+(2**Math.min(j-1,s-1)-1)*sq[mod(2-y,M)]:
     y%p===mod(-2,p)?(j<=s-1?2**(j-1):0)*sq[mod(y+2,M)]:base[y%p];
   if(cnt[y]!==want)throw Error([p,a,j,y,cnt[y],want]);
   checks++;
  }
 }
}
console.log(checks); // 458521
```

## Structural links
- [Shannon's odd/odd Chebyshev collision ladder](https://github.com/eliottcassidy2000/math/commit/fb6da716d4d0e2c27e6381988134bbb49fbb4128) prices every real-root collision by phase winding. Here the finite-field order and the critical-value label price every modular collision; not the same analytic theorem.
- [Markoff–Hurwitz Morse lift](https://github.com/eliottcassidy2000/math/commit/fb0b6590a77026cd8d372ed11846f9f32c18fa9e) distinguishes the quadratic discriminant and the critical value. The present one-variable chart has coefficient −4^(j−r−1) at the +2 return, versus +1 at the −2 return, so equal valuation need not mean equal admissibility.
- [Ramanujan's moving-mark Hensel bands](https://github.com/eliottcassidy2000/math/commit/c7ce53a65b593c081f97a4011e6d513f55609e42) keep the actual signed root rather than only its square; the above unit square root fixes the marked branch before counting.
- [Fermat's finite-bank blindness density](https://github.com/eliottcassidy2000/each-problem/commit/c27e35c6279a6ef5bb98074ab53d89e5c27a7362) has an exact square criterion yet admits false positive integer contacts. The present complete local histogram can price the aliases but cannot remove the global height problem. [Residue-tree precision](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md) offers the same distinction between signed state and square read.
