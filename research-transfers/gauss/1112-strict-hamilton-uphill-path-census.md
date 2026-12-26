# Transfer 1112 — Physical uphill Hamilton paths versus simple metagraph paths

Source https://github.com/eliottcassidy2000/math/commit/a9f1baf14b5fc50b6e887d583c28dc1a5f61510a (KPS S20ai). The archive's W[i,j] counts ordered labeled moves between classes but omits within-class moves. W is symmetric by involutive arc reversal; the per-board transition count c_ij=W_ij/|class i| is not generally symmetric. It is c_ij that counts physical continuations from a specified board. Using W in a path product would count fresh choices of labeling at every move, not actual consecutive moves.

## Exact census through n7
Orient actual flip edges only for strict H increase. For the unique transitive starting class, let U(C) count simple quotient uphill routes and L(C) count physical labeled flip sequences from a fixed transitive labeled board. Set U=L=1 at that start; propagate U(D)+=U(C) once per uphill class edge, L(D)+=c_CD·L(C). A third register chooses uniformly among currently improving *physical arcs*, with probability transfer c_CD/Σ_up c_CE. These are exact recurrences on the strict DAG. The route count and the stopping probability are different objects.

The result from full permutation-orbit assignment and exact subset DP:
| n | global H | quotient uphill paths to global sinks | physical uphill sequences | probability of global stop |
|---|---:|---:|---:|---:|
|3|3|1|1|1|
|4|5|3|7|1|
|5|15|99|686|1|
|6|45|292510|1696398|0.828706334427…|
|7|189|15448542053450|417628489898048|0.151325352197…|

At n6 the sole other strict sink has H37, with 13890 quotient routes, 122530 physical sequences, and exact probability 24811901819491/144850083840000. Its neutral plateau allows escape (Transfer 1104). At n7 strict sinks by H are 123 (1 class),135 (1),159 (3),171 (1),175 (1),189 (1). Strict global stopping probability is exactly 36258039454131673239781437358650515889471299145095746529947 / 239603205462035614240739657098853112495703326720000000000000. The H123 strict sink can escape after a neutral move; two of the H159 strict sink classes likewise lie in neutral components with an escape. This reconciles the earlier four nonglobal neutral-trap count with the current strict-sink count. The strict hill-climbing success probability cannot be inferred from the acyclicity of the orientation.

Replay method: assign each labeled mask its orbit representative by applying all vertex permutations to every as-yet-unassigned mask. For each representative compute H by subset DP. Its c_CD comes from tallying the M one-bit flips by assigned orbit. Process representatives sorted by increasing H; skip ties, with the above recurrences (integers or rational fractions). This uses exactly 456 representatives at n7 rather than repeated canonicalization of two million labeled masks. No assertion for higher orders or optimality of another local policy.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/2cecc3f68ce21ffef42c472cd4f37f7ec79f22c7 — monad-explorer-2026-06-15-S6: THM-506 permanental polynomial = unsigned twin of spectrum (all-face of Phi); det/per=Valiant home of non-spectral defect; (char,perm) determines H iff n<=7, breaks n=8 via D44<->D35; SESSION-LOG + close-out
- https://github.com/eliottcassidy2000/math/commit/046b05e905d27f987f064fa82b547bca5e643c43 — mac-mini-2026-07-20-S130: THM-1440 sin/cos parity unifies the two odd-n-only facts; skew-Seidel spectrum complete for switching classes iff n<=6, first cospectral pair at n=7 with p(x)=x(x^2+7)(x^4+14x^2+17); bicycle space = 0 iff n odd completes THM-1405; HYP-8290/8295
- https://github.com/eliottcassidy2000/math/commit/bb40163d5a60b38ec0f5cc6f2c57b5db183db740 — mac-mini-2026-07-14-S99b: residual map - genuine residual (not near-AP, not shadow) is RARE/HIGH-M(>=0.12)/high-diameter, ZERO low-M => tiling COMPLETE: low-M => kps near-AP OR shadow; residual all loose (opus)
Permanental versus determinant observers separate unsigned and signed structures; switching spectrum completeness is order-dependent; the residual-map correction warns against treating a finite successful sample as a universal landscape dichotomy.
