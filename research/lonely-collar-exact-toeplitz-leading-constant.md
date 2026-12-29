# Exact leading Toeplitz determinant on lonely-runner collars

The [collar jet theorem](https://github.com/eliottcassidy2000/each-problem/commit/821d94b752ae83eceec74758f4cdfdd930a7588a) gives the order of the determinant. Its positive leading coefficient has a closed formula.

Use m fixed maximizers t_i, z_i=exp(2 pi i t_i), collar widths epsilon L_i with L_i=1/a_i+1/b_i, and W=sum L_i. Let d=N+1, write d=qm+r with 0<=r<m, and put E=m q(q-1)+2qr. The leading constant of det(T_N)/epsilon^E is

    (2 pi)^E / W^d
    * sum over balanced h
        [product_(i<j) |z_i-z_j|^(2 h_i h_j)]
        * product_i [ L_i^(h_i^2) * product_(s=0)^(h_i-1)
                       1/((2s+1) binom(2s,s)^2) ].

Here balanced means h_i=q+1 on any r indices and q elsewhere. Empty factors are one. The relative error is O(epsilon) for fixed speed set and N.

Proof: integrate squared Vandermonde against d independent normalized collar draws and divide by d!. For the allocations with h_i samples in collar i, the choices of assignments reduce the prefactor to 1/product_i h_i!. The measure is du/W in each scaled coordinate t=t_i+epsilon u. Cross-collar distances tend to |z_i-z_j| and intra-collar distances are 2 pi epsilon |u-v|(1+O(epsilon^2)), uniformly (including zero by continuation). The power for the allocation is sum_i h_i(h_i-1); moving one point from a collar with at least two more than another strictly decreases this exponent. Hence exactly the balanced allocations contribute. The corresponding integrals of squared line Vandermondes divided by h_i! are the Gram determinants of degrees 0 through h_i-1 for Lebesgue measure on their scaled intervals. Monic shifted Legendre polynomials have squared norms L_i^(2s+1)/((2s+1) binom(2s,s)^2); multiplying gives the displayed factors. All balanced terms are positive, so no leading-order cancellation is possible. The shift of each scaled interval has no effect on these intra-collar integrals.

Checks: with only one maximizing time and d=2, the constant is (2 pi)^2 L_1^2/12, the variance of the uniform scaled coordinate times (2 pi)^2. When d=m, the constant is the squared atom Vandermonde times product_i L_i/W, the determinant of the atomic moment matrix. The formula depends on the actual widths and atom positions, not just the limiting rank or the common order of vanishing. It is fixed-bank, not a uniform Lonely Runner bound.