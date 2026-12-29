# S138: linear-in-log resource requirement for local Hamilton universality

Receipt 509/5415, index 5154. This extends the [archived resource theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session138_stability_and_actual_contexts_20261102/exact_resources/RESOURCE_BUDGET.md), replacing its count of all labeled bases by a count of actual numerical signatures. The same session's stability continuations supersede the preceding S137 matching lower bound in generality; the S138 navigation records sharp orders 3–11 and >=42, leaving 12–41 open in that snapshot.

Let the actual marked source have parent Hamilton count h<=H and interior L<=I. Use the inherited [normal form](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session137_overnight_proof_frontiers_20261102/constructors/BOUNDED_INTERIOR.md): its scalar count either is a native base F0 or equals 2^k q0+h-2L, k>=1, with actual base parent order at most N=K(H)+1 if I=0, otherwise K(H)+3+floor(log2 I), K(H)<=3 log_3 H.

## Scalar compression theorem
Put Q=H*2^N, D=floor((H+1)/2)+I. For any odd modulus M and r=ord_M(2),

    number of residues <= min(M, Q+H+r Q D).

Indeed q0 counts a subset of all ordered two-color path covers of the parent, including empty colors. Its count is at most F_A(2), with F_A(z) the colored path-cover polynomial. By the archived odd-cycle collection identity

    F_A(z)=sum_C 2^|C| z^(n-sum_(gamma in C)(|gamma|-1)),

every coefficient contribution at z=2 is at most 2^n times its contribution at z=1. Thus q0<=F_A(2)<=2^n h<=Q. The original identity F0=q0+h-g0-2L implies 1<=F0<=Q+H. The offset h-2L is odd (Redei parity of h) and lies between 1-2I and H, yielding at most D possibilities. At most QD positive-tail rays matter, irrespective of how many labeled graphs share each signature. Each ray has at most r residues. Constant empty-cut sources are native counts. This proves the bound.

For M=2^r-1 with r>=2, the order is exactly r. Consequently necessary local universality is

    N+log2 H+log2 D >= r-log2(r+2)+log2(1-2^-r).

Use Q+H<=2Q and D>=1 to derive this. This strengthens the previous sqrt(r) base-order requirement to a linear-in-r lower bound on logarithmic resources. For I>=1, a convenient necessary inequality is
    (1+3/log2 3)log2 H + log2 I + log2(H+I) >= r-O(log r).
For fixed I the lower bound is log2 H >= (1/(2+3/log2 3)-o(1))r. No sufficiency of growing budgets follows.

## Fixed-height improvement
For fixed H the nonsingleton SCC core has at most K(H) vertices. There are finitely many ordered isomorphism types of such cores. Insert at most N singleton components into at most K(H)+1 gaps, then choose the marked cut from 2^N choices. This overcounts all reduced bases by O_H((N+1)^(K(H)+1) 2^N). Thus for fixed H and I>=1 the number of residues is O_H((r+1) I (1+log I)^(K(H)+1)), not quadratic in I. Universality at Mersenne moduli requires log2 I >= r-O_H(log r), since if I>=2^r the conclusion is automatic, and otherwise log I=O(r).

For H=1 the parent must be transitive by the odd-cycle collection formula. A nonempty reduced cut starts and ends at selected vertices; there is just one such word at length1 and 2^(n-2) at each length n>=2. With the empty cut included the entire reduced bank through N<=3+floor(log2 I) has at most 1+2^(N-1)<=1+4I words. Therefore I >= ((2^r-1)/(r+1)-1)/4 is necessary at height one. The factor r+1 here still charges all periodic residues per base, so no claim of sharp residue coverage.

## Structural links
* [Fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354): count the surviving numerical read, not its graph presentations.
* [Two-block endpoint residual](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe): the offset is an independent bounded coordinate.
* [First-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md): neutral zero tails must be removed before charging the finite source.
* Peer [reversible runwise code](https://github.com/eliottcassidy2000/each-problem/commit/9f40181901a42f14ccd1153320f05f35f129afe2) distinguishes payload from redundant duration; here the residue payload is q0 and h-2L, not the entire labeled graph.

The theorem only constrains local coverage at prescribed height/interior budgets; it does not conclude any odd count is omitted by unrestricted tournaments.
