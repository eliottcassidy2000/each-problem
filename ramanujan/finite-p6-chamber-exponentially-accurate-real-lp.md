# Exponentially accurate P6 chamber radius from the real box LP

Let ρ_n be the full right-hand odds interval radius for integer event comparisons of depth at most n. Use [the finite P6 criterion](https://github.com/eliottcassidy2000/each-problem/commit/18752b807bd1477060713ee8f66b589c90e9eb27) and [Gauss's real dual](https://github.com/eliottcassidy2000/each-problem/commit/7c5fb0a2e51f3d8142d5155ead15095bf073841b). Put b_k=binom(n,k), a_j(F)=[x^j]F(1+x), and

    M_{n,r} = max a_r(F) over real |[t^k]F|≤b_k with a_0=...=a_{r−1}=0,
    M_n = max_r M_{n,r}.

**Theorem.** For some absolute γ>0,

    ρ_n M_n = 1 + O(exp(−γ n)).

Moreover every maximizing r is 2n/17+O(√n). At each such r, rounding to a feasible integer polynomial with the same vanishing constraints loses an exponentially small *relative* amount, even if we leave room for an integer trigger of the preceding order. This reduces any leading-constant problem to the real discrete L¹ extremum; it does not evaluate that constant.

## 1. Where the extremum lives

Every smaller depth is allowed at depth n by zero padding. By the [squared-binomial estimate](https://github.com/eliottcassidy2000/each-problem/commit/26f554d52154d713242824d36fe96111c3420f1d), M_{n,r}≤√(n+1)D_r. By the [signed flux construction](https://github.com/eliottcassidy2000/each-problem/commit/55312ec76c7d0582c1168c3e742705b23af04126), M_n≍(17/8)^n, using the real pre-rounding flux at order r−1 for r nearest 2n/17. Thus a maximizing index has Bin(2n+1,1/17) point mass ≫1/√n. The consecutive mass ratio (2n+1−r)/(16(r+1)) or Stirling confines r to 2n/17+O(√n). In particular 0.10n≤r≤0.14n eventually.

## 2. A central correction with prescribed wings

Work uniformly on that last range of r. Let s=floor(n/50); the wings are k<s and k>n−s. **Arbitrary** real wing values within their capacities extend to a polynomial annihilating moments below r and using ≤exp(−γ₀ n)b_k at every nonwing site. Take r consecutive central indices I. For wing k with value c_k, send −c_k L_i(k) to i in I, where L_i is the degree r−1 cardinal interpolation polynomial on I. This cancels all required moments by interpolation.

Indeed |L_i(k)|≤binom(n,r−1)2^(r−1): the numerator is a product of r−1 distinct distances from k, each at most n and all on one side; divide by the two factorials from the central block. Total wing capacity is ≤2^((h₂(.02)+o(1))n). Therefore the central entries have exponent at most

    h₂(.02) + h₂(.14) + .14 < .87,

whereas each central capacity has exponent ≥h₂(.43)−o(1)>.98−o(1). These are base-two rates.

## 3. Why an optimum really has integer wings

Use a dual minimizing polynomial P(k)=∏_{i∈S}(k−i)/r! with r distinct grid zeros, as in the cited LP proof. It cannot have a left wing root j. Indeed vary just that root to the right. After dropping the common r! factor, the right derivative of Σ b_k |P(k)| is proportional to

    Σ_{k≤j} b_k |R(k)| − Σ_{k>j} b_k |R(k)|,     R(k)=∏_{i∈S∖{j}}(k−i).

For any k, the product is at most (r−1)! binom(n,r−1) (among the distances to other grid points, the l-th smallest is at most l). There is some k in the central r+1 consecutive positions with R(k)≠0 and k>j. Its product is ≥(r−1)!/2^(r−1) by separating factors on either side. The same entropy comparison as above makes the derivative strictly negative. This contradicts minimality. Reflect for the right wing. Complementary slackness, or termwise equality in the dual bound, now forces every optimal real c_k on the wings to be ±b_k.

## 4. Rounding without disturbing a single wing

Let F attain M_n at r and T be the extension in §2 of its own wings. Replace F by F₀=(1−δ)F+δT with δ=2^(−.04n). It has ≥δ b_k/2 slack off the wings and a_r(F₀)≥(1−2δ)M_n. Divide by (t−1)^r. The first and last s ordinary coefficients of the quotient are integers, by successive division from each end, since both extreme coefficients of the divisor are units.

Round only the remaining quotient coefficients to nearest integers and multiply back. The resulting F₁ has no wing error, and on layer k its rounding cost is at most

    ½ Σ_{s≤i≤n−r−s} binom(r,k−i) ≤ b_k / [2 binom(n−r,s)].

This is Vandermonde convolution with the missing factors restored. Since binom(n−r,s)≥((n−r)/s)^s≥2^(.10n) eventually, the cost fits. The error in a_r itself is ≤(n+1)/2 by evaluation of the rounded quotient at one.

Take the comparison t^l(t−1)^(r−1)−F₁, l=floor((n−r+1)/2). The trigger avoids the wings and costs at most b_k/binom(n−r+1,l) by the same convolution. Its leading Taylor coefficient is one and the next coefficient of the comparison is −M_n(1+O(δ)). The absolute Taylor sum is ≤3^n. After removing x^(r−1), the terms beyond the linear one cost O(3^n x²) for 0≤x≤1. Since 3^n/M_n²=o(δ), there is a strict sign change before (1+O(δ))/M_n.

## 5. Matching lower bound

Take any nonzero integer comparison, with first nonzero Taylor coefficient A at j, and divide by A. Since |A|≥1 the real box bound still holds. If j≥n/4 the first-order estimate in the squared-binomial argument gives |a_{j+1}/A|≤n+√(n+1)D_{j+1}=o(M_n) by the binomial large-deviation bound (j=n is trivial). If j<n/4 subtract the centered trigger t^l(t−1)^j with l=floor((n−j)/2). Its layer cost is exponentially small relative to b_k. Hence the normalized next coefficient has magnitude at most n+(1+O(δ)) M_n, since the difference annihilates through j. The same quadratic remainder bound proves sign stability up to (1−O(δ))/M_n. This completes the two-sided equivalence.

The key distinction from [rounding a vanishing quotient alone](https://github.com/eliottcassidy2000/math/commit/ef477d3ba48560360df5f8c013ae5534f7f44c13) is protecting the expensive end coefficients first. The dual root argument is a weighted median test, but the final trigger and the rounding are exact integer layer operations.
