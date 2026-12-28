# Exact quantum cut entropy for arbitrary rooted graphs

Let G=(V,E) be any finite graph with named oriented edges, n vertices, R a set of pinned vertices. Use a nontrivial finite abelian group A of order q. Let B be the set of distinct edge-gradient words of vertex assignments f in A^V satisfying f|R=0, where gradients on an oriented edge uv are f(v)−f(u). The state |B|^(-1/2) sum_{b∈B}|b> is well-defined even if the assignment-to-word map is not injective.

For any spanning edge set F⊆E (isolated vertices retained), put u(F)=number of components of (V,F) containing no pin. Put F'=E\F. Then the nonzero Schmidt coefficients across F|F' are all equal, and their number is
q^h, h=n−|R|+u(E)−u(F)−u(F').
Thus every Rényi entanglement entropy equals h log_2 q, and the pure-state logarithmic negativity has the same value. This applies to any graph and any finite abelian group, not only forests or prime-field qudits.

Proof. |B|=q^(n−|R|−u(E)), by the component-constant kernel. The subgroup B_L of words supported only on F has size q^(u(F')−u(E)): its assignment preimages are exactly assignments constant on every F' component, with pinned constants zero, and one must divide out the global kernel. Likewise |B_R|=q^(u(F)−u(E)). Choose representatives of B/(B_L+B_R). Each coset gives a product of uniform vectors over a left translate of B_L and a right translate of B_R. Distinct cosets give orthogonal vectors in both shores: coincidence of two left cosets would imply their difference is in B_L+B_R, by subtracting right-only words. Hence this is a Schmidt decomposition with uniform weights, and rank is |B|/(|B_L||B_R|)=q^h. All claimed entropy/negativity identities follow immediately.

For complete comparison graphs any disconnected F has connected complement. With at least one pin, u(E)=u(F')=0, reducing to the rootless-component formula in the forest model. But connected F need not have connected complement. At K_n with one pin, selecting all edges gives zero entanglement despite full rank of the selected gradient read: F' consists of n singletons, u(F')=n−1. As a nontrivial example at K_4 with one pin, F a star centered at the pin and F' the triangle on the leaves, u(F)=0,u(F')=1 (the triangle is rootless), h=2, not 3. The complementary restriction cannot be omitted.

This finite coherent gradient state measures the literal arrangement of marked components, not subjective experience or arithmetic-geometric dynamics. It supplies an all-cut exact refinement of the 3–4–5 rooted forest entropy example; no synthetic arithmetic cohomology or BSD statement is needed.
