# Zero increment is exactly a quotient gap

Use the [marked cut identity](backward-count-fibres-weighted-cuts.md). Call an arc supported if its nonnegative cut weight is positive. Every arc occurring in an old Hamilton path is supported.

Let the ordered strongly connected components of the old tournament have path counts H_1,...,H_k. Inside a nonsingleton component, a Hamilton cycle exists by Camion's theorem. Each cycle edge appears in an old Hamilton path: start a path in this component by deleting a different edge of the cycle, then concatenate Hamilton paths in the other components in order. Thus the supported arcs contain a directed spanning cycle inside each nonsingleton component. Some supported arc also joins every successive pair of components, by concatenating any Hamilton path from each component.

Consequently c(S)=0 iff S is a terminal union of whole strong components. Necessity: splitting a strong component cuts a supported cycle edge in the requisite direction, and if the component marks are not an initial string of complement followed by a terminal string of S, some adjacent pair has a supported forward cut arc. Sufficiency: no old arc is directed from the terminal union to its complement. Thus exactly k+1 of the 2^n labelled attachment rows leave H unchanged. These are exactly the ways for the new vertex to be a singleton component, inserted in one of the k+1 quotient gaps. In particular a strongly connected parent has just the source and sink rows at zero increment, not a positive-size plateau in the row cube.

## Cycle lower bound

If S splits a component C of order s, write b_S(Q) for the number of edges leaving S in the directed Hamilton cycle Q of C. In the cut identity keep only the part of each weight contributed by old Hamilton paths. Each Q gives s-1 rotations using each such edge, and a path of C counted that way determines Q by closing it. Concatenation with any path in each other component gives distinct old Hamilton paths. Therefore

    c(S) >= (s-1) · (product of H_j outside C) · sum_Q b_S(Q).

Distinct split components can be added on the right: the contributions being counted are incidences of an old Hamilton path with a crossing edge in a specified component. Evenness of c can raise the resulting lower bound by one. In particular a +2 addition cannot split a strong component of size >=4. This is a one-vertex addition statement; it does not apply directly to reversing an old edge, and does not claim all targets have a backward predecessor.