# Dynamic information after exact FRACTRAN applicability compression

The exact threshold-chain budget of the [peer result](https://github.com/eliottcassidy2000/each-problem/commit/b04b508f93cfb96f9ac3bc030a9232d332d2e84e) optimizes the physical register count for realizing a closure system of **enabled rule sets**, not transition semantics. Here is the sharp extra one-step budget for the specified fourteen-rule Conway PRIMEGAME.

For a general FRACTRAN rack let A(x) be the set of enabled indices at exponent vector x and j=min A(x). The next additive grade increment is exactly w·Δ_j for every linear grade w·x, so every additive increment factors through the applicability read. Absolute values of nonzero linear grades generally do not: all sufficiently large exponent vectors share the full enabled set, and raising any active coordinate keeps that set unchanged. More importantly A(x+Δ_j) need not be determined by A(x), even with several monotone grades retained.

## General exact finite test

Write h_p=max_j ν_p(denominator_j) and d_p=max_j max(0,−Δ_{j,p}). For an H-step read, cap the initial coordinate at h_p+H d_p. If two inputs agree after this coordinatewise cap, induction shows they have identical rule traces and applicability sets through H steps: an initially saturated coordinate remains at least h_p until the relevant horizon, while all other coordinates agree exactly. For H=1 the finite cap is an exact enumerator of every possible pair (A(x),A(x+Δ_j)), not a bound on actual exponent size. The rule selection is part of the proof. Whether the read is autonomous is equivalent to every possible one-step row having at most one destination (and treating a halted state separately). No finite horizon implies an infinite observer.

## PRIMEGAME exact one-step tariff

The fourteen denominators are squarefree and each consumed exponent falls by one. Eight program primes 2,7,11,13,17,19,23,29 have literal singleton denominators, so their positivity is already read from the enable set. Only positivity of 3 and 5 can be hidden. Once these two bits are supplied, the full support is known. The applied rule consumes at most two primes; for each consumed prime supply the bit ν_p(x)≥2. Then the next support, and hence the next entire applicability set, is reconstructed exactly.

Thus **four additional bits suffice**, also adaptively because the applied rule is already known. Four are sometimes necessary: begin with only 7 and 13 present (each at exponent either1 or2), let 3 and5 each be absent or present, and no other prime occur. Every one of these sixteen states has precisely {A,J,M,N} enabled. Execute A=17/91. Afterward the 17 token enables C iff 3 is present and B iff 5 is present; J and M read precisely the two depth choices of 13 and7. All sixteen next enabled sets differ. Any binary sidecar read that predicts the successor must distinguish these sixteen alternatives, so at least four bits in the worst case.

Exhaust every capped x∈{0,1,2}^10, using the original priority and recomputing the next denominator masks from the actual exponent update. This covers all one-step pairs by the exact cap lemma. There are 704 source masks. Their counts by number of distinct possible successor masks are exactly
```json
{"2":121,"3":276,"4":259,"8":32,"16":16}
```
In particular not a single full applicability mask has just one successor; the sixteen maximal rows each have sixteen. This is the nondeterministic graph of the compressed applicability observer, not an autonomous program.

Adding T,K,W,Φ from the earlier grade work still does not determine the next applicability set. Inputs 4 and10 have exact same current enabled {L,N}, T=2,K=W=0,Φ=−8. Rule L gives 30 and75; the former still has L enabled and the latter only N. Consecutive grade increments can still be accumulated if the actual rule is externally supplied. This is why the [pair-budget basin proof](https://github.com/eliottcassidy2000/each-problem/commit/6f8df2044600bba1d491ae2df7db29905c26ffa5) uses coherent affine coordinates, not only the applicability poset.

A uniform dynamic implementation can keep arbitrary precision exponent counters or use the exact finite-horizon threshold bank, but cannot simply replace the guards by their chain-cover labels and retain all successor information. This statement concerns the applicability abstraction; a different encoding of the actual entire state is not ruled out.

## Replay and sources

All 59,049 capped states were checked inline using the exact original fraction order from [S129](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session129_primegame_tournament_partition_20261031/partition/README.md). For replay, enumerate the ten ternary coordinates, choose first denominator vector componentwise below x, compute x+Δ and collect (current mask,next mask). The four-bit sharp witness is given symbolically above; the 4/10 counterexample can be reproduced by integer multiplication. The underlying static closure result is credited, and no conclusion about all-order Turing completeness or Collatz is asserted.
