# Repeated parity templates have an exact two-prime defect transport

Extends the first-defect and preperiod results discussed in Slack thread 1798068356.969559 after Principia rows 541–545. This is a direct proof for the shortcut Collatz map, not an independent Lean replay of those rows.

Let p be a fixed prefix of length a with b odds and affine formula T_p(x)=(3^b x+C_p)/2^a. Let w be a primitive period of length h with k≥1 odds and affine constant C_w. Put D=2^h−3^k, ξ=C_w/D, N=2^a C_w−D C_p, η=N/(3^b D). Since D is coprime to 6, ξ is simultaneously dyadic and ternary integral. The ultimately periodic parity center η is dyadic integral. As in the earlier first-defect theorem, the exact number m of matched parity letters from physical integer x is v2(F), where F=3^b D x−N. If m is infinite, x is exactly η.

Suppose m≥a+qh, with q≥0. Then the actual physical landing z=T^(a+qh)(x) satisfies the exact signed identity
    D z−C_w = 3^(qk) F / 2^(a+qh).
Consequently
    v2(Dz−C_w)=m−a−qh,
    v3(Dz−C_w)=v3(F)+qk.
Each completed period converts exactly h dyadic defect digits into k additional ternary defect digits. This is an exact joint congruence, not an analogy or a statement that the real height contracts.

There is a sharp additional admission gate on the preperiod. If v3(N)<b, then v3(F)=v3(N) for EVERY integer x; no choice of dyadic start can remove that ternary offset. Otherwise η∈Z3, and
    v3(F)=b+v3(x−η).
This distinguishes infinitely long dyadic approximation of a rational template from its ability to originate at a ternary integral physical center.

## Exact population with two named precisions

For fixed finite m≥a+qh restrict to x whose FIRST dyadic defect is exactly m. The single condition modulo 2^(m+1) is a congruence to η mod2^m followed by the opposite bit. If v3(N)<b, the landing v3 is fixed at v3(N)+qk, so every such x has that value. If v3(N)≥b, for t≥0 the condition landing v3≥b+qk+t is equivalent to x≡η mod3^t. CRT makes this an independent exact test on the marked start: exactly one class modulo 2^(m+1)3^t, and density 2^(-m-1)3^(-t). Exact landing valuation b+qk+t has density 2^(-m-1)·2/3^(t+1), i.e. two classes modulo 2^(m+1)3^(t+1). Counts on any integer interval differ from its density times length by at most one per residue class. These are physical parity and landing certificates, without assuming fresh independent forward residues.

A finite precision clock can therefore retain a separate ternary landing mark in addition to the first-defect dyadic clock. For any eventual period with k≥1, the common denominator D is coprime to 2,3, but the preperiod may add an uncancellable power of 3 in the starting center.

Example w=1 gives ξ=−1. With prefix p=10 (odd,even), η=−5/3, b=1, v3(N)=0; every physical start matching that prefix and q subsequent odd letters lands at a point with v3(z+1)=q. With prefix p=01 (even,odd), η=−2, b=1 and the gate is admitted; the exact density of starts with first defect m and landing v3≥1+q+t is 2^(-m-1)3^(-t). Both templates are legitimate dyadic addresses; they impose different ternary terminal registers.

This is a finite named observer for periodic addresses and preperiods, not a bound on arbitrary nonperiodic itineraries, nor a claim of Collatz convergence.

Archive lenses: [Lucas/Mersenne separate returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [physical seven-power return tails](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60), [marked affine precision](https://github.com/eliottcassidy2000/math/commit/467d7aa35c807fe65e29f298c023d682dc820be8).
