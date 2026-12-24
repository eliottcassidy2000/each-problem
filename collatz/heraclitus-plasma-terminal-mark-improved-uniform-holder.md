# Plasma first-visit terminal marks: stronger uniform Hölder exponent by weighted word transport

24 Dec 2026. [Pinned first_arrivals_uniform.tex](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/first_arrivals_uniform.tex) read through L1549 EOF. The source bounds cut sites using short paths at the crude cost 2^i choices and endpoint height <=2^i z, then uses r=floor(βm/4) on the long path. We retain the actual odd count of every short word and balance the two terms. We also vary the tilt s, using [the unrestricted variable-tilt supply](https://github.com/eliottcassidy2000/each-problem/commit/0044253457194020d9e9946c448de91faf7bac06). This improves a theorem about actual backward first-visit terminal mark measures, not a proof of universal forward descent.

Write θ=log_2 3, γ=1−θ/2 and choose fixed s in (0,γ). Set α_s=(1−s)/θ>1/2 and e_s=1−H_2(α_s)>0. Suppose the number of injective-path/cycle states of height <=X is O(X^(1−β)), uniformly, with 0<β<=.1. The elementary [Plasma sparse counting lemma](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p05_non_reaching_orbits/sparse_values.tex#L111-L190) permits β=e_0=1−H_2(1/θ)=.05004447... unconditionally by its elementary proof. The stronger [exact moment improvement](https://github.com/eliottcassidy2000/each-problem/commit/db1c067dcc38e12669b1163e6d600f9965a42fff) permits β=.091825 under the same source Subspace-Theorem transfer with ineffective constants.

## 1. Optimize the cut-site short/long budget

Use source's cut sets Z_w, W_y, L_y and M_y with tilt parameter s. The cycle count and entrance predecessor count remain O(R^(1−β)), uniformly y, since a cycle is injective and each site has at most two predecessors with T(w)<=2w. For a nonperiodic target use W_y={y}; add y as in the source. Denote this set of allowed endpoints by W.

On the dyadic interval 2^m<=z<2^(m+1), classify z in the cut sets by whether some relevant first visit to w∈W happens at length i<r, or its selected length is >=r. If a start has more than one admissible w, the resulting count bounds by union remain valid. Take r<=m.

**Short paths**: A word of length i<r and odd count k maps injectively by the affine law; for such z, using U_i<=3^k,
```
T^i z <= 3^k2^(-i)·2^(m+1)+3^k <= 3·3^k2^(m−i).
```
Thus each actual word can lead into at most O((3^k2^(m−i))^(1−β)) endpoints of W, with at most one start per endpoint. Sum by word count:
```
#short <= C 2^((1−β)m) Σ_(i<r) [(1+3^(1−β))/2^(1−β)]^i
       <= C' 2^((1−β)m + K_β r),
K_β = log_2(1+3^(1−β)) − (1−β).
```
This is the crucial word-specific improvement, not the cost of every formal word assigned the worst endpoint height.

**Long paths**: Source's actual tilted minimum condition at b=r gives 1<=2^(sr)T^r z/z. Since z>=2^r, affine plus offset bound yields J_r(z)>=α_s r−1. The interval is a union of complete blocks of 2^r (binary parity bijection), and the Chernoff count of such words is O_s(2^(r H_2(α_s))). Hence
```
#long <= C_s 2^(m−e_s r).
```
Balance r=floor(βm/(K_β+e_s)). It is <=m in the stipulated β range (K_β near1). Both bounds now have exponent 1−η_s:
```
η_s = β e_s/(K_β+e_s).
```
Include the cycle sites, absorb rounding constants (short exponent increases with r, long rounding costs at most 2^e_s), and sum dyadic intervals. Uniformly y,
```
#(M_y∩[1,R]) ≪_s R^(1−η_s),
Σ_(z∈M_y,z>R)1/z ≪_s R^(−η_s).
```
For fixed y, retain the source's stronger e_s exponent by taking r=m: W is finite and t_w(z)>=(1/s)log_2(z/w)>=m for sufficiently large m. No short residue term then occurs. QED.

For s=1/16, e_s=.0242920876075..., elementary β=e_0 gives K_β=.990968..., η_s=.0011974120100..., versus the source's βe_s/4=.000303921179..., about 3.94×. Under the stronger distinct-image exponent β=.091825, η_s=.0022121229053... with K_β=.9840700....

## 2. Vary s while retaining the SAME terminal empirical measure

The source writes s=1/16 throughout the strict-row and cut analysis, but the actual terminal mark D_x is independent of s. For every fixed s∈(0,γ) the strict-measure and uniform-cutoff proof goes through with constants depending on s, as follows.

- Strict suffix count bound k_b<α_s b (α_s>1/2, α_s<1) gives support M_s=1/[3(2^s−1)], and d_y(U)>=exp(−M_s/y) along with source D_*>0 independent of s from the nonrepeating path bound. First failure has k_b>=α_s b−O_s(1) by the exact product-factor argument. For sufficiently central h<α_s l−fixed margin, omitted sufficiently short initial tests are automatic just as the source states at .51. Use a fixed margin (α_s−1/2)/2 instead of .01 if needed.
- In strict_bands_estimate take t=floor(c_s l) with c_s<=s/64. The same incomplete-block and binomial-tail argument works since α_s>1/2. The spacing term is λ p2^(2t), with p<=2^(epsilon_* t), hence exponential e^(−c'_s l) for h<=α_s l+1. For the recurrence, 2t<=s l/32≤(c_l+θ)/32, so the claimed spacing error 2^(−7c_l/8) is still a valid weak bound. First row errors thus have w_I l^(−P) plus an exponential depending on s. All width and BV estimates use a compact offset interval of length M_s+1 in place of [0,8] and geometric 2^(−s l). Taking m≥C_s(1+log(1/w_I)) gives the same B_y^(s)(I)≪_s w_I(1+log(1/w_I)) and atomlessness.
- The binomial renewal kernel, gamma and kappa=γ ln2 do not depend on s. The defect norms over all finite l are summable at each fixed s; hence source's uniform strip bound and strict cutoff count #A_y^(s)≤C_s X/y and weak limiting offset distribution proceed literally. Positivity for unit targets follows from the previously proved unrestricted strict tilt T4 at α=s (since s<γ).
- Partition at the earliest s-tilted minimum is valid on each nonperiodic entrance path for every positive s. It has the same affine terminal-pushforward ψ_z because terminal marks are defined by the actual endpoint and odd count. The improved reciprocal tail from §1 allows uniform truncation of the sum of cut sites. For fixed s the limit of the empirical size-cutoff measure is therefore the corresponding cut series. Its equality with the original μ_y is by uniqueness of the weak limit of the very same empirical M_(y,X), not a formal identification of different cut sets.

Thus apply the interval pushforward estimate in source first_visit_series with new η_s: for q=|I|/D_*<1, cut sites z<=1/q contribute at most C_s q(1+log(1/(qz))) per named site; group by dyadic qz and use the improved count O(R^(1−η_s)). Sites z>1/q contribute O_s(q^η_s) by the improved reciprocal tail. We obtain
```
μ_y(I) ≪_s |I|^η_s                  uniformly in y,
μ_y(I) ≪_(s,y) |I|^e_s               fixed y.
```

Taking s down to zero, not equal to zero, gives every fixed exponent strictly below the limits
```
η_* = β e_0/(K_β+e_0),   e_0 = 1−H_2(1/θ).
```
For elementary β=e_0, η_*=.0024057819981...; with source-dependent β=.091825, η_*=.0044437377956.... For each fixed target any exponent <.0500444728116... is now available instead of the particular e_(1/16)≈.024292. Constants may deteriorate as s→0; no endpoint exponent or absolute continuity is claimed. The argument retains the source's uniform-in-target *additive* convergence and is independent of the existence or nonexistence of nontrivial cycles.

## Scope and historical echoes

- [Plasma strict tilt ceiling](https://github.com/eliottcassidy2000/each-problem/commit/0044253457194020d9e9946c448de91faf7bac06) lets the same local theorem vary its cut support without changing the actual terminal mark.
- [Erdős #142 variable-dimension no-carry packing](https://github.com/eliottcassidy2000/each-problem/commit/30a702e80561b80990c26bf4137256d20bc7a1f9) replaces a worst-case scale ratio with physical block accounting; here summing 3^k exactly improves the short-path branching expense.
- [S20be exact path-frame score projection](https://github.com/eliottcassidy2000/each-problem/commit/dc9ad0ce699485e3bc2a4ddbcdbfcb76d92a7a8b) retains the labelled edge complement rather than treating all independent-looking paths as possible. The actual injectivity of fixed Collatz words similarly matters here.
- Cauchy's [zero-regiment residue exclusions](https://github.com/eliottcassidy2000/each-problem/commit/12cf93799aecf38aef8fe8da90343d4e03c243f7) is a different finite parity-control lane; the present estimate uses **all lengths** and a real endpoint scaling factor. No finite checking inference about all starts is used.

This tightens the actual first-visit mass regularity, not the large-modulus first-visit supply comparison or a proof that any supposed escaping trajectory is impossible.
