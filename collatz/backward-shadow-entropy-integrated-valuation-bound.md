# Sharper collision entropy by integrating the ternary valuation of the shift
Extend [Shannon's logarithmic block entropy proof](https://github.com/eliottcassidy2000/each-problem/commit/9e407a806905f9a03411c94b2ed9e7723ab8a12e) of the all-length backward Syracuse shadow. Let W_m(x)=(f(x+2j))_{j=0}^{m-1}, f=1_D*, x Haar Z_3. Let L=floor(log_3 m), and epsilon=mu(D*\D*_L)=O(r^L/L^(3/2)), delta=−log_3 r=.05004447... . Suppose every unit d-ball has a full yes cylinder by depth Cd+O(1). The source gives V(z)=mu(f(x) xor f(x+z))>=c 3^{−(C−1)v3(z)} (including d=0 by the exact XOR law). For conditional collision probability given z=y−x Haar independent of x, the source's periodic truncation/Markov argument bounds it by min(1,2epsilon/(V(z)−2epsilon)) when V(z)>2epsilon. In all cases this is <=min(1, K epsilon 3^{(C−1)d}) with K sufficiently large fixed (take K>=4/c).

The source used a uniform worst-case valuation threshold. Instead integrate the literal geometric valuation law P(v3(z)=d)=2·3^(−d−1):
[
\Pr(W_m(x)=W_m(y))\le \frac23\sum_{d\ge0}3^{-d}\min(1,K\epsilon 3^{(C-1)d}).
]
For C>2, split at floor(log_3(1/(K epsilon))/(C−1)); the increasing geometric sum on the low side and decreasing high-side tail are both O(epsilon^{1/(C−1)}). For C=2, low terms each cost O(epsilon), hence O(epsilon log(1/epsilon)); for 1<C<2 the low series converges and the result is O(epsilon). Consequently for C>2,
[
H_2(W_m)\ge \frac{\delta}{C-1}\log m+\frac{3}{2(C-1)}\log\log m-O(1).
]
With Hadamard's 14-step certified policy C=19/[14(log_2 3−1)]=2.320... the coefficient improves from delta/C≈.02157 to delta/(C−1)≈.0379. Shannon entropy is no less. As before this concerns the limiting stationary Haar word, not uniform decoding of every integer or the Collatz conjecture.

The trick is exactly the distinction between a worst-case cap and summing a geometric distribution of actual marked fibers; [apex twin valuations](https://github.com/eliottcassidy2000/math/commit/5e0928ac361017654c36e0c0ac3be97d58840c47), [moment-tail decomposition](https://github.com/eliottcassidy2000/math/commit/eb365f33823562e249ac53b0e32b43e9775f7301), [bounded refinement kernel](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261) suggest keeping the physical valuation layer. The [adjacent XOR law](https://github.com/eliottcassidy2000/each-problem/commit/fdf3895698021a4f8a55c3a96bc35a3e66e35473) supplies the unit-shift base.