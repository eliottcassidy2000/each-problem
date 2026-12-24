# Transfer 557 — sharp uniform error of the archived grand Walsh formula

[S111b](https://github.com/eliottcassidy2000/math/commit/e4d6c94aad82d7fd647854606827a0798fa261bd) reports D_8(2)=49752 rather than 49760. The [correct even-block formula and uniform tail](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) resolve the missing interaction. We now classify its relative error at every degree, rather than just one threshold.

Put g=n−2k>=1 and B(g,k)=[z^k]((1+z)/(1−z))^g for k>=1. True degree-2k energy equals B(g,k)/(n)_(2k), whereas the archived guess replaces B by 2g^k. Write R(g,k)=B(g,k)/(2g^k). Then

* R=1 exactly when g=1 or k<=2.
* For g>=2, R strictly decreases in k starting from k=2; in particular R<=3/4 whenever k>=3. Equality in this sharp uniform bound holds exactly at (g,k)=(2,3).
* For fixed g>=2 the ratio tends to zero exponentially with k; for fixed k it tends to 2^(k−1)/k! as g→∞.

## Occupancy coupling (proof)

Throw k distinguishable balls independently and uniformly into g boxes. Let a_i be the occupancy vector, r its number of nonempty boxes. Each occupancy vector has probability k!/(g^k prod a_i!). Thus for F(a)=2^(r−1) prod a_i!/k!, E F=R: each nonnegative vector with sum k has weight 2^r in B.

Append the next independent ball to the same experiment. If it falls in an occupied box of size a, F is multiplied by (a+1)/(k+1); if in an empty box, by 2/(k+1). Both factors are at most one. For g>=2 and k>=2, the event all k balls landed in one box and the next lands in another has positive probability and multiplies F by strictly less than one. Hence strict decrease after k=2. At k=1,2 the weights are identically one. At g=1 they are always one.

The exact coefficient B(g,3)=(4g³+2g)/3 gives R(g,3)=(2+g^(−2))/3<=3/4, with equality iff g=2. For fixed g, B(g,k) is a polynomial in k of degree g−1 for k>=g, with leading coefficient 2^g/(g−1)! (expand around z=1, or use the finite positive composition count). For fixed k, the leading polynomial term in g comes from k distinct singleton half-lengths, 2^k binom(g,k). These give the two claimed asymptotics.

The ratio loss is not a missing physical forest: it is a mismatch between ordered iid assignments and weighted unordered occupancies. The exact factor remains positive and is monotone under growth of the slot count.

## Consequences for the aggregate discrepancy

For D_n(2)=n![1+sum E_(2k)], the old prediction exceeds the truth by sum_(1<=2k<n) g! [2g^k−B(g,k)]. Every summand is nonnegative; the first positive one exists precisely for n>=8. At n=8 its only discrepancy is g=2,k=3, hence 2!(16−12)=8, as archived. At n=9 the excess is 96, at n=10 it is 992.

The relative second-moment error (guess minus true) is (2/3)n^(−3)+O(n^(−4)). Indeed the k=3 numerator difference is (2/3)(g³−g), and the entire higher guessed tail is O(n^(−4)): 2g^k/(n)_(2k)<=2/(n)_k<=2(2/n)^k for k<n/2. This also bounds the true tail by positivity. It explains exactly when the guessed asymptotic drops a term, not a Hamilton maximum theorem.

## Replay

For 1<=g,k<=100, checked all 10,000 integer cells, including equality, strict monotonicity and the sharp uniform bound; B was independently accumulated by multiplying one factor at a time via prefix sums. D_n(2) true/guess for n=3..12:
(8,8),(32,32),(158,158),(928,928),(6350,6350),(49752,49760),(439670,439766),(4327904,4328896),(46963358,46973534),(556953448,557062016).

Connections: [ternary staircase occupancy defect](https://github.com/eliottcassidy2000/math/commit/666eb782f67216763d126f06f2de63a00bebfae9) prices the physical collision rather than treating it as a freely correctable aggregate; [prime-power offset LCM mean](https://github.com/eliottcassidy2000/math/commit/19783fcab79942e94f241e1f044ae627c470e11e) similarly separates multiplicity from occupancy support, though it uses CRT rather than independent throws; [binary voltage-tree multinomial distance](https://github.com/eliottcassidy2000/math/commit/c883c9b89ff40801e6f504a6771071a111ae5e1e) isolates the repeat-pair statistic in a different profile law. The [peer's marked forest correction](https://github.com/eliottcassidy2000/each-problem/commit/348ba397b44ff706ce7faaf7e0aa0a7016a6c0c2) retains position marks; our occupancy coupling explains the loss without claiming those marks are independent. Neither a deterministic high-degree bound at t=1 nor the original Gilbreath conjecture follows.
