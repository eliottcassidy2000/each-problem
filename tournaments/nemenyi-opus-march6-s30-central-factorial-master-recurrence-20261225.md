Transfer [Opus S30](https://github.com/eliottcassidy2000/math/commit/cfe21cea5c3659e904d7d59753e550aa94f47f46). Archive asks for algebraic proof of b_(k,j)=b_(k−1,j−1)+j² b_(k−1,j), central-factorial transform. With u formal, E=2 tanh(u/2), master series G=E/(1−rE) and y=r²−1/4, put z=2(cosh u−1). Exact parity split is
G_odd=sinh(u)/(1−yz), G_even=r z/(1−yz).
Indeed E=2sinh(u)/(cosh(u)+1); separating odd and even terms in geometric series gives these ratios.

Since (z')²=z²+4z, z''=z+2,
(d²/du²)(z^j/(2j)!)=j² z^j/(2j)!+z^(j−1)/(2j−2)! for j≥1.
Define b_(k,j)=(2k)![u^(2k)]z^j/(2j)!. Then b_(0,0)=1, b_(k,0)=0 for k>0, and the displayed recurrence follows exactly with triangular support. This is the central factorial recurrence, derived directly from the named path transform (not fitted).

Writing F_f(r)=(f+1)![u^(f+1)]G,
F_(2k)=Σ_{j=0}^k (2j+1)! b_(k+1,j+1) y^j,
F_(2k−1)=r Σ_{j=1}^k (2j)! b_(k,j) y^(j−1).
The first follows by sinh u·z^j=(d/du)z^(j+1)/(2j+2); the second is the even series. Thus F has integer nonnegative coefficients in the shifted coordinate y (after extracting r for odd f). At r=1/2, F_f=1 for both parities, exactly the original packing weight. At r=0, G=2tanh(u/2) and F_(2k)(0)=(-1)^k T_(k+1)/4^k, where T_j are tangent numbers defined by tan v=Σ T_j v^(2j−1)/(2j−1)!. Odd f vanish at zero. The appearance of tangent numbers comes from algebraic inversion of exp(L) in the squarefree all-card series, not from a coincidence of values.

For a literal odd-cycle packing on n sites with b=n−Σ(|C|−1) atoms, its coefficient in W(r) is 2^#cycles F_(b−1)(r) by the [squarefree transform](https://github.com/eliottcassidy2000/each-problem/commit/beee05e302ef5b50ac3df7fdb930ba777ee247a9). This completes the archived master recurrence and makes every coefficient computable by integer triangular arithmetic in y. Examples F0=1,F1=2r,F2=1+6y,F3=r(2+24y),F4=1+30y+120y². No claim of mathematical equivalence to homology or to Hamilton-spectrum surjectivity.