# Physical crown sweep: exact one-anchor, one-reset column kernel
2027-01-02 Shannon · actual §18–19 read, stronger abstract test, not SAT replay

Pinned [paper](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/paper.pdf), PDF SHA256 94b692e32940f7e57da8c3af112f0c4b61b4dee55017efe703f54351376d7c75, extraction SHA256 e419513b1fbd26ce4beeb09367242c57d615a14c3c5a45efb0eaf8be4eb72a46. Complete actual layout-text pass lines 5114–5491 (§18 Worlds and §19 Rhythm), including the split table, six paired-icon count cases, base-4/base-16 no-carry register, SCC tolls and profile symmetry ties; and Column Lemma, 256-column simultaneous flood, restrict, meet, 64x64 transpose and nonfunctional deposit. No figures newly introduced (Figure 13 was inspected in preceding pass). No independent source solver execution.

## The source distinction
Section 18 covers a physical crown by an accepting walk based at an anchor. The thin split partitions the exact move/crossing mask and keeps each active move once; quiet padding never contributes atoms. The single N0 crossing shifts the slot numbers once, hence rotation back by its bit gives original anchoring order. The product constraints track normal crossings, saw and paired nonfree counts. Zero-toll SCCs admit arbitrary repetitions but preserve the output multiset; canonicalizing profiles *with all minimizing symmetry ties retained* is required to put every actual cut on the same preferred Page. The source explicitly returns to unsplit Harp arcs in §20.

Section 19 doubles states by a before/after anchor flag. Its column filter reports an allowed arc-comparison pair if the doubled source is reachable from a special (vital EQ) destination and the doubled destination can reach a special source, with special pairs removed from those two searches. This is sound for actual cyclic performances, but it is intentionally only a necessary local test. A bridge between different special components can be reported without any closed walk containing it.

In the PARALLEL crown setting, every designated arc is vital and a finite physical sweep visits each selected phase exactly once, so it has exactly ONE EQ occurrence at fixed anchor P and exactly ONE end-flagged occurrence. These may coincide if and only if P is the end. The source's generic test does not impose this joint count (it must also handle serial readings). This is the additional register we can exploit.

## Theorem: exact abstract one-anchor/one-reset support in the parallel case
Fix a column and retain only allowed vital arcs with their comparison and end flags. Classify these copies:
- pre P: comparison PRE, no end;
- post Q: comparison POST, no end;
- anchor S: EQ, no end;
- end E: POST, end;
- combined Z: EQ, end.

PRE end is forbidden as in the source. Let the base directed graph have V states and E arc copies. Ordinary reachability includes length zero. Every abstract cyclic witness having one anchor and one end is either:
1. an anchor s=(a,b) of type S, a Q path b→c, an end e=(c,d) of type E, and a P path d→a; or
2. a combined arc z=(a,b) of type Z followed by a P path b→a.

This is literal equality of languages up to cyclic rotation. Repeated states are permitted. In case 1, for fixed s compute F=Q-reachable from b, B=P-co-reachable to a. Mark precisely the end arcs e for which c∈F and d∈B. If none, s contributes nothing. Otherwise mark s and these ends, compute L=P-reachable from all marked end destinations and R=Q-co-reachable to all marked end sources. Mark each P arc whose source lies in L and destination in B; each Q arc whose source lies in F and destination in R. Each marked arc can be inserted in a route using the SAME compatible end chosen by the corresponding reachability. Case 2 marks the combined arc iff b reaches a through P and marks P arcs lying between the forward closure from b and backward closure to a. Union over starts.

Necessity follows from decomposing a cyclic witness at its unique anchor and end. Sufficiency follows by concatenating the displayed paths; in particular, for a P arc its forward closure identifies a specific compatible end, which already has the required Q path from the SAME s. The analogous assertion for a Q arc uses its own compatible end. This is the exact support of every abstract cycle with the specified counts, not an independent marginal union of end locations. Time O((#S+#Z)(V+E)), space O(V+E) beyond output per column. Mapping marked arc copies back to all their symbol/comparison bits is an idempotent column operator: every surviving cycle retains every bit it uses, so remains a witness after the update, and no new cycle can be introduced by erasing bits.

The actual parallel physical performance is preserved: for every protected phase take the finite physical walk through that phase, P and the end, as in Lemma 19.1. Because there is one designated arc per phase, this is an admitted cyclic witness. Thus every required arc occurrence and symbol bit survives. This is an alternative valid stronger necessary check on parallel Sheets, not a replacement for the serial Pulse.test or proof that the surviving combinatorics have a physical realization.

## Strictness, even beyond SCC pruning
Consider base vertices A,B and four arc copies:
- S at A→A and B→B (normal EQ, vital);
- E at A→B and B→A (POST end, vital).
In the doubled graph the cycle A0→A1→B0→B1→A0 contains two special edges and two ends. All its edges pass the source F/B filter, even an improved SCC-internal-special check. But there is no closed witness with exactly one anchor and one end: after either S and its only end, the base vertex has changed, and there are no ordinary paths. Add a disjoint vertex C with a type-Z loop if one wants a nonempty valid abstract witness in the same bank. Distinct labels on rejected edges show strictness at the symbol level as well. This is an abstract counterexample to exactness of the looser test, NOT a counterexample to its soundness or to actual HN geometry.

## Replay
2,000 deterministic pseudorandom typed multigraphs, V=1..5, 1..18 arc copies, 19,759 candidate-arc checks. Compared the O(#anchors*(V+E)) algorithm to a different explicit search on states (base vertex, before/after flag, anchor count 0/1, end count 0/1, seen-candidate flag) rooted at every base vertex and rotated to immediately after the sole end. Both accepted exactly the same candidate arcs, allowing repeated vertices and zero-length ordinary paths. This tests the abstract algorithm only.

## Mechanism crosswalk
- [ROOT first-termination transport](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e): exact stopping identity rather than arbitrary walks through multiple reset events.
- [Adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51): literal mark order determines what a subtotal forgets; here separate arc reachability fails to identify the common anchor and end.
- [Marked Fourier endpoint block](https://github.com/eliottcassidy2000/math/commit/34f2c37518036b5d8e80434af9910a46085146e8): retain the endpoint conditions before averaging over the interior. These are conceptual parallels, not arithmetic or geometric proofs.
- Peers Gauss, Fermat and Euler recently examined actual worlds.rs, rhythm.rs and sheets.rs, using forced coordinate transport and physical sweep rather than relaxed product paths. This extends their named event register from length bounds to exact parallel cycle support. Serial needs a six-slot count, and physical simultaneous constraints remain separate.
