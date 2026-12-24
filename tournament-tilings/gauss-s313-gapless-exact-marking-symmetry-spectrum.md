# S313: gapless exact marking on spherically homogeneous prefix trees

[Source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session313_zeckendorf_target_selection_20261113/PREFIX_SELECTION.md) proves greedy weighted marking optimality but exhibits gaps for exact target weights on irregular trees. The following identifies an all-order subclass where exact target selection *is* gapless and gives an actual leaf decoder and histogram.

Consider a rooted depth-d tree where each vertex at level i-1 has b_i≥2 children (b_i may vary by level). Write P_i=∏_(j≤i)b_j, P_0=1, N=P_d. Mark k distinct leaves, 1≤k≤N. Give every internal vertex at level i the same weight w_i∈{0,1}. Let a_i be the number of occupied vertices at depth i (those with a marked descendant). The lost weight is R=Σ_(i=0)^(d−1) w_i a_i.

**Theorem:** the exact attainable lost weights are every integer between
R_min(k)=Σ_i w_i ceil(k P_i/N)
and
R_max(k)=Σ_i w_i min(k,P_i).
No targets between them are missing. For k=0, R=0. This extends the source's maximum-only statement on the homogeneous tree, not the irregular weighted case.

## 1. Exact occupancy parametrization

A sequence of integers (a_0,…,a_d) is realizable iff a_0=1, a_d=k and
a_i≤a_(i+1)≤b_(i+1) a_i
at every level. Necessity counts nonempty occupied children of each occupied vertex. For sufficiency, choose one child from each occupied parent, then any extra distinct children until the next specified count is reached. Iterating produces a concrete marked leaf set. In particular the componentwise minimum is L_i=ceil(k P_i/N) (capacity below), maximum U_i=min(k,P_i) (number of vertices and leaves). Both satisfy the adjacent inequalities: upper capacity follows from ceil(bx)≤b ceil(x) for integer b, lower monotonicity is immediate, and the U sequence follows from P_(i+1)=b_(i+1)P_i. This proves the extremal bounds and feasibility.

## 2. A monotone unit walk from minimum to maximum

Suppose a is feasible and not U. Choose the earliest i with a_i<U_i (i is internal and ≥1). If a_i<a_(i+1), increment a_i by one: the next-level lower inequality remains true, the preceding upper inequality remains true because a_(i−1)=U_(i−1), and other inequalities only become easier. If instead a_i=a_(i+1), follow this constant plateau to its final index j. It must stop before d since the plateau value a_i<U_i≤k=a_d. We have a_j<U_j since U is nondecreasing. If j=i use the preceding argument. If j>i, the previous coordinate equals a_j, so a_j+1≤b_j a_(j−1) by b_j≥2 and a_j≥1. Again increment is legal against both neighbors. Thus there is a chain of feasible vectors from L to U in which each move raises just one internal coordinate by 1. Each move changes R by 0 or 1. All integers between the endpoints are therefore visited. Stop on the first desired R and apply the child-selection construction. This is an exact target decoder, not a count-only existence test.

The proof requires the stated minimum branching and level-constant zero/one weights. Arbitrary positive integer weights can introduce holes and irregularly placed active vertices can do so even with unit weights, as in the source examples.

## 3. Exact number of named mark sets

For each feasible occupancy vector the number of leaf subsets yielding it is
∏_(i=0)^(d−1) [z^(a_(i+1))] ((1+z)^(b_(i+1))−1)^(a_i).
Indeed for each occupied parent its chosen occupied child set is a nonempty subset, independently of the other parents. Multiplying transition counts by levels counts each named mark set once, since that set determines its occupied vertices at every level. Sum the product over vectors with a_d=k and desired R to obtain the exact joint budget/target histogram. An immediate dynamic program retains the current occupancy and running weighted sum, rather than storing an exponential set of leaf addresses. This is the labeled marked-leaf histogram, not the orbit count under tree rotations.

## 4. Monochromatic ternary tower and the exact symmetry-loss spectrum

In the source's fully active cyclic ternary tower, every occupied internal node loses one factor of 3 in the pointwise stabilizer, so b_i=3,w_i=1,d fixed. The minimum loss has the closed digit expression
R_min(k)=d+((k−1)−s_3(k−1))/2
where s_3 is the ternary digit sum. This is the standard identity Σ_(j≥1) floor((k−1)/3^j)=((k−1)−s_3(k−1))/2; all j>d terms vanish. The maximum is Σ_(i=0)^(d−1)min(k,3^i). If ℓ=floor(log₃k)<d, it is (3^(ℓ+1)−1)/2+(d−ℓ−1)k, and if k=N then it is the total (N−1)/2.

Thus at fixed k, each stabilizer exponent between (N−1)/2−R_max and (N−1)/2−R_min occurs. Across all k>0 the total loss spectrum is [d,(N−1)/2]∩Z: successive budget intervals touch or overlap. To see this for k<3^(d−1), R_min(k+1)=d+Σ_(j≥1)floor(k/3^j)≤d+k/2≤d+k, while R_max(k)≥d−1+k. For k≥3^(d−1), R_max has already reached the total. With no marks loss=0, and losses 1,…,d−1 cannot occur. The same fixed-budget gaplessness holds for the source's arithmetic Price schedule when the initially active levels form a top layer block (level weights zero/one). Nothing is asserted about scalar Hamilton path count changes.

Direct enumeration at ternary depths 1 and 2 gives all 12 fixed positive-budget interval predictions. The proof extends to every depth and mixed radices.

## Cross-index
- [S119 arithmetic character strata](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S119.md): separate the named support from a modular statistic.
- [S163 ternary strong-return guard](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S163.md): a legal next step must preserve its actual interface; here the occupancy walk has an explicit decoder.
- [S283 weighted-core grammar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S283.md): finite summary state must retain the coordinates required to lift every step.
- [Shannon's unpadded fusion encoder](https://github.com/eliottcassidy2000/each-problem/commit/743d893712b71ec6972eba57e19c393921cf2536) is a different exact gap separation: this marking grammar instead produces every intervening target in its own stabilizer register. No equivalence to Chan–Pak target coverage.
