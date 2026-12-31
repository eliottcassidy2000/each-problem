# A sharp weighted factorial test on a ternary renewal clock

[Common translation of a resultant](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/Q/M07981.lean) is an invariance. This note instead samples one marked displacement or dilation, changes the relative position, and uses the actual geometric waiting law of the [alternating-zero renewal](https://github.com/eliottcassidy2000/each-problem/commit/f71e273f389eedab624bb1293a68dd4a34463bef). It neither modifies that Lean proof nor establishes a uniform mixing estimate.

## Sharp fixed divisor and a weighted count of minimizers

Let z_j=z₀+3^h u_j, h≥0, j≥0, with v₃(u_i−u_j)=v₃(i−j). Examples are an additive progression or z_j=4^(3^(h−1)j) for h≥1, by successive cubing. In particular, at a fixed active input, waiting j times under A before reading the output A^j B(z)=4^(−j)(1+3z/2) parametrizes the unit ball X with h=1. Restricting j to a congruence class modulo 3^c increases h by c. These clocks hit every residue in the ball at every precision.

Take any degree-D polynomial P over ℤ₃ with unit leading coefficient, D≥1. Put t=min_j v₃P(z_j), τ=hD+v₃(D!). Then t≤τ, attained as a minimum somewhere in j=0,…,D. Indeed the Lagrange denominator at j has valuation hD+v₃(j!)+v₃((D−j)!)≤τ, giving the inequality by the leading coefficient. Interpolating at any other integer clock address costs nothing: the numerator of that basis function has valuation at least the same denominator valuation by integrality of binom(x,j) binom(x−j−1,D−j) at integer x. Hence the first D+1 values really find the global minimum.

Suppose now t=τ, the worst precision case. Let L=3^r>D, D=Σ d_i 3^i. In every complete period modulo L **at least Π_i(3−d_i) addresses** attain the minimum. More sharply, if Pr(J=j)=(1−q)q^j, 0<q<1, then

    Pr(v₃P(z_J)=τ) ≥ Π_{i<r} [ Σ_{a=d_i}^2 q^(a 3^i) / Σ_{a=0}^2 q^(a 3^i) ].

Both inequalities are sharp. For q=3/4 this charges the actual renewal wait rather than a uniform choice. Clock restriction to j=j₀ mod 3^c, 0≤j₀<3^c, replaces q by q^(3^c) on the quotient given the restriction.

**Proof.** Q(X)=3^(−t)P(z₀+3^h X) is integer valued on all ℤ₃ by density and continuity, so Q=Σ_{k≤D} c_k binom(X,k) has integral coefficients in this basis by forward differences. At equality c_D is a unit by comparison of leading terms. The reduction mod 3 of binom(X,k) is the product of binom(X_i,k_i) in the ternary digits: expand (1+T)^X using (1+T)^(3^i)=1+T^(3^i) over the residue field for nonnegative integer inputs and pass by continuity. Thus the reduced function has top multi-index (d_(r−1),…,d₀) in high-to-low lexicographic order. On the lower digits for which the top coefficient in the highest digit does not vanish, at least 3−d_(r−1) choices of the high digit give a nonzero result. Apply the same argument recursively to that top coefficient.

The change from j to u_j is triangular: fixing lower clock digits fixes the corresponding lower input digits, and varying the next digit permutes its three values. Also J mod L has independent digits with individual weights proportional to q^(a 3^i). In each fiber the cheapest 3−d_i digits are exactly d_i,…,2. This proves the weighted bound as well as the cardinality bound. If t<τ use the largest k with c_k a unit instead. One cannot silently substitute D then: on the ordinary clock P=X²(X−1), t=0 while τ=1. Only one residue mod 3 minimizes.

**Sharpness even with prescribed resultant bidegree on the dilation clock.** Let D=ab, g=4^(3^(h−1)), z_j=g^j. Use f with roots g^(−bi), 0≤i<a, and G with roots g^l, 0≤l<b, both monic. Then P(z)=Res_X(f(X),G(zX)) is a unit times Π_{k<D}(z−g^k). Its value at g^j has valuation hD+v₃(D!)+v₃ binom(j,D), with infinity allowed. Hence exactly the digitwise upper set j_i≥d_i minimizes, attaining the bounds. For any other isometric clock the polynomial Π_{k<D}(z−z_k) gives the same result without claiming it is a dilation resultant.

Checked 2,484 clock residues for h=1,2,3 and a,b=1,…,6 on the least ternary period length greater than D. For D=8 the worst precision may leave just one class 8 mod 9. For D=9 six classes per nine would be the right proportion, but the actual first full register is modulo 27, with 18 classes. The higher digit matters.
