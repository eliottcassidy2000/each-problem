# Ordered Hadwiger–Nelson reading V: §8 and the sharp affine witness-slot budget

Source: owner-supplied 248-page PDF, SHA256 94b692e32940f7e57da8c3af112f0c4b61b4dee55017efe703f54351376d7c75, byte length 1,786,180. Identical [pinned public PDF](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/paper.pdf). Personally read pp33–36, all of §8 including the transition into §9. Previous ledger §§1–7 completed, now §§1–8 (8/47 entries). This is a detailed mathematical source reading, not a replay of the Rust checker or geometry tables.

## Source docket

§8.1: global variables share truth across a nonempty slot set, and local variables are unary predicates on slots. Every input clause holds at every slot; a goal (h,w) enables a witness to literal w when global h holds. At most max(1,q) slots suffice for q goals. Definitional conjunction and guarded cardinalities extend old assignments pointwise, with right locality. §8.2: permanent input grows monotonically, ask temporarily assumes global literals. Valid stored clauses and dead literals are invariants; checker uses explicit reverse unit propagation; a goal-based contradiction must derive a global-only clause so falsity transports to every slot. Local-only propagation at one slot is not a basis for excluding a witness elsewhere. Clause storage uses high-bit headers, bounds on variable count, offsets and lengths. The checker not search retrieves returned clauses; client checks core inclusion in assumptions. False is certified, True and None not guaranteed. The pattern-exclusion enumeration needs each certified negative result and a proof of what each pattern removes; individual suggestions do not need to be realizable. Hardy's [independent actual source audit](https://app.slack.com/archives/C0CR5PHT4LR/p1798839576053349) checked all 30 manifest hashes, read solver.rs and logic.py, and explicitly did not rerun the Rust solver. That is distinct from this pass.

## Exact conditional local slot theorem

Fix a global assignment for which the universal local clauses' full Boolean solution set is a nonempty affine space A = x*+V over F₂, dimension d. This is a **special subclass** of the monadic semantics, not asserted for any concrete Fan formula. A local literal restricted to A is either constant or a nonconstant affine linear functional equated to one. Remove goals disabled by the assignment and constant-true goals; if a constant-false goal remains, no model exists. Normalize each remaining goal as a(x)=b, with a a nonzero functional on V in an affine chart, b in F₂. Let q be the number of such goals (duplicates may be removed).

Let k≥1. If q < 2(2^k−1), then at most k slots hit every goal. Independently d+1 slots always suffice. Therefore the exact worst-case required number over q-goal banks in dimension d (allowing repeated goals, or q ≤2(2^d−1) when distinct) is

    K(d,q) = min(d+1, max(1, ceil(log₂(q+3))−1)).

Equivalently the smallest bank that can force k+1 slots has size 2(2^k−1), provided d≥k. The thresholds are **2,6,14,30,62,...**, not 2,4,8,16,... . We count witness slots, not the number of clauses or refutation steps.

Proof of upper bound: a uniform first point x₀ in A satisfies exactly half of each nonconstant goal on average. Choose it so at most m=floor(q/2) goals remain. No remaining goal has zero linear part. For a nonzero step v in V, the point x₀+v hits precisely the remaining goals with a(v)=1. Among the 2^d−1 nonzero steps, a nonzero a has 2^(d−1) ones, strictly more than half. Hence as long as m>0 a step exists hitting strictly more than m/2, leaving at most floor((m−1)/2). If q≤2^(k+1)−3, the first residual m≤2^k−2 and the next k−1 steps reduce it to zero. The constant or zero-dimensional case is already settled. This is constructive finite greedy selection. A more structural proof chooses affine bases, as below.

Lower bound: on a fixed k-dimensional factor, include both values of every nonzero linear form, 2(2^k−1) goals. For any ≤k selected points, their projections have affine span dimension at most k−1, so some nonzero linear form is constant on all of them. One sign is missed. Conversely k+1 affine-independent projected points hit every goal. To force exactly K for larger q add unused goals or duplicate existing ones; adding goals never lowers the minimum. Affinely spanning points in A also prove the independent d+1 upper bound. This establishes the exact threshold for all integers q≥0.

## Exact marked affine-flat decoder

Hitting a goal by any selected point is equivalent to the affine span of those points not being contained in its opposite (bad) hyperplane. Indeed a linear functional constant on every spanning point is constant on the entire span. Thus an optimal set can always be replaced by an affine basis of its span. The minimum is exactly

    1 + min dim W,
       over affine flats x₀+W in A with no containing bad goal hyperplane.

For each x₀, the admissible linear W are precisely those with W^⊥ avoiding the **actual nonzero forms missed at x₀**. Fixed x₀ therefore reduces to finding a largest subspace of the dual avoiding a marked set. Opposite signs of the same form cannot both be missed at x₀. This is an alternative exact algorithm, not an unconditional polynomial-time algorithm for all affine goal banks. When all goals are a symmetric ± bank, the choice of x₀ is irrelevant; the obstruction is exactly a projective blocking set. By contrast for general Boolean local clauses, even 2-CNF can realize an arbitrary graph G as pair-conflicts among positive goals by clauses (not x_u or not x_v) for uv in E(G). The minimum is then the chromatic number, because a slot can witness any independent set and no adjacent pair. So the logarithmic bound specifically exploits affine closure.

The affine argument keeps the base point fixed and uses differences, closely matching the named origin in the §9 hexagonal phase coordinates; but the geometric constraints, including color predicates and cardinality conditions, have not been shown affine. There is no claim of compressing the actual negative certificates or proving HN from this lemma.

## Exact finite replay

For d=1,2,3 enumerate every subset of the 2(2^d−1) signed nonzero linear forms. For every bank enumerate all nonempty point sets by increasing cardinality and test union of their goal witness masks. All 16,452 banks obey the sharp bound; every threshold is attained.

d=1: minima frequency 1:3, 2:1.
d=2: 1:23, 2:40, 3:1.
d=3: 1:863, 2:13,391, 3:2,129, 4:1.

The exact replay can be reproduced by assigning bit index 2(a−1)+b to each signed goal, for a in 1..2^d−1 coded as a binary vector. Point x witnesses the bit with b=popcount(a&x) mod 2. The union of masks is the slot-event set. The bank is hit iff all its bits belong to the union. Empty banks still require one slot under source semantics.

## Three archive lenses

Actual source draws at math commit 687c3017d0d196dd2b09f51bebb17da29016f407:
- [Euclid affine three-prime witness cutoff](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/euclid-affine-three-prime-sharp-odd-witness-cutoff.md): covering Boolean omissions by marked affine hyperplanes turns a resource question into a finite geometric one. Here it is their complements that must be hit jointly.
- [Gilbreath projective witness bank under codimension-two blackout](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/gilbreath-projective-three-witness-bank-under-codimension-two-blackout.md): actual named projective availability, not just marginal counts. Here the dual avoidance condition pinpoints exactly which form labels still matter after the first slot.
- [Weil linearized affine holonomy obstruction](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/weil-crypto141-linearized-affine-holonomy-rank-obstruction.md): each proper subgroup may possess fixed points although the whole group lacks one. A common affine span is likewise stronger than isolated positive observations.

Next source §9, pp36–46, with formal mesh and actual direction realizability kept distinct. Test whether identifiable XOR-only subbanks in actual Fan supply this compression, rather than assuming the whole local slot space is affine.
