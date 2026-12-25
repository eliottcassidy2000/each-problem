# Two-slot cycle lower bound: exact local equality test

Transfer S299, 2026-12-25. [Pinned source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session299_three_and_two_holes_20261113/README.md). The source counts marked excursion words a_k and proves a_2≥P·c_v, where c_v counts simple directed cycles through v in its SCC S, and P is the product of Hamilton counts of the other SCCs.

**Theorem.** Equality holds if and only if both of the following are absent:
1. two directed triangles through v intersecting only at v;
2. a directed triangle through v and a disjoint directed triangle lying entirely in one of its in/out-neighborhoods inside S.
Thus equality is decidable by two literal forbidden rooted configurations on at most six sites (within S), independently of H or the total cycle count. For a singleton SCC both conditions are vacuous.

Proof: let O=N⁺(v)∩S, I=N⁻(v)∩S. The return graph G has edges O→I. For a named simple cycle D through v, remove its vertices, leaving O_D,I_D. The cycle-census proof in S299 bijects two-slot words with D and a prefix ending in I_D and suffix starting in O_D, partitioning all residual vertices; empty factors permitted. The default split yields H(I_D)H(O_D) words, hence at least one. If either shore is nontransitive it has a directed triangle, which has three paths extending injectively by insertion, so the default split gives more than one.

If a residual crossing x→y exists (x∈O_D,y∈I_D), there is a second split: add x to the prefix, keep all I_D there, and put the remaining O_D in the suffix. Take any Hamilton path on I_D and insert x immediately before the first vertex it beats; such a vertex exists (y), and the resulting prefix ends in I_D. Likewise moving y to the suffix works by the converse insertion argument. In fact distinct residual out-endpoints give distinct prefix splits and distinct residual in-endpoints give distinct suffix splits. These two new families cannot equal one another or the default split. Therefore, after multiplication by P,
a_2/P ≥ Σ_D [ H(I_D)H(O_D) + |O_D with a crossing| + |I_D with a crossing| ].
If no residual crossing exists, all arcs I_D→O_D. Then a prefix ending in I_D cannot contain O_D and a suffix starting in O_D cannot contain I_D, so **the default split is exact**.

Every directed cycle through v includes a crossing edge O→I; that edge plus v gives a directed triangle in D. Thus a residual crossing for some D exists iff two disjoint edges in G exist, equivalently condition 1. If a residual shore is nontransitive for some D, its triangle is disjoint from the root triangle contained in D. Conversely a pair in condition 2 presents a residual triangle when D is the root triangle. This proves necessity and sufficiency.

In particular, when the matching number is one (the nonempty star case), there can be no residual crossings; regardless of internal shore cycles we get the exact formula a_2=P Σ_D H(I_D)H(O_D). This is sharper than merely knowing a_3=0. At matching number one, condition 2 alone detects strictness. For cyclic triple substitution H'−3H=6(a_2+a_3), so normalized surplus equals 6 c_v exactly iff the two configurations are absent. This extends the source's triangle SCC equality example without claiming arbitrary-target supply.

## Exact replay

For every labelled strong tournament n=3,4,5,6, at fixed root 0, enumerate every allowed word containing each exterior vertex once and root twice with nonempty intervening run; separately enumerate every simple directed cycle through root and the two forbidden patterns. Test (a_2=c_v) iff both patterns absent. Results (n, strong boards, equality, matching number 1):
(3,2,2,2), (4,24,24,24), (5,544,376,376), (6,22320,5200,9280).
Total 22,890 checks. Direct word/cycle tests did not use the cycle splitting formula. At order six 4,080 matching-one boards are strict, so the return matching alone loses the shore obstruction.

## Cross-archive lenses

- [Case B edge-fixing computation](https://github.com/eliottcassidy2000/math/commit/c0d053e29c8a41500ea78b871ff6015055d89f33): fixing named endpoints constrains residual out-neighborhoods before orbit enumeration; likewise the two slots retain a marked root before counting exterior runs.
- [Offset-forcer vs free-rider correction](https://github.com/eliottcassidy2000/math/commit/0184c1b687c31f15b1e1a687b1f79826aab9319f): adding a literal crossing can force a new legal split rather than leave the existing certificate unchanged. This analogy does not turn LRC's sampled compressed floor into a theorem.
- [One-sided recursion audit](https://github.com/eliottcassidy2000/math/commit/cef0e4e3a96f84821663cbf04016f3ebcac14028): separate exact branching identities from inferred stochastic laws; here a_2 has a genuine finite branching ledger and not an independence assumption.
- Peer [protected-cycle deletion batches](https://github.com/eliottcassidy2000/each-problem/commit/670890560694c332e82c15877f97b56ca3f0520e) keeps the actual directed triangle as a mark; the present obstruction is its compatibility with a disjoint shore triangle or an additional return triangle.

Next: obtain an exact finite forbidden-pattern equality test for the matching lower envelope a_{r+1}≥P r! M_r for r≥2, accounting for longer excursions and leftover integral path counts.
