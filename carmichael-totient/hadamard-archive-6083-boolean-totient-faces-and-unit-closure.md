# 6083 — arbitrary Boolean totient faces and the forced unit-cost closure

Source: [Cauchy's odd-support switches](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/cauchy_totient_support_switches_20261210/README.md), [guarded low-valuation inverse](https://github.com/eliottcassidy2000/math/blob/c5f6657fcaf0fb45182ea5ca7097ce5707e4432d/05-knowledge/results/conjectures_io_totient_inverse_low_valuation_20261129/README.md), [cyclic triangle flow sidecar](https://github.com/eliottcassidy2000/math/blob/c5f6657fcaf0fb45182ea5ca7097ce5707e4432d/01-canon/theorems/THM-785-cyclic-triangle-flow-on-blue-black-metagraph.md). The archive realizes graph independent sets on a pinned arithmetic face. The exact scope is much broader.

## Theorem — every finite Boolean relation on a pinned face

For any finite integer system of nonnegative-coefficient inequalities and equalities in binary variables, and any positive integral choice costs w_i, there exist an odd D, pinned guard primes Q, and distinct optional primes P={p_i} disjoint from Q such that admissible D-supports constrained to Q⊆S⊆Q∪P correspond bijectively to solutions x of the system, with odd-support cost w(Q)+Σ w_i x_i.

Indeed assign a distinct odd row prime r_j to each constraint. Using CRT and Dirichlet's theorem choose p_i larger than these row primes and previous optional primes, requiring
- p_i≡1+2^(w_i) mod 2^(w_i+1);
- v_(r_j)(p_i−1)=a_ji exactly, enforced by residue 1+r_j^(a_ji) modulo r_j^(a_ji+1) if a_ji>0, and 2 modulo r_j if a_ji=0;
- p_i≡2 mod p_h for each previously chosen optional prime.

The moduli are coprime and residues units. Thus optional primes do not divide any optional prime minus one, and cost exactly w_i. Put all inequality row primes in Q, and all other odd divisors of p_i−1 **except equality row primes** in Q as well. Equality row primes are excluded by the chosen face. For every odd prime q set B_q=Σ_{r∈Q}v_q(r−1). Give each named row residual c_q equal to its nonnegative right-hand side; for unnamed q∈Q take c_q=Σ_i v_q(p_i−1); for all other q take c_q=0. Define D by v_q(D)=B_q+c_q. There are finitely many nonzero exponents.

For a selected support Q plus optional choices, the named inequality row has its own prime present and hence imposes ≤c_q; the named equality row has its prime absent and imposes =c_q. Every other row is automatically satisfied: an unnamed included guard has the total optional demand as its bound, and every unnamed excluded prime has zero optional demand and already exactly the baseline. This proves the assertion. Any negative right-hand side with nonnegative coefficients would give an empty relation; it can be represented by an impossible nonnegative equality (0=1).

For an arbitrary Boolean relation take a CNF representation. Introduce one complementary variable per choice, enforcing x_i+y_i=1 on an equality row. A clause says the sum of its unsatisfied literals is at most its number of literals minus one, now with nonnegative coefficients. This realizes every Boolean relation, with one optional choice from each complementary pair. Assign the x_i prime weight w_i+1 and the y_i prime weight 1 for any prescribed nonnegative integral weights w_i. The total excess cost is n+Σw_i x_i. In particular **any** finite nonnegative integer polynomial whose coefficients count an explicitly listed finite binary solution family at its assigned weighted costs has a physical pinned totient face (up to the compulsory degree shift). This is an exact realization, not a polynomial-time prime-generation reduction.

## The unconditional closure required at a global minimum
For an admissible S, put e_q=1+v_q(D)−L_q(S) for q∈S. If p∈S has e_p=1 and every odd divisor of p−1 belongs to S\{p}, then removing p gives an admissible support of strictly smaller cost: the p row becomes exactly filled, and each affected smaller row stays selected while its residual slack increases. Thus no global minimum can have such a removable prime.

Conversely suppose p∉S, all odd divisors of p−1 lie in S, and for each such q, v_q(p−1)≤e_q−1. Then adding p is admissible; its old excluded row was exactly filled, and selecting it imposes only the weaker inequality. The other affected selected rows have enough slack. If v2(p−1)=1, this gives the desired unit-cost gap. Consequently a Carmichael obstruction (global minimum unique with gap at least two) must contain every prime p=2d'+1 of that form with d' odd dividing ∏_{q∈S}q^(e_q−1), and each such p must have e_p≥2 by the removal lemma.

In particular p=3 is forced (empty demand), and e_3≥2. Then p=7 is forced and e_7≥2; if the actual residual exponents permit more d' the exact closure iterates. This does not show that the closure is infinite: the square of each forced prime costs actual arithmetic slack, and primes of the required form need not exist. It is a precise restatement of the local forced-prime-square mechanism from the source. The arbitrary-Boolean face theorem explains why one cannot bypass global exposure with a universal pinned-face path recurrence.

Carmichael's totient conjecture remains open. Neither Boolean universality of pinned faces nor the unit-cost closure guarantees exposure of those faces by a minimum support.
