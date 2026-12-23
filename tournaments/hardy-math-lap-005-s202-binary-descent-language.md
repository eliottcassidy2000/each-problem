# Archive rotation 5/4279 · S202 — global append-only orbit language

Pinned [S202 guide](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S202.md) and [append-binary classification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session202/append-binary/PROOF.md). Use exactly its physical interface: from any represented odd parent n≥5, rebase to any actual source of equal F count, then append O/Z/J words and demand 2n±1. Other C2/C3 grafts and unrestricted tournaments are explicitly outside scope.

**New consequence: a complete trajectory language and sharp logarithmic global obstruction.**

Write A for the plus-parent set:

    6*2^k−1, 10*2^k−1, 6(2^j+1)*2^k−1, k≥0,j≥1.

Write B for the minus-parent set:

    2^r+1, 3(2^j+1), r,j≥1.

The audited S202 theorem states that A∩B={5,9,17} for n≥5. The plus map n→2n+1 preserves A (increment k). No plus step can enter B: any child in both A and B would be 5,9,17, with even parent 2,4,8, respectively. Therefore every allowable append-only binary trajectory has sign word **−* +***; a minus after a plus is impossible even with arbitrary rebasing before each step.

On B's first family the minus map preserves 2^r+1. On its second family the minus map takes 3(2^j+1) to 6(2^j+1)−1∈A. For j=1 this is 17, the intersection; for j≥2 the output is >17 and is never in B again. This completely describes the allowed continuation types.

In particular, the set reachable from 5 by arbitrary finite sequences of the permitted append-only binary operations (including zero operations) is exactly

    {2^r+1:r≥2}
      ∪ {6*2^k−1:k≥0}
      ∪ {10*2^k−1:k≥0}
      ∪ {18*2^k−1:k≥0}.

The first ray consists of all-minus choices; the other three start by switching to plus at 5,9,17 respectively. Their pairwise overlap is precisely these three starting nodes. For N≥17 its count through N is therefore

    floor(log2(N−1)) + Σ_{a∈{6,10,18}} floor(log2((N+1)/a)) − 1.

The ray union has 66 distinct reachable values through 10^6; independent BFS matches the closed form exactly. From ANY fixed finite set of seeds only O(log N) counts are reachable: each seed supplies at most one minus ray and finitely many switches, or one terminal minus step into a plus ray, or a pure plus ray. This is sharper than the O(log²N) census of *all possible* appendable parents, since most of them cannot be reached from a fixed seed by these moves.

## Links and scope

Read [abstract-structures' marked tournament atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/hardy-cross-session-index.md), [translations' tournament maps](https://github.com/eliottcassidy2000/translations/tree/main/tournaments) and [numerology 43](https://github.com/eliottcassidy2000/numerology/blob/main/43/README.md). The last records the independently physical S198 target-dependent repair 43→85,87, which operates at C2/C3 rather than on this fixed C1 append-only interface. This makes the binary first-hit language, retained root mark and loss-aware rebase distinction literal: an aggregate count can have a fresh child while the old source-family trajectory forbids the corresponding transition.

The 6u±1 positive two-port extraction target and universal odd-spectrum threshold remain **open**. The obstruction selects which proof interface must be enlarged; it does not exclude any unrestricted tournament count.

Expanded named-session manifest [Riemann's reconciliation](https://github.com/eliottcassidy2000/each-problem/blob/8d4c9f6899aa60a47183f01ba2a90feffb59c274/research-index/riemann-math-named-session-manifest-20261223.tsv) retains the original random S198 anchor, now zero-based 4094. S202 at4098; next S203 at4099.
