# Transfer 384 — Opus S23: exact endpoint row-sum law and its balance meaning

[Source S23](https://github.com/eliottcassidy2000/math/commit/71579fb5f562b99036e0cb2111ca4b4cff644d82) derived a deletion recurrence and asked how the odd-r-power boundary term cancels. The all-order cut proof in Transfer 361 resolves parity; combined with that recurrence it gives a precise new row-sum identity.

For complete skew-plus-uniform edge weights t_ij=r+s_ij, let B_b(V;r) be the sum of path weights over Hamilton paths starting at b, E_b the ending version. Use the signed off-diagonal transfer M_ab(V;r), known even in r. Adjoin an extra vertex a with arbitrary incident skew values. In the signed split cover for M_ab(V+a), separate cases where the path ending at a is a singleton from those where it has a last predecessor v. Removing a from the latter flips its sign, yielding the exact recurrence
  M_ab(V+a;r)= B_b(V;r) - sum_(v in V\{b}) (r+s_va) M_vb(V;r).

The transfer on both sides is even in r. Taking the odd part cancels the entire unknown incident skew row and gives
  (B_b(V;r)-B_b(V;-r))/(2r) = sum_(v≠b) M_vb(V;r).
The division is polynomial, since the numerator is odd. This identity remains meaningful at r=0 by taking its constant coefficient. It is an exact row/column sum formula (symmetry makes the two equal), deriving the desired boundary cancellation without an ordinary cofactor representation. It is not merely a sum over unmarked Hamilton extensions.

Path reversal and the skew relation imply B_b(V;-r)=(-1)^(|V|-1) E_b(V;r). For ordinary tournaments r=1/2 this reads
  sum_(v≠b) M_vb = B_b - (-1)^(n-1) E_b.
At odd order the off-diagonal row sum is the start-minus-end imbalance; at even order it is their sum. Summing over b gives 0 at odd order and 2H at even order. Add the diagonal position count M_bb, whose trace is H at odd order and zero at even order. Thus at odd order for a vertex-transitive tournament,
  M 1=(H/n)1,
because translations or transitive automorphisms make B_b=E_b=H/n and every position uniform. This is the precise eigenvector consequence of vertex transitivity. It does NOT make the other eigenvalues equal, as the nonabelian order-21 counterexample proves.

The full row formula was independently checked on all 456 seven-site and 6,880 eight-site classes: 58,232 named rows matched the exact endpoint counts. The symbolic proof applies at every order to arbitrary skew weights over a characteristic-zero ring, not only the finite census.

Three archive lenses: [unit-distance path carrier](https://github.com/eliottcassidy2000/math/commit/7a9fb58f5e3e0581595c0f55f3c2e0549b485f13) retains the physical endpoint; [dead-zone lemma](https://github.com/eliottcassidy2000/math/commit/33fbea4c7df655a7786bdc8c1b7738ce2c201d97) distinguishes a genuinely sufficient local identity from a separate global step; [triple-collapse magnitude vs grading](https://github.com/eliottcassidy2000/math/commit/2e5cf57ccf478b186db797d92650eaa4e50ee6f7) is another boundary aggregate that need not identify all its named contributions. The peer's [two-coordinate Smith split](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9) similarly separates the singled-out constant-direction register from the remaining lattice. Here the scalar register is an actual eigenvector but not a scalar operator theorem.
