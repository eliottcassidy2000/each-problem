# Fertile returns: the physical clock reads the stationary density, and the certificate gap has no depth divisor

Use the [return maps and stationary densities](https://github.com/eliottcassidy2000/each-problem/commit/857603640f9b1cc6e17bf643e15cf2fddc1814bc), the [physical stopping comparison](https://github.com/eliottcassidy2000/each-problem/commit/5f1d3fae8f7b006426fd5e82dc6bb9580764f4a5) and the [detail argument](https://github.com/eliottcassidy2000/each-problem/commit/ff66664b82d83a8a738233897e39cf5d6eb3adc5). Two conclusions below are independent. Neither proves bounded density or forward Collatz convergence.

## 1. A binomial clock for the physical profile

At a fertile even y=9u−2 let N_n(u) count active length-n words in pairs D=EE, R=OE. In the coordinate u the prefix code is D³, RD^l with l=u mod 3 in {0,1,2}. The endpoints are e(u)=64u−14 and A(u)=[2·4^l u−2(4^l−1)/3]/3. After the first symbol each unfinished return is forced until fertile again. Thus N_n counts stopped leaves, with N_n=1 at n≤0 and

    N_n(u) = N_{n−3}(e(u)) + N_{n−1−l}(A(u))    (n≥1).

The recurrence defines cylinder functions on ℤ₃, and all finite input cells have positive even physical representatives u. Put t=3/4, X_n=t^n N_n, a=t³, b_l=t^(1+l), and let Π_j be averaging on j trits with normalized Haar. Set f₀=1 and f_j=a f_j∘e + b_l f_{j−1}∘A for j≥1. Each f_j has integral 1.

**Theorem.** For n,j≥0,

    ‖Π_j X_n − (48/37)f_j‖₁ ≤ 4 Pr[Bin(n,1/4)≤j].

In particular the averaged error is exponentially small through j≤(1/4−δ)n for each fixed δ>0. This is a cylinder average, not a value at a chosen physical integer.

*Proof.* The mean M_n obeys the recurrence with lags 1,2,3 and coefficients 1/4,3/16,9/16, because each A branch sends conditional Haar to Haar. From M₀=1, M₁=3/2, M₂=21/16, substitution gives exactly

    M_n = 48/37 + (t^n/37) c_{n mod 3},    c=(-11,10,1).

For j≥1 the projection commutes with e and loses one trit under A. Subtract stationarity from the projected recursion and take absolute integrals. The resulting error is at most a times the error at (n−3,j), plus Σ_l (b_l/3) times the errors at (n−1−l,j−1). The coefficients sum to one. Thus use independent draws with probability a of a three-tick wait and b_l/3 of an advance costing 1+l ticks. Stop when j trits have been consumed or time runs out. These are weights bounding the integral, not random choices prescribed on a physical tree.

The time to one advance is exactly geometric with success probability 1/4: k waits followed by branch l have probability t^(3k+1+l)/3, and each positive duration has a unique such representation. If S_j is the time to j advances in the unrestricted draw sequence, the event S_j>n costs at most (t^(−2)+48/37) Pr[Bin(n,1/4)<j] since the terminal overshoot is at most two. Otherwise the residual error is at most (11/37)t^(n−S_j) by the mean formula. Its expectation on S_j≤n is bounded by (11/37) Pr[Bin(n,1/4)=j]: append failures through time n after the j-th success, with S₀=0. This proves the estimate.

**Converse to the physical comparison.** Uniform two-sided constants c,C for the actual active counts, c≤X_n(u)≤C for every fertile physical root and n, exist iff sup_j max f_j/min f_j is finite. Indeed physical bounds extend to all trit cells by density. Pass to the limit at each fixed j in the theorem to get c≤(48/37)f_j≤C. Conversely, if the ratios are ≤R, iterate the finite stationarity equation from precision n to the stopped boundary, charging one trit only at RD^l. Every density in the identity lies between min f_n and max f_n by projection, and each leaf has weight t^d with n≤d≤n+2. Thus 1/R≤X_n≤R/t². No statement about a lone root is substituted for uniformity over roots.

## 2. A two-sided obstruction without a factor 1/K

Let L v=a v∘e+b_l v∘A. Suppose a positive K-trit weight v verifies either a worst-lift upper certificate at λ≥4/3 or a minimum-lift lower certificate at 0<λ≤4/3. Equivalently, replace t by 1/λ in L and require the result ≤v or ≥v respectively, for every lift. Then with r=37/91,

    |λ−4/3| ≥ (33/2912) r^K / (1−r^(K+1)).

Normalize ∫v=1. Let ε=1−min(3λ/4,4/(3λ))³. Since costs are at most 3, one of v≥(1−ε)Lv or Lv≥(1−ε)v holds. Both sides before the scalar have mean one. Hence h=v−Lv has ‖h‖₁≤2ε. On each ternary parent, subtracting the mean from a child vector has ℓ¹ operator norm 4/3, so every detail h_j=(Π_j−Π_{j−1})h costs ≤8ε/3.

Write D_j=‖(Π_j−Π_{j−1})v‖₁. At the first level the forcing a+b_l−1 has values (11,−1,−10)/64, hence norm 11/96. At later levels Bz=b_l z∘A has norm exactly (37/64)‖z‖₁. Subtracting adjacent projected equations therefore gives

    (1+a)D₁ ≥ 11/96 − 8ε/3,
    (1+a)D_{j+1} ≥ (37/64)D_j − 8ε/3  (j≥1).

Propagate this inequality on the *certificate itself*, not the stationary profile. Since D_{K+1}=0, we obtain (11/96) r^K ≤ (8ε/3) Σ_{j=0}^K r^j. Use ε≤(9/4)|λ−4/3|. This proves the stated bound for both sides, including constant certificates. The geometric error sum avoids the earlier loss growing linearly in the trit depth.
