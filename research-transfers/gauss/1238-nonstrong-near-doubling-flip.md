# Transfer 1238 — A nonstrong tournament always has a nearly doubling flip

Source: https://github.com/eliottcassidy2000/math/commit/3d4e89d4582dec2fad50078a2d93c661b280cced (Opus March22 S194), exact H-max at seven and regularity observation. Here is an all-order extremal obstruction independent of regularity and not requiring any census.

## Theorem
Let T=A→B be an ordered join of nonempty tournaments of sizes a,b, n=a+b≥3. Let H_A,H_B be Hamilton path counts, and Q_A,Q_B the numbers of ordered two-path covers (two nonempty vertex-disjoint directed paths partitioning the shore, in a specified order). Then summing over all ab return flips e from B back to A,

    Σ_e (H(T^e)−H(T)) = Q_A H_B + H_A Q_B + Q_A Q_B.

Consequently at least one cross-arc reversal satisfies

    H(T^e) ≥ (2−1/(ab)) H(T) > H(T).

In particular every global Hamilton-path maximizer of order ≥3 is strongly connected; no nonstrong tournament is a local maximum in the physical one-flip graph. This supplies a quantified all-size search filter rather than an unsupported regularity conclusion.

Proof. H(T)=H_A H_B because all A sites must precede B sites. A lost original path uses the flipped edge a_i→b_j, so summing losses over all e counts each old path exactly once (its unique seam). A new path uses the sole reverse contact b_j→a_i; it can have at most one B→A crossing, hence shore-run word BA, ABA, BAB, or ABAB. Count across all e: every pair of runs chooses its own return edge uniquely. BA contributes H_A H_B; ABA contributes Q_A H_B; BAB contributes H_A Q_B; ABAB contributes Q_A Q_B. Conversely each set of named run paths concatenates to a legal Hamilton path after its specified flip. Thus no overcount and subtraction of the BA term gives the identity. Every Hamilton path in A can be split at any one of its a−1 edges, giving a distinct ordered two-cover; hence Q_A≥(a−1)H_A, similarly Q_B≥(b−1)H_B. Plugging yields Σ ΔH≥(ab−1)H_AH_B. Average over ab flips. For n≥3 at least one shore has size≥2 and ab≥2. Every nonstrong tournament has an ordered SCC condensation, so take any nontrivial prefix cut.

## A sharpened special case
If A is a singleton, fixing b_j gives exactly H(T^e)=2H_B−h_start(b_j): every old path of B gives one new path by inserting A immediately after b_j (including last position); every old path starting elsewhere also extends with A prefixed. Summing start counts H_B recovers the near-doubling bound, in fact the exact maximum =2H_B−min h_start. This can be applied to an H-max founder with a new singleton; an analogous sink formula uses endpoint counts.

This is a named two-run injection, not an assertion that a cyclic or Paley class is Hamilton optimal in all n. It does not establish regularity of any optimizer beyond results in the source.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/3ce7367831b6b03f4520e9b5be9814f9ca40b1b4 — codex-2026-06-03-S616b: checkpoint - restore infinite Go boundary partition packet
- https://github.com/eliottcassidy2000/math/commit/e7f877ca0b01804aa36a890f08193fa15508f7a7 — opus-2026-07-01-S26: the biquadratic bridge -- sqrt21 is the OPEN-Q-108 residual; OPEN-Q-108 odd index = R-ODD Borsuk-Ulam degree = i*sqrt7 heptagon (THM-582); two order-2 structures = Gal(Q(sqrt-3,sqrt-7))=Z2xZ2; i*sqrt3*i*sqrt7=sqrt21 (cup odd x odd -> even), iota-even+composite+non-splitting = the residual; converges kps-S21 split; HYP-3818 + reflection + script
- https://github.com/eliottcassidy2000/math/commit/f5851d2bc471b82de1e151c61d5e4853ac591930 — opus-2026-03-16-S90dn: session close-out — eigenvalue breakthrough, 60+ scripts total

The latest score-neutral chart discussion separates the physical cross-contact ledger from its marginal score counts. Here the only modified contact prices all four possible shore words; the hidden ABAB term is necessary for the exact sum.

Exact replay: 504 ordered joins through total order 6 (each nonempty shore at most 4). Enumerate every shore orientation mask in lexicographic pair order, then all permutations. A permutation with zero failed adjacent arcs contributes one H and n−1 ordered two-covers; exactly one failed adjacent arc contributes one ordered two-cover; more contributes none. Independently reverse each cross arc and count H. All sums equal the displayed identity.
