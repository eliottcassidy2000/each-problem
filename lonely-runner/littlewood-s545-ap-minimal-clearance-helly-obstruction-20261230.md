# Deletion-minimal AP clearance obstruction at every order (S545)

Transfer 1839: [Oracle S545](https://github.com/eliottcassidy2000/math/commit/27304c5c56c60077bf709f6da84aaad4755db701). Independently audited by arithmetic_bridges; 8,910,200 exact modular clearance tests through n=300. This supplies an unbounded Helly obstruction for *strict* clearance sets, not a counterexample to the closed Lonely Runner conjecture.

Let n≥3, full AP speed bank U={1,...,n−1}, marked observer0, and define C_A(t)=min_{v∈A}||vt||. By the exact [S541 AP maximum law](https://github.com/eliottcassidy2000/each-problem/commit/9c9a3e1f84e91f7cb63bf06becd21f0982fd08c6), max C_U=1/n and its closed safe set at that threshold consists of primitive fractions j/n.

## Every single deletion has a strict explicit witness

For any j∈U, remove speed j. We show
max C_(U\{j}) ≥ 2/(2n−1) > 1/n.

* If j≥n/2, take t=1/j. No other positive multiple of j lies in U since 2j≥n. Every remaining runner is at distance at least 1/j≥1/(n−1)>2/(2n−1). The removed speed has distance zero.
* If j<n/2, choose q≡1 mod j in the interval [n+j,2n−1]. It exists because the interval has n−j≥j integers (for j=1 take any). Then gcd(j,q)=1. Let a=j^−1 mod q and t=a/q. All speeds 1,...,n−1 are distinct nonzero residues modulo q. Multiplication by a permutes residues. The unique speed with residue +1 is j; the unique speed with residue −1 is q−j≥n, outside U. Every other speed has distance at least 2/q≥2/(2n−1), whereas j itself has distance1/q<1/n. This handles nonunit j modulo n, for which a naive perturbation of primitive n-grid times need not work.

Every proper subset of U lies in some such one-deletion subset and inherits a witness. Thus at raised closed threshold 2/(2n−1), the family of n−1 named safe sets has empty total intersection but every proper subfamily intersects. At original strict threshold >1/n it also has empty total intersection and all proper subfamilies have nonempty open intersection. In particular no fixed finite Helly order works across these clearance families at their native n-dependent thresholds. The ordinary closed original threshold is different: its full intersection is nonempty (finite walls), exactly as Lonely Runner predicts.

## Quantitative surviving clearance and exact cascade location

Each proper subset's collar is (n−1)-Lipschitz on the time circle as the minimum of individual Lipschitz tent functions. The explicit margin above 1/n is at least δ=1/[n(2n−1)]. Therefore its strict safe set has measure at least 2δ/(n−1)=2/[n(n−1)(2n−1)] from the open arc centered at the deletion witness.

Order the full AP runners arbitrarily. For the i-th prefix let μ_i be its safe measure at threshold1/n, μ_0=1. Every prefix i<n−1 has positive μ_i, indeed the uniform lower bound just given, while μ_(n−1)=0. Thus c_i=μ_i/μ_(i−1)>0 at every proper rung and the last factor is exactly zero, in *every* ordering, not just the source ordering. The cascade identity is legitimate up to its first zero (in general a later ratio 0/0 needs a convention). The AP is genuinely deletion-minimal for the measure-zero event, despite all closed-times surviving at equality.

For general k, the assertion that the worst collar over all k-runner banks is exactly 1/(k+1) is simply the kth Lonely Runner conjecture plus the matching AP upper example. The AP subset itself supplies no proof for arbitrary other subsets. The archive's threshold wall/midpoint sampling is sufficient to test the threshold, not to compute exact maxima; S541's opposing active slope denominator certificate replaces it.

Connections: [S541 exact Farey wall and observer maximum](https://github.com/eliottcassidy2000/each-problem/commit/9c9a3e1f84e91f7cb63bf06becd21f0982fd08c6), [S543 critical-window mass](https://github.com/eliottcassidy2000/each-problem/commit/f96cfa5eada8d328b8b7734e8c539e4896d3ff72), [S544o finite harmonic sufficient test](https://github.com/eliottcassidy2000/each-problem/commit/c1ed097a9c4f55d5399a3dcbdb2ff4ffd1770bd6). The new construction provides explicit rational deletion witnesses even when removed labels are nonunits, so every lower-order open test can succeed while the final product vanishes. This is a rigorous obstruction to a fixed Helly-order **strict** proof, not to the original closed universal claim.
