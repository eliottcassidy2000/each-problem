# Exact near-threshold anisotropic coordinate-cube repair

[Archive](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_coordinate_cube_anisotropy_threshold/README.md). Its exhibited gain is actually exact throughout two exceptional rungs.

Use the archived upward Boolean cube, weight of S→T equal to the product of coordinate factors in T. There are n regular coordinates of factor a and one exceptional coordinate e of factor b. Assume n>=2, a>=n, b>=max(1,n-2). Good denotes the last-parity bank. The maximum saved weight above Good equals

    max(0, a^(n-1) [(n-b)a - n(n-1)]).

For b=n-1 the repair starts at a=n(n-1)+1; for b=n-2 (n>=3) precisely when a>n(n-1)/2. For b>=n no improvement is possible.

Proof by weighted conflict matching. Bad edges ending at head V conflict with all Good edges leaving V. For every bad head except T (the set of all n regular coordinates), at least one regular coordinate is missing, hence outgoing capacity >=a w(V)>=|V|w(V). For bad heads V⊂T of size n-2 reserve BOTH outgoing regular edges to n-1 subsets of T: cover all incoming bad weight using only the exceptional outgoing edge since b>=n-2. At all other heads except T match incoming bad weights arbitrarily to local outgoing capacity. These matches use disjoint Good capacities by tail.

T has n bad incoming edges U→T, U of size n-1, total n a^n. Its sole outgoing Good edge has capacity b a^n. Every U receives n-1 reserved Good edges each of weight a^(n-1), all neighbors of its bad edge U→T. These provide n(n-1)a^(n-1) total capacity. Match each U-edge using its own bank up to its weight, then the shared outgoing bank. Since a>=n, each incoming bank is smaller than its demand. All Bad weight is matched except the positive part of n a^n - b a^n - n(n-1)a^(n-1). Any independent set's gain above Good is at most the unmatched weight by charging each selected bad edge to matched incompatible good capacity. Conversely, when positive, select all n bad edges into T and remove exactly their Good neighbors. Their sole outgoing neighbor plus the n(n-1) incoming neighbors at U cost exactly the charged capacities. This attains the dual deficit.

Independent four-state ladder DP checked 862 profiles n=2..35, b from max(1,n-2) to n+2, a=n,n+1 and around both boundaries. All agreed. At b=n-1 and a=n(n-1)+1 optimum gain is a^(n-1), not merely a lower bound.

Three archive lenses: [Boolean cube bucket balance](https://github.com/eliottcassidy2000/math/commit/a61a03ea10bc5595dd0395610128b6428545cc0a), [shared 29-edge flank selector](https://github.com/eliottcassidy2000/math/commit/3c9e7ec3d90415ab877d1954b644cd8502611a3c), [regular-seed modular construction](https://github.com/eliottcassidy2000/math/commit/49a4422fc7df0513f7ab8677f5dee935dcd977d0). Weil's [nested module defect invoice](https://github.com/eliottcassidy2000/each-problem/commit/60265dfe2fa55a70467a637586b33bf5d7d6b043) likewise assigns weight to its named owner, not an aggregate level. For b<n-2 reservation fails at lower heads; further layers cannot be ignored. No general CRT cycle repair or pi theorem follows.
