# S6552 — Complementary spectra of a marked Moore matching

Source: [sixth Berggren step](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/berggren_sixth_moore_deletions_20261202/README.md), [matching quotient](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/berggren_sixth_moore_deletions_20261202/CONSTRUCTION.md). **Conditional on a degree-57 Moore graph existing.**

Orient each matched pair by naming its two endpoints, and use orthonormal sum and difference bases for its two coordinates. The adjacency A becomes [[U,V],[Vᵀ,W]], where U=I+R/2 and W=−I+S/2. R is the ordinary 112-regular matching quotient; S is its signed adjacency, sign + for equal endpoint labels, − for unequal. Each nonzero cross entry V_ij is ±1/2 with sign given by the endpoint in the difference column. There are no multiple edges by girth five. The principal sum vector is killed by Vᵀ, so restrict U to the centered sum space of dimension 1624; W acts on all 1625 difference coordinates.

The identity A²+A=56I+J gives
    VVᵀ=56I−U²−U=(12I−R)(R+18I)/4
on the centered sum space, VᵀV=56I−W²−W on the difference space, and UV+VW=−V. Here the first identity acts on centered sums only and J disappears in both spaces. In particular each R eigenvalue λ strictly between −18 and 12 produces a W eigenvalue −2−λ/2 of the same multiplicity, via the injective map Vᵀ. Conversely every non-endpoint W eigenvalue comes this way via V. The singular squared value for that paired mode is (12−λ)(λ+18)/4.

Write p=m_R(12), m=m_R(−18). There are h=1624−p−m interior dimensions. On each paired interior U–W plane the original A has the two eigenvalues 7,−8, one of each, as its trace is −1. On endpoint eigenspaces the cross block is zero. The original nonprincipal multiplicities 1729,1520 now force the *unpaired* W multiplicities
    m_W(7)=1729−p−h=105+m,
    m_W(−8)=1520−m−h=p−104.
Hence the signed quotient S=2(W+I) has the reflected interior spectrum −2−λ for each interior R mode, endpoint 16 with multiplicity 105+m, and endpoint −14 with multiplicity p−104. Endpoint orientation changes act by diagonal sign similarity on W. This recovers p≥104 and gives a complementary spectrum obligation for every putative unsigned quotient, not merely the Cayley ones. For a surviving nonabelian Cayley R the source's p≥240 forces at least 136 eigenvalues −14 in S. Choosing signs still has to meet the actual endpoint equation UV+VW=−V. No existence or nonexistence is inferred.

The 15–112–113 Lee companion gives a different two-sheet split with named paired distances; the present split is a signed linear compression, not that graph double cover. 
