# Three-return Euclidean formula and concavity for the entire two-sheet Collatz corridor spectrum

2026-12-25. This follows [the sharp physical population exponent](https://github.com/eliottcassidy2000/each-problem/commit/6d9d712bf880a421ccfb14d2f846d0d0c82ebaf1), [the certified endpoint and rare-wall slope](https://github.com/eliottcassidy2000/each-problem/commit/f42b63af380973bd9d36ab8e63bb9abe13f1ac07), and [Euler's rare-wall remainder](https://app.slack.com/archives/C0CR5PHT4LR/p1798161690135509).

**Theorem.** The complete entropy function E(rho), 0<=rho<1, needs only THREE return words at any specified width, regardless of the maximum length of its flexible runs. It is continuous, piecewise linear, concave, with strictly decreasing slopes at every Euclidean breakpoint. A subtractive Euclidean algorithm gives all breakpoints and exact logarithmic slopes. This is the actual integer-start population exponent at the slightly shortened horizon proved earlier, and an upper bound on ordinary nonrepeating corridor duration.

## 1. The return induction

Put beta=log_3 2 and delta=1-rho. Use phase x=1-theta modulo one, so forced-zero sites are precisely x in [0,delta) up to endpoints. One shortcut transition rotates x by +beta modulo one. On [0,1-beta) the no-wrap advance is +beta and the sheet transition is U=[[1,1],[0,1]]; on [1-beta,1) the wrap advance is -(1-beta) and the matrix is D=[[1,0],[1,1]].

Initialize two positive lengths and two chronological transfer products:
    p=beta, q=1-beta, A=U, B=D.
At any Euclidean stage, the first return to the interval [0,p+q) is exactly two translations with their entire mechanical words:
    x<q: x -> x+p, product A;
    x>=q: x -> x-q, product B.
The interval initially is the whole circle, so this is true at the first stage.

For max(p,q)<=delta<=p+q, restrict to [0,delta) and induce once more. The following is the complete three-piece table:
    x in [0,delta-p):             advance +p,      product A;
    x in [delta-p,q):             advance p-q,     product AB;
    x in [q,delta):               advance -q,      product B.

Indeed the first and third pieces already return in one old induced step. On the middle piece, the old +p step lands in [delta,p+q), outside the shorter interval; there the old step is -q (since delta>=q), and that step returns to [0,delta). Both underlying old steps are first returns to the old interval, so there cannot be a missed visit to the new one. Chronological rows multiply A then B, not B then A.

At delta=max(p,q), a piece vanishes. The resulting map is again precisely the two-translation template, with p+q now equal to delta and with the following update:
    if p>q: (p,A) <- (p-q,AB); keep (q,B);
    if q>p: (q,B) <- (q-p,AB); keep (p,A).
This is a subtractive Euclidean algorithm. Equality p=q cannot occur because the ratio starts irrational. Its sums decrease to zero: each time the larger length changes side, the new sum is less than twice the previously smaller length, and the ordinary Euclidean remainders tend to zero (otherwise subtracting a positive lower bound infinitely often is impossible). Thus for any fixed positive delta the algorithm terminates at the unique range max(p,q)<=delta<=p+q, apart from shared endpoints.

## 2. Exact three-term entropy

Every return segment has eta=0 at both ends and every interior site flexible, by definition of first return. Its exact number of allowed paths is the (0,0) entry of its chronological product. Consecutive return segments therefore multiply their counts independently, with no endpoint choice left over. Boundary partial segments are bounded in length for any fixed delta. By uniform rotation equidistribution the frequencies per ORIGINAL time step of the three return types equal the lengths of the three intervals, not their normalized frequencies among returns. Hence:
    E(1-delta) =
       (delta-p) log_2(A_00)
      +(delta-q) log_2(B_00)
      +(p+q-delta) log_2((AB)_00).
All coefficients are nonnegative on their stage; they sum to delta, the density of forced sites. The formula proves the complete piecewise linear description. Its slope with respect to rho is
    sigma(A,B)=log_2((AB)_00/(A_00 B_00))
              =log_2(1+r_A s_B)
where r_A=A_01/A_00 and s_B=B_10/B_00.

First breakpoints and slopes (rounded only in the displayed breakpoints):
    rho interval             A00     B00    (AB)00      slope exactly
    0-.3690702464              1       1       2         log2 2
    .3690702464-.6309297536    2       1       3         log2(3/2)
    .6309297536-.7381404929    2       3       8         log2(4/3)
    .7381404929-.8453512321    8       3      30         log2(5/4)
    .8453512321-.8927892607   30       3     112         log2(56/45)
    .8927892607-.9402272893   30     112    4141         log2(4141/3360)
    .9402272893-.9525619714   30    4141  153105         log2(153105/124230)
The previous finite-run calculation is recovered, but arbitrary long runs no longer require enumerating every phase chamber.

## 3. Why every slope strictly decreases

For a determinant-one nonnegative matrix M with positive diagonal, write its column ratio map F_M(z)=(M_10+M_11 z)/(M_00+M_01 z), and row ratio map G_M(z)=(M_01+M_11 z)/(M_00+M_10 z). They are strictly increasing maps on the extended nonnegative line. Column maps compose as F_AB=F_A o F_B, row maps as G_AB=G_B o G_A.

At every stage B has positive lower-left entry, A positive upper-right entry. Let b* be the attracting nonnegative fixed point of F_B, with infinity allowed for the initial D. For a strictly positive product, existence and uniqueness of the positive fixed point follows directly from the quadratic fixed-point equation (one positive root, one negative root); its finite iterates from zero increase to that root. Thus b*>s_B=F_B(0)>0, including the initial infinite case. We claim the invariant
    F_A(b*) <= s_B.
Initially F_D(z)=z+1, b*=infinity, F_U(infinity)=1=s_B.

If A is updated to AB, the left side stays F_A(F_B(b*))=F_A(b*), and s_B does not change. If B is updated to AB, let b_new* be the fixed point of F_A o F_B, and s_new=F_A(s_B). Since F_B(s_B)<=b*, one has (F_A o F_B)(s_B)<=s_B. Iteration from zero shows b_new*<=s_B; hence F_A(b_new*)<=F_A(s_B)=s_new. The invariant persists.

In particular F_A(s_B)<F_A(b*)<=s_B, the strict inequality following from strict increase and b*>s_B. This proves that updating B strictly reduces s_B, while leaving r_A unchanged.

For the row map the same proof exchanges the roles: G_AB=G_B o G_A, r_A=G_A(0), and the invariant is G_B(a*)<=r_A where a* is the fixed point of G_A. Initially G_U(z)=z+1 and G_D(infinity)=1=r_A. It follows that updating A strictly reduces r_A, while leaving s_B unchanged.

Both ratios stay positive, so each update strictly decreases sigma=log_2(1+r_A s_B). Together with continuity at every join, the piecewise formula proves concavity on [0,1) and, by continuous extension, on [0,1]. It is linear on each nonempty Euclidean interval, so not strictly concave in the usual global sense. Both slope and width have precise monotone limits at the factor-nine endpoint. In particular for delta>0 the endpoint tangent E(1)-delta E'(1-) strictly overestimates E(1-delta), since all finite-stage slopes exceed the limiting slope. The sign of the small remainder in Euler's near-wall expansion is therefore fixed.

## 4. Reproducible three-state algorithm

Pseudocode; exact p,q are integer-linear expressions in beta, compared using enough rational precision. (If delta is specified as exactly a breakpoint, either neighboring formula gives the same answer.)
    p=beta; q=1-beta
    A=U; B=D
    while delta < max(p,q):
      P=A*B
      if p>q: p=p-q; A=P
      else: q=q-p; B=P
    return (delta-p)*log2(A00)+(delta-q)*log2(B00)
           +(p+q-delta)*log2((A*B)00)
It only stores two words' 2x2 integer products, not their lengths of expanded words, though the entries themselves grow. Grouping repeated subtractive steps via matrix powers is possible.

Numerical checks against a direct normalized two-sheet transfer of 200,000 steps for nine widths rho=.1,.4,.63,.7,.8,.9,.95,.98,.99 agree within 8e-6, as expected from finite-window effects. The theorem is exact by induction; the floating check is not its proof.

Three archive lenses:
- [Two staircases and boundary wiring](https://github.com/eliottcassidy2000/math/commit/3caa3c6cf42f1386ae2d668d8b5fad95d4607255) distinguishes the actual joined boundary from independent pieces; here AB must be charged as an ordered product.
- [Antipodal metagraph parity](https://github.com/eliottcassidy2000/math/commit/79de929efcb424ddfaf68ba0f93bf429d5f4add6) keeps the complementary directions distinct; the column/row map invariants are the two literal directed port reads.
- [Square-triangular tangency audit](https://github.com/eliottcassidy2000/math/commit/edc16cd3a6b161dd6e3f7b73edec5067fe72f117) distinguishes isolated equality from a global interpolation: here the Euclidean breakpoints are the exact equality of two induced descriptions and slopes strictly drop across them.

The open problem is dynamic, not entropy evaluation: how many such admissible integer windows can actually be consecutive along a single physical ordinary Collatz path? The three-return formula does not establish general convergence.
