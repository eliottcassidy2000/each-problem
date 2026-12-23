# Polynomially sparse RH sign witnesses and quantitative logarithmic sign density

Extends [S5919 three outgoing families / prime-mesh converse](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/rh_torus_outgoing_prime_knots_20261208/README.md). The source already proves signed clusters on every fixed prime mesh, including the case where the supremal off-line real part is not attained. We extract a broader exact sparsification and, when attained, a quantitative density theorem without rational independence. These are equivalent tests or conditional descriptions, not a proof of RH.

## 1. Every polynomial lattice is enough, including fourth powers

Let V(X) denote any fixed real prime-area window (use the natural normalization P_λ(X)=[A(λX)−λ²A(X)]/(λX)), or its fixed finite normalized fold with a Mellin multiplier nonzero throughout 1/2<Re s<1. Examples include S5916 and S5918's aligned filters, or the old two-clock filter. Suppose its Mellin transform is analytic along the real axis to the right of 1/2 after removing the density pole, as established in those sources.

If RH fails let b=sup Reρ>1/2. Then for every θ<b with θ>1/2 and every fixed ν<1 with ν>0, there are arbitrarily large X where both, separately, all [X,X+X^ν] satisfy V(Y)>X^θ or all satisfy V(Y)<−X^θ. This strengthens the source only in making explicit that no prime-gap exponent is needed for this analytic interval statement.

Proof: V is an absolutely summable Riesz zero series with finite-fold coefficients O((1+|γ|)^−2) and O(√X) prime-power/remainder term. For Y comparable to X, h=|log(Y/X)|≤1/2, split at |γ|=1/h to obtain |V(Y)−V(X)|≪X^b h log²(2/h)+√X. This follows by bounding each zero term by X^b min(1,|ρ|h)/(1+|γ|)^2 and using zero counting. Pick θ' between max(θ,b+ν−1) and b. If either V(X)≥−KX^θ' or V(X)≤KX^θ' eventually for some K, shifting its sign by that polynomial would give an eventually nonnegative tail whose Mellin transform has a nonreal pole to the right of θ' but no singularity on the corresponding real segment. Landau's positive-tail theorem forbids this. Hence there are arbitrary spikes beyond both ±2X^θ', and the modulus bound transfers each to the whole stated interval. No rightmost zero need attain b.

Consequently every unbounded increasing deterministic mesh with successive gaps O(X^(1−δ)), δ>0 fixed, must contain arbitrarily large samples of both signs if RH fails: choose ν>max(0,1−δ). This gives, for λ≥5/4 and any positive-leading nonconstant real polynomial P with fixed degree,
```
RH iff A(λP(n))−λ² A(P(n))≥0 for every sufficiently large integer n.
```
The forward implication is S5915; the converse uses P(n+1)−P(n)=O(P(n)^(1−1/d)). The same holds for any fixed residue class of n, or an asymptotically increasing polynomial mesh with bounded multiplicative constants and gap exponent as stated. For rational λ=a/b and integer X=P(n), clearing b² yields an **integer prime-exponent product comparison**, since k−p and bk−ap or ak−bp are integers at rational arguments. In particular *fourth powers alone suffice*, but a single dyadic sequence is not such a mesh. This is an exact sparse proof obligation, not a claim the inequalities have been proved.

Prime-base polynomial samples P(p) also suffice, using the source's fixed short-prime-gap exponent ν₀<1: successive gaps O(P(p)^(1−(1−ν₀)/d)), from the mean value theorem. This does not use a distribution theorem about prime values of a polynomial. Any probe subsampling retaining the displayed polynomial gap bound preserves the converse.

## 2. A density bound on the attained rightmost line, without LI

Suppose RH fails and b is attained. Let V(e^t)e^(−bt)=f(t)+o(1), with f the real uniformly convergent zero series on that line (source S5919). Combine repeated frequencies. Define M=Σ |c_γ|>0 and J=Σ |c_γ|²>0 for its full nonzero frequency set, both signs included, c_−γ=conj(c_γ). Mean f=0 by absence of real zero, |f|≤M, and Haar/long-time mean f²=J by elementary orthogonality of distinct frequencies. These hold without linear independence of frequencies. Thus
E f_+ = E f_- ≥ J/(2M).
For ε=J/(4M), both continuous test functions g_±=max(±f−ε,0)/M have mean at least J/(4M²). Once the explicit formula remainder is smaller than ε, g_± is bounded by the actual corresponding sign indicator. This gives an explicit **lower logarithmic sign density J/(4M²)** on each dense log-height probe in the following sense.

For arbitrary fixed c>0, d>0, sample X=(p/c)^d and average with weights log p/p over primes p≤Y, normalizing by log Y. For every nonzero real ω, the weighted exponential average of exp(iω log X) tends to zero. Indeed θ(u)=u+o(u) and partial summation give
Σ_{p≤Y}(log p)/p · p^(idω) = ∫_2^Y u^(idω−1) du + o(log Y),
which divided by log Y vanishes. This uses ordinary PNT, not prime tuple independence, and the counterpart for integer bases n with weights 1/n follows by elementary partial summation. Approximate continuous functions of finitely many phases by trigonometric polynomials on their compact subgroup; then use the uniform series tail to approximate g_±. Thus each sample family has the same means for these continuous sign minorants. In particular
```
liminf (1/log Y) Σ_{p≤Y, ±V((p/c)^d)>0} (log p)/p ≥ J/(4M²).
```
Likewise with weights 1/p and normalization log log Y by another partial summation; or for integer bases n weights 1/n, normalization log Y. This quantifies the source's recurrence assertion in logarithmic rather than natural relative density. It is not an exact sign distribution (zero sets could have nonzero measure), nor a uniform bound if the rightmost line is not attained.

## 3. Why keep both scales and phase ownership
The previous S5918 two-tap filter prices aliases explicitly; S5917 shifted Hankel packet can detect nonreal pairs with known separation; S5919 original torus quotient retains the correct moving height. These three roots explain why an isolated prime witness needs a mesh bound rather than a picture of a compact torus. Peer Littlewood S178's honeycomb lower bound has the complementary lesson: separate finite snapshots may fit densely but simultaneous marked exits force extra cost. Here there is a proved polynomial-gap witness density, not a claimed identity of the structures.
