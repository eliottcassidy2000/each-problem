# Transfer 1021 — exact single-head attention identifiability, independent of four-slot numerology

Source: [KPS S18v](https://github.com/eliottcassidy2000/math/commit/c7e364cb79a1fcebbc81a94316532a67ba38e6fd) proposes four matrices as a quaternion. Rather than assume that analogy, determine the exact observable quotient for the ordinary unmasked, bias-free, one-head attention map.

Let M=W_Q W_K^T/sqrt(h), B=W_V W_O, where input dimension is d, output dimension o, query/key width h, and value width v. For an n×d input X with n>=2 let F_{M,B}(X)=rowsoftmax(X M X^T) X B. The statement concerns equality as functions on all real X, not finite testing or multihead networks.

## Theorem
If B≠0, the function F determines both M and B uniquely. If B=0 it is identically zero and contains no information about M.

Proof. Input X with all rows equal to x gives every output row xB, since weights sum to one. Thus all x recover B. For an input with one x row and n−1 repeated y rows, its output at x equals w xB+(1−w)yB, where
w/(1−w)=exp(x M (x−y)^T)/(n−1).
Whenever (x−y)B≠0, w is uniquely recovered from that vector on the line through xB and yB, so the output function recovers x M (x−y)^T via the logarithm. Write z=x−y; for every x and every z with zB≠0 this determines xMz^T. Since B≠0 the excluded z lie in a proper linear subspace. By continuity in z (or linear extension from an open spanning set), knowledge on the complement determines the bilinear form for all x,z. Thus M is unique. The B=0 case is immediate.

## Gauges and exact dimension
Suppose the factor ranks are full: rank M=h<=d and rank B=v<=min(d,o). Rank factorization of M is unique up to (W_Q,W_K)→(W_Q G,W_K G^{−T}) for G∈GL_h, because both first factors span im(M) and therefore differ by an invertible basis change. Substitution into the product and left cancellation gives the second factor. Similarly (W_V,W_O)→(W_V H,H^{−1}W_O) for H∈GL_v. Conversely these independent gauges preserve the observable function. Thus in the full-rank stratum the quotient dimension is
2dh−h²+v(d+o)−v².
This follows from the two free factor counts minus their invertible-basis dimensions, or from the standard local rank-matrix chart (choose h or v independent rows/columns). If h=v=d=o, the observable dimension is 2d², not a universal 16-dimensional quaternionic representation. For rank-deficient factorization the GL-action alone need not capture all ambiguities (e.g. one zero factor and another nonzero factor). Bias, causal masks, positional constraints, multiple heads and limited X may change the result and are not included.

This provides a concrete criterion for the proposed four-slot bridge: a genuine extra symmetry must survive the identified two-product observable quotient. Merely identifying four names with four quaternion components neither proves the Hamilton product nor yields a tournament count law. The [exact score-fiber affine hull](https://github.com/eliottcassidy2000/each-problem/commit/df8edc21075804491f2eb4ee005c8d7ef6290768) is a complementary example: a quotient can have an exact algebraic description without realizing every point in a presumed larger symmetry space.

Three archived lenses:
- https://github.com/eliottcassidy2000/math/commit/73f7f26044120582d8e126e0f4427303287f459f — oracle-2026-05-29-S1: Lean 4 formalisation of THM-343 (H(T)≠7)
- https://github.com/eliottcassidy2000/math/commit/942574ef2e8e0e06bff570ff2e3fc435962ad9a9 — kps-2026-07-07-S67: HYP-5027 THE GENERATING INVOLUTION -- one sigma grades both projects + the LRC gate-chaos (sigma-odd=covering/parity=settled; sigma-even=measure=open-unless-finitized; open frontier = un-finitized sigma-even core = a discrepancy problem); anti-Redei via the clean single-involution proof (Fix(tau_rho0)=g(C) odd by Redei, verified n=3..6). Reflection + script + INDEX + log + memory
- https://github.com/eliottcassidy2000/math/commit/b1bcdb94e6db1131e37425d48d5089d53f63d38e — kind-pasteur-2026-03-15-S116g3: the partial bit speedup — tournament code, telescoping, forbidden = non-codewords
