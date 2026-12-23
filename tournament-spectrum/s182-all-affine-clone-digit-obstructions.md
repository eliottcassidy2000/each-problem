# All persistent multiplier/digit laws for one transitive clone (S182 extension)

Source [S182 fixed-module obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session182_physical_returns_20261104/defect/PROOF.md), which excludes persistent +4 for exact single-step tripling. Extend its exact run expansion to every real multiplier and every positive-step sampling of the fixed physical module.

For a fixed surrounding tournament C and one vertex replaced by TT_t, inherited H_t=Σ_(r>=1) A_r r!S(t,r), where A_r>=0, (r−1)! divides A_r, and A1=H_1 odd. Let R=max{r:A_r>0}. If R=1 all H_t constant. Assume R>=2. Then H_t is a finite expansion Σ_(j=1..R) B_j j^t, with integer B_j and B_R=A_R>0.

**Fixed step k>=1 theorem:** if H_(t+k)=m H_t+d for every t in a tail, with any fixed real multiplier m and integer d, then m=R^k and
    H_t=A_R R^t+c,
    A_r=A_R C(R,r) for 2<=r<=R,
    c=A_1-R A_R odd,
    d=-(R^k-1)c.
In particular every persistent digit is an odd multiple of R^k−1. Conversely these coefficient conditions imply the recurrence at every t>=1. They are algebraic necessary/sufficient conditions on realized A, not an existence theorem for a requested C.

Proof: dominant term gives lim H_(t+k)/H_t=R^k and H_t→infinity, forcing m=R^k. Substitute the exponential expansion. For j>=2, j≠R, coefficient B_j(j^k−R^k) must vanish by independence of geometric sequences on a tail (Vandermonde). The constant term similarly must satisfy d=(1−R^k)B1. Thus H_t=A_R R^t+c. Express R^t as Σ binom(R,r) r!S(t,r) by counting maps to R named boxes according to number occupied; for t>=1 constant c is c S(t,1). Uniqueness of the triangular Stirling coefficients gives the A relationships. Finally R A_R is even: if R even trivially, if R>=3 odd use (R−1)!|A_R. Thus c=A1−R A_R is odd.

**Variable physical sampling:** let t_i be any strictly increasing sequence of positive integers. Suppose H_(t_(i+1))=m H_(t_i)+d for all sufficiently large i. Since H_t=A_R R^t(1+o(1)), their ratios are R^(t_(i+1)−t_i)(1+o(1)); this asymptotic is uniform for every later index once the earlier tends to infinity. The ratios tend to finite m, forcing m=R^k and t_(i+1)−t_i=k eventually by discreteness. Now the recurrence holds on an infinite arithmetic progression, and distinct positive geometric bases remain independent on that progression. The exact same coefficients and odd-digit constraint follow. Hence nonlinear reparametrization of the growing module cannot save the persistent +4 tripler: m=3 forces R=3,k=1,d an odd multiple of2. Nor can any persistent +0 be realized in this growing fixed-module family.

The constant families R=1 can satisfy only the trivial relation d=(1−m)H, and are explicitly excluded from the growth obstruction. Nothing here excludes changing the surrounding context, multiple independent growing modules, or nontransitive clone replacements.

S161's all-dyadic carry fingerprint, S173's exact least-period theorem, and S174's mirrored all-feedback valuation give three contrasting ways to retain the underlying exponential modes. Peer normalized 21 attainable via a physical graft is an apt reminder that count rescaling is not a physical new digit. This is a full parameter obstruction for the one-module grammar, not a new forbidden Hamilton count.
