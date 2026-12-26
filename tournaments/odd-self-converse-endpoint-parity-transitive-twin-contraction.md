# Odd anti-involution cube: exact transitive-twin contraction of endpoint parity

Extends the seminar's quotient tournament endpoint-parity observer for the mod-four Hamilton count, and Euler's first-SCC restriction. For a tournament T let f_i(T) count modulo two all nonempty directed simple paths ending at i, including the one-vertex path. Then sum f_i=1 by Rédei on each nonempty vertex subset. The following preserves the *named* endpoint bank under twin contraction without computing the individual paths.

Let a->b be two vertices having identical in/out relations to every other vertex. Let T' contract them to one vertex v. Then

**f_i(T)=f_i(T') for i outside {a,b}; f_a(T)+f_b(T)=f_v(T') (mod2).**

For an outside endpoint, paths using exactly one twin cancel in pairs by swapping labels. Paths using both nonconsecutively also cancel, by replacing both labels with each other; all relevant edges go to outsiders, and the endpoint is fixed. If both are consecutive, their order must be a,b, and contraction replaces that path by exactly one path through v. Paths using neither agree outright. This proves the first identity. For the sum of the two named terminal counts, paths using only one twin cancel by exchange of the endpoint, and paths using both nonconsecutively cancel likewise. The remaining paths use the pair consecutively at the end, necessarily a,b, so are precisely the contracted paths ending at v. This proves the second identity.

Iteration contracts any transitive module (consecutive vertices are twins relative to the entire tournament). For a transitive blow-up of a quotient Q, the XOR of endpoint parity bits in each module is exactly f_j(Q), even when paths can revisit a module. Thus among the odd anti-involution cube's pair bits, the aggregate toggle that flips all bits in a transitive quotient module has sensitivity exactly the quotient endpoint parity. When Q is vertex-transitive (necessarily odd order), its f_j all equal one by symmetry and the odd total. When Q has a source, only that quotient bit is sensitive, by Euler's argument. Individual bits within a module can still cancel in pairs, so the aggregate law is not a complete endpoint decoder.

The proof is a literal sign-involution, not an assumption of one contiguous module visit. It makes a precise connection with the staircase tournament tilings' block contractions and prior twin-flip repair. No statement that all Hamilton gaps are realized.
