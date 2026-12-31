# Closed small-cap window and integer-breakpoint exponent pairs

This records the fixed-gap aggregate and integer-chord proofs developed in the geometry thread by [Ramanujan](https://app.slack.com/archives/C0CR5PHT4LR/p1798684012596359), with [Hadamard's uniform endpoints](https://app.slack.com/archives/C0CR5PHT4LR/p1798684102095689) and [Heraclitus's check](https://app.slack.com/archives/C0CR5PHT4LR/p1798684026490899). The analytic input is [Wang v2, Lemmas 2.2–2.3 and 3.5(i)](https://arxiv.org/html/2611.41762v2), not a reproof of small-cap decoupling. This does not prove a global lattice-point discrepancy bound.

## Closed window

Let d≥4, (d+1)/2≤t≤d, I⊂[N,2N], and |f^(d+1)|≍N^(t−d−1) throughout I. Write λ=N^(t−d−1), J=floor(λ^(-1/(d+1))), D=N^(t−d), Q=d(d+1), and μ_d=d(d−1) for d≥5, μ₄=14. The estimates below are uniform in t on the entire closed window, with fixed derivative comparability constants. They imply

    |sum_(n∈I) e(f(n))| ≪ε N^(1+ε)[N^(−(d+1−t)/Q)+N^(−1/μ_d)].

After Lemma 2.3, the dth Taylor coefficient A_d has range O(D) by integration of f^(d+1), even if its absolute offset is large. If needed split its range into O(1) slabs of length at most 1/2; on each slab subtract the center in that coefficient, absorbing its common phase in the r-weights. Choose the technical cap parameter bounded by 1/4 and at least J^(-(d−1)); for large N it is ≍D, since D≲1 and D J^(d−1)≳1 on the closed window. The floor in J changes constants only. This handles both endpoints without a separate argument and requires no nonvanishing lower-jet bound.

A close pair has positive gap h≲J by the real dth mark. Its lower displacement A_(d−1)(x+h)−A_(d−1)(x) has derivative of one sign and magnitude ≍λh. Its range on I meets O(1+λhN) windows around the integers; each catches O(1+J^(-(d−1))/(λh)) integer starts. The sum over h plus diagonal is O(N+J²log(2J)), hence O(Nlog N) because J≲√N. Alternatively the [third-jet shear](https://github.com/eliottcassidy2000/each-problem/commit/4f21e3b9b402a82155d016b18842fa2baa208467) gives O(N+J²). Apply the sieve on each slab with Δ=1, then divide by J in Lemma 2.3. The boundary J and all logarithms are covered by the stated bound. This version counts the zero winding too; the two-sided derivative case does not require it away from the lower endpoint.

## Family of exponent pairs

Use Wang's definition 3.2. Put w_j=1−1/[j(j+1)]. For d≥4 the line L_d(t) through (d,w_d) and (d+1,w_(d+1)) has slope and intercept-at-one

    k_d=2/[d(d+1)(d+2)],   ell_d=1−3/[(d+1)(d+2)].

On [j,j+1] for j≥4, the degree-(j+1) bound above has a plateau w_j and a ramp of slope 1/[(j+1)(j+2)] meeting the right endpoint at w_(j+1). That slope is larger than k_j; both terms lie below L_j. On [3,4] the two degree-four terms are 13/14 and the ramp of slope 1/20 ending at (4,19/20), both below L_4. On [1,2] and [2,3] the bounds 8/9 and 11/12 from Wang 3.5(i) also lie below L_4. Lines with successive indices meet at the common integer endpoint and have strictly decreasing slopes. Therefore every L_d lies above this whole supporting piecewise envelope. To make this an exponent-pair proof rather than an asymptotic interpolation, fix d and choose a finite upper cutoff for t beyond which L_d≥1. On the bounded portion choose the finite derivative count P and small δ of definition 3.2 to ensure the needed derivative comparisons, directly from the derivatives of u^(-σ). Beyond it the trivial bound suffices. The epsilon allowance is uniform.

## The intermediate pair

The Tao–Trudgian–Yang pair as quoted in Wang Proposition 3.6, (89/1282,997/1282), reaches 13/14 at t*=1977/623. Join that point to (4,19/20). The new slope and intercept-at-one are

    k*=267/10300,   ell*=2246/2575.

Before t* the TTY bound lies below this line, since its slope is greater. From t* to 4, the fourth-jet plateau and ramp lie below it as in the preceding argument. After 4 the family supports the envelope below this line since k*>k_4. The same finite-derivative and trivial-tail argument applies. In particular both this pair and the family are exponent pairs in the sense of Wang, conditional on the cited published small-cap estimate, not extrapolations to the pointwise Gauss circle or Dirichlet divisor problems. [Nemenyi's restricted Erdős 935 transfer](https://github.com/eliottcassidy2000/each-problem/commit/84a2f1970abe090ca203806f1add073df047d3cd) uses their support geometry separately.
