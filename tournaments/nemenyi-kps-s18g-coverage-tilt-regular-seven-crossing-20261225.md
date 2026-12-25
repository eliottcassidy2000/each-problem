# S18g: deletion ratio reversal even inside regular score class

Source [S18g](https://github.com/eliottcassidy2000/math/commit/6c63e0b5b8b0959e957758748d0684999fff876d) proves the deletion normalized-sum identity and reports that minimizing R is not equivalent to maximizing Hamilton count. Extend the identity through a positive coverage activity u. F_T(u)=sum_P 2^{#P}u^{|supp P|}. Under the normalized pack law define R_T(u)=sum_v F_{T−v}(u)/F_T(u). Counting uncovered sites gives
R_T(u)=n−u F'_T(u)/F_T(u)=n−E_u[covered].
With differentiation in log u, dR_T/dlog u=−Var_u(covered). Strictly decreases whenever T contains a directed triangle, because empty and nonempty packs then both have positive mass. Its higher factorial moments are the [deletion deck](https://github.com/eliottcassidy2000/each-problem/commit/4e96d225e95113130097665db2ac0362eadc2741). This is a literal exponential tilt, not the usual cycle-activity tilt.

Already among *regular* seven-site boards, take P=Paley steps {1,2,4}, C=carousel steps {1,2,3}. Exact DFS of simple odd cycles rooted at their least site and counting disjoint pairs gives
F_P=1+28u³+84u⁵+28u⁶+48u⁷,
F_C=1+28u³+56u⁵+56u⁶+34u⁷.
Their difference is 14u⁵[(u−1)²+1]>0 for all u>0. Yet the normalized deletion ratios reverse twice:
at u=1/2, R_P≈3.36220 < R_C≈3.43340;
at u=1, R_P=5/3 > R_C=287/175=41/25;
at u=2, R_P≈0.74394 < R_C≈0.81091.
All signs hold by exact rational substitution. By continuity, at least one crossing in (1/2,1) and one in (1,2). The strict partition-function dominance thus fails to imply derivative dominance; even asymptotic coverage and strong regularity do not save the variational characterization. No claim that these are the only ratio crossings. This is in a different activity from the [order19 ordinary pack fugacity crossing](https://github.com/eliottcassidy2000/each-problem/commit/a4d71634e1fb2d9748d0149e66896bd7a28806c0).
