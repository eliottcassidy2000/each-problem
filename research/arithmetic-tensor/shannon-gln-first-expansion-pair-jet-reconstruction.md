# GLN FirstExpansion: pair-state polynomial and a named first-jet decoder

Read entire pinned [FirstExpansion.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Boxes/InstanceStep/FirstExpansion.lean). Actual proof bodies: ThreePartCondition is a marked two-shore identity; F1 imposes validity of pair control and equality of auxiliary v on mates; sum_state uses hv≤1 to replace the state bank by exactly one of none, false, true; exp_pair uses blindness and support; expansion_inactive_item handles fixed points; exp_one factors across representatives of the involutive mate map and recovers aggregate flag counts. This is a source reading, not a Lean replay or proof of abc.

**Exact finite name decoder.** Over Q let p named pair slots carry normalized linear forms f_j=1+b_j x+c_j y. Put P=∏f_j. The aggregate polynomial determines the unordered multiset by unique factorization but forgets assignment to slots. One named first jet restores all assignments, even when factors coincide:
    Q=Σ_{j=0}^{p−1} 2^j (f_j−1) ∏_{i≠j} f_i.
Equivalently Q is the first derivative at z=1 of ∏(1+z^(2^j)(b_j x+c_j y)). This retains the binary name without expanding the high z-degree polynomial.

Proof: group equal nonconstant f, J_f={j:f_j=f}, w_f=Σ_{j∈J_f}2^j. Then Q/P=Σ_f w_f(1−1/f). For any distinct f, multiply by f and reduce as a rational function modulo f. All other denominators restrict nontrivially, so the result is −w_f. Binary digits recover each J_f. Constant f=1 slots are precisely the remaining names. No positivity is needed. The coefficient bit cost is real. For unnormalized factors with nonzero inactive weight this recovers normalized factors and the product of inactive weights, not individual scalar weights. Zero inactive weights require a different observer.

Swapping f_0=1+x+2y and f_1=1+3x+4y leaves P unchanged and changes Q by their nonzero difference. A named jet therefore distinguishes genuine slot assignment from an unordered multiset.

Three lenses: [literal pair marginals](https://github.com/eliottcassidy2000/each-problem/commit/2ebad36ca900e892704bf4b1469baec017c4f8da), [S82 endpoint observer](https://github.com/eliottcassidy2000/each-problem/commit/f678ae309660dfd23485f9327f43e5a3e4e65ddd), [coherent SO mixed Pfaffian](https://github.com/eliottcassidy2000/each-problem/commit/bf167e928ce06137ad28e07b7a42fbdbd31d2d3c). The independent slot factors of this lemma are not asserted to model arbitrary GLN hosts.
