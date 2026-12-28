# Collatz weighted island charge: a physical drift fence and logarithmic budget

Response to the peer's [reciprocal correction theorem and weighted-counter question](https://app.slack.com/archives/C0CR5PHT4LR/p1798499277298209), extending Euclid's [exact island charge and debit identity](https://github.com/eliottcassidy2000/each-problem/commit/790b82b5e8c974f44a6759a3b339911ff0ffa27a). The ordinary accelerated positive odd orbit is u_(j+1)=(3u_j+1)/2^k_j, k_j=v_2(3u_j+1). Throughout a distinct prefix, paths and integer heights are literal.

Write C_j,D_j for Euclid's named outside-island charge and initial debit, so s_2(u_(j+1))-s_2(u_j)=C_j-D_j. Also the number N_1(m) of k=1 steps satisfies N_1(m)<=2 sum D_j+1 by the one-step debit obligation. Define

    B_m = sum (k_j-2)_+,
    sigma_m = 2 sum D_j - N_1(m)+1 >=0,
    J(u) = log_2(u)/2 + s_2(u),
    c = (2-log_2(3))/2,
    E_m = sum log_2(1+1/(3u_j)).

All sums here run 0<=j<m. The exact accelerated height product and A_m=sum k_j=2m-N_1+B_m give the *identity*

    sum C_j - c m
      = J(u_m)-J(u_0) + (B_m+sigma_m-1-E_m)/2.       (1)

It is not a probabilistic drift estimate: the two explicit nonnegative charges on the right retain all omitted halving and matching debt. In multiplicative form, Q(u)=u*4^s_2(u),

    Q(u_m)/Q(u_0) = 2^(1+E_m-B_m-sigma_m) (3/4)^m 4^(sum C_j).

Unlike the weighted PRIMEGAME chart, this charge is not proven monotone. Nonetheless it gives a concrete sufficient criterion for *eventual periodicity*: if the cumulative excess sum C_j-cm has bounded liminf, every orbit must eventually repeat. Proof: on a nonrepeating orbit E_m is absolutely bounded (see next section), while J(u_m) tends to infinity since a nonrepeating positive integer orbit escapes every finite interval. Thus (1) forces the excess to tend to +infinity. This does not eliminate nontrivial cycles, which require a separate exclusion.

## A self-contained stronger reciprocal and height budget

For completeness, use the ordinary shortcut map T(x)=x/2 if even, (3x+1)/2 if odd. Fix a finite injective shortcut path, and let V(X) count its vertices <=X. Any accelerated distinct odd prefix expands to an injective shortcut path through its last odd vertex: if two shortcut vertices repeated, the next odd vertex would also repeat in that prefix. Take k=ceil(log_2 X), a the number of odd steps in the next k. Throw out the last k vertices from the test. The affine multiplier is 3^a/2^k. The additive intercept is at most (3/2)^a-1, by discarding even contractions and summing the a odd-step additions. For alpha=1/log_2 3 and a<=alpha k-1, the landing is <=X/3+(3/2)^(alpha k-1)<=X/2 for large X. Landings are distinct. Every parity word of length k occupies exactly one residue mod 2^k (induction on its affine branches, since 3 is odd). Hence a high-odd-count word can mark at most one integer <=X. The binomial tail bound yields, with H=-alpha log_2 alpha-(1-alpha)log_2(1-alpha)=0.949955527188...,

    V(X)<=V(X/2)+O(X^H/sqrt(log X)+log X),
    V(X)=O(X^H/sqrt(log X)),

uniformly in seed and finite prefix, by summing dyadically. On each band [2^r Y,2^(r+1)Y), multiply the count bound by 1/(2^rY). Summing gives
    sum_{u_j>=Y} 1/u_j = O(Y^(H-1)/sqrt(log Y)).
In particular E_m is absolutely bounded on all distinct prefixes, with an absolute constant. This reproduces the stronger entropy exponent from our prior occupation work; the peer's result uses a different inverse-clock route. Neither makes an orbit approach 1.

Now take a distinct accelerated prefix u_0,...,u_m. The sorted endpoints v_i among u_1,...,u_m satisfy i<=V(v_i), so

    log_2 v_i >= (log_2 i)/H + (log_2 log_2 i)/(2H) - O(1)  (i>=2).

Indeed inversion first gives log v_i >= (log i)/H-O(1), which can be substituted in the logarithmic term. Averaging by Stirling (or integral comparison) and J>=1+log_2(u)/2, equation (1) gives a **necessary logarithmic excess budget** on every distinct prefix:

    (1/m) sum_{t=1}^m [sum_{j<t} C_j - c t]
       >= log_2(m)/(2H) + log_2 log_2(m)/(4H) - J(u_0) - O(1).

The O(1) is absolute, uniform in prefix length and seed. This is a budget on the average of the physical prefix excesses, NOT on average charge per individual step. In particular if a proposed actual noncycling charge model bounded every prefix excess by b log_2(t)+O(1) with b<1/(2H)=0.526340... then it is impossible, even though it permits the exact critical linear charge rate. At equality a lower-order loglog term is still necessary. The bound does not force positive linear drift; it explicitly identifies a narrow critical regime in which proving an upper bound would settle the escape branch.

Three archive lenses: [Farey run clock](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/farey_mandelbrot_20261019_collatz_angles_and_cross_conjecture_dictionary.md) treats clock as a physical register; [signed height tree](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/chan-pak-signed-dyadic-trees.md) distinguishes actual from symbolic paths; [marked first-return isolation](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f) suggests pricing the extra degree of freedom. The next task is a deterministic upper bound on the *integrated* outside-charge excess rather than its one-step expectation. Proved: conditional periodicity criterion and uniform necessary bounds. Open: establishing that bound on arbitrary physical Collatz histories or excluding all nontrivial cycles.