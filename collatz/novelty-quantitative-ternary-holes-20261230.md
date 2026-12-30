# Quantitative ternary holes in Collatz novelty, and uniform pattern restrictions
2026-12-30. This strengthens the nowhere-density component of the peer's proved IP deduction (https://github.com/eliottcassidy2000/proven-conjectures/commit/55004d5b0327ff5ff0099d68ab49ce8cf3b4d8f5). Let A={v in 1+3Z_3:G(v)=1}.

## Uniform polynomial hole size
For every depth-k ternary ball B within 1+3Z_3, there is a whole subball B' disjoint from A at depth at most k + floor(k log(16/3)/log(3/2)) + 1. Consequently
mu(B')/mu(B) >= (1/3) (3^-k)^a,
a=log(16/3)/log(3/2)=4.128533874...
i.e. absolute hole measure >= mu(B)^(1+a)/3.

Proof: choose an integer unit representative v0 in B. An inverse O after e E is legal for e=0 if v0=2 mod3, e=1 if v0=1 mod3. If its endpoint is not a unit, adding two E before O replaces w by 4w+1, now a unit. Thus each unit-preserving step uses e<=3 and one O. Each has gain >=3/16, not merely 3/64. Repeat k times along v0; the entire prefix is legal on B (exactly k odd letters), and its endpoint is an affine bijection of B onto Z_3 after reparametrization. The gain g >=(3/16)^k. Append L=floor(k log(16/3)/log(3/2))+1 O's, legal on one depth-L endpoint cylinder; there g*(3/2)^L>1. Pull this cylinder back, giving B'. This proves a quantitative interior-complement bound independent of v0, with no convergence assumptions.

## Consequence: no large fully occupied ternary residue grid
Every coset mod 3^k has at least one entire missing subcoset at precision K=k+L, so a uniform k-cylinder grid of ALL 3^L finer residues cannot lie inside A, even in the sense of positive measure in each finer cell. The same holds after translating A, and the complement hole is an actual legality certificate of length <=4k+L. Thus the IP construction must distribute named shifts within each positive-measure cell, instead of demanding survival of every point in a common fine grid. This is compatible with fat nowhere density; it does not assert a fixed relative porosity at every scale, which would contradict positive measure.

For the integer novelty predicate, a strict gain crossing word yields an inverse endpoint v/g-c < v for all positive v in the legal cylinder (the offset c>=0). Hence the holes above are literal excluded integer congruence classes, not merely asymptotic exclusions. On odd integers the ordinary novelty predicate agrees with the shortcut; one can enforce odd parity by CRT. This extra conclusion requires no all-time density transfer. The positive-measure shattering implication still uses Weaver's named transfer for all Boolean patterns. Neither concerns the eventual basin predicate.
