# A triangle flip has one spectral port and two physical theta ledgers

The [degree-six cospectral witness](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613) and the independent [injective motif formula](https://github.com/eliottcassidy2000/math/commit/f3a564318d610436caeb233a7724a5347c64bdc4) distinguish trace and endpoint reads. Here is a direct explanation of the two theta changes, and a spectral test that works for a triangle flip of any order.

## One port tests cospectrality

Write the skew sign matrix in triangle/outside blocks as A=[K B; −B^T D], where K is the directed triangle. Reversal sends K to −K. Put M(t)=tI_3+B(tI−D)^(-1)B^T. Schur complementation gives characteristic polynomials det(tI−D) det(M−K) and det(tI−D) det(M+K). The odd part of det(M+sK) as a polynomial in s is exactly s tr(adj(M)K): the cubic det(K) vanishes. Hence the flip is cospectral iff this one rational function is identically zero.

More geometrically use the unit vector along (1,1,1) and its orthogonal plane. Then K vanishes on the first factor and is a nonzero skew rotation in the plane. Write M in these coordinates as [a b^T; c E]. The scalar a is not identically zero since a=t+O(1/t). Eliminate it: the two residual determinants differ solely by an off-diagonal skew entry of E−cb^T/a. The flip is cospectral iff this *two-dimensional effective port* is symmetric as a rational matrix. No regularity assumption enters. In the nine-vertex example the characteristic polynomial is t^9+36t^7+382t^5+1108t³+9t, so the zero eigenvalue is simple. Since both tournaments are regular but have different Hamilton counts, cospectrality here cannot come from a signed permutation conjugacy: such a conjugacy must send the one-dimensional all-ones kernel to itself, forcing the sign vector to be constant and giving an ordinary isomorphism.

## The named theta ledger for the nine-vertex example

Put S=A², V=A³, and let Δ mean after minus before. Direct block multiplication gives
- ΔS_TT=ΔS_UU=0, and ΔS_TU=−2KB.
- ΔV_TT=−2K³+2(KBB^T+BB^TK), ΔV_TU=−2KBD, ΔV_UU=2B^TKB.
- ΔA is confined to TT, where it is −2K.

Thus C=sum S_ij³ changes only in the mixed block. J=sum A_ij S_ij V_ij can change in all three blocks; the outside is not inert even though its actual arcs do not move. Count both orientations in the cross block. Using the pinned row masks, the deltas are

    block   ΔJ    ΔC
    TT     -128      0
    TU+UT     0   -768
    UU     -128      0

The mixed totals by named outside endpoint 3,4,5,6,7,8 are (ΔJ,ΔC) = (0,0),(32,−192),(−64,0),(96,−576),(−64,0),(0,0). In other words the four nonzero mixed J contributions cancel *exactly*, while two specific endpoints carry all of C. With the spectrum fixed, ΔP_6=(6ΔJ−ΔC)/(3(n)_6)=−4/945. This is a physical pair ledger, not a trace effect.

Three historical lenses: [principal self-converse path registers](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c) distinguish a named spine from a maximizing count; [congruence localization](https://github.com/eliottcassidy2000/math/blob/792c76dc788babf48a2a36fbb31bac2176bd23b9/04-computation/moment_lp_gamma0_localization_klein.py) keeps the actual coordinate before applying a coarse test; [two-scale folded ledger](https://github.com/eliottcassidy2000/math/blob/1ffa92a73cef3667e45dc43da5623cb57a9ce754/07-reflections/the-two-scale-arc-s332-s343.md) separates a full port from its boundary correction. The independent quartic and sixth-degree reductions and the explicit founder pair remain finite or algebraic results, not a conditional limit law.
