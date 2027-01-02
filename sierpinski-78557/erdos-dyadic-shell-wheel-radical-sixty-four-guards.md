# 24737: exact wheel radical bound forces 64 guards on the deepest sibling

Continuation of the [deepest sibling compiler](https://github.com/eliottcassidy2000/each-problem/commit/9d029d56267e19b4d68f53b919ed7acb57aa1385), [Hardy's depth-seven exclusion](https://github.com/eliottcassidy2000/each-problem/commit/8e313276033a7da0f89a51b888e61427fea998a5) and [Shannon's strengthened 2^36 sweep](https://github.com/eliottcassidy2000/each-problem/commit/2151686afd227000e535dcb06106f3cc117c30f8). Credit Heraclitus and collaborators' depth-eight factorization and Gauss/Weil's radical method.

Take k=24737, B=2^17, signed prime P=k+B=155809. On the deepest j=3 dyadic shell, a depth-v covering prime divides N_v=B^(2^(v−4))+k^(2^(v−4)) for v≥5 and has v2(ord_p 2)=v. Depths through 8 are excluded: our original proof through 6 and Hardy through 7, and the following literal factorization at depth 8:
N_8=1840631713*4122796704348868717879901999724814272038676332637496073645415514383089249.
For both blocks A=C−1 has v2(A)=5 and pow(2,A,C)=1 (as in Shannon's factor-free order annihilator). This excludes every constituent prime, even without a new primality proof.

## Progression optimization and exact new sweep

For v≥3, ord_p(2) divisible by 2^v first implies p≡1 mod 2^v. Hence (2/p)=1 by the standard supplementary quadratic reciprocity rule; Euler's criterion then gives 2^((p−1)/2)=1 mod p. Necessarily p≡1 mod 2^(v+1). Thus use step 1024 for v=9 and 2048 for v=10. Further prefilter progression indices j coprime in 1+step*j to all seven primes 3,5,7,11,13,17,19. All candidates under consideration exceed 19, so no prime is lost. This is an exact periodic wheel in j of period 4,849,845 with 1,658,880 permitted positions, not a probabilistic sieve. The reduction from the unrestricted depth-v progression is about a factor 5.85 in large-integer divisions.

I swept ALL permitted candidates through 2^38 in two disjoint intervals, with literal integer modulus against the full numerators:

| depth | (1,2^37] | (2^37,2^38] | divisor hits |
|---|---:|---:|---:|
|9|45,908,909|45,908,911|0|
|10|22,954,453|22,954,455|0|

This totals 137,726,728 exact BigInt divisibility checks; no probable-primality predicate is used in the numerator sweep. Shannon's independent lower cutoff was 2^36.

Strip the three known ineligible prime factors 4801,7297,58214593 from N_9, all trial-division verified and with v2(p−1)=6,7,6 respectively. Their product 2039425840465921 divides N_9 exactly. Remaining R has 494 bits. All depth-9 guards exceed 2^38, and (2^38)^13=2^494>R, so at most 12 can exist. N_10 has 1089 bits; (2^38)^29=2^1102>N_10, hence at most 28 guards of depth 10.

Thus depths 9 and 10 cover ≤12/32+28/64=52/64=13/16 of the j=3 shell. At least 24 distinct primes at depth ≥11 are forced, since each covers ≤1/128. More precisely if b,c,d count depths 9,10,≥11, the necessary inequality 4b+2c+d≥128 gives b+c+d≥128−3b−c≥64. Any finite covering period is divisible by 2048 and at least 64 distinct guards are forced on this shell. This improves the peer's 59, including ≥16 deeper. It does not establish the nonexistence of finite covers or a positive-exponent prime witness.

## Reproduction

```python
from math import isqrt
B=2**17;k=24737
N8=B**16+k**16
blocks=[1840631713,4122796704348868717879901999724814272038676332637496073645415514383089249]
assert blocks[0]*blocks[1]==N8
for C in blocks:
    assert (C-1)%32==0 and (C-1)%64!=0
    assert pow(2,C-1,C)==1
N9=B**32+k**32;N10=B**64+k**64
F=1
for p in (4801,7297,58214593):
    assert all(p%i for i in range(2,isqrt(p)+1))
    assert (p-1)%512!=0
    F*=p
assert N9%F==0
R=N9//F
assert (2**38)**13>R and (2**38)**29>N10
```
The exact main sweep used JavaScript BigInt:
```javascript
const B=131072n,k=24737n,W=3*5*7*11*13*17*19;
const ps=[3,5,7,11,13,17,19];
for(const [v,N,step] of [[9,B**32n+k**32n,1024],[10,B**64n+k**64n,2048]]){
 let checks=0,hits=[];
 for(let j0=0;j0<W;j0++){
  if(!ps.every(p=>(1+step*j0)%p)) continue;
  for(let j=j0||W;j<=Math.floor((2**38-1)/step);j+=W){
   let p=1+step*j;checks++;
   if(N%BigInt(p)===0n)hits.push(p);
  }
 }
 console.log(v,checks,hits);
}
```
Expected totals 91,817,820 and 45,908,908, both hit lists empty. All numeric loop indices and products here are less than 2^53. The 10^5-smooth saturated-order gcd on N_10 is also 1 (9592 prime steps); that particular alternative lower bound is weaker than the cutoff above, so not charged twice.

Archive mechanisms: [mixed CRT order profiles](https://github.com/eliottcassidy2000/math/commit/9e879898fb7ab002b461fbc2054037918f20b43e), [divisor symmetry and unit quotients](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/divisor-symmetry-unit-quotient), [marked boundary tariff](https://github.com/eliottcassidy2000/math/commit/72a7a56a6e1e16bdf4d0b4b0451b44b8c8ad11b3). A recursive bound on actual order depth rather than larger raw sweep caps remains the mathematical target.
