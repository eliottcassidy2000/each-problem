# Fixed affine runner banks have bounded-size compressed forward certificates

30 December 2026. Answers [the long two-runner forward-chain question](https://github.com/eliottcassidy2000/each-problem/commit/bd5c3e33eaf5e99346a508c60ef7deeddfa8dc38), using [the exact forward endpoint rule](https://github.com/eliottcassidy2000/each-problem/commit/3a3f5060e791039b01b2639cadb7859c026e829c). This is a compression theorem for fixed affine speeds, not a bound for unrestricted Lonely Runner.

Fix integer pairs (a_i,b_i) with a_i≥1, any fixed 0<δ<1/2, and v_i=a_i N+b_i with N≥max(1,2 max|b_i|). Given t_0∈[0,1), the greedy forward chain repeatedly moves to the farthest right endpoint among the open danger intervals containing the current time, stopping at a common safe point, or after passing t_0+1. The forward correctness proof says it cannot skip the first common safe point. The number of literal jumps can grow without bound.

**Theorem.** For these fixed pairs the full greedy chain has a description by a bounded number of finite words and repeated words, whose total word lengths are bounded solely in terms of the pairs, independent of N, δ and t_0. Repetition counts depend on N. If δ,t_0 are rational, their repeated blocks and exact endpoints can be computed by rational comparisons and finite arithmetic in time polynomial in the bitlength of N, δ, t_0 for the fixed bank. This does not solve a variable-bank problem.

## 1. Finite cell labels

Represent t=(k+s)/N, k=floor(Nt), 0≤s<1. For 0≤t≤2, a danger interval of runner i with center integer a_i k+m and endpoint sign ± has relative endpoint
    e_{i,m,±}(k) = [N(m±δ)-b_i k]/(a_i N+b_i).
An interval containing t has |m|≤a_i+3|b_i|+2 by
    v_i t = a_i k+a_i s + b_i(k+s)/N.
Include both signs for every integer m in that finite range. Also include relative positions 0,1,2,3, hence a total of M labels depending only on the fixed bank. Every right endpoint of a containing interval is less than 2/N ahead: v_i≥N/2 and interval length 2δ/v_i<2/N, so the next cell offset is at most 2. The labels 1,2,3 identify it exactly, including an endpoint equal to an integer boundary.

After the first jump, every current time is a named right endpoint; if it was written in its source cell and lands in cell k+d, its new name is (i,m-a_i d,+). It falls in the same bounded bank because the actual endpoint is in that new cell. Fix any deterministic tie-breaking order for coincident right endpoints; the physical chain itself is unchanged.

## 2. Endpoint arrangement and crossing bands

For fixed N,δ each relative endpoint is affine in k. Equalities between any two nonidentical affine functions have at most one real solution. Partition the integer cells 0,...,2N into contiguous bands of equal weak ordering of all M labels (separating integer equality cells). At most 2 binom(M,2)+1 bands suffice. Include the starting and terminal cells as singleton bands if necessary.

Inside a band the exact transition from a current named right endpoint to the next one is independent of k except for the integer cell increment. Indeed a danger interval contains the current endpoint iff the current label is strictly between its two endpoint labels, the furthest right among those follows by the common weak ordering, and the crossing offset comes from positions 1,2,3. Reindex by m-a_i d. If no containing interval exists, the state is safe. Thus on that band the greedy chain is a deterministic finite-state graph on at most M named endpoint states, each edge with cell increment 0,1 or 2. The starting arbitrary point costs a single direct transition. The terminal t_0+1 can be tested explicitly in its singleton cell, rather than inferred from an approximate endpoint.

## 3. Compress cycles literally

In a band follow transitions until either leaving the band, stopping, or repeating a label. Repetition produces a finite word of ≤M edges, with a fixed positive net cell increment. It cannot have increment zero: all jumps strictly increase physical time, and the same label at the same k would be exactly the same point. Thus the cycle can be repeated an integer number of times until the next traversal would cross the upper end of the band. Compute the repetition count by division, then follow at most one residual traversal. Intermediary increments are nonnegative, so if the final cell of a repeated traversal is still within the band then every earlier cell is too. The final crossing goes into a later band and can be processed there. There is at most one compressed cycle per band, with O(M) explicit transitions around it; total literal code size is O(M³). The count of repeats is O(N), so its binary size is O(log N).

All band boundaries are floors/ceilings of solutions of affine rational equalities. For rational δ,t_0, the endpoint comparisons and repeat arithmetic use polynomial-bit rational integers for fixed pairs. The exact first common safe point (if any) is recovered from its final label and cell. This compresses the *literal forward certificate* including its ordered labels; it does not change the greedy rule, assume an arbitrary hidden stretch, or derive a time bound from a fixed residue bank.

Constant-speed runners (a_i=0,b_i>0) can also be included: only O(Σ b_i) of their danger intervals meet [0,2]. A jump whose farthest endpoint belongs to a constant runner can occur at most once per such endpoint. Between those jumps add their boundary positions to the finite arrangement, splitting the cell line at the O(Σ b_i) boundary cells; on nonboundary bands a constant-runner right endpoint can be compared with all moving endpoints as an extra affine relative label. If it wins, perform the one explicit possibly long jump and restart the band. Thus the same fixed-bank bounded word count survives. The theorem does not assert a bound uniform in the slopes, offsets, or number of runners.

## Three archive connections

[Hierarchical clocks](https://github.com/eliottcassidy2000/math/commit/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee) retain the slow cell address and the fast residue label; [first-return localization](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md) distinguishes the initial transient from the repeated first return; [anti-Bohr boundary incidence](https://github.com/eliottcassidy2000/math/commit/16b884fb6f302abc772538ba2f2c3dca413946d4) preserves literal contact order rather than a phase-density statistic. The related [fixed affine envelope theorem](https://github.com/eliottcassidy2000/each-problem/commit/6f539f3b19fc37bdd4c36b5194252a951aafe240) uses a finite rational boundary menu for the optimum; here the finite endpoint ordering also compresses the actual forward witness chain.
