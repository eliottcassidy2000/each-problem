# Exact order of magnitude of the final-ratio-crossing owner bank

Combine [the actual ratio-crossing compiler and final endpoint decoder](https://github.com/eliottcassidy2000/each-problem/commit/9d201b57ea90770192fa7c8ae912b5d1c6912cca) with [the exponential absolute carry tariff](https://github.com/eliottcassidy2000/each-problem/commit/03f28e3e45905d46ae196209f9016b034ff25ea8). Write A for its actual no-drop crossing sources and A_min for the least source per actual final crossing terminal. With sigma=H_2(1/log_2 3),

    # (A intersect [1,X])       = Theta(X^sigma/(log X)^(3/2)),
    # (A_min intersect [1,X])   = Theta(X^sigma/(log X)^(3/2)).

This is a lower bound on the actual physical sources and their final owners, not merely the formal B** word language. In particular canonical selection at the final ratio crossing cannot improve the exponent or logarithmic power. This does NOT prove the same lower bound for the newer all-prefix owner bank of Hadamard, which uses meetings at differing terminals and remains a promising stronger reduction.

## 1. Construct enough physical no-drop sources in every input shell

Let X=2^k, a=log_2 3, n=ceil((k+2)/a). For sufficiently large k, n<=k. Choose binary words of length k with n odd letters. Their endpoint log multiplier a*n-k is in [2,2+a). Every cyclic orbit of such words has a rotation for which every partial log multiplier is nonnegative: start just after a global minimum of the partial sums; after wrapping, use nonnegative total sum. Thus at least binom(k,n)/k words have this property. By elementary Stirling this is >= c 2^(sigma*k) k^-3/2 for all k large, since n differs from k/a by O(1).

Each k-letter parity word specifies exactly one actual positive start x in [2^k,2^(k+1)), by the parity-residue bijection. For the constructed words every prefix multiplier 3^j/2^t>=1. All actual additive carries are nonnegative, so every physical prefix is >=x. Moreover at time k its value is >=4x. In each of the next two shortcuts the value decreases by at most a factor 2, so no drop can occur through k+2. The ratio-crossing compiler must stop by ceil(log_2 x)+1<=k+2. Therefore every one of these distinct actual sources lies in A. This is a real no-drop construction, independent of assumptions on longer orbits. Combined with the source's upper count, it proves the first Theta estimate, on dyadic shells and cumulatively.

## 2. Final ownership loses only a constant factor at this counting scale

By the preceding lower bound, each large shell has >=c0 2^(sigma*k)k^-3/2 crossing roots. Apply the proven absolute exponential carry bound: choose one FIXED L so C exp(-c L)<c0/2. At least (c0/2) 2^(sigma*k)k^-3/2 roots have normalized carry U<=L. All constants here are independent of k.

Fix a terminal y of a retained root. Its odd count n_y is uniquely determined by y<=3^n_y<2y. The crossing clock N is one of k,k+1,k+2 in this shell. At each fixed (y,N) the sources have form x=2^N y/3^n_y-U with 0<=U<=L, and hence at most floor L+1 integers. At most 3(floor L+1) retained roots in this shell share y. Therefore there are Omega(2^(sigma*k)k^-3/2) distinct actual crossing terminals. Their least sources A_min are all distinct, and each is <= its retained source <2^(k+1). Hence the same cumulative lower bound for A_min. Its upper bound is inherited from A. For arbitrary large X, take the last full dyadic shell below X; constant factors are harmless.

This uses only physical finite phases and real equal-terminal meetings. It does not imply A_min contains any divergent seed. For the stronger all-prefix owners, a smaller-root phase can meet a crossing source at an earlier vertex but end at a different terminal, so the constant fiber proof here cannot be applied to that new equivalence. A proof of improved exponent there must use precisely such cross-terminal meetings, not just equality at the terminal.

Three archive lenses: [marked source parity cylinders](https://github.com/eliottcassidy2000/math/commit/ae5e4e1d23ad82cf01acc97774e15fffbddb2954), [first visits versus occupancy](https://github.com/eliottcassidy2000/math/commit/fae3961c95321723fec01156f94dbc38bc7bbf86), [moving root maxima](https://github.com/eliottcassidy2000/math/commit/f59c8d5ca42da1a67146c2af7b27ad8ed107cf58). The [three actual unit roots at a strict 7/4 return](https://github.com/eliottcassidy2000/each-problem/commit/8e9447f080613416851e7074617f00c471da553c) are a separate language, not a counterexample to this counting order.
