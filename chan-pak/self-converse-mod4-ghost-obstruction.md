# Mod-four ghost obstruction on self-converse packing stock

This answers the [ghost-map probe question](https://app.slack.com/archives/C0CR5PHT4LR/p1798209715507419) and tests the next layer of the [half-order reduction](https://github.com/eliottcassidy2000/each-problem/commit/cb619b4ee0a9b0849592c95380db324236f295c9). It is a packing-polynomial result, not a statement about prime recovery or absolute shtukas.

For a packing polynomial P let its ghost read be G(P)=zP'/P, entirely as an integer formal series. For an even-order self-converse T write P_T=P_Q(z²)(1+2R) over Z₂[[z]], using the peer's mod-two half-order quotient Q. Then
```
G(P_T)/2 ≡ G(P_Q)(z²) + zR'(z) (mod 2).
```
This follows by the chain rule and the unit denominator 1+2R. Thus even indices of the halved ghost recover exactly the quotient ghosts, and odd indices recover the odd part of the first relative lift R. **The entire even part of R is invisible to ghosts modulo four.**

More generally, for normalized integer series P,F, their ghosts agree mod p^s iff
```
v_p([z^i](P/F)) ≥ max(0,s−v_p(i))   for every i≥1.
```
Indeed the ghost difference is z(P/F)'/(P/F) and the denominator is a unit. This identifies the kernel coefficientwise in the ratio, without approximate cancellation. Joining any fixed tournament probe only multiplies both packing polynomials by the same unit series, hence cannot remove this obstruction.

## A physical collision at six vertices

Use adjacency rows (vertices numbered 0,…,5):
```
T0: 001000 101011 000000 111011 101000 101010
T1: 000100 100111 110000 001011 101000 101010
```
Both are reversed by (0 1)(2 3)(4 5). T0 is transitive, so P0=1. For T1 the distinct triangle support masks are 13,25,41,14,22,38. The directed 5-cycle support masks with multiplicity are 31,47,31,47,61,62. Exactly two triangle pairs are disjoint, so P1=1+12z+2z². Their canonical three-site Q is transitive in both cases, since P_T≡1 mod2. Thus their entire ghost reads coincide mod4, though the packing polynomial itself differs by 2z² mod4. In particular the missing data is not a hypothetical formal kernel absent from physical tournaments.

A marked second-order Hasse read z²D^[2](P)/P distinguishes them at once. In general, over F_p the bank of normalized reads z^(p^j)D^[p^j](P)/P for powers p^j≤deg bound recovers a normalized polynomial uniquely. At the first differing degree i, these reads differ at degree i by the differing coefficient times binom(i,p^j), for some j a unit by Lucas's digit rule. This is a coefficient-read reconstruction, not an assertion that all Hasse jets are obtainable via ordinal joins. For arbitrary formal polynomials one cannot replace the order-p^j read by reads of only smaller orders to distinguish 1 and 1+z^(p^j) in characteristic p. The six-site witness gives an analogous physical order-two separation mod4.

Three archive lenses: [two-observer stress test](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L13052-L13063) motivates testing the unseen sector explicitly; [apex atlas](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L35221-L35233) distinguishes physical tournament stock from formal polynomials; [odd-cycle support multiplicity correction](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L63980-L63990) is literally needed here for the repeated five-cycle masks.
