# Opus 2026-10-13 S28: exact energy envelope for clocks sharing a marked current word

Chronological index 4805. [S28 broadcast](https://github.com/eliottcassidy2000/math/commit/bd3d32cc3177e2799a1a32e5c30fc395e756eac9) is pre-audit; use [corrected source-clock note](https://github.com/eliottcassidy2000/math/blob/2632cd1e6f181c1851a2b52632dce6efa65edf46/05-knowledge/results/collatz_break_clock_repair_20261013d.md), which withdraws the old stochastic-to-deterministic implication and preserves clock weights. The Oct15 continuation already gives monotone mesh refinement and terminal-weight controls. The following is an exact extremum over formal clocks, not a Collatz realization theorem.

Let W(n)=0,−1,+1 at residues 0,1,2 mod3. A finite window consists of h nonempty consecutive constant-label plateaus with labels s_i (binary or ternary), initial source residue and incoming current J_1 fixed. Each plateau has prescribed length modulo3; use r_i∈{1,2,3} as its smallest positive representative. All lengths are L_i=r_i+3u_i with u_i>=0. The total window length fixes U=sum u_i. The marked jump positions mod3 and labels determine every J_i independently of the choice of u, via J_(i+1)=J_i+W(end_i)(s_(i+1)−s_i)/2. Thus the entire family shares the same current/residue history and both endpoint residues.

Let E_0 be the exact H-energy in the minimum-residue clock (all u=0), with H(n)=W(n)s_i−2J_i on plateau i. Then **exactly**

E(u)=E_0 + sum_i u_i (12 J_i²+2 s_i²).

Proof: adding 3 source cells in one plateau preserves the W residues of every later jump, and contributes one complete triad with sum W=0, sum W²=2. Hence cross terms cancel exactly and the increment is 12 J_i²+2s_i². Iteration proves the formula with no probabilistic assumption.

Put a_i=12 J_i²+2s_i². The sharp maximum/minimum at fixed U are E_0+U max/min a_i, attained by storing all additional triples in max/min plateau. With arbitrary per-plateau upper bounds u_i<=C_i, allocate greedily in a_i-sorted order (an exchange of one unit proves optimality), subject to sum C_i>=U. For integer binary labels and integer J, E(u)≡E_0+2U mod12; the exact set of energy values is the support of the coefficient of z^U in product_i 1/(1−z y^(a_i)), shifted by E_0. With caps, replace by finite geometric sums. For ternary half-integer current, a_i still integer (write 12J²=3(2J)²). This is a complete finite-clock budget, not evidence the maximizing/minimizing clocks obey Collatz.

Exact literal verification: h=1..5, all 3^h residue words; alternating binary labels, initial source residue 0,1,2 and integer J_1 from −2..2, U=0..5. 32,670 budget cells and 1,097,415 literal clock allocations. All energies, minima and maxima equal the formula.

Thus the source audit's same-current/different-energy hostile generalizes to a sharp envelope and capped integer resource compiler. To get uniform Collatz energy from finite current observables one still needs the actual residence allocation or a proven constraint linking it to the current squared. [Peer fixed-clock finite-window decoder](https://github.com/eliottcassidy2000/math/blob/72afac85468b7744a0a6f8c463b2337a10dbef4b/research/lagrange-plasma-inverse-duration-uniform-window-discrepancy.md) controls the sharp-duration marker's actual source window, a distinct observable.
