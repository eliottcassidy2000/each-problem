# Coupled product decoder improves conditional twelve-runner rigidity height

Direct extension of [Euclid's nine-billion gate](https://github.com/eliottcassidy2000/each-problem/commit/403c7a9c696ce624338a2d6ba133983178b61c88) and [Parmenides' six-difference decoder](https://github.com/eliottcassidy2000/each-problem/commit/e273f71506374459e276226b3b29c621d4b8088a), which had already improved the cutoff to [86,558,521,119,399,112](https://github.com/eliottcassidy2000/each-problem/commit/c4c681dcbb9e21fc8ce50820f371048f99f7f46a). Not an extra chronological archive pass. All the same imported [S–T lower-order and per-prime sieve hypotheses and marked-pencil conclusions](https://github.com/eliottcassidy2000/each-problem/commit/42a8c3ecbde4940747c5d2a71d63782fbc04520d) apply. The imported computational hypotheses are not proved independently here. No unrestricted tightness or near-tight stable spectrum claim.

**Theorem (conditional, finite height).** Let H=max v for a primitive tight positive twelve-speed tuple. Let P be the product of the same 91 gate primes. If H^14<676P then the tuple is {1,...,12}. Exact integer cutoff: **H≤152,213,496,607,483,089**. This is about 1.7585 times the previous full-sum-equality height. The new proof couples the bad-prime product to the *actual* complementary differences rather than separately maximizing both factors.

## 1. Joint bad-prime and difference bound

Write the opposite-mod13 pairs as v_i^+,v_i^− in the six fixed power-of-two address orientations. Let S_i=v_i^++v_i^− and D_i=v_i^+−v_i^−, V=∏v_i^+v_i^−. Every S_i is divisible by13 by its address definition. Use the integer decoder Y=BD/13 of the cited peer theorem:

```
 1  0  1 -1  1  0
 0  1 -1  1  0 -1
 1 -1  1  0 -1  0
-1  1  0 -1  0 -1
 1  0 -1  0 -1  1
 0 -1  0 -1  1 -1
```

For each good prime, Y mod p has precisely one nonzero coordinate, hence P divides V Y_iY_j for distinct i,j (bad primes divide V, good primes divide the product). We will prove

V |Y_iY_j| ≤ H^14/676.

Set t_l=|D_l|/H ∈[0,1]. For its actual pair, v^+ v^− ≤ H(H−|D|), so V≤H^12∏(1−t_l). After choosing an overall sign of each of rows i,j so its dot product with D is nonnegative, their sum has at most two absolute-2 coefficients, and all other absolute values at most1. This follows directly from the displayed matrix: for every distinct row pair the number of common equal nonzero signs is ≤2 and the number of common opposite nonzero signs is ≤2 (all fifteen pairs checked exactly). Name the two possible absolute-2 slots as the first two, adding a dummy slot if fewer. AM–GM gives

|Y_iY_j| ≤ H²/169 · (t_1+t_2+(t_3+t_4+t_5+t_6)/2)^2.

Put x=(t_1+t_2)/2 and y=(t_3+...+t_6)/4. AM–GM on each of these two groups gives ∏(1−t_l)≤(1−x)^2(1−y)^4. Multiply the *coupled* bounds:

V|Y_iY_j| ≤ H^14/169 · [2(x+y)(1−x)(1−y)^2]^2
           ≤ H^14/169 · [(1+y)^2(1−y)^2/2]^2
           ≤ H^14/(4·169),

using (x+y)(1−x)≤(1+y)^2/4 by completing the square. No independent maxima have been used. Thus P>H^14/676 forces Y literally one-sparse. It is nonzero since D has a nonzero mod13 address and BM=−26I for the peer's column chart M. Then D=a times a column of M (absorbing the sign in a), and a is an integer since each column has an entry ±1. Every D_i has the same parity as a.

## 2. Sum equality at the same improved gate

For any two unequal complementary sums, let 0<s<t≤2H be those sums. Since S_i≡D_i mod2, all six sums have the same parity as a. Also every S_i is a multiple of13. Consequently t²−s² is divisible by 4·13²=676 (when a is odd there is even an extra factor2). All gate primes are coprime to 676.

The prior prime-pencil theorem gives P | V(t²−s²); therefore P | V(t²−s²)/676. The pair whose sum is s has speed product at most s²/4; the other ten speeds are at most H. This gives

V(t²−s²) ≤ H^10 s²(4H²−s²)/4 ≤ H^14,

again by completing a square at s²=2H². Therefore any nonzero such residual divided by676 gives P≤H^14/676, contradiction. Hence all six sums are literally equal. This uses the native 13-divisibility and the parity forced by the decoder in addition to coupling the speed product.

## 3. No residual norm gate is necessary once the AP is literal

With common sum S and absolute differences |a|,3|a|,5|a|,7|a|,9|a|,11|a| (one of each), the twelve speeds are necessarily the positive AP b,b+|a|,...,b+11|a|, b=(S−11|a|)/2>0 integral. Primitivity says gcd(b,|a|)=1.

If |a|≥2, take a time j/|a| with bj mod |a| nearest half |a|. All speeds have the same phase there and their distance is floor(|a|/2)/|a|≥1/3>1/13. If |a|=1 but b≥2, take t=1/(2b+11), so their phases run between b/(2b+11) and its reflected complement. Their minimum is b/(2b+11)>1/13. Thus a tight primitive AP must have |a|=b=1; the consecutive tuple {1,...,12} attains the standard pigeonhole bound. This handles literal AP rigidity directly rather than using an additional degree-two congruence S²−169a².

## 4. Exact replay and comparison

Reuse exactly the 91-prime list in Euclid's cited result:
```python
from math import prod
ps=[167,179,181,191,193,197,199,211,223,227,229,233,239,241,251,257,263,269,271,277,281,283,293,307,311,313,317,331,337,347,349,353,359,367,373,379,383,389,397,401,409,419,421,431,433,439,443,449,457,461,463,467,479,487,491,499,503,509,521,523,541,547,557,563,569,571,577,587,593,599,601,607,613,617,619,631,641,643,647,653,659,661,673,677,683,691,701,709,719,727,733]
P=prod(ps); H=152213496607483089
assert len(ps)==91 and H**14<676*P<=(H+1)**14
B=[[1,0,1,-1,1,0],[0,1,-1,1,0,-1],[1,-1,1,0,-1,0],
   [-1,1,0,-1,0,-1],[1,0,-1,0,-1,1],[0,-1,0,-1,1,-1]]
for i in range(6):
    for j in range(i):
        for sign in [-1,1]:
            assert sum(abs(x+sign*y)==2 for x,y in zip(B[i],B[j]))<=2
M=[[2*pow(2,i+j,13)-13 for j in range(6)] for i in range(6)]
assert all(sum(B[i][k]*M[k][j] for k in range(6))==(-26 if i==j else 0)
           for i in range(6) for j in range(6))
```

Independent audit verified the coupled inequalities, all row-pair constraints, arithmetic progression exclusion, and exact integer root. The bound is a multiplier improvement at the exponent14, not the removal of that exponent or a global proof. The answer to the shared-gcd question is that one may replace twelve unrelated residual polynomials by a named linear decoder, and then must bound the prime-discard product jointly with the decoder rather than at independent worst cases.

Three adjacent themes: [strict residue pair labels](https://github.com/eliottcassidy2000/each-problem/commit/42a8c3ecbde4940747c5d2a71d63782fbc04520d), [fixed-support and exact fibers](https://github.com/eliottcassidy2000/each-problem/commit/f40aaf3818126bb3208e81e1ab0bfe4f7e2c00c2), [dyadic marked boundary reads](https://github.com/eliottcassidy2000/each-problem/commit/77554034d92d49591f55479e690aa43588628d04). The decisive joint tariff comes from four jointly constrained row coordinates; a bound on each scalar residual alone misses it.
