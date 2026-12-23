# Constructive prime-bank rank/unrank for labelled states, and exact uniform prime-orbit sampling

Source: [S112 primeness interface](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session112_counting_interfaces_20261030/symmetry/PRIMENESS_INTERFACE.md). This source counts prime orbits under the specified Sylow-p normalizer and explicitly leaves prime canonical rank/unrank open. The following closes the **labelled** prime prefix task and gives exact uniform sampling of prime orbits; it does not claim the stronger canonical rank/unrank.

Let D=p^k-1 be the bank's independent binary orbit coordinates on the simply ramified chain ring R_(2k), p>=5, k>=2. The inherited canonical ideal-coset theorem makes a state nonprime iff at least one of the 2k-1 proper nontrivial ideal cuts is obeyed. Such a cut requires all differences from the same nonzero additive coset to have the same orientation. In antipodal clock coordinates these are named equality or complemented-equality equations x_i+x_j=epsilon over F2, with possible pins. They can be produced from the literal ring by enumerating its p^(2k)=(D+1)^2 elements and grouping each relevant quotient coset. This is polynomial in explicit D; no graph isomorphism classification is assumed.

## Exact prime count beneath any specified binary prefix
For a partial assignment P on an arbitrary collection of named bits, let E_J be the joint equations from a subset J of the ideal cuts together with P. Then
```
# prime extensions(P) = sum_(J subset of cuts) (-1)^|J| N(E_J).
```
Here N(E)=0 for an inconsistent parity union-find instance, and otherwise 2^(number of free equality components). Proof: elementary inclusion-exclusion on the nonprime cut events, with exact inconsistent equations removed. Each N(E) is found by parity disjoint-set propagation (or binary elimination). Crucially this enumerates at most 2^(2k-1)=O((D+1)^log_p 4) subsets, polynomial in D—and with exponent <1 when p>=5. Even rebuilding the constraint store for every subset takes only polynomial time in D and log p; integer counts have at most O(D+k) bits. This holds for every prefix or partial assignment, not just a final stabilizer type. Adding arbitrary action-fixed equations likewise preserves the same counting algorithm.

From this exact prefix counter rank and unrank every labelled prime bank in lexical order: split on its next coordinate and subtract the first child's extension count when taking the other child. At most D prefix-count calls are required; inconsistent final words are rejected. The algorithm can therefore sample uniformly over labelled prime banks by choosing a uniform rank. There is no need to enumerate 2^D candidates.

## Exact uniform prime O_k orbit sampling
The group O_k has order p^k=D+1 and its literal action is given in S111. For each uniformly sampled labelled prime state x, evaluate its stabilizer size h_x by checking each of the D+1 actual group elements. Accept with probability h_x/|O_k| (an exact uniform integer test), then return e.g. the lex smallest translate of x, found by scanning the same group. For any prime orbit Ω its total single-trial accepted mass is
```
(|Ω| / #labelled prime states) * h_x/|O_k| = 1/#labelled prime states.
```
Thus conditional on acceptance every prime orbit is uniform. The acceptance probability is >=1/|O_k|, so expected trials <=D+1. This is an exact randomized algorithm with expected polynomial bit time in D and log p, assuming at least one prime bank (otherwise the root count returns zero). It includes nonfree prime orbits at higher depth; S111's free-action shortcut is not imposed.

A canonical prefix rank/unrank remains different: the lex minimum of each orbit must be compared with all translates and the saturated prefix-count intersections are not simply the individual cut equations. Our labelled count + uniform orbit rejection avoids that problem rather than claiming to solve it. All results are for the declared chain-ring bank and specified O_k, not arbitrary tournament isomorphism or deterministic integer factoring.

Historical links: S111 actual shared-residue stabilizer law, S110 canonical prime outer decomposition, S85 parity union-find legal selection and S101 exact suffix responses. This is a genuine count-to-search result whose tractability comes from the logarithmic number of physical ideal-cut directions, not an extrapolation from numerical counts.

Provenance update at the very next chronological record: [S113 prime ranking](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session113_symmetry_consumers_20261030/prime_ranking/PRIME_RANKING.md) already closes the stronger canonical rank/unrank by retaining cut and period state. The labelled prefix-count construction here is simpler in its narrower scope; the canonical problem is open only within S112, not in the later archive. The exact rejection sampler remains a separate alternative method.
