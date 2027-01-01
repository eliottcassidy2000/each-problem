# Sharp weighted connectivity of the six-site one-gap H2 founders

Source: Jan 1 Slack independent six-site census and integral replays (the three reps with missing {4,5} are given in message 1798786225.137509). This note sharpens the actual transitive inflation construction, not the complete-tournament conjecture.

Write A=[40,25,3,4,13,14], B=[60,49,34,22,4,8], C=[52,29,16,5,8,14], with bit j indicating the arc i->j. For each of all 64 possible deletion masks compute reachability in the surviving quotient. The inclusion-minimal **nonempty nonstrong** deletion sets (with at least two surviving vertices) are respectively:
- A: {0}, {1}, {2}, {3,5}
- B: {1}, {2}, {3}, {0,5}
- C: {0}, {3}, {4}, {5}.

Replace each vertex by a transitive tournament of positive size w_i. The original graph is a deformation retract via sink collapse (peer GLMY argument), so H2=Z remains. Keep w_4=w_5=1 so exactly one pair is missing. A cut which deletes fewer than the minimum sum of w_i over the listed sets cannot fully empty a nonstrong deletion pattern; the surviving quotient with >=2 vertices is strong and its routes lift between and within modules. A cut leaving only one module cannot cost less: every all-but-one deletion set contains one of the displayed cuts, as the lists directly show. Conversely each displayed set can be emptied to leave a nonstrong quotient, which is nonstrong upstairs (project any directed path). Thus the exact strong vertex connectivity is
A: min(w0,w1,w2,w3+1);
B: min(w1,w2,w3,w0+1);
C: 1.
Consequently for n>=6 the maximum over A or B such inflations at fixed n is floor((n-1)/4): for k>=2 choose A weights (k,k,k,k-1,1,1), size 4k+1, and spend any remaining vertices in arbitrary inflated core modules. Necessity follows from the four literal inequalities. At k=1 all weights one suffice. This improves the earlier symmetric 4k+2 order construction by one vertex and proves *optimality within these founder inflations*. It makes no claim about more general one-edge-missing oriented graphs. For C the single-endpoint cuts forbid connectivity >=2 while keeping the missing pair single.

Replay: for each A,B,C and each subset D of six vertices, iteratively union the outgoing neighbors inside the complement, starting from every remaining vertex, and record a failure iff any start misses a remaining vertex. Keep only inclusion-minimal failures. This is 192 exact tiny quotient reachability checks. Three related archive lenses: [conductance and marked cuts](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L41272-L41276), [relative good vertices](https://github.com/eliottcassidy2000/math/commit/f22f76c31092bfbf790d177a1c96917ef4ba75c6), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871).
