# Root-packet shells: all-order triangle polynomial, complement endpoint law, and mean

Source [codex June 15 S11, THM-513](https://github.com/eliottcassidy2000/math/commit/167940dbbd3be350f0a9c4fbe55e8fef687b9d78) identifies non-simple interval roots and the exact shell-two incidence law. The quadratic triangle count actually closes every shell, and the complementary shells differ by a two-endpoint statistic.

Use the transitive descending order on vertices 1,…,n; its score vector is d⁰_i=i−1. Preserve the descending Hamilton spine, allowing reversal of any chord x→y with x−y≥2. Let E be this bank (M=binom(n−1,2)); choose F⊆E, K=|F|. Let b_(x,y)=e_y−e_x, g_(x,y)=x−y−1, and η=Σ_(e∈F)b_e, the score change.

Since the number of transitive triples is Σ_i binom(d_i,2), subtraction from the transitive board gives exactly
  c₃(F)=−d⁰·η−||η||²/2
       = Σ_(e∈F)g_e − Σ_({e,f}⊆F) b_e·b_f.
The second form proves the source's incidence law for every shell: all higher derivatives of c₃ in the flip coordinates vanish. No analogous higher-contact assertion for Hamilton counts follows.

For the whole chord bank let D=Σ_(e∈E)b_e. Then D_1=n−2,D_n=−(n−2), and D_i=n+1−2i for all 1<i<n. Therefore 2d⁰+D=(n−1)1−e₁+e_n, and c₃(E)=n−2. Expanding the quadratic at η and D−η gives the **pointwise complementary-shell law**
  c₃(F)−c₃(E\F)=η₁−η_n−(n−2).
The statistic η₁−η_n is exactly the number of endpoint incidences of the selected chords, counting the extreme chord (n,1) twice. All interior contacts cancel.

For uniform K-subsets the full distribution of this difference is explicit: the number with difference t−(n−2) is
  [z^K x^t] (1+z x²)(1+z x)^(2n−6)(1+z)^(M−2n+5).
There is one doubly marked chord, 2n−6 singly marked, and all others unmarked. In particular equal complementary triangle counts require exactly n−2 endpoint incidences, not equal shell size.

The mean over a uniform K-subset, for n≥4, is
  E c₃(F) = (K/M) binom(n,3) − [K(K−1)/(M(M−1))] · (n−3)(n−2)(n+2)/6.
Indeed Σ_E g_e=binom(n,3), and
  Σ_{e<f} b_e·b_f=(||D||²−2M)/2=(n−3)(n−2)(n+2)/6.
The expected difference between K and M−K is exactly (2K/M−1)(n−2), also directly from endpoint incidence expectation 2(n−2)K/M.

This is an all-order finite-dimensional correction to raw Hamming weight: the three-cycle observable is quadratic, and its shell-complement asymmetry depends only on the protected extreme ports. It does not claim a corresponding Hamilton asymmetry.
