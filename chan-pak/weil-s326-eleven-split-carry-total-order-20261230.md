# S326 transfer: eleven carry splits still give a total ordered-cover profile, twelve can fail

Frozen source [S326 SLOT_CARRY_INVERSE](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session326_exact_source_profiles_20261114/SLOT_CARRY_INVERSE.md) proved the first-slack order and an exact base-four relaxation for physical slot polynomials. This extends the order threshold sharply **in that relaxation**. It does not assert that the crossing pair is realized by tournaments.

Use its notation: n=delta+2(r+1), delta=1 or 2, greedy coefficients a_0,...,a_r of fixed W, where a_j<=3 for j<r. Any admissible carry vector u has sum t and 0<=u_j<=a_j+4u_(j+1), u_(r+1)=0. Its slot polynomial is

    Q_u(z)=Q_greedy(z)+2 z^delta (4-z^2) sum_(j=1)^r u_j z^(2j-2).

**Theorem.** For t<=11, reverse lexicographic comparison of any two distinct admissible carry vectors orders their full nonempty ordered-cover sequence F_m=Delta^m Q(0), m>=1, with a fixed sign. At t=12 there is an admissible arithmetic relaxation pair with opposite signs at m=3 and m=9. Thus eleven is the largest universal slack threshold for this total-order conclusion in the stated relaxation.

## Proof
Suppose u is reverse-lex larger than v, and l is the highest differing position, Delta_j=u_j-v_j, a=Delta_l>=1. The difference polynomial

    S(x)=sum_j Delta_j x^(j-1)=(x-1)P(x)
    P(x)=sum_(k=1)^(l-1) T_k x^(k-1), T_k=sum_(j>k)Delta_j

has leading coefficient a and degree l-2, since equal total slack gives sum Delta=0. Write m0=sum (Delta_j)_+ = sum (-Delta_j)_+, and c0=sum min(u_j,v_j)=t-m0. Every tail T_k>=a-m0.

We show that P(z^2) has strictly positive Taylor coefficients at z=3 through its degree. Relative to the leading monomial z^(2(l-2)), the Taylor coefficient at any fixed derivative order of a monomial one, two, or d positions lower is bounded by 9^(-d) times that of the leading monomial, using the ratio of powers of 3 and monotonic binomial coefficients (with zero coefficients beyond its degree).

If m0<=9, every negative lower tail has magnitude at most 8. The total normalized negative contribution is bounded by 8 sum_(d=1)^(l-2) 9^(-d)<1, hence cannot cancel the leading coefficient a>=1.

If m0>=10 and t<=11, we have c0<=1. In particular v_l<=1 because u_l>v_l. The greedy digit at l-1 is at most 3, so v_(l-1)<=3+4v_l<=7. The first lower tail T_(l-2)>=a-7>=-6 (if present). All remaining tail coefficients are >=a-m0>=-10. The normalized negative contribution is bounded above by 6/9+10 sum_(d=2)^infinity 9^(-d)=29/36<1. This establishes the strict Taylor positivity in both cases, independent of r and all higher greedy carries.

Now

    Q_v(z)-Q_u(z)= z(z-1)(z-2) G(z),
    G(z)=2 z^(delta-1)(z+1)(z+2)P(z^2).

All Taylor coefficients of G at 3 are nonnegative, strictly positive up to its degree. Newton difference product gives
F_m(v)-F_m(u)=m(m-1)(m-2) Delta^(m-3) G(3), m>=3,
and slots 1 and 2 tie. For a polynomial with nonnegative coefficients in z-3, its forward differences at 3 are nonnegative: the forward difference of w^d has nonnegative coefficients and its k-th difference at 0 is positive for 1<=k<=d. Thus all relevant F_m are ordered (strict from 3 through degree of Q_v-Q_u). The formula also explains why evaluating at z=2 instead of 3 would throw away the correct threshold.

## Sharp crossing
Set r=4, delta=1, n=11, greedy a=(0,3,3,3,3), and take u=(7,2,0,3), v=(0,0,10,2) in increasing split-level order. Both have t=12 and satisfy every carry capacity: u_4=3, u_2=2, u_1=7<=11; v_4=2, v_3=10<=11. The resulting nonnegative coefficient vectors are (28,4,1,15,0) and (0,3,43,1,1), respectively; both have positive leading/nonnegative lower coefficients, identical H and Q2. Here Delta=(7,2,-10,1) gives P(x)=x^2-9x-7. P(9)=-7, so F3(v)-F3(u)=Q_v(3)-Q_u(3)=-1680. Meanwhile the highest nonzero term of Q_v-Q_u is +2z^9, so F9(v)-F9(u)=2*9!>0. No claim of physical realization; indeed other physical checks can reject arithmetic profiles. One can impose the S326 strong triangle-count gate by adding common top greedy coins to a_4, which changes neither difference nor carry slack and makes both top coefficients at least ceil(n/3). This remains only a relaxation.

## Exact replay
Enumerate r=2,...,6 and t=0,...,11, weak compositions u of t with u_j<=3+4u_(j+1) for all j<r, and no upper bound other than t at top. This maximal feasible bank includes every smaller greedy digit choice; sort reverse-lex and compare adjacent vectors by exact integer forward differences of 2 z(4-z^2)sum u_j z^(2j-2) on z=0,...,2r+3. All 12,841 adjacent comparisons pass. Delta=2 is covered by the proof; the replay used delta=1. This is a finite check of the all-r proof, not an inference from enumeration.

The current peer's [D/N free-flip bank](https://github.com/eliottcassidy2000/each-problem/commit/66d0609ff2f3438f03c8640e60360a360cd9766d) likewise preserves a large bank under coarse predicates while leaving further physical gates; here even high arithmetic admissibility and same (H,Q2) do not guarantee a signed return until slack twelve. The complementary [short-ball height witness](https://github.com/eliottcassidy2000/each-problem/commit/b72e12d398edf136e3d515ad2ed4bdcc0575ba59) bounds actual physical witness radius rather than a relaxation. Our arithmetic bound cannot substitute for such a witness theorem.
