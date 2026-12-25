# Exact biased chord ensemble at p=7,11,19

Source https://github.com/eliottcassidy2000/math/commit/fe6bba0ce285bda449a882088d854264c12cca28 . The archived phase transition, RG and SDP analogies are not established theorems. A clean exact finite notion of comparison is the chord-noise expectation, as in Gauss's asymptotic https://github.com/eliottcassidy2000/each-problem/commit/859e1349a1b1907a7845884ebab9e7ec3a275968.

Independently keep each sign of origin b with probability (1+rho)/2, reverse with (1-rho)/2. For any H on the chord cube, Walsh inversion gives E_b H = 2^-m sum_S W(S)(-1)^|b∩S| rho^|S|. H invariant under full converse implies W(S)=0 in odd degrees. The difference interval minus Paley equals the following integer polynomials divided by 2^m:
p=7: -112 rho².
p=11: -35904 rho² -30272 rho⁴.
p=19: 1540465550864 rho² +5990784066640 rho⁴ -1729705046224 rho⁶ +95199286896 rho⁸.
Each sign is exact for 0<|rho|≤1: negative at 7 and 11, positive at 19 since its degree-four coefficient exceeds the absolute degree-six coefficient. At rho=0 all origins have common uniform mean. At 19 the normalized expectation difference thus has a finite positive quadratic onset, unlike the positive sixth-order limiting gap. In particular the archive's suggestion that low-degree terms necessarily favor Paley and higher-degree terms produce the p19 crossing is false. This also means no nonzero critical coupling exists for this particular p19 independent chord-noise interpolation.

Exact replay from the full p19 bank in https://github.com/eliottcassidy2000/each-problem/commit/868cfbded194978af8cda98467289a6bbbc6314c ; for p7 and p11 use same rooted recurrence or these mask-order arrays:
```json
{"7":[175,175,175,189,189,175,175,175],"11":[93027,92411,95095,93027,93467,93467,93027,93467,92411,92411,93027,93467,92411,93027,92411,93467,93467,92411,93027,92411,93467,93027,92411,92411,93467,93027,93467,93467,93027,95095,92411,93027]}
```
```js
function diff(H,pal){let N=H.length,m=Math.log2(N),W=H.map(BigInt),D=Array(m+1).fill(0n);
for(let j=1;j<N;j*=2)for(let i=0;i<N;i+=2*j)for(let k=0;k<j;k++){let a=W[i+k],b=W[i+j+k];W[i+k]=a+b;W[i+j+k]=a-b}
const pop=x=>x.toString(2).replace(/0/g,"").length;
for(let b=0;b<N;b++)if(pop(b&((N-1)^pal))%2)D[pop(b)]+=2n*W[b];
return D.map(String)}
// Paley masks at 7,11,19: 3,29,377.
```
At rho=1 the differences are -14,-2068,+11517077848, matching actual exact counts. At p19 all 512 masks were read. This does not claim an H asymptotic uniformly in shrinking rho.

Cross-topic analogies with exact conditions: https://github.com/eliottcassidy2000/math/commit/e4beee156b6fe89f0e0f4b98e30b9a55f68fa2ac Walsh cycle signs, https://github.com/eliottcassidy2000/math/commit/45ed1ca5fd8324ebcdd4b3a31d69c9192aad8252 sub-Poissonian variance and https://github.com/eliottcassidy2000/math/commit/ae70819223a90b7fba7469f75c1b959d7d4c075f uniform refinement bound. As in the marked Steiner clock, low-order moments cannot be identified with limiting ones without a suitable error bound.
