# S613: exact arithmetic growth rate of the unit-shell quotient

Source [actual S613 dimension-descent program](https://github.com/eliottcassidy2000/math/blob/10a25f484b885cfaf010fb3b8352817baa7048a0/04-computation/lrc_dimension_descent_salience_s613.py), [HYP-2175](https://github.com/eliottcassidy2000/math/blob/10a25f484b885cfaf010fb3b8352817baa7048a0/05-knowledge/hypotheses/HYP-2175-lrc-dimension-descent-salience.md) and [actual output](https://github.com/eliottcassidy2000/math/blob/10a25f484b885cfaf010fb3b8352817baa7048a0/05-knowledge/results/lrc_dimension_descent_salience_s613.out).

Let C=2m+1, with u=φ(C)/2 unit antipodal shells and w=m−u nonunit shells. The unit-shell quotient is the set of m-subsets of the 2m nonzero residues hitting every unit shell (no restriction on nonunits). Its size is exactly

    U(m,w) = [z^m](2z+z²)^(m−w)(1+z)^(2w)
           = Σ_{j=0}^{min(m−w,w)} binom(m−w,j) 2^(m−w−j) binom(2w,w−j).

Choose j unit shells doubled, one of two representatives in each other unit shell, and w−j arbitrary nonunit residues. This recovers all source counts n=3..14, including 340928 at C=27. For fixed m>=2 the quotient size is strictly increasing in w. Relaxing one mandatory shell cannot lose rows, and a new row can omit that shell, select one site from every other mandatory shell and then fill from the remaining 2(m−1) sites. For fixed w and m→∞ the last term j=w dominates:
    
    U(m,w) ~ 2^(m−2w) m^w/w!.

In particular prime modulus gives 2^m exactly. The quotient cardinality does not depend on the individual arrangement of nonunits or the number of doubling orbits once m and w are fixed.

## Sharp exponential rate

Write β=w/m. When β stays in a compact subinterval of (0,1), define

    z = (sqrt(1+8β)−1)/2,
    E(β) = (1−β)log2(2z+z²)+2β log2(1+z)−log2 z.

Then
    
    log2 U(m,w) = m E(β) + O(log m).

Proof: evaluate the positive generating polynomial at z for the upper bound. For the matching lower bound, tilt the independent shell possibilities by their size using this same z. Every mandatory shell contributes 1 plus Bernoulli(z/(2+z)); every optional site contributes Bernoulli(z/(1+z)). The expected total is m exactly iff z²+z−2β=0, giving the displayed root. The coefficient divided by the tilted partition sum and multiplied by z^m is the probability that the total equals m. Its random part is the sum of two independent binomials with combined integer mean w. Choose the first binomial's integer outcome within one of its mean and the second to make total w; both outcomes are within one of their means. Since β stays away from the endpoints, both binomials have parameters bounded away from 0,1 and sizes comparable to m. Elementary Stirling estimates give probability Ω(1/m) for this joint outcome, hence the logarithmic error. No analytic conjecture is used.

By the minimizing saddle expression E is concave in β (infimum over z>0 of affine functions of β), and
   
    E'(β)=log2((1+z)²/(z(2+z)))>0.

The continuous endpoints are E(0)=1 and E(1)=2 (the all-optional central binomial count has the latter rate). Thus a positive fraction of nonunits is an exponential cost even before D/N or pinch gates. Along a fixed odd prime-power tower C=p^e, β→1/p, and the exponential rate tends to E(1/p); for p=3 it is about 1.603176979 bits per shell. This rigorously distinguishes residue-type effects from bare runner count. It does not control the extra D/N survivor burden, floor atoms, or any lifted rectangle.

## Audit correction

The source hypothesis's prime-reset prose says C=11 leaves only AP and 2AP, but its own actual output at n=6 records the additional primitive floor row (1,3,4,5,9). The [all-order single AP replacement classification](https://github.com/eliottcassidy2000/proven-conjectures/commit/08fad4cc1158a0f8e6570f0498136a335e11be1f) independently includes the exceptional replacement (n,a,b)=(6,2,9). Prime C simplifies the unit-quotient count; it does not universally force only the AP floor atom.

Three archive lenses: [divisor-degree threshold](https://github.com/eliottcassidy2000/math/commit/67d4591de98702725023097c50f04c2d7f4d7806) distinguishes integer residue structure from dimensions, [conditional overlap weights](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0) keep support multiplicities, and [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9) separate bulk from fixed-exception regimes. Compare the [optimal Boolean carry witness entropy](https://github.com/eliottcassidy2000/each-problem/commit/5456071b8e4d894a66ea8fc39d7feead4272d6d4): address entropy grows exponentially while a physical certificate may need far fewer bits.

## Exact cross-check

The coefficient formula matches all 12 source entries and the strict monotonicity across 5049 integer parameter pairs through m=100.
```js
function choose(n,k){if(k<0||k>n)return 0n;let z=1n;for(let i=1;i<=k;i++)z=z*BigInt(n-i+1)/BigInt(i);return z;}function U(m,w){let u=m-w,z=0n;for(let j=0;j<=Math.min(u,w);j++)z+=choose(u,j)*2n**BigInt(u-j)*choose(2*w,w-j);return z;}const want=[4,8,28,32,64,952,256,512,23292,2048,38144,340928],ws=[0,0,1,0,0,3,0,0,4,0,2,4];for(let i=0;i<want.length;i++)if(U(i+2,ws[i])!==BigInt(want[i]))throw Error(i);let c=0;for(let m=2;m<=100;m++)for(let w=0;w<m;w++){if(!(U(m,w)<U(m,w+1)))throw Error([m,w]);c++;}console.log(c);
```
