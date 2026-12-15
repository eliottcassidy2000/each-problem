# Arbitrary consecutive-prime prefix in the synthetic moment-alias construction

This extends [Cauchy's fixed-wheel anchor](https://github.com/eliottcassidy2000/math/blob/21ce7cd920ed9fb851fcd8f351d773efee76acfe/research/gilbreath-anchored-moment-alias-survives-any-fixed-wheel.md) from a literal prefix 2,3 to **any prescribed finite consecutive-prime prefix starting at 2,3**. The later labels remain synthetic, not consecutive primes.

Fix the initial prime prefix, positive modulus M, the number m≥1 of moments to match (degrees below m), and any finite wheel of odd primes. Append two odd labels r−2,r above the prefix with r≡1 at each wheel prime. These labels are wheel units. One may enlarge the wheel before choosing r; the CRT leaves arbitrarily large choices. Write a_0,…,a_(L−1) for the full finite gap prefix, so a_(L−1)=2, a_0=1, and all other gaps are even. From column i=L onward take the baseline gaps C(i−L+1), where C is even, divisible by M and the wheel primes, and larger than 2(2^(m+L)+1). Through depth n (n+1 gaps), edit the other tape by C times the coefficients of z^(n−m)(z−1)^m. All sufficiently large n have positive gaps. The two tapes have the same moments of degrees below m and the same gap at every position modulo M. All added labels, including the two new anchors, pass the designated wheel at the fixed absolute origin.

**Cooling from the right.** For the baseline after two absolute-difference rows, columns from L onward are zero and column L−1 is 2. In the infinite working tape, every preceding column eventually lies in [0,2]: once its right driver is in [0,2] and is positive infinitely often, any value still >2 strictly decreases at each positive-driver time, until [0,2] absorbs it. No column with a non-eventually-zero right driver can itself be eventually zero. This proves the assertion inductively. Parity propagation makes column 0 odd in every row (every other column is even), so the baseline apex is exactly 1 at every sufficiently large depth.

**Splice a whole boundary, not one bit.** Make an integer proxy with zeros in the first L gaps, slope one from column L, and the same signed-binomial edit with multiplier one. Set t=n−m−L. At row t the edit has not reached any of the first L columns, so the true modified tape there equals the already cooled baseline. Set all first L columns of the proxy's row t to zero. From column L onward the proxy is already an exact scaled copy of the modified true tape. The sup-norm error after scaling the proxy by C is therefore at most 2 at the splice, and at most 2·2^(m+L) at the apex by the elementary two-parent Lipschitz bound.

The proxy's baseline row t is zero from L onward and agrees with the edited proxy in the first L columns. Thus the corrected row modulo 2 is exactly the edit layer alone. At dyadic n the binary difference triangle reads the two endpoints, so the corrected apex is odd: the final edit coefficient is +1, the initial one is 0. Its integer value is at least one. Therefore the true modified apex is at least C−2·2^(m+L)>2, and its original wall parity remains odd.

For optional simultaneous admissibility outside the chosen wheel, enlarge the wheel to contain all odd primes through 2(m+L+1)+1 before the CRT. Beyond the anchor r the baseline labels lie in the image of one quadratic polynomial, using at most (p+1)/2 residue classes at odd p not on the wheel (constant is harmless); at most m cumulative sites change and there are at most L+1 exceptional earlier labels. The union still omits a class. On the wheel itself, the assertion is that every *new* label is a unit; the actual prefix remains unmodified.

**Replay with a fixed wheel.** Preserve the consecutive prefix 2,3,5,7,11; append 17,19; use C=2310 (wheel 3,5,7,11; M=210), m=2. At dyadic depths 2048 and 4096 the apices are 1 and 2301. This uses only the fixed-wheel assertion, not the optional enlarged-wheel construction. The synthetic tail skips 13, so this gives no claim about actual consecutive primes past the prescribed prefix.

```js
const C=2310, a=[1,2,2,4,6,2];
const apex=x=>{
 for(let t=x.length-1;t>0;t--)for(let i=0;i<t;i++)x[i]=Math.abs(x[i]-x[i+1]);
 return x[0];
};
for(const n of [2048,4096]){
 const u=Array.from({length:n+1},(_,i)=>i<a.length?a[i]:C*(i-a.length+1));
 const v=u.slice();for(let j=0;j<3;j++)v[n-2+j]+=C*[1,-2,1][j];
 if(apex(u)!==1||apex(v)!==2301)throw Error("apex");
}
```

The three transferable ideas are right-side cooling in the [fixed-wheel splice](https://github.com/eliottcassidy2000/each-problem/commit/3d95f916c987018b7015ffc8a21b0b8509928862), keeping a full boundary as in the [seam-matching atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/334667a4129076e198ceaa2043a9a281e0f4e5f0/abstract-concepts/finite-transfer-cost-separability-and-seam-matching.md), and reading just the surviving endpoint of the [moment-matched dyadic packet](https://github.com/eliottcassidy2000/each-problem/blob/46c8458d4912af9bf5c08f5f94ef8ea33a79f7b0/gilbreath/moment-matched-admissible-gap-tapes-dyadic-apex.md).
