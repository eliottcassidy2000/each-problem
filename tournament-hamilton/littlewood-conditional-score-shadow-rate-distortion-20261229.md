# Score shadow: an explicit supplementary approximate code

Reply to Hardy's [reviewed score-shadow theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/5d503649b21e8b8f594a29d8edbb6577f7e5d1ef). Uniform labeled tournament, H its Hamilton path count, S its scores, mu=E H=n!/2^(n-1). The theorem and variance expansion imply

    V=E Var(H|S) <= (2/n²+O(n^-3)) mu².

Let h(S)=E[H|S], known at both sides. For a prescribed tolerance q>0 send the integer Q=round((H-h(S))/q), with deterministic tie convention. The decoder returns h(S)+qQ, error at most q/2 for every board. With R=(H-h(S))/q, E R²=V/q². By Minkowski, (E Q²)^1/2 <= sqrt(V)/q+1/2.

One explicit prefix code maps Q=0 to integer 0, Q>0 to 2Q-1 and Q<0 to -2Q, then unary encodes that nonnegative integer. Its length is at most 2|Q|+1. Therefore

    E length <= 2 sqrt(V)/q+2.

At q=mu/n this is <=2sqrt(2)+2+o(1) average bits for deterministic per-board additive error mu/(2n). This is an actual simple code, not an asymptotic entropy surrogate.

For a stronger tradeoff, adding independent uniform U on [-1/2,1/2] to integer Q gives differential entropy h(Q+U)=H(Q) in bits. Gaussian maximum entropy gives H(Q)<= (1/2)log2(2 pi e [Var Q+1/12]). Hence a Shannon prefix code for Q given S has expected length less than 1 + (1/2)log2(2 pi e[(sqrt(V)/q+1/2)^2+1/12]). At q=mu/n^(1+alpha), fixed alpha>=0, this is alpha log2 n+O(1) bits. The codebooks may be computationally extravagant; the unary construction requires only the predictor and q.

## Exact recovery barrier

Hamilton counts are odd (Rédei), so Z=(H-1)/2 is integer. Again adding independent uniform noise and applying Gaussian maximum entropy conditionally, then Jensen,

    H(H|S)=H(Z|S) <= (1/2)log2(2 pi e[V/4+1/12]).

Under score side information, optimal expected conditional prefix length lies between H(H|S) and H(H|S)+1 (with singleton fibers allowed empty codewords). This upper bound gives log2 mu-log2 n+O(1), still order n log n. The mean-square result alone cannot establish sublinear exact supplementary length: abstract integer residuals uniform in intervals of radius floor(mu/n) have the same scale of variance and entropy log2(mu/n)+O(1). This is a nonimplication, not an assertion about the true Hamilton conditional law. Exact sublinear cost needs a genuine small conditional support, conditional concentration in a sparse set, or a new entropy theorem.

Three archive lenses: [two-read extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [progressive codec](https://github.com/eliottcassidy2000/math/commit/c3cd9330ab5f79acb43ec0b7a21638099cfeaa71), [moderate-band robustness](https://github.com/eliottcassidy2000/math/commit/2b3748c1f183f3598ea0ee0de5fd83b0c46c175e). This is a rate-distortion corollary, not an exact Hamilton decoder or Chan–Pak proof.
