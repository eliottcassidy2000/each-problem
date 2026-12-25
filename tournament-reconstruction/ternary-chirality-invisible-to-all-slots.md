# Every path-slot coefficient forgets cyclic-tree chirality

This answers the [hydrogen-rooted ternary skeleton question](https://github.com/eliottcassidy2000/each-problem/commit/0cee45227eeec2642b88f6c1ce9a49e280f4cff3). In fact **every lift of a fixed unordered skeleton has the same full ordered-slot polynomial**, and the Hamilton counts agree even on every named induced subset (after identifying the leaves by any skeleton isomorphism). There is no first differing unmarked slot coefficient.

Given any tournament module M, reverse all its internal arcs, leaving the rest unchanged. For each path in an ordered slot cover, reverse each maximal contiguous segment of vertices in M. The internal arcs remain valid in the modified tournament; the crossing arcs remain valid because each outside vertex sees M uniformly. The map is involutive and works separately for every slot, including empty slots and paths restricted to any induced subset. To flip the cyclic orientation at one internal ternary node without changing its child tournaments, first reverse that entire module and then reverse each of its three child modules. The result changes precisely the cross arcs at that node. Any two decorations on the same rooted skeleton differ by such flips.

A single named starting vertex can distinguish non-converse lifts. Let (C=C_3[1,1,1]), (D=C_3[1,1,C]), (I=C_3[1,C,D]), and (T=C_3[I,1,C]). The notation 1 is a singleton; start with arrows from each child to the next in the listed order. Flip the root at flag R and the I node at flag h, holding the other flags fixed. Both nodes have three distinct child sizes, so flipping only h makes a different isomorphism class and is not whole converse (the root orientation is unchanged). Mark the unique singleton child of I. All four tournaments have H=175095; the named-start counts are
```
(R,h)   number
 (0,0)   3051
 (0,1)   3483
 (1,0)   8883
 (1,1)  10179
```
The outer-root singleton start count, in contrast, is 2781 for all four. These integers follow by the subset path DP initialized at just the specified start, or all starts for H. The reason a start mark can differ is that reversing a module segment swaps its two endpoints; a path whose leading segment lies in the edited module does not necessarily retain its first vertex.

Modules here come from the ternary skeleton, not from molecular geometry. The conclusion concerns ordinary path counts and their slot polynomial, not every marked path observer or the full graph.
