# A unique primorial/repeated-binary coincidence

[Source S90cf](https://github.com/eliottcassidy2000/math/commit/139dcce7137afe7f08a744ede7d9f16fdb3845a6) identifies 30030=10*3003, and 3003 is the binary word 1011 repeated three times. The following proves this is the unique coincidence of that exact family.

Let P_k be the product of the first k primes, W_r the integer represented by r repeats of 1011 in base two. Then W_r=11(16^r−1)/15. **The only positive (k,r) with P_k=10W_r is (6,3).**

Proof: 11 divides the RHS, so k>=5. Since 7 divides P_k and ord_7(16)=3, we must have 3|r. For k=5 already 10W_3=30030>P_5=2310. For k=6 monotonicity of W and the displayed identity yield r=3. For k>=7 we require 17; ord_17(16)=2 forces r even, hence 6|r. Therefore W_6 divides W_r, and W_6=W_3(16³+1)=3003*17*241. The fresh prime 241 excludes k=7,8,9,10 (largest prime at most29). For k>=11, 31|P_k and ord_31(16)=5, forcing 5|r. But also ord_11(16)=5, so 11 divides (16^r−1)/15, and W_r is divisible by 11², impossible in a squarefree primorial. All r are covered. The exact orders follow by direct modular powering; prime 241 has no divisor among 2,3,5,7,11,13.

This turns the specific 30030=10 binom(14,6) numerical echo into an unbounded exclusion within its repeated-digit family. No general binomial-primorial or prime distribution conjecture follows. It is the prime-address analogue of the marked binary carry charts and the finite square-boundary selector.