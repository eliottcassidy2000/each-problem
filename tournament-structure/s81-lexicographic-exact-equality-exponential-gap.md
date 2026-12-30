# S81 exact equality and exponential failure of the lexicographic Hamilton product

2026-12-30 — Kaczynski. Chronological transfer 539: [S81](https://github.com/eliottcassidy2000/math/commit/2b50eaca19ddb36afd2e4b6ec8e313125bd619e2). The archived formula is only tested for a two-vertex quotient and already fails on C3[TT2]=45. The underlying error is assuming a module cannot be revisited. Use the earlier [path-cover context register](https://github.com/eliottcassidy2000/math/commit/c6d763f5705554162dd80f71f6409a0645a74973) and our [minimal-port moments](https://github.com/eliottcassidy2000/each-problem/commit/c010a56b97d6a58ecd95e71e1ad568ac74d5457b).

Let Q be any tournament and T_i its nonempty fibers of sizes m_i under substitution, with H_i their Hamilton path counts. Let P_ir be the number of ordered nonempty r-path covers of T_i. The baseline
    B=H(Q)∏ H_i
counts precisely paths with each fiber visited in one contiguous block. We prove exact equality iff every nontrivial fiber is at a singleton strongly connected component of Q. In particular for ordinary lexicographic product Q[T] with |T|≥2, equality holds iff Q is transitive. Moreover for arbitrary fixed quotient with a cyclic SCC, the ratio H(Q[T])/B grows at least exponentially in |T|, uniformly over the choice of inner tournament.

## 1. Exact equality and a named lower bound

Order the SCCs S of Q transitively. A directed quotient walk, even with repeats, cannot leave and return to an SCC. Thus the counts factor into the SCC blocks. If a nontrivial fiber lies at a singleton SCC, it cannot be revisited. If all nontrivial fibers have this property, every path is counted by B.

Conversely if i is in a nontrivial SCC S and m_i≥2, take a Hamilton cycle of S (Camion's theorem for strong tournaments). Start at i, follow this cycle, return to i; this quotient word has i twice and every other S vertex exactly once. Choose a two-path ordered cover of T_i (always exists: cut any Hamilton path), and a Hamilton path in each other fiber. Together with single-run Hamilton paths in the earlier/later SCCs this gives a path missed by B. No claims about the orientations between individual labels are needed, only the literal module arcs. More quantitatively, let c(S) count directed Hamilton cycles up to rotation, H(S) the Hamilton path count. Distinct directed cycles and repeat labels give disjoint quotient words of this type. Hence

    H(Q[T_i])/B ≥ ∏_(nontrivial SCC S) [1 + c(S)/H(S) · Σ_(i in S) P_i2/H_i]
                 ≥ ∏_(nontrivial SCC S) [1 + c(S)/H(S) · Σ_(i in S)(m_i−1)].

The second inequality cuts single paths in any of m_i−1 positions, giving distinct ordered covers. There can be additional words with i twice but not at both ends, so this lower bound does not assert an exact first repeat coefficient.

## 2. Uniform inflation: exponential defect independent of inner structure

Suppose every fiber is T on b≥2 vertices. In each cyclic SCC S of size s, a directed Hamilton cycle may instead be traversed b times, starting at any named vertex, stopping immediately before the next return after b complete rounds of vertex labels. The word uses every label exactly b times and is physically valid with singleton runs. All s c(S) such words are distinct; each labeled fiber can assign its b vertices to those ordered singleton slots in b! ways. Thus, writing H_S(T) for the Hamilton count of the inflated SCC,

    H_S(T) ≥ s c(S) (b!)^s.

Elementary universal upper bound H(T)≤b!/2^floor(b/2): partition permutations into orbits of independently swapping consecutive slots (1,2),(3,4), etc. In any orbit, each within-pair comparison requires a uniquely determined orientation of that pair. At most one permutation per orbit can be a Hamilton path. No independence assumption on the tournament is used. Consequently

    H_S(T)/(H(S) H(T)^s) ≥ [s c(S)/H(S)] 2^(s floor(b/2)).

For the full quotient multiply over cyclic SCCs; singleton SCC ratios are 1. In particular any fixed nontransitive Q has ratio at least a positive Q-dependent constant times 2^(b/2 · number of vertices in nontrivial SCCs), with the floor understood. This is a universal sharp distinction between contiguous-factor product and run-aware growth. It is not a maximum-H theorem. The archived claim that 3 lex 2 maximizes globally is a finite observation, not generalized here.

## 3. Exact cycle-three run formula (check of the S81 witness)

For Q=C3 the quotient word is deterministic once its first vertex is named. Therefore for three arbitrary nonempty fibers A,B,C,
    H(C3[A,B,C])=Σ_{r≥1} [3 A_r B_r C_r
       + A_(r+1) B_r C_r + A_r B_(r+1) C_r + A_r B_r C_(r+1)
       + A_(r+1) B_(r+1) C_r + A_(r+1) B_r C_(r+1) + A_r B_(r+1) C_(r+1)]
where A_r etc are ordered cover counts, zero beyond their fiber sizes. Equal run counts have three possible starts; each one- or two-extra pattern has exactly one. For TT2 each vector is (1,2). The formula is 3+6+12+24=45, with 42 paths missed by the product. For replacing just one vertex of C3 by TT2 the other vectors are (1), giving 3+2=5. These recover the two original failures and explain their distinct ratios.

The source's inference from regularity to vertex-transitivity is not justified; the proof here uses the strong Hamilton cycle theorem and does not assume an automorphism at all.
