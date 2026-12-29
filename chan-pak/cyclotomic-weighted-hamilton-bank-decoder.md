# Cyclotomic bank recovers the weighted Hamilton polynomial

**Result:** exact algebraic decoder of the whole master polynomial from root-of-unity evaluations. Addresses the higher-root question in archived [S27b](https://github.com/eliottcassidy2000/math/commit/34404b0ebd644ea9ada40decd39066954fa54c3b). It is not an extremal theorem and does not claim that arbitrary polynomials are tournament realizable.

Let W_T(r)=sum over Hamilton permutations of products of (r+S_ij/2). Its degree is n−1 and reversal gives W_T(−r)=(-1)^{n−1}W_T(r); its leading coefficient is n!. Put e=(n−1) mod 2 and D=floor((n−1)/2). There is a rational polynomial Q_T(t) of degree D, with known leading coefficient n!/2^{n−1}, such that W_T(r)=(2r)^e Q_T(4r²). In particular H(T)=W_T(1/2)=Q_T(1).

Take an exact evaluation at r=zeta_m/2, zeta_m primitive of order m. Then (zeta_m)^(-e) W_T(zeta_m/2)=Q_T(zeta_m²). The latter lives in Q(zeta_m²), of degree phi(d) with d=m/gcd(m,2). Reading the exact algebraic number as coefficients in the power basis is precisely reading the unique remainder of Q_T modulo Phi_d.

For a finite bank m_1,...,m_s let B be the set of distinct effective orders d_i=m_i/gcd(m_i,2). Repeats do not add information, even if the old and new physical rotations differ. By CRT, the bank reads exactly
 Q_T mod product_{d in B} Phi_d.
The codomain is independent of the chosen primitive representative in each field. Let L=sum_{d in B} phi(d). When L>=D, the complete Q_T is recovered using the known leading coefficient: subtract that leading monomial, and the remaining degree is <=D-1<L (the constant case D=0 is automatic). If L<D, even on the affine space of all rational degree-D polynomials with the same prescribed leading coefficient, the bank is insufficient: add a nonzero multiple of the product of the distinct Phi_d of degree <=D−1. Thus the threshold is exact for unrestricted master-polynomial data, not necessarily the smaller family realized by actual tournaments.

Consequences:
- A single primitive odd-prime evaluation of order p with p−1>=D recovers H and every master coefficient. If p−1>D, the nonzero Q cannot vanish at zeta_p², so no tournament has W(zeta_p/2)=0. For p−1=D, zero would force Q to be the known leading coefficient times Phi_p and hence H=p n!/2^{n−1}; this value cannot be an integer unless n is a power of two, since v2(n!)=n−s_2(n) (binary digit sum) and p is odd. But at a power-of-two n>=4, p=D+1=n/2 is itself a power of two and cannot be an odd prime. Thus zero is excluded also in the equality case for an odd prime p. This is independent of tournament extremality.
- At n=9, D=4: the single order-5 read is already sufficient given the common leading coefficient. At n=11, D=5: the two reads at orders 3 and 5 suffice, though either alone need not. At every n<=11 the three rotations of orders 3,4,8 give effective orders 3,2,4 of degrees 2,1,2, total L=5.
- Combined with the [weighted packing-defect recovery](https://github.com/eliottcassidy2000/each-problem/commit/f1d1612aee8d8d5dcea149ef3b8ba3d1d03682d9), the decoder recovers the *aggregated* packing-defect coefficients, not every named cycle support, and not a tournament drawing.
- The ordinary anti-evaluation r=-1/2 has the same effective order 1 as r=+1/2, as expected from path reversal. The imaginary-half test r=i/2 reads order 2 in Q, whereas the eighth turn reads effective order 4. This explains why the latter can add two rational coordinates rather than just one.

The old correlation and vanishing studies at n=9/11 do not establish all-order extremal equivalence. Exact high-order evaluations can encode Hamilton counts without being a simple extremal detector. Finite precision or a scalar absolute-value read is a strictly different question.
