# March 6 S18g: the full deletion profile recovers the entire covered-size law

[Historical deletion ratio](https://github.com/eliottcassidy2000/math/blob/6c63e0b5b8b0959e957758748d0684999fff876d/01-canon/theorems/THM-026-deletion-ratio-formula.md) is the first moment of the number of unused vertices. Its higher-order version has an exact integral inversion.

At activity two let a_u be the total weight of packs leaving exactly u vertices unused. For 0≤j≤n put D_j=Σ_(|S|=j) H(T−S), with the empty tournament assigned count one. Every pack of unused size u is counted once for each j-subset of its unused set. Thus

    D_j = Σ_(u≥j) binom(u,j) a_u,
    a_u = Σ_(j≥u) (−1)^(j−u) binom(j,u) D_j.

Equivalently Σ D_j z^j=Σ a_u(1+z)^u. The latter identity proves both directions by substituting z=x−1. After dividing by H(T)=D₀, the ordered factorial moments are j!D_j/H(T). In particular the variance of unused size is `(2D₂+D₁)/D₀−(D₁/D₀)²`. This identifies exactly what the scalar deletion ratio loses: all higher moments and the support of the law.

The triangular map is unimodular, so the exact inversion also works modulo every integer, without a determinant budget. Since a_u counts physical packs, a recovered negative value from proposed D_j already certifies that the profile is impossible. The zero–one endpoint restrictions are stronger: a_n=1, a_(n−1)=a_(n−2)=0, because no nonempty odd cycle uses fewer than three vertices. These constrain a putative profile before any matrix completion.

For the nine-vertex real-root counterexample in S12 the unused-size law cannot be inferred from its degree-three packing polynomial alone: a single 3-cycle and a single 9-cycle pay the same activity but leave six and zero vertices respectively. This inversion joins the length-marked S17 deletion deck, S13 occupation probabilities and S18f extension budget, without reinstating the refuted claim that the maximizing tournament minimizes the first moment.
