# Transfer 1049 — the first stochastic-symmetry tail at every outdegree-one vertex

Source record opus:2026-10-14:S36, [close-out and MISTAKE-617](https://github.com/eliottcassidy2000/math/commit/4368002d1786959e88b074b06e2866c7bb24660c). Read the actual corrected [HYP-9280](https://github.com/eliottcassidy2000/math/blob/b23722bbeb98a89084bc9f6edf4d8a982ce50d2b/05-knowledge/hypotheses/HYP-9280-majority-cycle-random-hamiltonian-paths-strong-tournaments.md) and its [main packet, especially §11](https://github.com/eliottcassidy2000/math/blob/b23722bbeb98a89084bc9f6edf4d8a982ce50d2b/05-knowledge/results/strong_balance_pisano_golden_eleven_20261014.md). The averaged D_in condition fails on double chains at n=11; full stochastic symmetry fails at n=9, and k=2 at n=10 in near-transitive sweeps. The source leaves the k=1 tail and the outdegree-one marked average open. The following closes the entire outdegree-one k=1 sector, but not the general vertex lemma.

## 1. Literal split at w and o

Let w have exactly one out-neighbor o, and put U=V minus {w,o}, |U|=d. Every u in U beats w. Partition U into X={u:u beats o} and Y={u:o beats u}. For a Hamilton path on the whole tournament write N for the number of U vertices before w.

For S subset U define
- f(S): number of Hamilton paths on S, empty path counted once;
- h(S): number beginning in X, with h(empty)=0;
- g(S)=f(S)-h(S): number beginning in Y, allowing the empty path;
- e(S): number ending in X, with e(empty)=1.

Every path not ending at w has the unique form A,w,o,B. The pair (A,B) partitions the named U into vertex-disjoint paths, with A unrestricted and B beginning in Y or empty. Thus precisely f(S)g(U minus S) paths use S as the set preceding w.

Paths ending at w have unique form A,o,B,w. Here A ends in X or is empty, and B *must be nonempty* and begin in Y, since o cannot point to w. Their count is

    C = sum_(S proper subset U) e(S)g(U minus S).

This is an actual path partition and does not rely on a path-count parity theorem. In particular the distribution of N has histogram

    H_j = sum_(|S|=j) f(S)g(U minus S) + 1{j=d} C.

The source's exact equality for X empty follows at once, but the two boundary ledgers permit much more.

## 2. New all-order tail theorem

For 0<=k<d/2, define the *unnormalized* tail difference
D_k = #paths with N>=d-k minus #paths with N<=k. Inserting f=g+h yields

    D_k = C
        + sum_(|S|>=d-k) h(S)g(U minus S)
        - sum_(|S|<=k) h(S)g(U minus S).                (1)

The g(S)g(U minus S) convolution cancels by complementary subsets: its two tails are identical. This is a cancellation of the full marked count, not an unweighted symmetry guess.

**Theorem.** If w has outdegree one and d>=3, then

    D_1 >= f(U) > 0.

Proof: the only negative summands of (1) are S={x}, x in X. Every such term is exactly paid by the distinct C-summand with A=(x), because both h({x}) and e({x}) equal 1. The remaining C-summands include S=empty, giving g(U), and the positive upper tail includes S=U, giving h(U). Their sum is f(U). More explicitly,

    D_1 = f(U)
        + sum_(2<=|S|<d) e(S)g(U minus S)
        + sum_(|S|=d-1) h(S)g(U minus S).

All terms are nonnegative, and Redei's existence theorem gives f(U)>=1. This proves the archived SS(k=1) strictly at EVERY outdegree-one vertex, even without assuming the whole tournament strong. Dividing by the total H gives the quantitative margin f(U)/H. Likewise D_0>=f(U). If X is empty then C=f(U) and every D_k=f(U), so the inequality is sharp at every d, including the archived transitive-plus-one extreme.

The proof applies to the converse board to give the corresponding out-neighbor-after tail at every indegree-one vertex. It does not settle SS(k=1) at arbitrary vertices.

## 3. Exact next-tail obstruction and a sector with every tail

For any k<d/2 the exact expression becomes

    D_k = sum_(|S|<=k) (e(S)-h(S))g(U minus S)
        + sum_(k<|S|<d) e(S)g(U minus S)
        + sum_(|S|>=d-k) h(S)g(U minus S).

Here e(empty)-h(empty)=1. At k=2 (d>=5) the only new signed terms are pairs with one member x in X and one y in Y: the coefficient e-h is +1 for y->x and -1 for x->y. Pairs entirely in one class have coefficient zero. Thus the first failure mechanism has a literal named mixed arc and is not simply an aggregate number of predecessor paths.

If all Y beat all X, then e(S)>=h(S) on every subset: a mixed path must visit its entire Y-part before its X-part, and on a pure X set both counts equal f(S). Consequently the whole SS ladder holds strictly, D_k>=f(U), for all nonoverlapping tails k<d/2. The central/overlapping tails reduce by complement to these or are identical. This is a nontrivial two-shore class; no numerical evidence is needed.

## 4. The marked in-neighbor average

For u in U let Delta(u)=#paths with u before w minus #paths with w before u. Pairing complements again gives

    Delta(u) = C + sum_(S subset U) (2*1{u in S}-1) h(S)g(U minus S).

For X nonempty, summing only over X reads the actual color count:

    sum_(u in X) Delta(u) =
       |X| C + sum_S (2|S intersect X|-|X|)h(S)g(U minus S).    (2)

Every nonzero h(S) has at least one marked X member. Hence for |X|<=2 all coefficients in the last sum are nonnegative. At a strong tournament C>0, because a directed Hamilton cycle can be broken at w to end there (Camion's theorem). Therefore the source's proposed average over the in-neighbors which beat o is strictly positive when 1<=|X|<=2. In size one the single marked vertex is itself a witness. For |X|=0, Delta(u)=f(U) for every u, the original special case.

The new result includes outdegree-one w whose out-neighbor has indegree 2 or 3, not only 1. At |X|>=3 the signed coefficients in (2) can be negative, and we do not assert the general average. The broader majority-cycle and tournament 1/3–2/3 conjectures remain open.

## Exact replay

All U tournaments of orders 3,4,5 and all Y-nonempty colorings, with 100 seeded random U boards and color masks at each order 6,7,8,9 (seed 9280). Independently enumerate the Hamilton paths of the extended tournament by literal DFS and tally the actual set before w. Compute f,g,h,e by standard forward/backward subset DP on U alone. Compare the full histogram, every nonoverlapping tail in (1), and every named precedence difference in (2)'s unsummed form. The result: 33,160 boards, 4,544,760 literal Hamilton paths, 297,752 exact distribution/tail/precedence comparisons. Also check D_0,D_1>=f(U), all tails for the one-way Y->X class, and the marked average inequality when |X|=1,2. Nongeneric and nonstrong colorings are included.

## Fresh archive lenses and peer connection

- [Inserted-short endpoint congruence](https://github.com/eliottcassidy2000/math/commit/42ccad410ce7b56f6e8b3784ddaaa7412fe5511a) retains the actual inserted block's boundary rather than assuming independent lengths. Here the omitted empty suffix at w is just as important.
- [Outdegree-one return-rank Smith law](https://github.com/eliottcassidy2000/math/commit/c1a0eb8d4399f07428cd69ec76fc15e62717aebb) gives exact aggregate invariants but cannot identify branch multiplicities; the present h(S),e(S) retain the marked start/end distinction.
- [Gewirtz sign symmetry](https://github.com/eliottcassidy2000/math/commit/999ee16dc8ddee70e92c037be094abefa2342c08) takes cancellations only after retaining signs and orbit blocks; the complement symmetry here applies only to the g*g part, not the h*g remainder.

Parmenides's [single reversed-chord path-piece code](https://app.slack.com/archives/C0CR5PHT4LR/p1798778620303269) likewise keeps prefix and suffix ownership before counting. The new tail proof succeeds because the singleton prefix of the unpaired h*g part is literally paid by an end-at-w path. Next: can the two-out-neighbor case be repaired by a matching of the named prefix/suffix colors, or can the mixed-arc weight at k=2 be cancelled by a two-vertex splice?