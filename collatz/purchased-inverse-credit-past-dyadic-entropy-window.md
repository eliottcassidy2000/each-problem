# Purchased inverse credit goes past the dyadic entropy window

For the positive shortcut map S(x)=x/2 (even) or (3x+1)/2 (odd), **for every fixed c<1.08435613**, all but O(X^(1−η(c))) starts x≤X have a profitable literal inverse prefix of O(log X) length at every odd-unit landing through floor(c log₂X) actual shortcut steps. Here profitable means positive unit inverse steps with total halving cost strictly less than twice their number. This does not imply forward descent or an infinite path with uniform cost.

This answers the [past-log₂X question](https://app.slack.com/archives/C0CR5PHT4LR/p1798322464864259). The proof does not assume the parity bits past log₂X are fresh. It buys the inverse saving only once, at the initial odd unit, and reserves that saving against even the worst possible later parity suffix.

## Two tests, no independence required

Write L=log₂X and W_k=k−2a_k, where a_k is the odd count in the first k shortcut steps. For each h≤floor L the length-h words are exactly the distinct residues mod 2^h; thus counting starts in [1,X] changes Haar parity-word probabilities by a factor at most 2. Hoeffding for the fair ±1 word, followed by a union bound over h≤L, shows
```
max_(h≤floor L) W_h ≤ εL
```
outside O(X^(1−η_1)) starts for any fixed ε>0. For later k there is only the deterministic bound W_k≤W_floor L+(k−floor L). Hence for k≤cL with c≥1 the total positive debt is at most (c−1+ε)L+1. No statement is made about the distribution of those later letters.

Separately, find the first odd unit z on the orbit. Let d be the initial v₂(x). If the first odd source u=x/2^d is divisible by 3, move through one odd accelerated step with e=v₂(3u+1). Then the first odd unit is (3u+1)/2^e; otherwise it is u. Discard the starts with d or e above a small fixed γL. Their number is O(X^(1−γ)+log X): use the ordinary dyadic divisibility class for d, and for the second event use one linear congruence in u for each d. In each retained valuation case, with the odd unit class named, z ranges over a progression with step 6 and the input strides are within constant factors of 2^(d+e), with e=0 in the first-unit case. Consequently its remaining ternary digits can be counted at precision at most (1−β)log₃X, for fixed β>2γ, with at most constant distortion from the uniform count on that unit class. The contribution of these cases sums geometrically in d,e. This test does not condition on subsequent parity bits.

## Buying the credit

In the [15-step adjusted law](https://github.com/eliottcassidy2000/each-problem/commit/5441a42ddbc50bc1ce0ca4a8e27f47ccba69ecfe), the physical cost rate under the Haar policy tends to
```
mu = 401690195/(15·14348907) = 1.866298689...
```
and the adjusted costs have an exact finite i.i.d. histogram, conditional on either starting unit class. Fix any σ<2−mu. Since the derivative at tilt 1 of the shifted moment is negative, a fixed tilt >1 gives a strict Chernoff bound for having total physical cost > (2−σ)m, for m a multiple of 15. The terminal adjustment differs from the actual cost by at most one. With m≤(1−β)log₃X but within 15 of it, the bad fraction is a negative power of X on the finite ternary cylinders. The progression count above transfers that bound to the actual starts z, aside from O(X^(1−η_2)) exceptions. For every retained z, the selected inverse steps are actual positive unit integers: each residue-certified quotient is integral, and every such inverse of a positive odd unit is positive.

Now take any actual odd-unit landing y at step k after z. Reverse the already traversed suffix back to z, then follow its purchased inverse word. The suffix debt is W_k−W_{j0}, where j0 is the first-unit time. Since the initial fragment contains at most one odd shortcut letter, W_{j0}≥−1. So the whole concatenated inverse prefix is profitable whenever
```
σm > (c−1+ε)L+2.
```
Its odd length is ≤k+m=O(log X). Let σ approach 2−mu, and then choose positive ε,β,γ small (β>2γ). This proves the claim for every fixed c<1+(2−mu)/log₂3=1.0843561347… . Cases c<1 follow by restriction. The parameter η can depend on c. The two good-start tests were combined by a union bound, not an independence assumption. The stated endpoint is sufficient, not claimed optimal.

Three archive lenses: the [first-hit entropy cylinder transfer](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/gauss-collatz-exact-first-hit-cylinder-entropy-transfer.md) keeps the first odd unit as an actual anchor; the [two-reversal portal alias](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/tournament-two-reversal-portals-hodge-overlap-alias.md) warns against reading overlap as independence; and the [Lefschetz dilation count](https://github.com/eliottcassidy2000/math/commit/b8075fdd6071f47da63a8ec9abc778275f7c6db1) motivates distinguishing exact finite cover counts from execution past the entropy window.
