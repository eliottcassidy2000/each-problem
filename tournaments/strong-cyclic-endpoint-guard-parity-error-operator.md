# Strong cyclic endpoint guards: exact parity error operator and even-order obstruction

This addresses [Gauss's private terminal-guard result](https://github.com/eliottcassidy2000/each-problem/commit/1a1d16629398121522d31bb74e965bfd3690e9a7) without confusing an ordinal cut with strong children.

For an arbitrary tournament T on n≥3 vertices, let W(T) be its cyclic two-singleton wrapper T→x→y→T. It is strongly connected, and for n≥2 the T-module is its unique maximal proper module of size n (the quotient C3 is prime and any outside vertex sees x,y oppositely). Thus W is injective on unmerged isomorphism classes.

Let V_n be the F2 space on all unmerged n-tournament classes, S_n its strong subspace. For a tournament A and a marked vertex a, define P_A(a) to be the parity of directed simple paths ending at a in A, including the one-vertex path a. Define the explicit two-vertex deletion operator
    D(T)=Σ_(a→b in T) P_(T−b)(a) [T−{a,b}]   in V_(n−2).
For the column of the strong child W(T), T strong, restricted to strong n-vertex parent rows, the exact entry vector is
    e_T + W D(T).
In particular, modulo the span W(V_(n−2)), all non-wrapper strong parents have distinct private diagonal guards. This is conditional recoverability of the non-wrapper parent block, not a full private strong-guard theorem.

## Proof of the parity error operator
A Hamilton path of W(T) either has y first and x last, or contains the consecutive pair xy, because y has unique incoming arc from x and x has unique outgoing arc to y. Removing the last two vertices gives:
* suffix xy, leaving T with H(T) odd paths;
* suffix u x, where y is first; the parent is y→(T−u), not strong;
* suffix y u, where x immediately precedes y; the parent is (T−u)→x, not strong;
* suffix a b both in T; parent W(T−{a,b}).
For the last case, put R=T−{a,b}. A path in W(R) ending at new y contributes H(R) odd and can feed a. A path ending at new x cannot feed a. If it ends at r∈R, it has form A-path,x,y,B-path ending r, with A,B partitioning R and B nonempty. Since H(A) is odd also for the empty set, its parity is Σ_(B⊆R,r∈B) H_end(B,r)=P_R(r). Therefore the suffix ab has weight 1+Σ_(r→a)P_R(r)=P_(T−b)(a). Counting fixed Hamilton-spine charts rather than labeled spines divides by an odd automorphism order, so the parity is unchanged. This proves the claimed error operator.

## Compression on the wrapper subspace
For S of order m≥2, let L(S)=Σ_r [(S−r)→terminal singleton] and E(S) be the ordinary parity endpoint transfer removing the last two vertices of a Hamilton path of S (total parity one by Rédei). Then
    D W(S)=L(S)+W E(S).
Indeed label the old wrapper x0,y0. Removing both has coefficient P_(S→x0)(x0)=2^m=0 mod2. Removing x0 and an internal r also has zero coefficient, as the remaining source y0 can be added or removed from a path ending at r, pairing them. Removing y0 and an internal r contributes (S−r)→x0 with coefficient one: P_(W(S−r))(y0)=1+2^(m−1)=1 mod2. Finally if both deleted vertices are internal a→b, the coefficient is P_(W(S−b))(a)=H_end(S−b,a) mod2. For the latter identity, paths avoiding both old wrapper vertices pair with paths containing y0 alone; x0 alone cannot occur before an internal endpoint. Paths containing both have form C,x0,y0,B ending at a where C⊆A\B, A=S−b. For fixed B, their parity after summing over C is zero unless B=A, by Σ_(C⊆A\B)H(C)=2^|A\B|. It is H_end(A,a) in that sole case. This gives exactly W E(S).

## A genuine obstruction for even parent order
Fix any even n≥4, m=n−2 even. The selected square parity matrix with one cyclic-wrapper child per strong parent is singular. Indeed the linear column operator on S_n is I+W D; it preserves the wrapper subspace W(V_m), acting there via I+D W on V_m. Augmentation of L(S) is m mod2, and of W E(S) is 1. Thus for even m, every vector (I+D W)(S) has total coordinate sum 0. This endomorphism of V_m is singular, and an element of its kernel gives a nonzero kernel vector after applying W. The wrapper-only strong guard therefore cannot establish dyadic injectivity at even n, even though modulo wrapper parents the other diagonal guards are sound. At n=4 this obstruction is already visible on the wrapper of the transitive two-vertex tournament.

No claim that all possible strong children fail is warranted. The exact operator points to adding a distinct strong guard with a nonvanishing augmentation on the lost wrapper sector, or a second register that recovers the marked endpoint error terms. It does not assume that the merged converse/complement matrix behaves like the unmerged one.
