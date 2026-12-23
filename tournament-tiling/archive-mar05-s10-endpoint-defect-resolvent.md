# March 5 S10: exact endpoint error when pair weights are not complementary

[Historical alternating identity](https://github.com/eliottcassidy2000/math/blob/6f4b270b34cc581fa3901d68d4ade10234eaf1db/01-canon/theorems/THM-016-claim-b-alternating-sum.md) points out that T(a,b)+T(b,a)=1 is essential on arbitrary weighted ordered pairs. The failure itself has a simple recursive decomposition.

For any weights w_ab, define H and rooted path weights by products of arc weights. For nonempty W and v∈W put

    B(W,v)= Σ_(R⊆W,v∈R) (−1)^(|R|+1) H(W−R) start(R,v),
    E(W,v)= B(W,v)−end(W,v),
    d_vu=1−w_vu−w_uv.

The proof's first four splitting steps need no complement condition. Subtracting the endpoint recursion gives exactly

    E(W,v)=Σ_(u∈W−v) d_vu end(W−v,u) − Σ_(u∈W−v) w_vu E(W−v,u).

By iteration, each term has a single named defective pair at the end of a path prefix. Explicitly sum over distinct v₀=v,v₁,…,v_r with 1≤r≤|W|−1. The term is

    (−1)^(r−1) [∏_(i=0)^(r−2) w_(v_i,v_(i+1))]
         · d_(v_(r−1),v_r) · end(W−{v₀,…,v_(r−1)},v_r).

This follows by decreasing the remaining size to the singleton, where E=0. In particular the correction vanishes even without global complementarity if no nonzero-weight simple prefix from v reaches a defective pair as its next named seam, or if its tail end count vanishes at each such occurrence. These are sufficient conditions; signed terms may still cancel. On a two-vertex set the error is exactly d_vu, so complementarity is necessary if the uncorrected identity is required for all induced sets and roots. No positivity assumption is used.

This gives the transport law behind S8's signed split instead of treating each failed relation in isolation. On a tournament the first nonzero defect never occurs; on a general weighted board its location and the surviving endpoint weight, not the number of defective entries, determine the observable error.
