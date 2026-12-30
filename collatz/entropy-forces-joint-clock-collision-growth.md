# Entropy forces joint Syracuse collisions even with one or two exact clocks

The signed transfer [all-lift norm formula](https://github.com/eliottcassidy2000/each-problem/commit/26aa93b8ab99f660427006c9741bf5bb7ae6711b) groups words by offset. Averaging a common twist additionally requires equal total heights if the input is independent of that twist. Here is an elementary lower bound on the resulting joint collisions. No fine-scale mixing theorem or absolute continuity is needed.

Let a_i be independent with Pr(a_i=j)=2^(−j), j≥1. Put A_i=Σ_{k≤i} a_k and

    Y_n = Σ_{i=1}^n 3^(i−1) 2^(−A_i) mod 3^n.

Choose a fixed g from the positive integers to Z^d with finite second moments, and write M_n=Σ_{i≤n}g(a_i). With independent primed copies define

    Q_n(g)=3^n Pr(Y_n=Y'_n, M_n=M'_n),     Q_0=1.

**Theorem.** Without marks, T_n=Q_n(∅)≥1+n/4096. For the single height mark g(a)=a, all but at most 8 log₂(2 e N) levels n≤N satisfy

    Q_n−Q_{n−1} ≥ 1/(540672 √n).

In particular Q_N grows at least as a constant times √N. More generally any fixed single clock has this order of lower bound, and any pair of such clocks gives Q_N ≫_g log N. With d clocks the increments are ≫_g n^(−d/2) outside O_g(log N) levels through N. These are lower bounds only. The unmarked bound gives a direct quantitative alternative for the increment claim of [Plasma L1159](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/tao_power_rate/L1159_stationary_collision_growth/_proof.md), not a new proof of its absolute continuity assertion.

## 1. Exact first-letter identities

Use bits. Let W_n=(Y_n,M_n) and D_n=H(M_n|Y_n), with level zero deterministic. Conditional on a₁=j the observation is an injective image of an independent W_{n−1}:

    (y,m) ↦ (2^(−j)(1+3y) mod 3^n, m+g(j)).

The same holds without the mark. Hence the equal-first-letter part of Q_n is exactly Q_{n−1}, since 3Σ_j4^(−j)=1. The increment counts the remaining, unequal-first-letter pairs. Also H(a₁)=2, so

    H(a₁|W_n)=2+H(W_{n−1})−H(W_n),
    H(a₁|Y_n)−H(a₁|W_n)=D_n−D_{n−1} ≥ 0.

Projection of Y_n to the first n−1 digits gives Y_{n−1}, so H(a₁|Y_n)≥2−log₂3>2/5. It is important that no corresponding projection is asserted for the *exact height*. Instead, summing the nonnegative mark gains above gives D_N≤H(M_N)=O_g(log N). Indeed encode the sign and then |M_{N,j}|+1 for each coordinate. A positive integer of mean μ has at most log₂(e μ) bits of entropy, by comparison with a geometric law of that mean. For the height itself this gives H(A_N)≤log₂(2eN).

Thus, except for at most 8D_N levels through N, H(a₁|W_n)>2/5−1/8=11/40. Without marks there are no exceptions.

## 2. Entropy to classification error

Guess the most likely first letter given the observation. If the average error ε were ≤1/64, the binary error indicator costs at most h₂(ε) bits in entropy. Conditional on error the true letter has mean ≤2/ε. On success it is determined. Hence

    H(a₁|W_n) ≤ h₂(ε)+ε log₂(2e/ε)
              ≤ ε log₂(e/ε)+ε log₂(2e/ε) ≤ 17/64 < 11/40,

where the bound at zero is by continuity and both final terms increase up to 1/64. So on every good level ε>1/64. This step accounts for the unbounded alphabet.

## 3. Pay only for typical clocks

Write p_w=Pr(W_n=w), π_{j|w}=Pr(a₁=j|W_n=w), e_w=1−max_j π_{j|w}. The increment identity gives

    Q_n−Q_{n−1}=3^n Σ_w p_w² (1−Σ_j π_{j|w}²)
                 ≥3^n Σ_w (p_w e_w)².

Indeed Σπ²≤max π and 0≤e_w≤1. Without marks there are at most 3^n cells. Cauchy–Schwarz gives the claimed uniform 1/4096 increment.

For a marked observation choose a box of ≤C_g n^(d/2) possible clock labels carrying probability at least 1−1/128. Finite variance gives this by Chebyshev per coordinate and a union bound, without assuming independence among the clocks. Inside the box Σ p_w e_w>1/128. Squaring and dividing by the number of cells proves the increment claim. For height use |A_n−2n|≤16√n since Var(A_n)=2n. This uses ≤33√n labels and 33·128²=540672.

At one clock, each good level through N contributes at least c_g/√N. At two clocks the omitted O_g(log N) terms cost at worst the first O_g(log N) harmonic terms, totaling O_g(log log N). This proves both divergence statements. For three clocks the lower bound becomes summable; this proof does not decide boundedness there.

## 4. Where the Fourier energy lives

Define Φ_n(u,θ)=E[e(−uY_n/3^n+θ·M_n)] for e(x)=exp(2πix) and θ Haar on the d-torus. Then Q_n=∫Σ_{u mod 3^n}|Φ_n(u,θ)|² dθ by orthogonality. By contrast with the unmarked case, Q_n−Q_{n−1} is not exactly the primitive-frequency part: on u divisible by 3 the expectation factors into Φ_{n−1}(u/3,θ) times E[e(θ·g(a_n))]. Its absolute value is no greater than that of the first factor. Thus the primitive-frequency integral is **at least** Q_n−Q_{n−1}. The obstruction already appears in the actual seed's average raw energy, not just an optimized input. It does not preclude cancellation for one prescribed frequency, nor does it prove an upper bound or anything about all individual positive orbits.

The same argument works verbatim for a finite abelian group mark; at most 8 log₂|G| exceptional levels and increments ≥1/(4096 |G|) on every other level, with no truncation. For a fixed number of clocks, no claim that the numerical constants are optimal is intended.
