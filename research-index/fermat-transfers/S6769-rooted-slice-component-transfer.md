# Exact all-component extension of the rooted R=h slice

Source: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/quintic_four_block_rooted_rigidity_20261203/README.md

Write B=A−a, with ordinal strong components C_1→...→C_m. Let H_i=H(C_i), P_q(C_i)=sum over assignments to q ordered path slots of the product of the Hamilton counts in the slots (empty allowed). Let R_w(C_i)=sum over subsets containing w of paths starting at w on that subset times H of the complement.

The source's proof shows R=h implies at most one outneighbor of a. If none, a is a sink, R=h=e=H(B). If exactly one w, its nonconcatenating pairs are precisely those whose prefix is a Hamilton path of B ending at w, so R=h holds iff no spanning path of B ends at w. Since every strong component has a Hamilton cycle when nonsingleton (and singleton trivially has a path), this means exactly that w lies in a component C_j with j<m. In that case e=H(B), and the complete count is
h=e + (prod_{i<j} H_i) R_w(C_j) (prod_{i>j} P_2(C_i)).
Proof: a Hamilton path not ending at a must pass through a→w. Split the path at that arc. All components earlier than C_j must belong to the prefix, w's own component has its named two-path read R_w, and every later component independently splits its vertices between prefix and suffix, giving its P_2. Concatenation of ordinal pieces introduces no further choices, and every such pair is legal since a loses to all except w. The path ending at a contributes e.

When e=1 all C_i are singletons and the source's h=1+2^k returns. This generalizes the entire R=h locus without silently identifying it with the e=1 rail. Upper gain 12e in the proportional repair has a larger stock, but its exact synchronization condition e=j(j+1)/12 and the corresponding prime heights still require independent checks. No arbitrary Chan–Pak coverage follows.
