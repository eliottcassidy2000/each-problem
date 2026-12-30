# Every finite arithmetic-marked heptagon-tree neighborhood of a cycle-free component occurs in the convergent component

The exact cursor-heptagon model supplied by Hadamard (7 phase lift of the 3-child inverse cursor graph, with the trivial accelerated 1-loop lifting to C7) sharpens the user's geometric proposal. We complement it with a local indistinguishability theorem: finite residue-marked neighborhoods cannot exclude an extra cycle-free component, even though the actual graph question is equivalent to Collatz.

## 1. Joint 2-adic and 3-adic density of convergent integers

Let x be any positive odd unit modulo3. For every H>=1,J>=0 there are arbitrarily large positive odd units x' congruent to x modulo 2^H3^J which reach1. Proof uses only physical shortcuts and elementary unit lifting.

Write S(n)=n/2 on even n and (3n+1)/2 on odd n (one shortcut step). The first H parity inputs depend only on the residue modulo 2^H, so for x'=x+2^H3^J t,
\[
S^H(x')=S^H(x)+3^{s+J}t,
\]
where s is the number of odd inputs in S^H(x). Let y0=S^H(x); it remains a unit modulo3 because both branches preserve being a unit when defined at an integer unit (and the odd numerator is 1 mod3). We can land in its required residue class by a convergent odd integer
\[
y_a=(4^a-1)/3,\qquad a\ge1,
\]
which is an exact accelerated predecessor of1 (3 y_a+1=4^a). For every L>=0, a→y_a mod3^L is a bijection on a mod3^L by the LTE identity v3(y_a−y_b)=v3(a−b). Therefore choose arbitrarily large a such that y_a≡y0 mod3^{s+J}; set t=(y_a−y0)/3^{s+J}≥0. The resulting x' follows the same initial H parity steps, lands at y_a, and reaches1. It is in the stipulated joint residue cylinder and can be taken arbitrarily large.

This is a literal density statement, not a statistical assertion: every finite CRT address relevant to the physical two-clock construction contains convergent nodes. The same argument applies to x already convergent; it says nothing about whether all nodes in the cylinder converge.

## 2. Cursor graph and finite marked local equivalence

Use the unit inverse cursor chart: for positive odd unit v, among k∈{1,...,6} exactly two satisfy 2^k v=1 mod3 but 2^k v≠1 mod9. Let k0(v),k1(v) be these ordered exponents. At cursor (v,j), j>=0, the three children are (v,j+1) and the two unit predecessor cursors ((2^{k_i(v)+6j}v−1)/3,0). The unique parent of (v,j>0) is the preceding cursor; for j=0 it is determined by the actual accelerated T(v) and exponent of v, since those decide the parent unit and its unique k_i+6j. Attach the C7 voltage on each edge, carrying the exact debt −24 for defer or 7−4k_i for a physical child. This graph is a genuine ternary inverse expansion with a named defer mark. Its trivial 1-loop lifts to the seven-cycle.

Suppose the unit shortcut functional graph has an extra cycle-free component. Fix any finite radius R in its lifted cursor tree and any finite list of modular labels of physical states using powers of2 and3, together with the cursor indices, edge types, exact valuations and sevenfold phases. Then its marked neighborhood occurs also in the lifted convergent component, arbitrarily far in physical integer height, provided no actual *integer equality of different labels* is required beyond the given finite graph.

Proof. The cursor graph has only finitely many vertices/edges in a bounded ball. Traversing its paths uses finitely many exact affine operations with coefficients rational in 2,3: defer changes only cursor; physical inverse branches use (2^k v−1)/3, while the forward parent step uses (3v+1)/2^k. The inverse k_i selection depends on v mod9 and the forward exponent k depends on v modulo a sufficiently large power of2 (a congruence fixes the exact valuation). Therefore all finitely many operations and requested residue marks are constant as symbolic affine formulas on some joint root congruence class modulo 2^H3^J. Increase H,J as needed to preserve valuations, intermediate integrality, unit status and modular labels after divisions. The sevenfold voltage and cursor indices follow from the same exact selected exponents. Start the corresponding root cursor with the same phase.

Choose arbitrarily large convergent root v' in this congruence class by part1. All traversed operations then have the prescribed literal marks. Positivity holds for large v' because all physical maps have positive slopes. The distinct physical cursor nodes in the original tree cannot collapse for all such v': for two paths with the same cursor index, either their affine expressions are identical (then the original nodes were identical) or their equality has at most one real solution. Avoid the finitely many accidental collision values, which is possible by arbitrarily large choices. For a phase discrepancy, phases are independently retained. Thus no extra identification occurs inside the ball; by applying the same argument to radius R+1 if needed, also exclude accidental extra inner edges. Parent and child markings coincide. This proves a marked graph isomorphism on the prescribed finite neighborhood.

The assertion is about finite *arithmetic-residue* labels and chosen valuation/debt edge marks; the actual numerical values at corresponding vertices need not coincide. Requiring full integer labels would discard the density argument, as it must.

## 3. Geometric lesson

A regular heptagon with attached full ternary trees and an extra cycle-free oriented degree-four tree have arbitrarily large common local neighborhoods, and even the above modular marks cannot rule out the extra tree. The 7/4 Busemann displacement can be retained exactly as an edge mark, but actual real-height labels of vertices (including how the global end relates to the positive integers), or the semantic birth/paid-root condition, are not captured by these finite marks. This is a rigorous obstacle to a purely local hyperbolic tiling proof: a global boundary condition is indispensable.

This does not exclude real-arithmetic global descent, classifying cycles by holonomy, or a proof using nonlocal residue/cofinality conditions. No extra component is constructed or assumed to exist beyond the conditional indistinguishability statement. The theorem explains which information must be added to a geometric Collatz isomorphism, not that Collatz is impossible to prove.
