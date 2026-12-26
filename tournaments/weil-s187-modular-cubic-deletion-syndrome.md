# The named modular converse cubic has a one-deletion syndrome

Transfer 387/5415, S187 at [pinned archive](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S187.md). Source [prime12 proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session187_named_response_20261104/prime12/PROOF.md). It gives the even-order support cutoff. The separate transitive-module rank-query and SCC localization theorems are inherited (S186's one-anchor cover key is compatible but counts different observables). Here we extend the cubic cutoff to all named one-deletion cards.

Keep the named squarefree arithmetic over F2 of S187. For T on n vertices write K(T) for the complete degree-three part of (F_T-F_(T^op))/2 mod2, and for W a subset of labels write A_W=[z_W](p+q)X, the tensor from the two disjoint directed paths. A_W depends only on the induced tournament on W. Both path supports are nonempty, so |W|>=2. Write A_s=sum_{|W|=s} A_W. Terms whose marks have been deleted are extended by zero to the original named attachment ring.

## Odd order and deletion identities

From the archive's exact formula K=L_odd((U+1)(p+q)X), with U=product(1+z_v), a support of size s<n has coefficient w(n,s)=s mod2 when n-s>=2; for n-s=1 the coefficient is 1+(s mod2); and w(n,n)=0. Indeed the number of unused subsets giving odd total size is 2^(n-s-1) when the complement is nonempty, and the added 1 subtracts the empty choice in F2. This proves:

* n even: K(T)=sum_{s odd, s<=n-3} A_s (the archived cutoff).
* n odd: K(T)=sum_{s odd, s<=n-2} A_s + A_(n-1).
* n even: **K(T)=sum_v K(T-v)**.
* n odd: **sum_v K(T-v)=0**, regardless of K(T).

Proof of the last two. A named support W survives n-s vertex deletions. Its coefficient in the XOR of cards is therefore (n-s mod2)*w(n-1,s). When n is even, this equals w(n,s) at every support, including the special codimension-one and two layers. When n is odd, every nonzero term on the even card has s odd, so n-s is even and cancels. The empty and singleton supports do not contribute.

This gives a sharp alternation in the deletion observer: the whole named cubic at even order can be certified from the XOR of all odd cards, whereas the same XOR at odd order is identically zero. A single nonzero card does not certify a nonzero parent; cancellations are physical-label specific. This does not give the full integer response, lower degree terms, or the quartic of an internal module converse. A nonzero even parent cubic suffices to exclude the core via the archive's modular-converse obstruction, not conversely.

## More general deck filter

For arbitrary card size j, the XOR of all j-cards is

    sum_{s<=j} binom(n-s,j-s) w(j,s) A_s mod2.

This follows by counting extensions of each named support. In particular at even n all even-support terms disappear for every j: their only possible appearance is s=j-1 even, and the extension multiplier n-s is even. At odd n the corresponding top even-support term can survive for odd j. Boolean binomial/Lucas filtering applies to the complement size, not to the bare position label. This is a literal support-layer register; an unmarked multiset of cubic counts is insufficient.

## Replay

The coefficient-level identities were checked for every 2<=n<=999 and every 2<=s<=n, 498501 checks. Pseudocode:
```
w(n,s)=0 if s==n else (1+s%2)%2 if s==n-1 else s%2
for n in 2..999:
  for s in 2..n:
    y=0 if s==n else ((n-s)%2)*w(n-1,s)
    assert y == (w(n,s) if n%2==0 else 0)
```
This is an independent exact support check, not a tournament census or proof of the unresolved global prime-twelve residual.

Three archive lenses: S139 unit-triangular modular clock; S176 named two-head decoder; the S183 reverse-bit finite-window separation. Peer [named four rank deletion test](https://github.com/eliottcassidy2000/each-problem/commit/58d2f7ef7792206081e76c64d7fbb9369c43aece) likewise separates local cardinalities from a marked deletion map.
