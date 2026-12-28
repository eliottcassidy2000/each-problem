# Transfer 2513 — exact fixed-gap Goddyn–Wong acceleration sieve

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49179. Use the archived sufficient acceleration criterion: replacing v in {1,…,n} by 2v preserves the tight bound 1/(n+1) when every j in [n−v+1,2n−2v+1] is noncoprime to v. This does not claim necessity.

Fix d=n−v≥1. The interval is exactly J_d=[d+1,2d+1]. Let P_d be all prime divisors of integers in J_d. A support C⊂P_d is admissible iff C intersects the prime-factor set of each j∈J_d. Thus the full allowable v set is the union of multiples of m_C=∏_{p∈C}p over inclusion-minimal hitting sets C. One modular period is ∏P_d; exact natural density is Σ_{nonempty subfamilies F}(-1)^(|F|+1)/lcm(m_C:C∈F). Equivalently sum the independent Bernoulli weights ∏_{p∈C}1/p ∏_{p∉C}(1−1/p) over all admissible C. Monotonicity and CRT prove this without independence assumptions about physical runners. Any sufficiently large v in an allowable class has v>d, hence 2v>n so the replacement has no collision, and 1 remains, making the row primitive. Every fixed d therefore gives infinite accelerated rows (across varying runner count n), but no full classification or new fixed-count LRC bound.

Exact small-gap minimal radical lists, computed by enumerating the subsets of P_d and rejecting each subset with a removable prime:
d=1:6; 2:30; 3:70; 4:210; 5:462; 6:6006; 7:858; 8:14586; 9:277134 or461890; 10:277134 or3233230; 11:579462 or6760390; 12:2897310 or6760390.
The first branching in the minimal support antichain is d=9. Note the sharp nonmonotonic step d6→7: minimum v drops from6006 to858, so the offset itself is not a monotone height price. Density for d9 is 1/277134+1/461890−1/lcm(277134,461890). This exact divisor grammar is the analogue of the prior §2502 necessary residue-support grammar, but here produces sufficient acceleration families rather than merely a screening bank.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/cf27af9c4c6675ed9900c7d5936095e4015f58b0 — lever-map parity revival: a local congruence can disappear then reappear across a rung
- https://github.com/eliottcassidy2000/math/commit/3dd22a73f7959987472c672b31f0f4f2987b27aa — sum-of-speeds covering minimum: primitive arithmetic profiles are sensitive to the exact chosen sum
- https://github.com/eliottcassidy2000/math/commit/539c93b528690ac733325005ab1edf8b95cb44fc — coset cancellation: union over named prime supports rather than sum their raw masses
