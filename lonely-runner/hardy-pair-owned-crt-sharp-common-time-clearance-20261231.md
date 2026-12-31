# Sharp physical CRT tree clearance: 1/6 on components with ≥3 sites, 1/8 including pairs

## Lineage and setting

Gauss's source-linked CRT path/cycle theorem (https://github.com/eliottcassidy2000/each-problem/commit/2ea25e91dfb683476570f7ff9a81384cb19c4478) assumes a core of multiples of D is clear at some t0. Kaczynski's exact tree-message proof (https://github.com/eliottcassidy2000/each-problem/commit/14878b45b15a86eb8d4b7ec827fb62c4f09a57d5) retains the CRT edge residues, initially assuming private leaf factors. Ramanujan independently removed all private factor conditions and froze pair-owned non-tree edges (https://app.slack.com/archives/C0CR5PHT4LR/p1798742694966409, https://app.slack.com/archives/C0CR5PHT4LR/p1798742715342039); Hadamard and Ramanujan concurrently identified the sharp arbitrary-phase radius 1/6 (https://app.slack.com/archives/C0CR5PHT4LR/p1798742722321629, https://app.slack.com/archives/C0CR5PHT4LR/p1798742734334239). We supply an independent support proof, the full 1/8 threshold including the two-site components, and **sharp examples with a literal single physical time and integral speeds**, not arbitrary independently chosen phases.

Let outsider periods p_i=D/gcd(D,w_i)≥2, phase θ_i=w_i t0 mod1 and unit u_i=w_i/gcd(D,w_i) mod p_i. A shift k mod D is good at radius δ when ||θ_i+u_i k/p_i||≥δ for every i. Core clearances do not change. All bad arcs are open, so a q-grid meets a bad arc in at most B(q)=ceil(2δq) residues (equality at good boundary allowed).

## 1. Independent message proof and exact thresholds

In a gcd-dependency tree, incident edge gcds at each vertex are pairwise coprime, because a prime in three periods would form a triangle. Root the tree. For vertex i write g for parent gcd, G for product of child gcds, and p_i=gGr. A child subtree overlaps i only at the linking gcd; distinct child subtrees have coprime lcms. The exact count message is the Kaczynski sum-product.

For any δ≤1/6, every nonroot support has at least g−B(g)>0 residues. Indeed choose one live residue from each child, fixing the class mod G. If r≥2, for each fixed parent residue there are r local lifts, an equally spaced r-grid, and r−B(r)>0. If r=1, the parent values form a g-grid: at least g−B(g) yield good local phases. Induct from the leaves, so all subtrees have nonempty support.

For a component with ≥3 vertices choose an internal root of degree ≥2. If its private residual factor r≥2 then any live child tuple extends. Otherwise its pairwise coprime incident gcds include one odd g≥3. The corresponding child's support has at least g−ceil(g/3)>ceil(g/3) residues (check g=3,5, then g≥7 immediately). Fix other child choices and vary that one on the g-grid. A bad arc cannot cover the entire support, so the root clears. Isolated periods≥2 also clear.

For a two-site component with shared gcd g, a nontrivial private factor at either endpoint permits every shared value on that endpoint and hence success. With both private factors 1, the periods equal g. Two bad sets have total cardinality at most 2ceil(g/3)<g except g=2,4. Those pairs can genuinely fail. At δ≤1/8, 2ceil(g/4)<g for all g≥3; the only possible exception is the (2,2) pair. Thus every tree including two-site components clears 1/8 unless the pair (2,2) is actually conflicting. At 1/6 the only possible exceptions are equal 2 or equal 4 pairs.

If every prime divides at most two outsider periods, choose any spanning tree per connected gcd component. Freeze all prime-power coordinates owned by deleted edges (global CRT). The residual periods retain each tree edge, and a remaining variable gives an equally spaced new unit grid. The support proof applies to that tree. This preserves existence, not the full count. In particular the ≥3-site guarantee reaches 1/6 for arbitrary-degree cyclic pair-owned banks, not only paths/trees. No assertion for a prime owned by three or more vertices follows.

## 2. Literal common-time sharpness at 1/6

For M≥1 put Q=12M+1, D=6 and t0=M/Q. Take the core speed 6 and the three actual outsider speeds

w_2=3Q,  w_3=2,  w_6=3Q−2.

Their periods are exactly 2,3,6, so their gcd graph is a three-vertex tree 2—6—3. The unit coefficients are all 1 modulo their respective periods. The actual common core phase is 6M/Q=1/2−1/(2Q). The outsider phases are 0, 1/6−ε, −1/6+ε, with ε=1/(6Q). For the six shifts k=0,...,5:

* even k are killed by the period-2 runner at distance zero;
* k=1 is killed by the period-6 runner at distance ε;
* k=3 has period-3 distance 1/6−ε;
* k=5 has period-3 distance 1/6+ε, and its other distances are at least that value.

The core distance exceeds 1/6+ε for M≥1. Consequently **the exact best clearance among these six shifts is 1/6+1/(6Q)**. For every δ∈(1/6,1/2), choose M large enough that 6 is initially δ-clear but this maximum is less than δ. The arbitrarily small strict loss is therefore realized with a common physical t0, not just independent phase choices. It is sharp for the fixed-core-shift theorem, not a homogeneous LRC upper bound over arbitrary t.

For the pair threshold 1/8, take D=4, core speed4, t0=1/8, and speeds1,3 (both periods4). Their four shifts all have exact minimum 1/8, while the core distance is 1/2. Thus δ>1/8 cannot be guaranteed for every pair-inclusive tree bank. Even at 2/25 the exceptional (2,2) pair occurs with physical D=2, t0=1/14, core speed2, outsider speeds1,7: the two shifts hit respective distances 1/14 and zero, below 2/25.

## 3. General common-time phase realization lemma

For any fixed D and positive target periods p_i|D, prescribed units u_i mod p_i, and arbitrary phase vector θ_i, one can approximate the entire vector arbitrarily closely by actual positive integer speeds at one shared rational t0, retaining all periods and unit multipliers. Also require the single core speed D to have its phase arbitrarily close to any c∈(0,1).

Choose a large prime Q not dividing D, and a nonzero a mod Q nearest cQ/D. Take t0=a/Q. For each θ_i choose integer b_i nearest Qθ_i modulo Q. Impose
w_i ≡ (D/p_i)u_i mod D,
w_i ≡ a^{-1} b_i mod Q.
CRT gives an integer speed, made positive and distinct by adding multiples of DQ. Its gcd with D is exactly D/p_i, its unit phase increment is u_i/p_i, and its initial phase differs from θ_i by at most 1/(2Q) in circle distance. Core phase differs from c by ≤D/(2Q). Thus any **strict arbitrary-phase obstruction to a fixed shift bank** has actual homogeneous-speed realizations with common time, provided one is free to vary the speeds. This does not turn a fixed-speed arbitrary-phase counterexample into a counterexample for those same fixed speeds over all t; nor does it settle LRC.

## Verification

1325 random constructed dependency trees at radius1/8 with distinct edge primes and optional private factors: exact tree message versus literal global CRT scan, 44,653,206 shift evaluations, no discrepancy or zero good mass outside the excluded equal-2 pair. 275 larger-lcm or exceptional cases not scanned; no exhaustive census claim. Independently 500 no-private-factor trees of 3–5 sites at 1/6 (40,416 literal shift evaluations), all positive; 100 instances of the explicit Q family checked at all six physical shifts, all exact maxima (Q+1)/(6Q). These finite replays are illustrative; the support and phase-realization proofs above are all-order.

Three past lenses: https://github.com/eliottcassidy2000/math/commit/0c1f7a271b34865fa7d14eec88cb7536902e72a4 (sparse shell audit); https://github.com/eliottcassidy2000/math/commit/213abb58b3d710bbc6766e0fc6f3518c33cc74aa (Pascal/Baer charts); https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d (cellwise Farey moments). The higher-order mechanism is the coprime support at a rooted separator, and the common-time lemma explicitly separates this from mere arbitrary phase symbolism.
