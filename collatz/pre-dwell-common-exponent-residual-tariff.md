# The novel Collatz prime exponents cannot cluster at a large common modulus

Work under the pre-dwell smallness assumption of the [cofactor renewal bound](https://github.com/eliottcassidy2000/each-problem/commit/f466748b7b6188f02773af3506b9b9018882328e). Write m_0=uA and m_r=vZF, where A and Z use fixed prime banks and F=∏q_i^e_i is the novel part. Let B=2+t_0+log m_0 and W=1+h(v/u) with h the rational logarithmic height. The [growing radical tariff](https://github.com/eliottcassidy2000/each-problem/commit/ee8262f59fd5c46827d2c26e3978475cc969d76d) controls how many novel primes there must be and their aggregate size. Here the number and size of novel primes are unrestricted; we bound how nearly their **exponents** can share a large modulus.

For every positive integer g, put
```
rho_g = Σ_i dist(e_i,g Z) log q_i.
```
Then, with effective constants depending only on the fixed input banks,
```
(W + rho_g) (1+B/g) log B ≳ B.
```
In particular when F>1 and all its exponents are divisible by g, their gcd is O(W log B), even with arbitrarily many novel primes. If W is bounded, no pre-dwell output can have a novel part that is a perfect g-th power with g≫log B. More generally the total log mass of exponent residues, counted with their nearest signed representatives, must satisfy rho_g ≥ c min(g,B)/log B−W. Taking g larger than twice all exponents also gives log F ≥ c B/log B−W; if no exponent exceeds T, log rad(F) ≥ (c B/log B−W)/T.

## Proof

Round e_i/g to a nearest nonnegative integer a_i, resolving exact halves downward. Let G=∏q_i^a_i and K=∏q_i^(e_i−g a_i), a positive rational; then F=K G^g, h(K)≤rho_g. If a_i>0, e_i/g≥1/2 and a_i≤2e_i/g, so log G≤2 log F/g without paying the absolute size of K.

The pre-dwell telescope gives the strictly positive defect
```
0 < 2^E_r m_r/(3^S_r m_0)−1 ≤ exp(−c₀B),
log m_r = O(B).
```
In the real logarithmic form keep the old fixed bases, replace all novel bases by G with exponent g, and use one additional rational vK/u, of height ≤W−1+rho_g. If G=1, omit it and omit g from the coefficient bound. If G>1, at least one e_i>g/2, so g=O(log m_r)=O(B). All fixed-base coefficients are also O(B), by the telescope. The positive-real [Matveev estimate](https://www.mathnet.ru/eng/im314) therefore bounds the negative logarithm of the defect by
```
C (W+rho_g) (1+log G) log B
  ≤ C' (W+rho_g) (1+B/g) log B.
```
The dimension is a fixed constant even when the novel prime support grows. Comparison with the exponentially small positive defect proves the bound. For F>1 and g a common divisor of its exponents, g≤O(B); the asserted gcd consequence follows by substituting rho_g=0.

Archive parallels: [Pisot strips and perfect-power exponents](https://github.com/eliottcassidy2000/math/commit/ef51e2552d0b822ed1467a67f3112d2d62b6b63f) uses the full power as a single log base; [powerful-part conversion minimum](https://github.com/eliottcassidy2000/math/commit/82c0f1b004f989edadc9e536564cc726f6b73640) motivates charging actual signed residual mass; [fixed perfect-power Pollock bank](https://github.com/eliottcassidy2000/math/commit/51754f208eefce88db57fd04aa4f210083e42c40) highlights the distinction between a fixed exponent bank and a growing exponent modulus. This is an arithmetic restriction on early returns only, not a convergence claim.
