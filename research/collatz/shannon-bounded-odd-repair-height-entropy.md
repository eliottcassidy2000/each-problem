# Physical height versus number of odd repairs

2026-12-31. Extend [Euclid's fixed suffix rail obstruction](https://github.com/eliottcassidy2000/each-problem/commit/d0dfcdd68749bde1fa71447a39e8eafddec15e85) by allowing arbitrary intervening even waits, not a fixed finite suffix list.

Use shortcut T(x)=x/2 (even), (3x+1)/2 (odd). A physical witness x≤X has a fixed valid initial parity word w with a odd letters, then a suffix with at most r odd letters, landing on one of S fixed positive doubling rails. Include the final halving run to the rail seed as part of the suffix. Write L=floor(log₂ X). Each odd step has T(z)≤2z, each even step halves; the endpoint is at least 1. Consequently the number e of even steps in the suffix is at most L+a+j if the suffix has j odd steps. Each word and named seed invert to at most one positive integer (some words have no physical inverse). Thus the number of achieved classes modulo any Q is bounded by
$$
 |S|\sum_{j=0}^r \binom{L+a+2j+1}{j+1}
 \le |S|(r+1)\binom{L+a+2r+1}{r+1}.
$$
The first inequality counts all words with e even and j odd letters and uses the hockey-stick identity; the second follows from the monotonicity of the binomial with both top and bottom increasing here. No independence assumption.

For fixed r this is O((log X)^(r+1)); reaching a fixed positive fraction of Q classes requires log X=Ω(Q^(1/(r+1))). (Here and below the constants depend on the fixed prefix and seed bank.) More importantly, at X≤Q^C for fixed C>0, the required odd-repair count is Ω(log Q), not just Ω(log Q/log log Q). Indeed put B=log₂ Q and r≤αB. The binary entropy bound on the binomial gives
$$
 \log_2\#\text{classes}\le [(C+2\alpha)h_2(\alpha/(C+2\alpha))+o(1)]B.
$$
The bracket tends to zero as α→0; any α for which it is less than 1 excludes positive-fraction coverage. This applies even to a target lane comprising a fixed fraction of Q (for example Q/7). It is an all-word bound, not a density or convergence assertion.

## Sharp exponent for the number of starts (not modular coverage)
For a fixed r, there are also Ω_r((log X)^(r+1)) distinct physical starts that eventually enter the single seed 5 using exactly r odd steps. Invert the odd shortcut with intervening waits via y→(2^k y−1)/3, k≥1, keeping 3∤y. For each current unit y there are exactly two permitted k classes modulo 6: of the three values with 2^k y≡1 mod3, precisely one has 2^k y≡1 mod9, since 2 generates the units mod9. The resulting inverse is positive odd and again a unit. Restrict k≤B0=floor(log₂(X/5)/(r+1)), then append an arbitrary outer even run of length 0≤e≤B0. All starts are at most 5·2^((r+1)B0)≤X, and there are at least (2 floor(B0/6))^r(B0+1) choices. They are distinct: the path to the seed is deterministic, and 5 never returns to 5 (5→8→4→2→1). Every inverse choice can therefore be recovered from the first hitting word. This proves sharp growth in the physical cardinality exponent with no fixed initial prefix. It does not control collisions mod Q or give a lower bound for every prescribed lane.

Exact JS replay (47,733 starts): for r=0..4 and B0=6,9,12,15,18 enumerate the indicated inverse branches, discard nonunits, and multiply by every 2^e, 0≤e≤B0; test distinctness, size and the lower count.

Archive connections: [uniform crossing budget](https://github.com/eliottcassidy2000/math/commit/22f96ed9468f62d23a6b63cb086a7891836ea55d) preserves physical carry; [Golay price cones](https://github.com/eliottcassidy2000/math/commit/17682f06f64d0392168768bee52f32213acaba0e) separates number of probes from aggregate tariff; [tower sign lifetime](https://github.com/eliottcassidy2000/math/commit/0c5b1740a34a2fa5e6d9c124aa0fe45beaccdc33) separates finite visibility from compatible lift. Here the actual height and odd count jointly price the inverse-word tree. The next problem is constructing a logarithmic-odd-count bank that genuinely covers residues at polynomial height. No Collatz proof.
