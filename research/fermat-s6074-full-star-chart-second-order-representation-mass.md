# S6074 — exact two-term representation mass of the six-core unit seam

Source: [gap star ports](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_gap_star_ports_20261122/README.md), equation (2). Its physical unit edge has positive independent addresses a,b with a+b odd and lower count
L(a,b)=1280ab+353a+287b+29(f(a)+f(b))+140,
where f is the binary recurrence. Both orientations are literal strong tournaments. The source brackets every large target at cube-root distance and proves the selected grids sparse. Here count **all address pairs with multiplicity**, rather than grid points or distinct heights.

Let R(X)=#{(a,b)≥1 : a+b odd, L(a,b)≤X}. Then
**R(X)=X/2560 · (log(X/1280)+2γ−1) − C X + O(√X log X)**,
with explicit positive constant
```
C = (1/2) Σ_(j≥1) Σ_(α=353,287) [1/(1280j) − I_α(j)],
I_α(j) = (2/29) log(1+14.5/(1280j+α+14.5[j odd])).
```
The series converges absolutely (summands O(j^-2)); its numerical value is approximately 0.00028561. Thus the extra linear and digital terms cost a nonzero linear density of representations, even though they preserve the main X log X law. This is not a count of distinct H values.

## Fixed-shore count with uniform error

For b=j fixed, the other address a must have parity 1−j mod2. Write a=Bw+r with B a power of two, 0≤r<B, r of the required parity. The source split identity gives f(a)=f(w)+(B−1−rev(r))w+f(r)+[r<B/2][w odd]. Put d=B−1−rev(r), κ=1280j+353. Since 0≤f(w)≤w, the inequality for L(a,j) is bounded above and below by linear inequalities in w with slopes κB+29d and κB+29d+29, and intercepts differing only by O(1) (the parity term). The common intercept is κr+29f(r)+287j+29f(j)+140=O(κB+j). Consequently the number of nonnegative w satisfying the true inequality differs from X/(κB+29d) by
O(1 + X/(B² κ²) + j/(Bκ)),
uniformly in r, j, B, X (excluding a=0 also costs at most one). This count does not assume monotonicity of f(w).

As r traverses its parity class, d/B ranges over exactly one half of the B-grid: [1/2,1) when a is even, [0,1/2) when a is odd. Averaging reciprocals over this grid differs from the uniform half-interval integral by O(1/(Bκ²)) using the derivative bound. Summing the w estimates yields
#{a:L(a,j)≤X,a+j odd}=X I_353(j)/2+O(B+X/(Bκ²)+1).
Take B comparable to √X/j (for j≤√(X/1280), this is at least two), making the error O(√X/j+1). Exchange the axes to get I_287 and the same bound. The integral explicitly gives I_α(j) displayed above. In particular the limiting digital ratio conditional on parity is different on the two shores; replacing it by one unconditional mean would get the constant wrong.

## Hyperbola decomposition

Every pair counted by either L or 1280ab lies on at least one shore a or b≤s=floor√(X/1280). The pure product count P(X) is twice the count of odd a and unrestricted positive b' with ab'≤Y=X/2560. If D(Y)=Σ_(n≤Y) floor(Y/n), this is 2[D(Y)−D(Y/2)], exactly. Elementary Dirichlet hyperbola counting gives D(Y)=Y logY+(2γ−1)Y+O(√Y), hence P(X)=X/2560(log(X/1280)+2γ−1)+O(√X).

Count P−R on each small shore. At fixed j the pure product count has X/(2560j)+O(1), while the actual count has the preceding integral. The total discrepancy on both shores is C X+O(√X log X), since the individual errors sum harmonically and extending the convergent constant series past s costs O(X/s). The overlap correction where both addresses≤s is O(1): if L>X but 1280ab≤X there, the additional terms are O(s), forcing s−a and s−b each O(1) by the product deficit. This proves the stated second-order asymptotic.

## Numerical controls and limits

Exact enumeration of every parity-compatible pair with product≤X/1280, using the recurrence for f, gives:

| X | R(X) | P(X) |
|---:|---:|---:|
|1,000,000|2,379|2,664|
|10,000,000|32,761|35,628|
|100,000,000|417,566|446,132|
|1,000,000,000|5,074,980|5,360,612|

The first 100,000 summands of C give 0.0002856078806, and the positive omitted tail is bounded by (353+287+58)/(2·1280²·100000)<2.14·10^-9. The residual using that truncated C is approximately 9.05 representations at X=10^9; no stronger error estimate inferred from these small controls.

The exact physical edges ensure all counted representations exist, but repeated scalar H values can have large fibers. Neither the leading log surplus nor the second-order law guarantees positive density of distinct H.

Three archive roots: complementary-carry cube-root grids, the star product signed parity split, and one-arm inverse shared divisor. Littlewood's S231 fixed-core representation mass similarly has an X log X law; the precise next term here retains parity-conditioned reversed suffix information instead of using only the product. Weil's moment-blindness result is a complementary warning: a common mean does not preserve the distribution needed at the boundary. No full Chan–Pak proof.
