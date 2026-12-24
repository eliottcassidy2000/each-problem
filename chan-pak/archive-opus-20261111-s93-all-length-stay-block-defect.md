# All-length stay-word defect: exact obstruction and balanced cyclic minimizers

Hadamard chronological archive pass180. [S93 source](https://github.com/eliottcassidy2000/math/commit/e07f05b9fee231e59ba7c474fd52c59bc63d3980), digits/PROOFS_finish.txt P4: for binary one-apex stay words of length k, only the full nonempty W was found to give the exact multiplier 2^k for k≤24; no all-length proof was given. We close that question, sharpen it to a sharp minimum defect and show why this entire lane cannot supply noncommuting affine digit maps. This is an obstruction to one construction, not to Chan–Pak.

## 1. Convert the defect to a cyclic cut energy

Use S93's state (h,e,B,g) with g=H(T−z)≥1, B≥g, e=End_T(z). Write M=2^k, w_i=[i in W] with positions 1..k. V=Σ w_i 2^(i−1), U=Σ w_i 2^(k−i), sigma=w_1, eps=w_k; Wd=Σ_{p<q} w_p w_q 2^(q−p−1)+Σ_{p<k}w_p w_(p+1). The stay matrix is

    [1 −sigma V −Wd; 0 0 0 eps; 0 0 M −U; 0 0 0 1].

Let D=VU−(M−1)(Wd+sigma eps). We use cyclic correlation C_d=Σ_(i mod k) w_i w_(i+d), C_0=|W|. On expanding VU and canceling the weighted nonwrap pairs,
    
    D = 2^(k−1) C_0 + Σ_(d=1..k−1) 2^(d−1) C_d − (M−1) C_1.

For k≥2 this holds including k=2, where the two cyclic edges both contribute to C1; for k=1 the sole cases empty/full have D=0 by direct computation. Put E_d=Σ_i |w_i−w_(i+d)|=2(C_0−C_d). Since all coefficients sum to zero,

    2D = (M−1) E_1 − Σ_(d=1..k−1)2^(d−1) E_d.

This is exact (not a statistical energy). It is invariant under cyclic rotation and complement. It reads the difference between shortest-step cut changes and all coarser overlapping cuts.

## 2. Sharp positive gap, attained precisely by balanced cyclic intervals

A telescoping path of min(d,k−d) unit steps gives E_d≤min(d,k−d) E_1. Therefore

    D ≥ (E_1/2) F_k,
    F_k = (2^k−1) − Σ_(d=1..k−1) 2^(d−1) min(d,k−d)
        = 2^(r+1)−2   for k=2r,
        = 3*2^r−2     for k=2r+1.

The displayed evaluations follow by splitting the finite geometric sum at r and using Σ_(i=1..r) i 2^(i−1)=(r−1)2^r+1. Every nonempty proper W has E_1≥2, so D≥F_k>0. Equality requires E1=2, i.e. W is one cyclic interval, and equality in every shift bound. For interval length l, E_d=2 min(d,k−d,l,k−l). Hence equality is precisely l=floor(k/2) or ceil(k/2). Conversely these intervals attain every bound simultaneously. Thus minimal positive defects at k=2..10 are 2,4,6,10,14,22,30,46,62. There are k minimizers for even k, 2k for odd k. The positivity need not rely on an exhaustive search or on approximate estimates.

## 3. Exact dynamical interpretation and classification

S93 P4 gives (with row L=(1,0,0,0), matrix N above)
    
    lambda = L N−M L, mu=lambda(N−I),
    mu N^j = (0,0,0,−D) for every j≥1.

For t≥1, any starting actual state therefore has H_t=L N^t s satisfying

    H_(t+2) − (M+1) H_(t+1) + M H_t = −D g.

Equivalently its multiplier-M offset H_(t+1)−M H_t decreases by exactly Dg on every subsequent iteration. The growing linear term has slope Dg/(M−1); it cannot be discarded by changing the initial state. This identifies the hidden carry as the cut defect, not an unspecified failure of affine behavior.

For a nonempty proper W, V>0 and B−Ug/(M−1)>0 because B≥g and U<M−1. The recurrence B_(t+1)=M B_t−Ug implies B_t has a strictly positive exponential coefficient. The h recurrence then has a positive M^t component, since e_t=eps*g after one step and g is fixed. Consequently any exact affine law H_(t+1)=a H_t+b along an unbounded orbit must have a=M, and Section 2 makes that impossible for every mixed word, even after an arbitrary finite prefix. This also follows from the eigenvalues {1,1,0,M}. No choice of actual seed repairs it.

The full word a^k has D=0 and acts after the first step on e=g by h+beta -> M(h+beta), beta=B−h−g invariant (S93 P4). The empty word c^k fixes h. Thus all full-word affine maps on a common class commute. If a common invariant class contains a c^k operation, it reaches e=0 with g>0, whereas all nonconstant a^k exact multiplier-M classes require e=g by S93 P4. The pure constant case cannot generate density. Therefore no finite collection of nonempty stay words over {a,c} produces a noncommuting exact affine digit system on an actual invariant class with nonconstant H. A second mark or a genuinely different block is needed; this does not exclude other non-affine constructions.

## 4. Replay and connections

262,108 proper nonempty words k=2..17 tested independently using cyclic correlations, evaluating D and the sharp minimum/multiplicity; all passed. Reproducible pseudocode: for each k, enumerate masks 1..2^k−2, compute C_d=popcount(mask & rotate(mask,d)), calculate D from Section 1 and compare against F_k; count minimizers. At k=14,15,16,17 minima 254,382,510,766 with multiplicities 14,30,16,34.

Past archive roots:
- [March 16 S116j8](https://github.com/eliottcassidy2000/math/commit/a4ad4118853a69066842edfe9fc0dcd8665b281e) distinguished numbers as object, dimension, recursive depth. Here the same W viewed as word, cyclic cut and affine clock yields the exact depth price Dg.
- [June 21 S21b](https://github.com/eliottcassidy2000/math/commit/c77944478d89ab13c6f81829952aacfadebcac00) replaced a false slack-floor target by a correct Delsarte cap. Here a single geodesic/cut certificate supersedes all finite-degree slack checks; equality classification survives.
- [July 9 S180](https://github.com/eliottcassidy2000/math/commit/c9a598e66b61fe9be19ebf8f62f094aacfe3dda3) studied interval extremizers through additive energy and minimal sumset; the cyclic balanced intervals are the exactly proved analogue for this weighted Hamming-energy defect, not a use of the conjectural energy/covering equivalence.
- Shannon S190 [named inverse-column denominator costs](https://github.com/eliottcassidy2000/each-problem/commit/070c07c43b351bdf833087c4b8e76086bd9aa3f6): both examples distinguish scalar aggregate information from the named geometry which determines the actual repair. Here the named unit-shift cut exposes a sharp hidden linear term even at fixed large multiplier.
