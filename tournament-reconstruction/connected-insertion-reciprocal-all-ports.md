# Joint insertion: the connected correction and the all-port determinant

Extends the [two-endpoint identity](https://github.com/eliottcassidy2000/each-problem/commit/3fbbd19bafc82e51c8745f55f5caa3e58a4e07d8) and the [two-new-site bridge recurrence](https://app.slack.com/archives/C0CR5PHT4LR/p1798201547811429). All statements concern the squarefree polynomial ring, x_i²=y_j²=0, and complementary weighted arcs over any commutative ring.

On old sites let K=X(I−AX)^−1 and H=1+1^t K 1. Let U be old→new, V new→old, and C new→new (zero diagonal). Use Y=diag(y_i on new sites). Define effective bridges and boundary rows/columns:
```
S=C+VKU,       a=1^t+1^tKU,       b=1+VK1.
```
Between successive new sites a path either uses the direct arc or passes through an old-site run. Before and after the new sites it has its two independent boundary runs. Multiplication in the squarefree ring discards reuse, so H_aug=H+aY(I−SY)^−1b. The matrix determinant lemma gives
```
H_aug/H = det(I−(S−ba/H)Y)/det(I−SY).
```

## Eliminate the boundary with the actual reciprocal

The old reciprocity K(−x)^t=−K+K11^tK/H gives
```
a(−x)^t=b/H,  b(−x)^t=a/H,
S(−x)^t = ba/H − S − I.
```
For the last equality expand U^t=J−V, V^t=J−U and use C+C^t=J−I. The diagonal I matters for arbitrary numbers of marked sites. Substitution in the determinant and (I+Y)^−1=I−Y give the exact all-port formula
```
H_aug(x,y)/H(x) = Π_i(1+y_i) · det(I+S(−x)Y)/det(I−S(x)Y).
```
Here transpose can be removed in the determinant because the principal minors are unchanged. This isolates all cycles passing through at least one new vertex, with the singleton new-site factor accounted for separately.

## Connected pair: exact odd-cycle defect, not a sum of independent insertions

For two sites let H_i=[y_i]H_aug, H_12=[y_1 y_2]H_aug and W=S_12 S_21. Then
```
H H_12 − H_1 H_2 = H² [W(x)−W(−x)] .
```
Indeed the normalised mixed coefficient is (a_1 S_12 b_2+a_2 S_21 b_1)/H; its disconnected part is a_1 b_1 a_2 b_2/H². The off-diagonal reciprocal gives precisely the difference of the two bridge products. Each term of W is a directed cycle through both marked vertices, and its old-support degree is odd exactly when the cycle has odd total length. Hence W(x)−W(−x) is *twice* the polynomial of odd simple cycles containing both new sites. There is no division by two, and a division-free polynomial equality holds in characteristic two as well. The symmetrized two-insertion identity follows, but this formula also exposes what it cancels.

Over characteristic zero the logarithm of the all-port ratio has, for any nonempty new support S₀, connected coefficient equal to twice the odd simple cycles with precisely that new support, plus 1 for a new singleton term with no old sites. This follows from the trace-log expansion of the two determinants: each connected effective cycle can be expanded into old disjoint runs, and the cycle's rotation factor cancels the trace denominator. Alternatively the denominator det(I−AX) expands in directed cycle packs and reciprocal parity signs cancel the even cycles. The quotient formula itself requires no logarithm or rational coefficients.

Replay: random complementary integer-weight boards with 1,…,5 old sites, 60 at each size. Independently enumerate paths and the two direct-or-old bridge polynomials, then test the division-free pair relation by subset convolution. All 3,720 checked coefficients agree. [Pair-of-pants atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/pants-boundary-gluing/archive-notes.md) motivates retaining the marked inner interface. Three lenses: [far-site peel as a discrepancy](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53621-L53625) removes spectators without forgetting the boundary; [tensor row/column tiles](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L31514-L31519) retain the two legs; [autocorrelation vs multilinear cancellation](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L13528-L13539) explains why pair factorization cannot stand in for an all-order determinant. The [marked Delannoy run interpolation](https://github.com/eliottcassidy2000/each-problem/commit/4878b2a5352dafa566ac54738530e74edfabcc27) is a separate instance of spelling out literal arcs before projecting away marks. No exact Hamilton-value coverage follows.
