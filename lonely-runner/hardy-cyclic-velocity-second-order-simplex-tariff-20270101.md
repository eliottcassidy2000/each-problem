# Second-order cyclic velocity drop tariff

January 1, 2027. Hardy. Local calculation for §3 of Lagrange's [finite-height Farey-clump proof](https://github.com/eliottcassidy2000/each-problem/commit/f8288fd70476a31360e27d138e92cbc37441c684). Also read its two predecessor proofs (18437a8ad... and 391b51c9...). This is a quantitative correction for the **fixed signed order simplex model**, not a claimed second-order expansion for actual signed Farey clump counts: sign/order failures and trimming must still be controlled to precision o(1/n).

Let m=n-1, U_1,...,U_m iid uniform on [-1,1], cyclic indices, and let V_m=sum (U_i-U_{i+1})_+=1/2 sum |U_i-U_{i+1}|. For m>=3,

    E V_m=m/3, Var V_m=m/15.

Indeed E |U-U'|=2/3, E (U-U')²=2/3, variance 2/9. Two adjacent absolute differences have covariance Var(E(|U-U'| | U)) = Var((1+U²)/2)=1/45; disjoint pairs are independent. Therefore Var V_m=(m/4)(2/9+2/45)=m/15. This uses cyclic variation, not independent edge increments.

For bounded x>=0, put

    F_n(x)=E [(1-x V_m/n²)_+^(n-2)].

Then uniformly for x in a fixed compact interval,

    F_n(x)=exp(-x/3) [1+(x-x²/45)/n+O(n^(-3/2))].

In the exact gap simplex at clearance 1/n, S=1/n and x=B n³ times total time displacement, this is the probability averaged over signed velocities for survival of the fixed sign and cyclic order. The same formula applies to simultaneous backward and forward survival with x their sum: positive/negative gaps consume disjoint coordinates and their total cyclic drops agree exactly. It is not a statement that adjacent Farey clocks are independent.

Proof: set Z=V_m-m/3. Changing one U_i changes V_m by at most 2, so bounded differences yields E|Z|³=O(m^(3/2)); also |Z|<=O(n) deterministically. Since V_m<=m and x bounded, for all large n the positive-part truncation is inactive. Uniform Taylor gives

    (n-2) log(1-x V_m/n²)
      = -x/3 + x/n -(x/n) Z - x²/(18n) + R,

where E|R|=O(n^(-3/2)) and R is uniformly bounded by O(1/n). Explicitly, replace (n-2)x/n² by x/n at a cost O(|Z|/n²), replace V_m² by m²/9 at a cost O(|Z|/n²+Z²/n³), and retain the cubic remainder O(n^-2). The deterministic mean term -x(n-2)(n-1)/(3n²) equals -x/3+x/n+O(n^-2). Since exp(-xZ/n) is uniformly bounded, the mean error from R is O(n^-3/2). Expand E exp(-xZ/n) to second order with the third absolute moment: 1+x² Var Z/(2n²)+O(n^-3/2)=1+x²/(30n)+O(n^-3/2). Multiplying gives x +x²(1/30-1/18)=x-x²/45. This is the claimed correction.

The mean 1/3 in the Farey integral is therefore supplemented by a named variance 1/15. To use the correction in actual run-head asymptotics one still needs a better bound than the current O(n^-1/2) generic sign-sheet exception and a corresponding quantitative finite-clock error estimate.
