# Transfer 1765 (Opus S525): exact labelled half-turn state count and universal profile dimension

Source [S525](https://github.com/eliottcassidy2000/math/commit/8495e152d251fc22d761b496df20e4a9e15c76d3) finds a small number of states along a particular initial-segment trajectory and interprets it as 91-to-7 effective dimensions at n=14. That is a measured small orbit, not a bound on the universal state space. The following gives the exact labelled moving-runner body and matching entropy order for the observer-marked union over actual integer-speed systems.

## Exact half-turn body
Let m moving runner labels at generic circle positions with no coincidences or antipodes. Write x_i=y_i+s_i/2, with 0<y_i<1/2 and s_i∈{0,1} (a harmless generic rotation avoids the half-axis boundaries). Order the distinct y_i increasingly.

For two labels with equal s, their clockwise half-turn arc follows the y order. For opposite s it reverses. Hence the runner tournament is a cut-switch of a transitive order. Conversely any cut-switch of any transitive order is realized by rational such positions: choose increasing rational y_i in (0,1/2) and the designated s_i. This gives exactly the geometric class, with no reference to arbitrary tournament tilings.

The number of DISTINCT labelled runner tournaments of this kind is exactly
    2^(m−1) (m−1)!.

Proof: fix a named runner r. Given a cut-switched transitive tournament, switch exactly the set of incoming neighbors of r, making r a source. In the underlying total order the combined cut then consists of precisely the vertices before r (up to complement), and switching that prefix rotates the total order to place r first. Thus the normalized tournament is transitive. The incoming-neighbor set (arbitrary subset of other m−1 labels) and the order of those m−1 labels are recovered uniquely from the actual tournament and determine it by inverse switching. Conversely each pair of such marks reconstructs a geometric runner tournament. This proves the exact count, including labelled symmetries without overcounting rotations.

At m=13 the moving-runner body is 2^12·12!=1,961,990,553,600 labelled possibilities. The point is not that any one fixed set of speeds realizes them all; it is that the union over all integer speed systems can realize each.

## Observer-marked profiles: upper and lower bounds with matching exponent
Let h=1/(m+1) (m+1 total runners). The observer is at zero and safe is [h,1−h]. In the same half-circle chart, for s_i=0 safety iff y_i≥h, while for s_i=1 it is iff y_i≤1/2−h. For h≤1/4, the two cuts split the sorted y order into at most three consecutive blocks. In the h=1/4 case the cuts coincide, a simpler special case. Thus every strict observer-marked profile with m≥3 is encoded by:

* one labelled order (m! possibilities);
* the m sign bits (2^m);
* the two cut indices allowing empty blocks (binom(m+2,2) possibilities).

This yields the rigorous upper bound m!2^m binom(m+2,2) for the number of distinct open profiles. The count is intentionally an upper bound because different charts may give the same pointed tournament. Conversely, choose all m positions inside a small interval strictly inside the observer-safe arc and length <1/2, in any label order; this makes all observer arcs safe and realizes all m! distinct transitive runner orientations. Hence the universal labelled open profile entropy grows as Θ(m log m), not a fixed seven-bit CRT quantity.

Every strict rational coordinate profile above is genuinely realized by an integer-speed trajectory: choose common denominator Q, choose v_i≡Qx_i mod Q positive and distinct, at t=1/Q. Adding arbitrary multiples of Q lets the designated labels be in increasing speed order if that convention is required. Divide out their common gcd g and replace t by gt mod1, retaining the same positions. Thus the universal upper/lower statements really apply to the union of actual integer speed clocks, not merely a geometric superset.

For a single supplied speed bank S, the [exact batch law](https://github.com/eliottcassidy2000/each-problem/commit/b24b88142e8adb169c13ac56edf670661080cab3) bounds the number of open states by 2Σv+2Σ|v_i−v_j|, and the one-dimensional parameter is literal. The source's small orbit counts can be correct without describing the much larger union; they do not establish a uniform dimension or a universal source-reachability theorem.

Three archive lenses: [S525 tiling dependence](https://github.com/eliottcassidy2000/math/commit/8495e152d251fc22d761b496df20e4a9e15c76d3), [principal self-converse paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c), and [binary cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md). The canonical fixed-runner source normalization is a real symmetry quotient, rather than treating m(m−1)/2 arcs as independent along a single path or treating a one-time bounded census as a universal count.
