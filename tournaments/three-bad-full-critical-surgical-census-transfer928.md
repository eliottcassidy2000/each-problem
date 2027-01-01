# Transfer 928 — exact census of full-boundary-critical three-bad tournaments

Source: [Opus S51](https://github.com/eliottcassidy2000/math/commit/2fb49f36b6b176316215a00c54f43a447d417e76), especially the exhaustive n=6 bank. The source's intended bad vertex is one whose deleted card has H1=Z, not merely one in a cyclic triple. We use regular GLMY path homology. Its H1 agrees with the directed-flag triangle presentation because a common-forbidden-shortcut difference is a signed sum of two transitive triangles. This transfer builds on the [TT-only criticality and exact full-bank criterion](https://github.com/eliottcassidy2000/each-problem/commit/2dc0e142803b69923d706e061bc152960d0e9cd9), [three-card gluing bound](https://github.com/eliottcassidy2000/each-problem/commit/f5342786efca6a5b7f74a4545c59707046ad31c5), and [Gauss's surgical flip classification](https://github.com/eliottcassidy2000/each-problem/commit/ce35f99a50e502bfa8dc6c3f5a83b245f5aa7e9a). The new result is an exact labeled and unlabeled enumeration and sharp leading and second asymptotic terms, not a general H2 theorem.

## Exact bijection

Let T have H1=0 and exactly three bad vertices a->b->c, a->c. Call this full-bank critical if removing the TT abc alone, but retaining all forbidden-shortcut differences, decreases boundary rank. The cited full-bank criterion says this occurs iff no four-card containing abc has two cyclic triples. The glued cochain detects abc but vanishes on every other TT. In particular no outside x can give a fully transitive four-card: the oriented tetrahedron relation would reconstruct abc. If a->x->c, the four-card is fully transitive regardless of the orientation to b, so this case is excluded. If c->x->a, the four-card contains exactly two cyclic triangles; thus it too is excluded by full-bank criticality. Conversely if a and c have identical contacts with every outside vertex, each such four-card has at most one cyclic triangle, so the criterion is satisfied. This is true integrally: the normalized cochain from the cited gluing proof has a unit value on abc (tetra relation with any outside x, the unique remaining cyclic triangle has primitive value 0 or 1 with sign; nonzero forces a unit).

The flip of a->c then destroys exactly the TT abc and creates no TT; the transitive-triangle span drops rank by one and the flipped board P is H1-positive. Conversely a surgical H1-destroying flip from P satisfying the cited Gauss conditions at coarse order >=5 gives exactly three bad vertices and a full-bank critical triple by the same contact criterion. Coarse order 3 gives at most two bad cards and so does not enter this enumeration.

By Gauss's classification P is a substitution into the regular odd carousel of order q=2m+1>=5. Index blocks modulo q so the original arc reversed goes from block 0 to block 1. Block m+1 is a singleton; block 0 has a marked sink and block 1 has a marked source in their respective interiors. Other q-3 blocks are arbitrary nonempty tournaments. This representation is unique: the marked triple of T uniquely determines which arc to flip, and P has a canonical prime-carousel quotient. Its orientation-preserving automorphisms are rotations: the successor is uniquely determined among outneighbors by the smallest number of intermediate vertices on directed two-paths (zero for successor, s-1 for forward distance s). The marks fix rotation. Therefore no division by q is needed, and arbitrary fiber interiors account for all possibilities, without multiplicity even in the unlabeled setting.

## Enumeration

Let A(x)=sum_{j>=1} 2^{binom(j,2)} x^j/j! (labeled nonempty tournaments). A block with its marked source or sink has EGF x(1+A): the remaining sites form any tournament. For each odd q>=5 the contribution is x^3(1+A)^2 A^{q-3}. Consequently the number S_n of labeled T is precisely

    S_n = n! [x^n] x^3 (1+A)^2 A^2/(1-A^2)
        = n! [x^(n-3)] A^2(1+A)/(1-A).

The ordinary unlabeled count is the IDENTICAL formal expression with A replaced by U(x)=sum_{j>=1}u_j x^j, where u_j counts unlabeled tournaments. A marked source or sink is unique, so the marked block OGF is x(1+U), and there is no extra orbit division.

Exact labeled counts n=5..12:
5: 120
6: 2880
7: 58800
8: 1290240
9: 33691392
10: 1182021120
11: 69754291200
12: 9079310592000

## Sharp first two terms

Put t_j=2^{binom(j,2)}/j!, N=n-3, F(z)=z^2(1+z)/(1-z). For N large the coefficient is dominated by one giant block. More precisely
    [x^N]F(A) = 2 t_(N-1) + 8 t_(N-2) + O(t_(N-3)).
For a unique part N-s>N/2 its placement is counted by [x^s]F'(A). F'(z)=2z+6z^2+8z^3+... and t_1=t_2=1, so coefficients s=1,2 are 2,8.

For rigor, F has coefficients at most 2. For any r the sum of weights of all ordered compositions of r is bounded by 2^r 2^{binom(r,2)}, since products of t's are no larger than 2^{binom(r,2)}. Include the at-most-r+1 placement count for a giant block. For s>=3, s<N/2, compare each contribution to t_(N-3), using
    t_(N-s)/t_(N-3) <= N^(s-3) 2^{-((s-3)(2N-s-4))/2}.
For s=3 the coefficient is bounded absolutely, while for 4<=s<=N/2 the bound with the small-part weight is summably o(1) after separating s=4,5,6 and s>=7: for s>=7 the exponent is at most -(s-3)(N-s)+O(s), which is <= -(s-3)N/2+O(s). The omitted compositions with no part >N/2 have sum of binomial part sizes <= N^2/4, and total weight at most 2^{O(N)+N²/4}; relative to t_(N-3) this is exponentially small in N². Hence the displayed expansion holds. (The argument also yields arbitrary fixed-order giant expansions with the same derivative coefficients.)

Thus uniform random labeled tournaments satisfy

    Pr(full-critical, exactly three bad) =
      2 (n)_4 2^(-4n+10)
      + 8 (n)_5 2^(-5n+15)
      + O((n)_6 2^(-6n+21)).

This is an exact rarity law for the genuinely surgical subfamily. In particular n=6 has 2880 full-bank critical cases out of 4320 three-bad parents; it is wrong to report all 4320 as full-bank critical.

## Independent replay

I enumerated all 33,864 labeled boards at n=3..6 (sum 8+64+1024+32768) using GF(2) triangle boundary elimination and all single-deletion ranks. Results (three bad, full-critical) were (0,0),(0,0),(120,120),(4320,2880). Identical endpoint contacts were used only after computing the three bad vertices via the boundary ranks. A separate exact integer ordered block-composition evaluation gave the counts above, using per-size block totals j*2^{binom(j-1,2)} for the two marked blocks and 2^{binom(j,2)} for ordinary blocks, with the forced singleton and multinomial label factor. The two computations agree at every exhaustive order. The theorem is integral by the cited structural results, not just mod 2.

Three archive lenses: [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The peers' fixed-total jet Smith discussion distinguishes independent actual relations from surviving slots; here the flagged TT remains independent only until named diamond relations are retained. The non-surgical three-bad count, general higher homology and Chan–Pak remain open in this transfer.
