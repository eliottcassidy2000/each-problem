# The odd-order skew characteristic polynomial has an all-order 2-adic even-binomial filtration

This sharpens the [local-support theorem](https://github.com/eliottcassidy2000/each-problem/commit/2aba0e3c8c7d4e4a723723ad9b18f1f57b3b1bcd) from pass 690. It subsumes both the mod32 and mod64 seed formulas and strengthens them to mod64 and mod256 respectively. No empirical divisibility is assumed.

Let n be odd, c_k the sum of squared 2k-principal Pfaffians of any n-vertex tournament, and D_k=c_k−binom(n,2k). Define the triangular even-binomial transform E_k by
```
D_k=Σ_(j≤k) binom(n−2j,2k−2j) E_j;
E_0=E_1=0.
```
**Theorem:** 4^j divides E_j for every j. Consequently modulo 2^(2J+2), all higher coefficients are determined by the first J seeds E_2,…,E_J. In particular for every odd n:
```
D_k ≡ binom(n−4,2k−4)D_2 mod64,
D_k ≡ binom(n−4,2k−4)D_2
     + binom(n−6,2k−6)[D_3−binom(n−4,2)D_2] mod256.
```
As usual out-of-range binomials vanish. The zero-seed case is mod16. This is a universal lower divisibility bound, not a claim that every residue or every divisibility bound is sharp.

## Proof: fold odd physical supports without losing their 2-adic price

The local union-of-two-matchings expansion proved that D(A)=Σ_(F⊆A)W(F) for every even subset, with 2^|F| dividing W(F) and zero contributions at support sizes ≤2. Summing W(F) by size gives W_m and
```
D_k=Σ_m W_m binom(n−m,2k−m),   2^m | W_m.
```
An even m=2j is already a basis seed with sufficient divisibility. To fold an odd m, put q=n−m, which is even. Its coefficient-generating polynomial is
```
evenpart[x^m (1+x)^q] = x^m ((1+x)^q−(1−x)^q)/2.
```
For odd r≥1 let τ_r be the signed tangent number defined by tanh(z)=Σ_(r odd)τ_r z^r/r!. For the polynomial f(y)=y^q, the finite Taylor operator identity
```
tanh(x ∂_y)(f(y+x)+f(y−x))=f(y+x)−f(y−x)
```
holds formally: on polynomials exp(±x∂_y) are finite shifts; multiply tanh by cosh. Evaluate at y=1. It proves
```
evenpart[x^m (1+x)^q]
 = Σ_(r odd,1≤r≤q) τ_r binom(q,r) · evenpart[x^(m+r)(1+x)^(q−r)].
```
Every exponent m+r is even. Thus it suffices to show that, for even q and odd r, 2^r divides τ_r binom(q,r).

### Exact 2-adic price of the tangent fold (elementary proof)

The power-series identity tanh z=1−2/(exp(2z)−1)+4/(exp(4z)−1) and defining generating function z/(exp z−1)=Σ B_a z^a/a! give
```
τ_r = 2^(r+1)(2^(r+1)−1) B_(r+1)/(r+1).
```
For positive even m, 2B_m is a 2-adic unit. This standard fact follows directly by induction without a prime-denominator theorem: odd Bernoulli numbers above B1 vanish by the evenness of z/(exp z−1)+z/2; B1=−1/2 and B0=1. Multiply the recurrence Σ_(j=0)^m binom(m+1,j)B_j=0 by 2. The odd denominator m+1 is invertible in Z_(2); using prior even values, mod2 the sum of intermediate even-index binomials from j=2 to m−2 is zero (the whole even-index sum is 2^m, and the endpoints 1 and m+1 are both odd). The recurrence then gives (m+1)2B_m≡1 mod2. The base m=2 works identically. Thus v₂(τ_r)=r−v₂(r+1). Also binom(q,r)=(r+1)/(q−r) binom(q,r+1), with q−r odd, implying v₂(binom(q,r))≥v₂(r+1). The product has valuation at least r as required. The tangent numbers are integers, e.g. by differentiating tanh'=1−tanh² and recursively computing the exponential-series coefficients.

Multiplying this fold coefficient by W_m (divisible by 2^m), the contribution to seed m+r=2j is divisible by 2^(m+r)=4^j. Summing contributions proves the claim. The even support basis is triangular in the even coefficients, so these are the actual uniquely defined E_j. No issue of nonintegral transformation hides in the proof.

## Replay and implications

On seeded boards of n=5,7,9,11,13, directly calculated squared principal Pfaffians, formed the E_j by triangular integer subtraction and checked every E_j modulo 4^j. No failures. The theorem explains why the mod64 and mod256 tests were stronger than initially predicted. It establishes a universal *bounded seed count for every fixed 2-adic precision*, with odd support folding priced by binomial and tangent factors. It does not determine the full characteristic polynomial without all seeds; no implication to Hamilton extremality or arbitrary cubic PR.

Classical tangent/Bernoulli connection was derived here from the displayed generating functions, not assumed as a numerical resemblance. This makes the user's historical odd/even–sin/cos–Pfaffian analogy literal at every binary precision.
## Short independent proof: rank-one update and the integral reflection ring

There is a substantially shorter proof of exactly the same divisibility. Let A be ordinary 0/1 adjacency and J the all-ones matrix. S=2A−J+I, so for p(x)=det(xI−S),
```
Q(z):=p(2z+1)/2^(n−1)
=2 det(zI−A)+1^T adj(zI−A)1 ∈ Z[z].
```
This is just the rank-one determinant lemma, valid as a polynomial identity even at singular matrices. For n odd, p is odd, hence Q(−1−z)=−Q(z). Any integer anti-invariant polynomial for that reflection has even leading coefficient: it vanishes at −1/2, so the primitive linear polynomial 2z+1 divides it in Z[z] by Gauss's lemma. Its degree is odd. For odd d, the polynomial z^d+(z+1)^d is itself anti-invariant and has leading coefficient 2. Subtract an integral multiple of it to cancel the leading term, then repeat. The degree drops by at least two each time. Thus uniquely
```
Q(z)=Σ_(j=0)^floor(n/2) q_j [z^(n−2j)+(z+1)^(n−2j)], q_j∈Z.
```
Undo x=2z+1:
```
p(x)=Σ_j 2^(2j−1) q_j [(x−1)^(n−2j)+(x+1)^(n−2j)].
```
The leading term gives q_0=1; the coefficient x^(n−2) is always binom(n,2), so q_1=0. The triangular seed E_j equals 4^j q_j for j≥1, giving the theorem without tangent numbers. The local-support and tangent proofs remain useful because they explain which named motif information the rank-one compression forgets.
