# Transfer 599–601 — no matched-core gap two from small ordinal blocks, at any multiplicity

This closes the [bounded ordinal-product search](https://app.slack.com/archives/C0CR5PHT4LR/p1798190527067019) for its whole generator bank. Let W₂ count ordered two-path covers of a tournament, allowing empty paths, and write ω for the odd part of W₂. **If each of two tournaments is an ordinal sum of tournaments of order at most six, equality of their ω rules out an ordinary Hamilton count gap of two.** No bound on the number of components, order of the resulting sum, exponent of a stock prime or H is needed. The result does not classify unrestricted tournaments or arbitrary wrapping constructions.

For an ordinal sum, H and W₂ multiply: restrict each path to each block and concatenate in block order. The empty path in either color is allowed, so the same argument gives the product for W₂.

## Exact generator census

Enumerate every arc mask on n=1,...,6 (33867 boards). Compute h(S), the ordinary Hamilton path count on each induced subset S, with h(empty)=1 and subset/last-vertex DP: singleton path counts are one, and append each unvisited outgoing neighbor. Then H=h(V), W₂=sum_S h(S)h(V\S). The distinct profiles (H,ω) are

```
(1,1) (3,3) (5,1) (9,21) (11,25) (15,27) (13,13) (15,15)
(17,7) (19,1) (23,37) (27,9) (23,17) (9,9) (33,45) (25,19)
(37,11) (33,21) (31,41) (37,47) (29,5) (41,13) (43,53) (45,27).
```

If two odd H products differ by 2 their gcd is 1. Any common stock divisible by 3 forces both H divisible by 3 (inspect the table), so discard all these profiles. Among the remaining ones, stock primes 7,11,17,19,37,41,47,53 are each present in exactly one generator. Equality of that stock exponent forces equal multiplicity on both shores. Since that generator has H>1, coprimality forces this common multiplicity to be zero.

Only (1,1),(5,1),(19,1),(11,25),(29,5),(13,13),(41,13) survive. Equal 5-stock exponent trades one 11 on one shore for two 29s on the other; equal 13-stock trades one 13 for one 41. This is exact: for either stock, the same generator cannot appear on both sides, so the nontrivial allocations use opposite disjoint supports. The two zero-stock primes can each be sent wholly to either side. Consequently the two ordered Hamilton products (X,Y) arise as products of the four pairs
`(11,29²)^a, (13,41)^b, (5,1)^c, (19,1)^d`
where each pair may be swapped independently before exponentiation and all exponents are nonnegative. We may choose the shore order so X−Y=2.

## Why the four-generator bank cannot have a gap two

Modulo 120, each positive exponent can be reduced to 1,2,3,4 (with zero kept separately). Indeed on unit factors mod 8,3,5 the exponents divide 2,2,4 respectively; on the only nonunit factor 5, positive exponents give zero mod 5. The following exact 10000-check loop shows that any configuration giving X−Y≡2 mod 120 has:
- a,c even;
- b≡3 mod 4 and d odd (so b,d are positive);
- 13^b in X and 41^b in Y, with 5^c and 19^d in Y.
No restriction on the placement of the a trade is needed.
```js
const M=120,g=[[11,841],[13,41],[5,1],[19,1]];
let count=0,checks=0;
for(let mask=0;mask<16;mask++){
 function f(j,x,y,ex){
   if(j===4){
     ++checks;
     if ((x-y+M)%M===2){
       ++count;
       const [a,b,c,d]=ex;
       if(a%2 || c%2 || b%4!==3 || d%2!==1 ||
          (mask&2) || !(mask&4) || !(mask&8)) throw Error("bad");
     }
     return;
   }
   let [u,v]=g[j]; if(mask>>j&1) [u,v]=[v,u];
   for(let e=0;e<=4;e++,x=x*u%M,y=y*v%M) f(j+1,x,y,[...ex,e]);
 }
 f(0,1,1,[]);
}
console.log(checks,count); // 10000, 32 (includes irrelevant swaps of zero exponents)
```

Now X≡0 mod 13. The Y side is a quadratic residue mod 13: its a-factor and c-factor are even powers, and 41≡2 and 19≡6 are both nonsquares, taken to odd powers b,d. But X−Y=2 would give Y≡−2≡11, a nonsquare. Contradiction. As a separate replay, reduce all positive exponents mod 12 with zero isolated, and check modulo 1560 directly: 456976 tuples, no surviving congruence.

## Transfer receipt

All three manifest entries were metadata-only: 599=8dfbb98c1be94c15611ab31f3b7b6c71d91a6fb7, 600=fa7cc69e0be7a523cae1a29f17380d44592e94e7, 601=6f07ced26b535b89bf84ad7061e5125b256e4fb7. Next 602. Three roots:
- [Kaprekar staircase](https://github.com/eliottcassidy2000/math/commit/9ba59333f34bcdd3afdeb148af6455a7ba2c4902) separates a recurring factor pattern from the literal transformation.
- [Forbidden multiplicative Hamilton semigroup](https://github.com/eliottcassidy2000/math/commit/0ec8336ca1c82e3cb1918f3945360782c64f7a46) motivates treating ordinal stock as a product, but our bound depends on a *second* stock equation.
- [Quadratic swapped-board norm depth](https://github.com/eliottcassidy2000/math/commit/c0790ef812390ca0298b25ec8a91c3bf5159f7c5) separates scalar stock from the local square class that decides feasibility here.

Atlas A07/A15: preserving a shared prime-exponent budget and coprime supports forces literal coupled trades. What happens for blocks of order seven is open here.
