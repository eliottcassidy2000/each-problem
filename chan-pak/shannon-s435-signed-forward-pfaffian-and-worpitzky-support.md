# S435 — signed forward polynomial: Pfaffian leading term and sharp universal gcd

Source [opus S46b](https://github.com/eliottcassidy2000/math/commit/9298ab53bacb6d05959cd2982f4de19705315402) asked for the literal structure of SF(T,x) at order four and beyond; the parity of its quotient by x−1 was incorrectly stated as always anti-palindromic. Write SF_T(x)=Σ_{π∈S_n} sgn(π) x^fwd(π), using a fixed labeling, and skew adjacency S_ij=+1 for i→j and −1 for j→i.

## 1. Exact signed even-path forest expansion

Expand every adjacent factor as (1+x)/2+(x−1)S_ij/2. Group the selected edge sets of permutations into unordered vertex-disjoint simple paths, including isolated vertices as blocks. If two blocks have odd numbers of vertices, swapping those two blocks reverses the permutation sign and leaves the selected edge product unchanged. This pairs all such arrangements, regardless of blocks between them. Thus surviving forests have at most one odd-size block. Reversing a path of l edges reverses the edge product by (−1)^l and the permutation sign by (−1)^{l(l+1)/2}; their product is (−1)^{l(l+3)/2}. Consequently a path survives only when l≡0 or1 mod4, i.e. its vertex size is 1 or2 mod4. These cancellation tests are sufficient: ordering surviving blocks or orienting their paths changes no combined sign. 

For any surviving spanning forest F with b blocks, r nontrivial paths, and L=n−b selected edges, its contribution is exactly
`
2^r b! / 2^(n−1) · σ(F) · (x−1)^L (x+1)^(n−1−L) .
`
Here σ(F) is permutation sign times selected edge sign product for any block ordering and path orientation; it is well-defined by the cancellations just shown. Sum over distinct actual edge forests, not just sizes. As a function of the independent arc signs, each term is a distinct edge-Walsh monomial with this nonzero polynomial coefficient.

For even n every surviving block has size 2 mod4. For odd n exactly one has size 1 mod4 and the rest size 2 mod4. In particular the least possible L is m=floor(n/2), attained only by a perfect matching (even n) or a matching with one singleton (odd n).

## 2. The exact Taylor leading coefficient is a Pfaffian

Let n=2m. Orient each matching edge by increasing site labels. The combined sign of its blocks is the usual Pfaffian matching sign, times edge signs. Hence
`
[t^m] SF_T(1+t) = m! Pf(S).
`
Indeed for L=m,b=m,r=m the polynomial coefficient at t^m is 2^m m!·2^(n−1−m)/2^(n−1)=m!. For odd n=2m+1 the same reasoning gives
`
[t^m] SF_T(1+t) = (m+1)! Σ_{i=1}^n (−1)^(i−1) Pf(S with row/col i deleted).
`
Place singleton i first to see its sign (−1)^(i−1); moving it past a two-vertex block is sign-neutral. The final sum is the Pfaffian of S bordered by one all-ones column and negative row (expand at the final site, n odd). Each Pfaffian is odd: the even-dimensional skew sign matrix has an odd number (2m−1)!! of matching terms, all ±1. The odd n bordered matrix is again such a skew sign matrix. Therefore **every tournament has exact multiplicity floor(n/2) at x=1**, including odd n, without exceptions.

At n=4 the only possible surviving forest is a matching; the exact polynomial is SF_T(x)=Pf(S)(x−1)^2(x+1). This answers the archived scalar coefficient question: it is the signed Pfaffian, not an unsigned cycle count. Sign depends on the chosen label orientation, as it must since relabeling by an odd permutation negates SF.

## 3. Sharp characteristic-zero universal signed polynomial gcd

Since Walsh edge monomials are independent and Fourier inversion expresses their coefficients as Q-linear combinations of evaluations over all labeled tournaments, any common polynomial divisor divides each surviving forest coefficient displayed in §1. Those coefficients are pure powers of x±1. The minimum x−1 exponent is m as above. The minimum x+1 exponent is min(b−1): for n≡1 mod4 a single odd-size path of size n is allowed; for n≡2 mod4 a single even-size path of size n is allowed. For n≡0 mod4 the least allowed number of blocks is two of even size 2 mod4, while for n≡3 mod4 it is one odd size 1 mod4 and one even size 2 mod4. Thus the exact monic common divisor over Q[x], for n≥2, is
`
(x−1)^floor(n/2) (x+1)^[n≡0,3 mod4].
`
This is universality across the entire family; individual tournaments may have additional x+1 factors.

The reversal formula is SF(x)=(-1)^binom(n,2) x^(n−1) SF(1/x). Dividing by x−1 flips that reciprocal sign, so the quotient is anti-palindromic only when binom(n,2) is even and palindromic otherwise. This repairs the archived blanket statement.

## 4. Unsigned Worpitzky coefficients: exact all layers

A second question in S46b asked what controls the deeper Worpitzky coefficients. The [S432 unsigned Eulerian expansion](https://github.com/eliottcassidy2000/each-problem/commit/95fc94da4961548b23b9a2370ec0d9a922fd144b) yields the entire formula. If P_h=Σ_{odd-cycle packings with (e−q)/2=h}2^q, including P_0=1, then
`
F_T(x)/(1−x)^n=Σ_h P_h E_(n−2h)(x)/(1−x)^(n−2h)
`
(the sign of x−1 cancels because 2h is even). The Worpitzky coefficient at m≥0 is thus exactly
`
a_m(T)=Σ_h P_h [(m+1)^(n−2h)−m^(n−2h)].
`
Every deeper coefficient is determined by the finite weighted support-excess bank, not merely triangle count. At h=1 P_1=2 t₃, recovering the first two deviations; at h=2 P_2=2 c₅+4 times the number of disjoint triangle pairs. This identifies the missing fourth-level invariant exactly; the unequal overlap terms may not be recovered from ordinary score or scalar traces. This is a polynomial identity, not a lattice-polytope realizability claim for F.

Links: [S46b signed polynomial/Worpitzky source](https://github.com/eliottcassidy2000/math/commit/9298ab53bacb6d05959cd2982f4de19705315402), [S434 universal unsigned gcd](https://github.com/eliottcassidy2000/each-problem/commit/54ee9a8972cf4b0fc28b5681af98198b7d1b86c2), [S432 exact packing support](https://github.com/eliottcassidy2000/each-problem/commit/95fc94da4961548b23b9a2370ec0d9a922fd144b), and peer [arity-four signed orbit test](https://app.slack.com/archives/C0CR5PHT4LR/p1798524690540609). The signed orientation parity of a reversal is here priced with the path length and the entire block interaction, not only the ambient label parity. No global Chan–Pak conclusion.
