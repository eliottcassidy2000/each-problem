# Exact union equality and sharp positive merge loss in the binary capacity kernel

Archive S123 [binary tensor and minimal generators](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session123_realizers_and_binary_capacity_20261031/tensor/TENSOR_AND_GENERATORS.md) proves that the irreducible individual budgets are 1,...,L=2^ceil(log2 A) and establishes each subset-count function N_s's superadditivity. We extend that to **every split at every size**, including beyond L, and obtain a sharp positive gate tariff.

Let A≥2, L the least power of two ≥A, and

    Δ_A(x,y)=F(A,x+y)−F(A,x)−F(A,y).

**Theorem.** For positive integers x,y:

    Δ_A(x,y)=0  iff  L|x or L|y.
    Otherwise Δ_A(x,y) ≥ A−L/2,

and this smallest positive loss is attained at x=1,y=L/2. More precisely put p=min(v2(x),v2(y)), q=max(v2(x),v2(y)). If neither is divisible by L, then

    Δ_A(x,y) ≥ 2^p N_(2^q)(A).

No claim that this stronger valuation-dependent lower bound is always attained is made.

## Proof

The all-budget kernel and the exact feature formula from S123 give

    Δ_A(x,y)=Σ_s N_s(A)[N_s(x+y)−N_s(x)−N_s(y)],

each summand nonnegative by archived subset-count superadditivity. Furthermore the feature N_s is a periodic prefix count with period dividing L for s<A; all features with s≥A have zero coefficient. Thus if L divides x, each bracket is zero (same for y).

Now suppose neither is divisible by L. Take d=2^q, q=max(v2(x),v2(y))<log2 L, and without loss assume v2(y)=q. Then y mod 2d=d. Write r=x mod 2d, so 1≤r≤2d−1 (v2(x)≤q). For the single-bit count

    N_d(t)=d floor(t/(2d))+max(0,t mod 2d−d).

Its merger gap, with y residue d, is exactly min(r,2d−r)>0. This is at least 2^p because both r and 2d−r are positive multiples of 2^p. Since d≤L/2<A, N_d(A)>0; among all L masks exactly L/2 omit bit d, so N_d(A)≥A−L/2. This proves strictness and the tariff.

For sharpness x=1, y=L/2, compute directly by subtracting the first and the new marginal column:

    Δ_A(1,L/2)=Σ_{i<A}(2^popcount(i & (L/2))−1)=A−L/2.

Every residue-based statement extends to larger x,y by period translation; no prefix assumption is needed.

## Arbitrary partitions and actual graph unions

For a partition B=b_1+...+b_m into positive budgets, disjoint union of individually optimal graphs attains F(A,B) iff **at most one** of the b_i is not divisible by L. If at least two are nonzero residues, merge that pair first and apply strictness; other merges cannot cancel a nonnegative loss. If at most one, translate repeatedly by multiples of L. More quantitatively, writing r for the number of nonzero residues, the total loss

    F(A,B)−Σ_i F(A,b_i) ≥ floor(r/2)(A−L/2).

Pair off the r nonzero residues initially; the disjoint pair tariffs add, and all subsequent merges have nonnegative loss. If component graphs are not individually extremal, their local deficits add to this lower bound rather than canceling it. Thus every optimal union construction has all but at most one constituent budget sharp-period-aligned, even when B is in a nonzero deficit class. This is a budget criterion, not an isomorphism classification of all extremal graph components.

## Connections and controls

S122 exact dyadic sharpness lattice explains why L, not the rational denominator of w(A), controls these unions. S119's ordered pair carry discrepancy finds an active bit via multiplicative order, while here the higher of two valuation marks detects the precise strict-merge location. S117's zero-sum parity-check bank needs actual named columns; S69's positional parity mismatch has a literal substitution tariff. In the capacity problem the marked defect survives *every* permitted regrouping, even though graph-level disjoint union is associative.

Finite replay: for A=2,...,32, generate the exact row via the binary kernel and check all x,y residues 1..L−1 against the stronger valuation tariff, plus x=1,y=L/2 equality. This proves only the specified C5/join/union class because the exact graph capacity kernel is an input. No unrestricted Ramsey result is asserted.
