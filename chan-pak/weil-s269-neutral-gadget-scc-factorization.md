# S269 / transfer 639 — exact SCC factorization of the neutral-gadget test

Chronological index 5286, Kind Pasteur S22 (b1be4d35486b100d6db494ab4eeb90bd546a9386), frozen math 7aa86d85a019c1b5744e217af7c38e608234b470. Source: [THM-5130](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5130-sign-flip-towers-gadget-transfer-law-and-seeds-of-both-signs.md). Prior S22 gives the four-register transfer r'=r_X r+kappa_X M, where r_X=H(X)-W_X(P), kappa_X=Pi_2(X)-2(W_X(P)+W3_X(P)); finite neutral-gadget census through seven, with open larger orders. The source also certifies both signed rays for odd c<=4097, not all odd c. New: arbitrary-order SCC factorization and complete neutrality classification for marks in singleton SCCs, even with arbitrarily complicated cyclic unmarked components.

## Exact theorem

Let X=C_1=>...=>C_l be the ordered strong-component decomposition. Pi_q(Y) counts ordered q paths, empty permitted, covering Y. Set H=Pi_1. For a vertex e, L_q(Y;e) counts such covers with the first path ending at e, R_q(Y;e) with the first starting at e. For the empty board Pi_q=1. Write Q(e,f) for the number of three ordered paths covering X, first ending e, second starting f, third possibly empty, e!=f. Then W+W3=sum_{e!=f in P}Q(e,f).

If e is in C_i and f in C_j, let Y be the join of strictly intervening components and Z the join of components outside the two endpoints and Y. Then

* i<j: Q(e,f)=Pi_2(Z)L_2(C_i;e)R_2(C_j;f)H(Y).
* i>j: Q(e,f)=Pi_2(Z)L_3(C_i;e)R_3(C_j;f)Pi_3(Y).
* i=j: Q(e,f)=Pi_2(X outside C_i)Q_{C_i}(e,f).

In all cases the division by Pi_2(X) leaves only the component interval; this is an exact rational normalized pair interaction, not independence of the marks. Consequently kappa_X/Pi_2(X)=1-2 sum of these normalized interactions on ordered marked pairs. In particular if every mark belongs to one component, the normalized neutrality test is exactly that component's, irrespective of the external components.

Proof: every path visits component indices in increasing order. In earlier endpoint components, the path that starts at a later mark is absent; in later endpoint components, the path that ends at an earlier mark is absent. If the first path ends before the second begins, only the third path is available in Y; if the first ends after the second begins, all three are available. Before both marks only paths one and three are available; after both only paths two and three are available. Concatenate the local paths in order, skipping empties. At an endpoint component the indicated path is forced nonempty, and the two- or three-color cover counts impose exactly the marked endpoint constraint. In the same-component case both marked constraints are in that component, and two paths are available outside it. This is a bijection with independent local choices and proves the formulas.

## Full singleton-mark classification

Suppose the marked vertices each form singleton SCCs (unmarked SCCs arbitrary). For an unordered pair of marks with intervening board Y, its total normalized contribution to 2(W+W3)/Pi_2(X) is

    (H(Y)+Pi_3(Y))/(2 Pi_2(Y)).

Indeed both endpoint components contribute exactly one local choice and each has Pi_2=2. Inclusion-exclusion on whether the first or second of the three paths is empty gives

    Pi_3(Y)-2 Pi_2(Y)+H(Y)
      = # ordered three-path covers where paths one and two are nonempty.

This equals zero iff |Y|<=1: for |Y|>=2 cut any Hamilton path of Y at a nontrivial cut and use the empty third path. Thus every pair contributes at least one, strictly more unless the two marks have at most one intervening vertex. It follows that:

* |P|<=1: kappa_X=Pi_2(X)>0.
* |P|>=3: kappa_X<= (1-binomial(|P|,2))Pi_2(X)<0.
* |P|=2: kappa_X=0 iff the two marks have at most one intervening vertex; otherwise kappa_X<0.

In the neutral case W_X(P)=2H(X): for consecutive singleton components the two ordered endpoint assignments each give H(X); with exactly one intervening vertex the forward assignment is impossible and the reverse has two choices, giving 2H(X). This follows by the same component-color count with the third path forbidden. Hence r_X=-H(X), and every offset is multiplied by -H(X), not necessarily -1. The only universal unit-offset transports in this class are therefore genuinely transitive boards with two marks at distance one or two, since H(X)=1 iff transitive (a directed triangle has 3 paths and adjoining remaining vertices by the path-merge injection preserves the lower bound). Arbitrary cyclic spectator components preserve neutrality but multiply the offset by their Hamilton counts. No arbitrary-size nontransitive unit-flip construction can hide solely in an exterior cyclic spectator.

This proves an all-order structural portion of the finite S22 neutral census. It does not classify gadgets with marks inside nontrivial strong components, or prove unrestricted Chan–Pak, the 9-grid, or every signed seed.

## Exact replay

All 1,099 labeled tournaments of order 1..5 were checked. For each subset compute H,E_i,S_i via endpoint subset recurrence. Then Pi_2(M)=sum_{A subset M} H(A)H(M-A), Pi_3(M)=sum H(A)Pi_2(M-A), L_q(M;e)=sum E_e(A)Pi_(q-1)(M-A), R analogously. Compute SCCs by transitive closure and order them by reachability. Direct Q=sum (over disjoint A,B with e in A, f in B) E_e(A)S_f(B)H(M-A-B). Compare with SCC formula for all 21,300 ordered pairs. On all 4,745 nonempty masks supported on singleton SCCs, compare zero kappa with two marks and at most one intervening vertex; 1,060 neutral cases, no failures. Total nonempty masks 32,767, including the regimes not classified here.

## Connections and scope

* [Source sign-flip equation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5130-sign-flip-towers-gadget-transfer-law-and-seeds-of-both-signs.md): the classical 2^d-3^(d-1)=1 comes from the exact two-nonempty-color test.
* [Archived component sum versus product](https://github.com/eliottcassidy2000/math/blob/91f1d3b30c79c6130dc722769592a8ee3c64ef7c/01-canon/theorems/THM-1860-c3-le-H-reduced-to-strongly-connected.md): distinguish interaction within an interval from spectator multiplication.
* [Archived path cover parity transfer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session233_composition_20261109/transducer/RESULT.md): local ordered covers preserve the required physical endpoint.
* [Peer order-19 packing coefficient decomposition](https://github.com/eliottcassidy2000/each-problem/commit/bba00532411b024803c35cb4a7940c6e7ceac55e): higher packing coefficients can reverse rankings; here one exact mixed-color excess suffices for the singleton-mark zero test. The frontier is to understand whether endpoint interactions within a strong component admit an analogous positive excess, rather than infer that from global Pi_q.
