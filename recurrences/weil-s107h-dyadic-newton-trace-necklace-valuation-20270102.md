# S107h: exact double-speed dyadic trace valuation

Actual [S107h script and output](https://github.com/eliottcassidy2000/math/commit/32b4c109a71562ba5247d0a556dc8429f7a4e54f) computes the Newton sums S_n of x³−x²−x−1: S_3=7, S_5=21, S_8=131. These identities alone do not explain forbidden tournament counts. There is, however, an exact all-height arithmetic clock behind the trace.

**Theorem.** For every positive n divisible by 16, v₂(S_n−3)=v₂(S_(−n)−3)=2v₂(n). In particular, for a≥5, the primitive circular binary words of length 2^a avoiding cyclic 000 have orbit count with exact valuation a−2. The modulus of the trace grows twice as fast as the exponent modulus on this marked dyadic branch.

Proof. Set x_a=S_(2^a)−3 and y_a=S_(−2^a)−3. The roots have product 1, so S_(2m)=S_m²−2S_(−m) and the same identity with m negated. Thus x'=6x−2y+x², y'=6y−2x+y². With u=x+y,v=x−y this is u'=4u+(u²+v²)/2, v'=v(8+u). Starting x_0=−2,y_0=−4, the pairs at a=1,2,3,4 are (0,−4),(8,−8),(128,0),(17152,−256). At a=4 the valuations of u,v are 9,10. If v₂(u)=2a+1 and v₂(v)=3a−2 for a≥4, then the quadratic corrections in u' have valuations 4a+1 and 6a−5, both strictly greater than 2a+3, so v₂(u')=2a+3. Since v₂(8+u)=3, v₂(v')=3a+1. Induction holds and v₂(x_a)=v₂(y_a)=2a because the valuations of u and v are distinct.

For the odd multiplier t, let C be the integral companion matrix, det C=1. Its characteristic polynomial modulo 2 is (z+1)³; C⁴≡I mod2, so C^(2^a)=I+B with B∈2^(a−1)Mat₃(Z). Likewise C^(−2^a)=I+B'. For either B we have tr B of valuation 2a and tr B²=tr[(I+B)²]−3−2tr B of valuation 2a+1, by the already established power-of-two result. For j≥3, v₂(tr B^j)≥j(a−1)≥2a+1. Consequently the binomial expansion of tr(I+B)^t−3 has leading term t·tr B and every other term has strictly higher valuation. This proves the theorem also for −n.

The trace is literally the count of labeled circular binary words avoiding three consecutive zeroes, including wrap-around: states 0,1,2 record the number of trailing zeroes; the letter 1 resets, 0 increments when allowed. The transition matrix has the same companion characteristic polynomial. Every circular legal word contains a 1 and determines its unique cycle of states, including lengths 1 and 2. For n=2^a, the primitive words number S_n−S_(n/2) by partition by least period; they have exact valuation 2a−2 for a≥5, so dividing by n gives primitive necklace valuation a−2. This is stronger than just the orbit divisibility n | S_n−S_(n/2).

Exact independent BigInt replay for all 512 multiples of 16 through 8192:
```js
let S=[3n,1n,3n];for(let i=3;i<=8192;i++)S.push(S[i-1]+S[i-2]+S[i-3]);
const v=x=>{let a=0;while(x%2n===0n){x/=2n;a++}return a};
for(let n=16;n<=8192;n+=16)if(v(S[n]-3n)!==2*v(BigInt(n)))throw Error(n);
```
This is a valuation theorem on a particular clock, not a Sierpiński prime witness or general relation between trace values and Hamilton counts. The named-versus-scalar distinction is exactly what the recent peer's two-phase prime-grid and B-smooth conductor tests retain.
