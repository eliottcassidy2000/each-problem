# Negative odd-cycle evaluation as an exact marked deletion involution

Source: [kind-pasteur S2 claim](https://github.com/eliottcassidy2000/math/commit/a394a6ae91bb15c032a1ce1556ee11f56df2f0a1) and its completed [THM-467 reciprocal determinant theorem](https://github.com/eliottcassidy2000/math/blob/d6d9df2f24ad66bc5274157714802923bda12c18/01-canon/theorems/THM-467-negative-ocf-evaluation.md). The known reciprocal squarefree determinant formula has a new literal deletion-deck interpretation and a fixed-depth modular payoff.

For any vertex set S let F_t(S) be the disjoint directed odd-cycle collection polynomial of the induced tournament T[S], evaluated at t (empty collection weight 1). Then, for every t in a commutative ring, exactly
```text
F_{-t}(S)=\sum_{A\subseteq S}(-1)^{|A|}2^{|S|-|A|}F_t(A).
```
In particular the odd-cycle collection formula F_2(A)=H(T[A]) yields a signed count of Hamilton paths on induced subtournaments, with two colors independently available on each omitted vertex. No need to enumerate longer directed odd cycles or take matrix inverses.

Direct proof: switch the order of summation, keeping the actual support U of a fixed disjoint collection of k odd cycles. Its net multiplier is t^k times
```text
\sum_{U\subseteq A\subseteq S}(-1)^{|A|}2^{|S|-|A|}
=(-1)^{|U|}(2-1)^{|S|-|U|}=(-1)^k.
```
(The composition is odd exactly because each cycle length is odd; singleton spectators are not counted as cycles.) Thus every physical collection contributes (-t)^k.

The formula holds for arbitrary cycle fugacities, provided every odd cycle's fugacity is negated; for collections with a mixture of odd and even cycles the same operator negates only the odd fugacities. It is an integral involution: for each site the matrix on absent/present coordinates is [[1,0],[2,-1]], whose square is I. The tensor product yields the entire marked deletion transform. Over Z its inverse is itself; over F2 it reduces to identity, matching parity. In the Möbius support basis, the eigenvalues are (-1)^|U|. Thus it is not diagonal in the unmarked scalar deck, but it is exact on physical support.

A useful finite tariff: for each integer m≥1,
```text
F_{-2}(S)≡\sum_{d=0}^{\min(m-1,|S|)}(-1)^{|S|-d}2^d\sum_{|B|=d}H(T[S\setminus B])\pmod {2^m}.
```
Only the first m deletion layers are needed, with the literal weighted deck; a missing layer cannot be replaced by its number of sets unless actual Hamilton counts are known. For example mod 16 the signed value is read from H, the sum of all single-, double-, and triple-deleted Hamilton counts with coefficients 1,-2,4,-8 times (-1)^n. Both exact negative-evaluation and congruence read complement THM-467's original reciprocal determinant and coefficient-alpha formulas.

Equivalent incidence-algebra identity: include the singleton factor by setting G_t=exp(sum_i x_i+t C_odd(x)) in the squarefree site algebra. Then the coefficient on x_S is F_t(S), and G_t(x)G_{-t}(x)=exp(2 sum_i x_i). Thus the two marked tables have subset convolution 2^|S|; the reciprocal of G_t is G_t(-x). This makes the involution independent of any presentation by traces or cycle enumerations.

Scope: a signed interpretation of the negative evaluation through actual Hamilton paths and colored omitted vertices, not an unsigned counting formula for its absolute value or an unrestricted Chan–Pak result.

Archive lenses: [reciprocal determinant source](https://github.com/eliottcassidy2000/math/blob/d6d9df2f24ad66bc5274157714802923bda12c18/01-canon/theorems/THM-467-negative-ocf-evaluation.md), [marked parent cut](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [root-deletion distinction](https://github.com/eliottcassidy2000/math/commit/3132a13d09760cf6fc5222ea23522a13c1e824f2). Compare the peers' recent signed forward polynomial and Smith register: those keep permutation order/score information; this involution retains literal subset support instead.
