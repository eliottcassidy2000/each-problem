# Critical physical excess diverges in density, uniformly over windows of lengths

Use shortcut Collatz words and affine charge S from the [physical endpoint theorem](https://github.com/eliottcassidy2000/each-problem/commit/70571123736e02ad91daef61ad6628f8f760fb18). Fix a positive integer b. At bit length L put Y=b·2^L. For positive starts n<Y of charge S>1, minimize

    F(L)=min Y^(1−p) (Y S/n − 1),     p=ln 2 / ln 3.

The empty minimum is infinity. Write h=h₂(p)=0.949955527... in bits. Then on **any interval of M consecutive positive lengths**, for M≥3 and W≥1, the number with F(L)≤W is

    O_b( W^(1/(1−p)) M^h / (log M)^(3/2) ).                    (1)

One can count qualifying (L,n) pairs with this same bound provided W≤M and lengths L≥C_b log M. In particular, bounded scaled excess occurs on a set of upper Banach density zero. In natural density the minimum divided by

    L^((1−p)(1−h)) (log L)^r

tends to infinity for any fixed r<3(1−p)/2. The power is 0.0184699259... and the log endpoint is 0.5536053696.... This does not exclude infinitely many exceptional lengths, prove a better exponential threshold or imply convergence of any orbit.

## First-excess coordinates

Write a for the number of initial odds. All ones have charge below one. Thus a<L and n=Y−1−2^a d with d a positive odd integer, since v₂(n+1)=a. Let w be the remaining word of length L−a. It starts even and

    S−1=(2/3)^a β,     β=S(w)−1≥1/9.

Indeed after that even the residual charge must exceed 1/2. Two immediate ones cost 5/9 and any single one delayed at least once costs ≥2/3. Set x=3^a/Y, D=W^(1/(1−p)). The two nonnegative charges obey

    d x^p + β x^(p−1) ≤ W

by S≤(1+WY^(p−1))n/Y. Hence

    (9W)^(−1/(1−p)) ≤ x ≤ (W/d)^(1/p),
    d ≤ C D,       S(w) ≤ B_d := 1+(D/d)^((1−p)/p).

For fixed a,d the possible L lie in an interval of length O(1+log(CD/d)), enlarging C as needed. For fixed d and L in an M-window, the possible a lie in one interval of length O_b(M+log W), regardless of where the window starts.

## Reading a short prefix in the exponent a

It suffices for (1) to handle W≤M, the other case being trivial for length counts. Discard the O_b(log M) initial lengths L<C_b log M for that count. For the others L−a≥r₀=floor(log₂ M) by the upper bound on x, taking C_b sufficiently large. The residual starting integer is exactly

    T^a(n)=3^a (b·2^(L−a)−d)−1 ≡ −d·3^a−1 (mod 2^r₀).

For fixed d the residues as a varies have period 2^(r₀−2) and are distinct within that period (r₀≥3). Indeed squaring gives v₂(3^(2^j)−1)=j+2 for j≥1, and raising to odd powers preserves the valuation. The permitted a interval therefore repeats any residue only O_b(1) times. The r₀-bit parity bijection now bounds admissible a by O_b(N_r₀(B_d)), the symbolic charge count. Small M can be absorbed into constants. Crucially it is the **exponent** that supplies a nearly full dyadic clock here, not a random hypothesis on starts.

## Summing the nonuniform budgets

For B≥1, θ=ln(p/(1−p))/ln3, the centered killed-walk estimate in the linked proof gives uniformly

    N_r(B) ≤ C (1+ln B) B^θ · 2^(hr) / (1+r)^(3/2).

In that proof the barrier is u=ln(3B). The starting factor is 1+u, and summing the endpoint tilt exp(θ(u−v)) against 1+v costs O(exp(θu)). Summing over the last odd date keeps the stated order. This makes all B-dependence explicit.

Combine the bounds, allowing the above multiplicity of L for each a. With t=θ(1−p)/p=0.2855068...<1 the extra cost sums to

    Σ_{d≤CD} (1+ln(CD/d))² (CD/d)^t = O(D),

by integrability or dyadic subdivision. This proves (1), including the pair-count assertion since (L,a,d) specifies n. The discarded O_b(log M) length cost is smaller than the bound. Substitute W equal to any fixed multiple of the stated scale on dyadic length blocks to obtain the density conclusion.

The argument also gives a short-window version at the same rate with M replacing the absolute length. It makes no pointwise extrapolation from sparse exceptions.
