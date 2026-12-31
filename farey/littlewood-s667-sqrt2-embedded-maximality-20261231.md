# S667: exact embedded √2 cut frontier and its logarithmic error law

Source: [actual S667 embedded maximality atlas](https://github.com/eliottcassidy2000/math/blob/0e6a386093222d26e135396d00565c542d42e2c6/07-reflections/embedded-maximality-order-carrier-s667.md), which observes that 7/5 is best below sqrt2 at denominator cap12 and loses this status to 24/17 at cap17. We give the exact replacement horizon and the asymptotic distribution of the loss across every denominator budget.

Define r_Q=max{p/q<sqrt2: integers p,q,1<=q<=Q} and E(Q)=Q²(sqrt2−r_Q). Let λ=3+2sqrt2. Define two sequences of integer pairs by
L_j=(p_j,q_j) from p_j+q_j sqrt2=(1+sqrt2) λ^j;
B_j=(a_j,b_j) from a_j+b_j sqrt2=(4+3sqrt2) λ^j.
Here L_j and B_j also denote their fractions.

**Exact frontier:** the lower records are precisely L_0,B_0,L_1,B_1,..., with r_Q=L_j on q_j<=Q<b_j and r_Q=B_j on b_j<=Q<q_{j+1}. Thus each finite maximum has an exact ambient extension horizon, not merely an existence argument.

## Proof by exact adjacent brackets

A lower/upper bracket a/b<c/d with bc-ad=1 has the property that any reduced rational strictly between them has denominator at least b+d: write its integer pair uniquely as a positive integer combination of (a,b) and (c,d) using the unimodular inverse. The mediant is the unique denominator-b+d improvement candidate.

Initially sqrt2 lies between 1/1 and 2/1; first mediant 3/2 is upper. Use lower L_0=1/1, upper U_0=3/2. The integer transformation T(p,q)=(3p+4q,2p+3q), multiplication by λ in the quadratic ring, preserves determinant, and the sign of p²−2q², hence the side of sqrt2 for positive p,q. At the initial bracket the two consecutive lower mediants are L_0+U_0=4/3 and L_0+2U_0=7/5, followed by two upper mediants U_0+L_1=10/7 and U_0+2L_1=17/12. The new adjacent bracket is (L_1,U_1)=T(L_0,U_0). These exact vector identities and signs are preserved by T, so by induction the four-step sequence repeats forever. The adjacent-denominator fact excludes any omitted lower record at every intermediate denominator. This proves the exact frontier for all Q, including the archive's two named caps.

The norms of L_j and B_j are −1 and −2. Consequently their irrationality gaps have exact forms
sqrt2−L_j = 1/[q_j²(sqrt2+L_j)],
sqrt2−B_j = 2/[b_j²(sqrt2+B_j)].
Asymptotically b_j/q_j→λ_1=2+sqrt2 and q_{j+1}/b_j→λ_2=(2+sqrt2)/2, with λ_1λ_2=λ. The normalized lower-end errors tend to c_1=1/(2sqrt2) and c_2=1/sqrt2.

## Complete asymptotic error distribution

At any budget in a record's persistence interval, E(Q) increases quadratically as Q grows until the next record replaces it. Thus the sets of possible subsequential limits from the two record types are exactly
[c_1,c_1 λ_1²] and [c_2,c_2 λ_2²].
Every value in either interval is attained by choosing integer budgets with the corresponding ratio to the record denominator (rounding changes the ratio by o(1); at the upper boundary use next denominator minus one). The second interval is contained in the first. Hence the full limit set is
[1/(2sqrt2), 2+3/sqrt2].
In particular E(Q) does not converge.

More precisely, for every continuous test f on a neighborhood of that bounded range, the **logarithmically weighted empirical law** is
lim_{X→∞} [1/log X] sum_{1<=Q<=X} f(E(Q))/Q
= [1/(2 log λ)] ( integral_{c_1}^{c_1 λ_1²} f(z) dz/z + integral_{c_2}^{c_2 λ_2²} f(z) dz/z ).

Proof: on a complete L_j record interval write Q/q_j=x. The sum of f(E(Q))/Q is a Riemann sum with measure dx/x, tending to integral_{1}^{λ_1} f(c_1 x²) dx/x. Change variables z=c_1 x² to one half the first integral. Identically the B_j interval contributes one half the second integral. Both limiting per-cycle sums are finite, and the number of completed cycles is asymptotic to log X/log λ by the Pell denominator growth. The incomplete terminal cycle contributes O(1) to the unnormalized sum because its denominator ratio is uniformly bounded and f bounded. Divide by log X and use Cesàro convergence of complete-cycle contributions. With f=1 the result equals one because the two log-widths sum to 2log λ. The log-averaged normalized error (f(z)=z) is exactly (3+3/sqrt2)/(2log λ).

This distinguishes a finite embedded maximum from a converging error constant, and gives a complete rather than sampled quantitative record of its destruction under denominator enlargement.

## Replay

Enumerated all denominator candidates q<=100,000 using integer square comparisons for greatest p with p²<2q² and exact rational cross-products. Exactly 13 lower records, all matching the two Pell sequences:
1/1,4/3,7/5,24/17,41/29,140/99,239/169,816/577,1393/985,4756/3363,8119/5741,27720/19601,47321/33461.
No floating decision needed: square-root estimate followed by integer adjustments is sufficient in this finite range. Independent arithmetic-bridges review checks the bracket, extent and log law.

Three archive lenses: [cellwise Farey recombination](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d), [convergent-not-covering](https://github.com/eliottcassidy2000/math/blob/f41af37b21ba02f3bc28e442ecaeef98365bd655/02-court/active/CASE-convergent-not-covering-min.md), [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md). Compare the [five-replacement interval compiler](https://github.com/eliottcassidy2000/proven-conjectures/commit/6e16024bfa553671c9b9cc1933b775d44bd4e9de): there the actual interval width sets the first possible escaping speed; here the two Farey boundary denominators set the first possible improvement clock. This is specifically the sqrt2 denominator-constrained lower cut, not a general irrationality-measure theorem or an LRC proof.