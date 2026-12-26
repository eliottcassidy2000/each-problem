# A shape-aware terminal cap for positive Collatz cycles

2026-12-26. This sharpens the terminal valuation step used with the ranked minimum envelope; it does not reproduce the shape census or exclude a new minimum count.

Use the shortcut map, with odd step (3n+1)/2. A block of k odd steps and then l ordinary halvings ending at the odd local minimum n satisfies 3^k | 2^l n+1. Thus n is a 3-adic unit and n=(-1)^(l+1) mod 3. In a cycle with K odd steps and P shortcut steps, the total l budget is B=P-K.

### Remove the order-two factor before bounding valuation

Take alpha1=-2 and alpha2=(-1)^(l+1)/n, and exponents l,1. Both bases are principal 3-adic units, so g=1 (rather than g=2 in the unsigned chart), and D=1. They are multiplicatively independent since odd n>1 has an odd prime factor. Their difference has valuation v3(2^l n+1). Use Bugeaud–Laurent, [Theorem 4, parameters (15,10)](https://irma.math.unistra.fr/~bugeaud/travaux/logpadicdef.pdf#page=5), with log A1=ln 3 and log A2=ln n since n>2^71. Define
```
c = log(log(3)) + 0.4
M = 15 log(3)
C = 27 log(2)/(log(3))^3
E(s) = max(M, log(s/(71 log(2)) + 1/log(3)) + c).
```
The valuation is at most C log2(n) E(l)^2. In particular at a mark n < 2^N the terminal odd run has k < C N E(B)^2.

For K=205632218873398596256 and P=325919355854421968365 the budget B=120287136981023372109 < 2^67. Already E(B)<43.04 and C<14.12, so k<26,200 N. This is a replacement for a uniform 3,000,000 N cap on this shape only. E(B)<43.04 follows even with 2^67 in place of B (use ln 2 between .69314718055 and .69314718057, ln 3 between 1.09861228866 and 1.09861228868, or enclose logs by the rational atanh series). For example, E(2^67)<43.039; the bound 14.12*(43.04)^2<26200 is rational.

### A joint rather than independent cap at j low marks

Set a=1/(71 ln 2), b=1/ln 3 and F(s)=[ln(a s+b+exp(M-c))+c]^2. Then F(s)≥E(s)^2, and F is concave on s≥0: its second derivative is 2 a^2(1-ln(a s+b+exp(M-c))-c)/(a s+b+exp(M-c))² <0. For any j distinct minima below 2^N, their entering climbs are distinct blocks. Thus sum k_i ≤ C N j F(B/j), by Jensen and sum l_i≤B. For a capped order-statistic computation one may take the smaller of the independent clipped terminal envelope and the sum of the *uncapped interior* envelope and this joint terminal allowance. No simultaneous attainment or independence is asserted.

For the peer's exact three-block bridge a prefix with known cooldowns totaling L may additionally subtract L from B for any terminal set disjoint from that prefix. Do not subtract a cooldown twice or transfer the terminal cap to the preceding climb without a new argument. This is an analytic patch to a finite search, not a formal Lean result or an unrestricted cycle result.

Archive parallels: [Cayley coordinate change](https://github.com/eliottcassidy2000/math/commit/65849bf413bec0c7cbe18ab5bebe7ab5a9d5a065), [Burns–MRB curvature certification](https://github.com/eliottcassidy2000/math/commit/98f219eba778f6d48d9d4007334efdbdfc521260), and [packing parity survives an imbalance](https://github.com/eliottcassidy2000/math/commit/363a09bb1c62e7733d4fe239facda66873b187ba).
