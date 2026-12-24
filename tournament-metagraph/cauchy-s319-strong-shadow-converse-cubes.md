# S319: exponential collisions of complete undirected Hamilton shadows INSIDE strong tournaments

Source [S319 arc-usage shadow](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session319_arc_usage_and_signed_cycles_20261113/ARC_USAGE_SHADOW.md) leaves open strong shadow collisions. Its ordinary ordinal construction gives order 21k+1 but is not strong. We close this specific extension, not minimality or Chan–Pak.

## Module-reversal theorem

Let a tournament be a uniform substitution R[T_1,...,T_k]. Suppose some T_i are vertex-transitive; independently replace any of those by their converses on the same labelled sets. Then ALL the following quantities agree on the resulting labelled vertex set: the Hamilton path count H, the undirected edge-usage matrix W, and the separate start and end count vectors s,e.

Proof. Compress every maximal same-module run of a spanning Hamilton path to the letter i. The resulting word has adjacent distinct letters following arcs of R, all letters occur, and letter i occurs r_i times between 1 and |T_i|. Expansion consists independently in each T_i of an ordered list of r_i nonempty directed paths partitioning T_i, assigned to the successive runs of that word. Every expansion is unique. Each block has the same number of such ordered covers after converse by reversing each run; hence H is preserved word by word.

For internal W at {u,v} inside T_i, mark covers in which u,v occur consecutively in some run. Reversing all runs preserves this unordered event exactly. For an intermodule edge between u∈T_i and v∈T_j, its weight is a sum over word positions i→j of independent marked end and start cover counts in distinct blocks. For a vertex-transitive module every fixed run endpoint is uniformly distributed over named vertices, by applying automorphisms simultaneously to all runs. Consequently a mark at any vertex has exactly 1/|T_i| of the total cover count, unchanged under converse. An unchanged module has identical marked count trivially. Different positions cannot realize the same named arc twice in a spanning path, so these sums count each event once. The initial and final endpoint vectors likewise use only one marked run endpoint. This proves the theorem without assuming any acyclicity of R or a one-visit restriction.

Note that two simultaneous endpoint marks *in the same module* need not be uniform or independent; the theorem is about W,s,e, not all joint endpoint responses.

## A literal strong cube

Use the archived 21-vertex non-self-converse Cayley tournament U on G=C7⋊C3 with multiplication (a,b)(c,d)=(a+2^b c,b+d). Connection set:
```
(0,1),(1,0),(1,1),(1,2),(2,0),(2,1),(2,2),(3,0),(4,1),(4,2)
```
It is vertex-transitive by left translations and strong; its non-self-converse property follows from the archived ten-vertex neighborhood fingerprints (unique degree-7 vertex and unequal degree multisets among its outneighbors). The original [literal certificate](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session319_arc_usage_and_signed_cycles_20261113/cayley_certificate.py) checks those. No enumeration of its full Hamilton paths is necessary here.

For each binary word epsilon of length k≥1, let A_epsilon be the ordinal sum U^(epsilon_1)→...→U^(epsilon_k), where 0=U and 1=U^op. Form T_epsilon=C3[A_epsilon,{x},TT_2] with cyclic directions A→x→TT_2→A. This is strong for every word. View the entire graph as a substitution with separate U-modules and three exterior singleton labels; all shared exterior arcs remain unchanged. The module-reversal theorem yields a common H and **the entire labelled W,s,e** for all 2^k boards.

To see distinctness, any proper module meeting two of the three cyclic macroblocks must contain all vertices of the third (each sees the two intersected vertices in opposite directions); then every leftover vertex of either original macroblock also sees vertices in the other two differently and must belong. Therefore the maximal proper modules are exactly the three macroblocks. Their distinct sizes 21k,1,2 force any isomorphism or anti-isomorphism to preserve each macroblock by size. An anti-isomorphism is impossible because it would reverse their fixed cyclic directions while preserving all three blocks. An isomorphism inside A must preserve its ordered strong components, and U is not self-converse, so all bits must coincide.

Hence at every order 21k+3 there are 2^k distinct **strong converse-merged isomorphism classes** with the same entire labelled shadow and both endpoint vectors. In particular an explicit strong collision exists at order 24. No minimal-order claim.

## Cross-connections
- S319's two/three-visit surjection language is exactly the run-expansion mechanism, here allowing arbitrary visit number and arbitrary quotient.
- S166 reflection-voltage holonomy calls for retaining a sign character: these independent converse choices are orientation bits invisible to a complete unsigned shadow even with endpoint polarization.
- S307 normalized orbit quotient weights distinguish uniform orbit marks from hidden local counts; vertex-transitivity yields precisely the uniform endpoint factor needed here.
- Parmenides' independent [strong n+2 spectral wrapper](https://github.com/eliottcassidy2000/each-problem/commit/541348f2b0eb77b3e3d3a1d2d8a516aee1cd0a5e) similarly retains an entire cube of invisible states, but for a different register. This construction preserves actual Hamilton shadow and individual endpoint counts, not necessarily the complete signed polynomial or skew spectrum.

A marked orientation or a joint same-block start/end observer is the next information channel to test. No unrestricted directed reconstruction, prime-size shadow minimum, or Chan–Pak proof is claimed.
