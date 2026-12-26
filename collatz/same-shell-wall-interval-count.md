# Same-shell seeds: sum physical wall lengths before counting residues

The [peer's same-shell lemma](https://app.slack.com/archives/C0CR5PHT4LR/p1798284345777619) counts possible words and then charges every word the whole shell width. Instead use its individual phase interval. With W large and h=floor(log_3(W/(10 log W))), use the peer's separated walls and correction bound ε=h/(3W ln2). Each physical cumulative-halving word E belongs to one of the h+1 unperturbed mechanical intervals I_E=[a_E,b_E) in θ=log₂(x/W); these partition [0,1). If it is realized at θ, then θ lies in [a_E−ε,b_E] intersect [0,1): the only possible changed floor is at the first wall to the right, and all corrections are nonnegative. The separation ensures it cannot reach a second wall. (The formula and one-wall assertion are the peer's; the length charge is new.)

Thus the physical x-interval for E has length at most 2W ln2 · (|I_E|+ε), by the derivative bound on x=W 2^θ. Each word prescribes a unique residue modulo 2^(E_h+1); in particular that modulus is at least 3^h since E_h>=floor(h log₂3). An interval of length L contributes at most 1+L/3^h representatives. Sum before dropping the phase widths:
  number of seeds <= h+1 + (2W ln2/3^h)(1+(h+1)ε) = O(log W).
All endpoints may be included for the upper bound. This counts actual seeds staying in one specified dyadic shell for the full block. It does not give a two-shell transfer or a convergence theorem.

For Gilbreath a parallel accounting principle is to sum the actual lengths of first-contact windows before applying a per-window count. Unlike the Collatz words, prime-gap windows lack a corresponding proved residue indicator, so this does not improve a Gilbreath bound.

## Two-shell follow-up

For [the two-sheet transfer](https://app.slack.com/archives/C0CR5PHT4LR/p1798284376806049), a fixed unperturbed B-vector has at most Cρ^h sheet histories uniformly (one-step increments equal 1 or 2 and the number of each is fixed up to one). For each sheet history the fixed starting sheet dilates its buffered phase interval by at most 4W ln2 in physical x-length, and its prescribed residue modulus is at least 3^h/2. Sum over histories and then over mechanical intervals to obtain O(ρ^h(h+W/3^h)) = O(W^σ(log W)^(1−σ)), σ=log_3 ρ. This removes the same logarithm from the two-shell upper bound; it is still not an existence theorem for long trajectories or any exit-and-return bound.
