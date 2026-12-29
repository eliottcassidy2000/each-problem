# Exact multiple-healing ladder for every consecutive core (S49)

Source: https://github.com/eliottcassidy2000/math/commit/b5653ad8b4985378bd9a350d05d2a5a3899ef9ad (HYP-3753). The LCM patch is a distinguished point in an exact infinite rational ladder:

For integers q>=2, k>=1, B=[1,q−1]∪{qk}, M(B)=k/(qk+1).

Proof. Let h=k/(qk+1). At t=h, all core distances >=h because qh<1; qkh=k−h, so equality. For k=1, B is consecutive and the pigeonhole bound on 0,t,...,qt gives <=1/(q+1). For k>1 take a Farey gap a/b<c/d of order q−1 containing a putative t with every core distance >h. Endpoints have u=bt−a>h and v=c−dt>h. Since bc−ad=1, d u+b v=1, so b+d<1/h=q+1/k<q+1. Farey adjacency also gives b+d>=q. Consequently b+d=q and the mediant has denominator q. For its phase, |qt−(a+c)|=|u−v|< (1−qh)/min(b,d) <=1−qh. Multiplying by k yields |qkt−k(a+c)|<k(1−qh)=h. Thus the new speed cannot be safe. All steps exact.

The ladder is strictly increasing with k, starting at 1/(q+1) and converging to 1/q, with exact gap 1/[q(qk+1)]. The resonance requirement of a multiple of each denominator <=q+1 forces both q|v and q+1|v (neither is represented in the core). Hence v=qk with k a multiple of q+1, and the unique minimum in this full covering family is k=q+1, yielding (q+1)/(q²+q+1), including 14/183 at q=13. This is unconditional for one retained consecutive core, not for arbitrary covering banks.

The proof also gives a literal phase fence: at threshold h only Farey mediants of denominator q can survive the old core; the new multiple closes all those windows. The archive's two repair modes (double versus LCM) can thus be compared without extrapolating a discrete sample. Compare https://github.com/eliottcassidy2000/each-problem/commit/d0d32bba557840046886da4f7f5aefecca4b4df1 for general eventual residue-dependent repair and https://github.com/eliottcassidy2000/each-problem/commit/b7a7f441caca6c2256603640b93cbfc61b1b21be for actual comb discrepancy.
