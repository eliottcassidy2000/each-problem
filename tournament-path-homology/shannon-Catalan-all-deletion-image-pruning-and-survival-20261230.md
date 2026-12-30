# Every deletion set in a recursive singleton cyclic join: exact image pruning

Extends [single-deletion profile](https://github.com/eliottcassidy2000/each-problem/commit/4941872ee283e805de08de063e1b0d6599dccb9e) and the independently audited [integral singleton cyclic join](https://github.com/eliottcassidy2000/proven-conjectures/commit/51eb476185206c653daad3491823b1cc8e3b470e). Distinct-vertex path convention.

Let T_h be the full binary recursive join, T0 singleton. For retained set S⊂V(T_h), define I_h(S;z) = graded rank polynomial of image of reduced homology Ω(T_h[S])→Ω(T_h). For empty S interpret image as zero. Let v be root singleton and S_A,S_B its retained shore subsets. Then **exact recursion**
    I_h(S;z)=0 if v∉S or S_A=∅ or S_B=∅;
    I_h(S;z)= z + z² I_(h−1)(S_A;z) I_(h−1)(S_B;z) otherwise.
I_0=0. Every graded image is a direct summand in the parent integral homology.

Proof: if root omitted, factor through full no-root ordinal join whose inclusion is zero on reduced homology. If only a single shore survives beside root, root is source or sink for the entire induced tournament, giving augmented cone contraction (valid with distinct vertices because root occurs only once and can be inserted at the proper endpoint). If both survive alongside root, use singleton cyclic-join formula and naturality. H1 triangle generator survives; the higher image is tensor of the two child inclusion images shifted by two. Tor terms cannot create parent image because parent complexes have torsion-free homology; in fact every induced subgraph of T_h has torsion-free reduced homology by induction (root absent gives ordinal join, root present with both shores gives singleton cyclic join, one shore gives cone); the Künneth short exact sequences therefore consist only of tensor terms. Direct summands tensor to direct summands. This proves recursion even for arbitrary many chosen deletions.

## Named basis shape and exact support polynomial
Choose the recursive tensor basis with H1 the marked triangle generator at each node; the full parent basis is indexed by ordered full binary subtree shapes of height≤h−1, with root always present and every expansion using both children. A shape with m expansion nodes has degree 3m+1 by the recurrence P=z+z²P². Such a class is in the deletion image iff every one of its 2m+1 shape-root vertices survives, AND each one of its m+1 terminal shape nodes has at least one surviving vertex in each of its two physical shores. These terminal shores are disjoint and exhaust all vertices not marked as shape roots.

For a terminal node ℓ at physical depth dℓ, both its child shores have Nℓ=2^(h−dℓ)−1 vertices. Therefore the **entire retained-card enumerator for this particular primitive class** is
    R_shape(x)=x^(2m+1) ∏_{terminal ℓ} [(1+x)^Nℓ−1]^2.
Coefficient [x^j] is the number of j-vertex cards whose inclusion image contains that class. The image spans exactly the indicated subset of the recursive basis, by the natural tensor rule (stronger than rank equality). Minimum support size is 4m+3, with precisely ∏ℓ Nℓ² cards at that size; the smallest card retains all shape roots and one vertex from each terminal shore. Under independent retention probability a its survival probability is
    a^(2m+1) ∏ℓ [1−(1−a)^Nℓ]^2.
Summing these probabilities weighted by z^(3m+1) gives expected graded image rank. Equivalently set J0=0, J_h=a[1−(1−a)^(2^h−1)]² z + a z² J_(h−1)²; in the product term survival of a child basis class already implies both shore sets nonempty. This yields all independent-deletion means without listing classes.

The highest shape expands at every possible node; all its terminal shores are singletons. Its R_shape=x^|T_h|, recovering the property that every vertex deletion kills the top primitive class. But many low-degree classes persist on explicit small selected supports. This is a marked class refinement of Catalan rank recurrence, not an assertion that all card homology groups embed.

Archive lenses: [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [relative deletion acyclicity](https://github.com/eliottcassidy2000/math/commit/de30198be2b3ac17ceece4bfbeb184b717db6753), [zero inclusion despite Betti numbers](https://github.com/eliottcassidy2000/math/commit/12d9bf2b24295e7ddfcef15a0abcc64c92476de9). No repeated-vertex GLMY extension asserted.
