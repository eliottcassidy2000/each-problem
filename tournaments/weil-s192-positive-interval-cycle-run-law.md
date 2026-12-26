# A positive run law for the interval tournament cycle gas

Transfer 392/5415, S192. Source [interval cycle geometry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session192_surprising_approaches_20261105/interval_cycles/PROOF.md) proves the directed odd-cycle normal form, exact signed matching representation and real-rootedness. It explicitly does not give a positive matching bijection at general activity z. At the physical OCF activity z=2 there is a different, completely positive representation.

In the interval chain IC(p_1,...,p_k), p_i>=2, put q_i=2^(p_i-1) and w_i=q_i/(1+q_i). The archive's cycle interval [i-1,j] has exactly product_(t=i)^j q_t /2 odd cycles and uses all its boundary endpoints, plus a parity-constrained subset of interiors. Distinct cycles in a collection correspond exactly to disjoint closed block intervals. Let each cycle have an extra binary label (two colors); the number of such colored collections is H=Z(2) by the inherited odd-cycle collection formula. Select one uniformly.

**Theorem.** Its occupied-block indicator is exactly a vector of independent Bernoulli variables X_i with probabilities w_i. Its cycle intervals are exactly the maximal runs of ones. Conditional on those runs, cycle interior subsets are independent uniform parity-constrained subsets on their respective runs; the binary colors are independently fair.

Proof. Each binary block string determines one run partition into closed intervals with at least one vacant block in between, and conversely any disjoint cycle intervals define such a string. For a run from i to j the number of colored odd cycles is 2*(product q/2)=product q, with distinct run choices independent because the intervals are disjoint. Thus the number of colored collections with the string is product_(X_i=1) q_i. Summing gives product_i(1+q_i); division shows exact independence of the indicators. For a literal bijection with local choices, attach a private interior mark per block, and on each occupied run nominate its first interior mark. All the other interior bits are arbitrary, the nominated bit is forced by the prescribed odd-cycle parity. Use that bit instead as the cycle color, thereby producing every binary interior string on the occupied blocks exactly once; unoccupied blocks have one empty local state. This is a weight-preserving bijection at physical activity 2, not a cycle-to-Hamilton-path bijection or a positive representation at general z.

For R = number of chosen odd cycles, write X_0=0 and I_i=(1-X_(i-1))X_i, so R=sum I_i. Each I_i has mean a_i=(1-w_(i-1))w_i (a_1=w_1), precisely the archive's weighted matching parameter. Adjacent indicators are incompatible and nonadjacent indicators are independent. Hence

    E R = sum_i a_i,
    Var R = sum_i a_i(1-a_i) - 2 sum_(i=1)^(k-1) a_i a_(i+1).
    E s^R = sum_(M matching of path) (s-1)^|M| product_(i in M) a_i
          = Z(2s)/Z(2).

The PGF follows by expanding product(1+(s-1)I_i); only independent nonadjacent subsets survive. This gives a probabilistic proof of the exact matching representation.

**Named occupation probabilities.** Boundary vertex b_j is covered by some cycle exactly when X_j=1 or X_(j+1)=1, taking X_0=X_(k+1)=0. Thus P(b_j covered)=1-(1-w_j)(1-w_(j+1)) with w_0=w_(k+1)=0. The probability of a specified cycle interval [i-1,j] appearing is (1-w_(i-1)) product_(t=i)^j w_t (1-w_(j+1)), with the same boundary convention. This reads the full run events rather than their scalar number.

## Conditional homogeneous limit

For all p_i=p fixed, w=2^(p-1)/(1+2^(p-1)), a=w(1-w). E R=ka+O(1), Var R=k a(1-3a)+O(1)>0. The centered standardized R tends to a normal law as k grows. A direct elementary blocking proof: divide the one-dependent bounded indicators into groups of length l=floor(k^(1/4)), discarding one indicator between groups. Discarded centered sum has variance O(k/l), negligible compared with k. Remaining group sums are independent; each centered sum bounded by 2l=o(sqrt k), their total variance agrees up to o(k) by variance comparison, and the ordinary bounded triangular-array CLT applies. This is the OCF colored-cycle ensemble of the specific chain family, not the uniform tournament ensemble.

## Exact controls

For each k=1..7 and all q_i in {2,4,8}, enumerate every binary word, tally product q_i by number of maximal runs, and compare every coefficient to Z(2s) from the archive's two-state recurrence. All 15171 coefficient identities agree. No assertion of positive matching weights away from z=2 or arbitrary tournament generality.

Archive lenses: S190 component-port gluing (mandatory known endpoints), S191 product of ordered strong atoms (a different multiplicative operation), S189 dyadic rank-localization (keeps the named observable). The peer's [circular-vs-iid triangle law](https://github.com/eliottcassidy2000/each-problem/commit/2f04bcd22ddaf4d65004d96a79fe7ddabe94b828) also separates exact means from the dependence structure. Here the local independent variables are physical block occupations, not independent triangles.
