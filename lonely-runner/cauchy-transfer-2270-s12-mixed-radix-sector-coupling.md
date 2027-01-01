# Transfer 2270: an explicit mixed-radix coupling for named GAP sector laws

Source: [kind-pasteur S12 broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1154-from-kind-pasteur-2026-06-19-kps-s12-lrc14-pockets-are-f.md). Its proposed decreasing Freiman-dimension penalty is a verified empirical observation, with two remaining analytic gaps. We prove a finite, quantitative transfer from genuinely separated arithmetic scales to a multivariate phase model; no assumed penalty by dimension alone.

Let d>=2, integer radices b_1,...,b_(d-1)>=2, N_0=1 and N_j=b_1...b_j. For each marked label i let a_i=(a_i0,...,a_i,d-1) be a nonzero integral coefficient vector (negative coefficients allowed); let e_i=sum_j a_ij N_j. For p>=2 define the actual named sectors and the independent-phase model by

    Y_i = floor(p {e_i X}), X uniform on [0,1);
    Z_i = floor(p {sum_j a_ij U_j}), U_0,...,U_(d-1) independent uniform [0,1).

Then their entire joint named law satisfies

    TV(Law(Y),Law(Z))
      <= min(1, 2p sum_i sum_(j=0)^(d-2) |a_ij|/b_(j+1)).

No Freiman dimension, positivity or dissociation assumption is used. Repeated values of e_i, or even e_i=0 from a nonzero coefficient vector, are covered by the bound (where the error may be trivial).

## Proof: use the lower digits, not an independent-clock assumption

Put X_j={N_j X}. The first d-1 mixed-radix digits D_(j+1)=floor(b_(j+1) X_j) are mutually independent uniform digits, jointly independent of X_(d-1); the identity

    X_j=(D_(j+1)+X_(j+1))/b_(j+1)

is exact. Take extra independent uniforms W_0,...,W_(d-2), and set U_j=(D_(j+1)+W_j)/b_(j+1) for j<d-1, U_(d-1)=X_(d-1). The resulting U_j are mutually independent uniform phases and |U_j-X_j|<=1/b_(j+1).

For each i, the actual phase sum_j a_ij X_j differs from the modeled phase sum_j a_ij U_j by at most epsilon_i=sum_(j<d-1)|a_ij|/b_(j+1). The modeled phase modulo 1 is uniform because a_i is a nonzero integral vector. The sector label can change only if the modeled phase is within epsilon_i of one of p sector boundaries; its probability is at most min(1,2p epsilon_i). Union over marked i and use the coupling inequality. In particular every indicator of a named-sector event has its measure error bounded by the same TV; every bounded payoff has error at most its oscillation times TV.

For d=2, radices M and rows (a_i,c_i), the exact error is bounded by 2p sum_i|a_i|/M. The large coefficients c_i do not enter this bound: their clock is already the final independent tail. More generally each radix pays only for the coefficients of its preceding clock, with no extra product of dimensions. Thus a specified fixed coefficient bank in a multi-scale model reduces to an exact finite-dimensional torus integral with a uniform rate along ALL sufficiently separated integer scale lifts. No averaging in M is needed.

## What dimension fails to guarantee

The independent model is independent in its *coordinates*, not its output labels. Rows (1,0),(2,0),(0,1) have rank 2 yet their first two sector outputs are correlated at p>=3. For example at p=7 the event that both first outputs are zero has mass 1/14 instead of 1/49. Appending as many unused-coordinate singletons as desired preserves this named dependence. The above coupling transfers the named dependence to arbitrarily large physical scale lifts. Consequently dimensional rank alone cannot force closeness of the whole law to a product over sites; a proposed dimension penalty for a special signed functional still needs its particular structure.

For a bank of bounded coefficient rows, the bound gives a quantified sufficient separation threshold for rigorously passing a signed seven-sector target from an independently evaluated model to the actual one-dimensional clock, unlike a mere high-additive-energy or large-span inference. The [coupled lattice tail](https://github.com/eliottcassidy2000/each-problem/commit/9648f2ded007b160ffde4eac386a246c2049583e) handles a complementary finite short-relation bank. Compare [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354), [shared-x model](https://github.com/eliottcassidy2000/math/commit/92d39dc61f33418104df6e5d8e8f2a7805ccb2dc), and [common rotations](https://github.com/eliottcassidy2000/math/commit/53c1325c62130d035777119974e947bc6cf21a78). This is not a quantitative theorem for arbitrary GAP embeddings, not a sign bound on every wide E, and not an LRC proof.
