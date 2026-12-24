# A bounded warm-start series for cyclic substitution

Source: [March 14 S82](https://github.com/eliottcassidy2000/math/commit/da4672e25abb97455c5a5b377f34229e178e25bd). For C3[A,B,C], let A_k=k!c_A(k) count ordered path covers, and define B_k,C_k likewise; take them zero outside their feasible positive ranges. Every quotient run word advances around the same directed triangle, and its letter multiplicities differ by at most one. For equal counts k,k,k there are exactly three words. For any fixed proper nonempty set of high letters, the run counts k+1 there and k elsewhere give exactly one word. Thus the exact sum is

    H(C3[A,B,C]) =
      Σ_(k≥1) [(A_k+A_(k+1))(B_k+B_(k+1))(C_k+C_(k+1))
               +2A_k B_k C_k−A_(k+1) B_(k+1) C_(k+1)].

Positive form: three equal-height products and all six proper nonempty choices of high shore at each base height. If the smallest module has u vertices the sum stops at k=u, regardless of how large the other two modules are. The subtraction in the compact formula is just a diagonal term removed to avoid double-counting, not a cancellation assumption.

In particular one singleton shore gives the exact four terms 3ab+ub+av+uv for the other two modules, using a,b for H, u,v for ordered 2-covers. Two singleton shores reduce this to 3a+u. This yields a clean reason that 'interleaving' cannot mean the α₂+ terms of the odd cycle packing polynomial: take C3[K2,K1,K1], with five Hamilton paths, of which three are contiguous and two are interleaved, while two disjoint odd cycles are impossible on four vertices.

The warm-start series yields an exact first neglected term when replacing arbitrary shore profiles with shallow prefixes: if all A_k,B_k,C_k up to depth d survive, all contributions for bases k<d are known, the three equal-height terms at d known, and every undetermined interaction has a named cut (at least one module with ≥d+1 runs). This supports physical two-cover simplifications without pretending that repeated visits use disjoint cycles.

Roots S58 odd cycle packs, S80 substitution closure, S81 first-return law. Gauss S194 gives the same two-cover expression as a threshold across more general quotients; here it is the literal finite-support expansion at the smallest shore.
