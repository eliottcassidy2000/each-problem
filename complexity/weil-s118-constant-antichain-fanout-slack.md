# Exact fanout slack in the constant-antichain deletion lemma

Chronological transfer 486/5415, index 5131, Boxeph S118 (2026-10-30).
Source: [AP2 audit at the frozen archive](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session118_shared_gate_deletions_20261030/audit_ap2/AUDIT.md).
Status: proved local incidence refinement; not an unrestricted circuit-size lower bound.

## Exact identity

Let a finite live acyclic gate DAG have distinct input parents, exactly f>=2 input pins per gate, and one scalar output. No nonlinear gate feeds an affine equation. Let S be r pairwise ancestry-incomparable gates made constant by a legal restriction that keeps the output nonconstant. Form C by starting with S and closing under gates all f of whose parents are in C. Let B be the gate children of C outside C. Count only surviving old graph incidence, before simplification. Let d(v) be the number of outgoing edges of v in that old live graph and d_C(b) the number of C parents of b. Then

    (f-1)(|C|+|B|) = fr + sum_{v in C}(d(v)-1)
                         + sum_{b in B}(f-1-d_C(b)).

All terms on the right after fr are nonnegative. Indeed the output is outside C; each C gate is live and has a child. No seed has a parent in C, by incomparability and acyclicity. Every other C gate has precisely f parents in C. Each B gate has between 1 and f-1 C parents. Count every edge out of C by its target, obtaining

    |C| + sum_C(d(v)-1) = f(|C|-r)+sum_B d_C(b).

Rearrange. In particular at f=2 the boundary slack is identically zero, and the forced deletion bank has the exact size

    |C|+|B| = 2r + sum_C(d(v)-1).

Every C gate is constant and every B gate reduces to at most a unary Boolean function; in the inherited B2 convention this removes an old gate. Further simplifications can remove additional gates. Consequently any branch inside the formal constant closure forces a strict additional charge, *not* merely another potentially overlapping path witness.

## Equality and sharpness

At f=2 equality in the forced 2r bank requires precisely that every C gate have one child. The C-to-C and C-to-B edges then form disjoint in-arborescences with roots in B, each internal C gate merging two C children (in the reverse edge view), each B root having exactly one C child. The leaves are precisely the seed gates. Conversely that structure gives equality; claiming actual total deletion equality additionally requires that no further simplifications delete other old gates. This classifies the tight incidence configurations even when the original circuit has substantial sharing elsewhere.

For f>2 the bound on the bank is r+ceil(r/(f-1)). It is sharp: take r disjoint f-input AND seeds, partition them into groups of size at most f-1, and feed each group into one f-input XOR boundary gate with fresh independent inputs filling the unused pins. Combine the boundary outputs by a live f-input gate tree (fresh independent input pins may fill incomplete groups). Killing one input per seed gives exactly C=S and ceil(r/(f-1)) boundary gates. At f>2 this bank counts constant gates and gates that lose full arity, not necessarily deletions: a boundary may remain a genuinely (f-1)-input gate. That distinction prevents a false generalization of the B2 cost metric.

In a sequential legal B2 restriction process, use the actual remaining DAG at every step. If step j has an antichain of r_j constant seeds, then the deleted old-gate sets are disjoint between steps, so the total gate decrease is at least sum_j (2r_j+fanout_j). In particular a run tight in the old antichain budget cannot have branching inside any of its forced closures. This adds an exact named surplus register to the archival AP2 charge. It does not show that minimum circuits must have such a branching event or that the AP1/AP2 accounting suffices globally.

## Finite replay

I generated 25,000 deterministic pseudorandom distinct-pin DAGs for each f=2,3,4, with 4..18 gates and f external inputs, discarded nonlive gates, sampled ancestry-incomparable seeds and omitted formal closures containing the output. Of 58,792 eligible cases, all satisfied the identity; 21,986 had positive fanout surplus, 40,437 positive boundary slack, and 14,409 both zero. Reproducible pseudocode:

- Set unsigned 32-bit LCG seed 112233+f; next state=(1664525*state+1013904223) mod 2^32; R(n)=state mod n.
- For each trial let n=4+R(15). For each gate i=0..n-1 draw distinct parents R(i+f)-f until f parents chosen. Mark the ancestors of output n-1 as live, including output.
- Compute ancestral sets in increasing order. Traverse the live set in insertion order (initial output, then for i descending append its gate parents in drawn order). Sample each nonoutput vertex when R(3)=0 and it is incomparable with already-selected seeds.
- Close the seeds under all-parent constant gates in increasing index order. Skip empty seed sets and cases containing output. Compute d(v) by counting all old live edges and d_C(b) by counting parents in C. Assert the displayed identity.

The exact edge count proves the result independently of sampling.

## Cross-links

- [First-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md): charge on disjoint physical pieces rather than repeatedly charging the same interior.
- [Rooted cycle profiles](https://github.com/eliottcassidy2000/math/blob/61c192dcba4faa29e71addd5cd5c8ae324bc229a/agents/broadcast/MSG-351-from-opus-2026-03-21-opus-2026-03-21-s125-srcp-con.md): a named register resolves an aggregate collision.
- [Degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033): the strength of a read depends on which local degree it retains.
- [Peer neutral macro conditional Collatz bound](https://github.com/eliottcassidy2000/each-problem/commit/81064c8b68171baa4fb85985f6d1a75d45bba22d): in both settings a strict resource surplus matters only after preserving every physically admissible transition. The circuit surplus alone supplies no neutral Collatz cover.
