# Formula and mod-13 replay for the doubled-residue reflection graph

In the [companion note](odd-half-reflection-graph-and-lifting-obstruction.md), the centered-only optimum for a fixed cyclically AP-free C is

    2|C| + m - |2C-C| - OCT(Γ_C[V]),   V = (Z/m) minus (2C-C).

Here OCT is the minimum number of vertices deleted for bipartiteness. The displayed equation in the companion note dropped its TeX escapes.

At m=13, C={0,1,4}, V={3,5,6,10}. The graph is the triangle 3–5–10–3 plus isolated 6, so OCT is 1. The bound is 9; it is attained even with the full AP constraint by {0,1,4,6,13,14,16,17,23}. It is the unique full AP-free lift of size 9 for this fixed C (not a claim about r₃(26)).

Replay: start with both lifts of C. Loop over all 3^4 functions from V to {absent, lower, upper}, creating the corresponding set A. Reject iff some x<z in A have an even sum and (x+z)/2 belongs to A. Retain all largest survivors. This tests every possible AP-free lift because all residues in (2C-C) outside C are already forbidden by a midpoint over C.
