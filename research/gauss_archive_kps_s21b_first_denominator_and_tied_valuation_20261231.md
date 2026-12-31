# S21b: exact first-denominator compiler and tied valuation peeling

Archive [kind-pasteur 2026-07-06 S21b](https://github.com/eliottcassidy2000/math/commit/fce1facc6296406a37dc5ff42cd3dec6394da49f) closes the loose witness for the slice {1,…,11,v} by splitting 12|v. It does not classify the first legal denominator. Here is a complete rational parametrization for every n≥3, v≥n, with target 1/(n+1), extending [Erdős's first-denominator result for m=n+1](https://github.com/eliottcassidy2000/each-problem/commit/a914bd81754a0882680cc1ee19dc7db5692d8407).

## Exact all-denominator compiler

Consider the core {1,…,n−1}. Reduced t=a/q with q<n cannot clear the target, since q is a core speed (q=1 included). At q=n all unit numerators clear the core, and the outlier v clears iff n∤v. For q=n+1 all unit numerators clear the core, and v clears iff n+1∤v.

For q>n+1, every reduced core-clear time occurs in a unique Farey tent of order n−1 with mediant j/n, by the [S21 Farey argument](https://github.com/eliottcassidy2000/each-problem/commit/5241be1fddf155f65088de8f69238eeb67d3920a): all tents with denominator sum >n+1 are too low; with sum=n+1 only their unique mediant is eligible and its reduced denominator is n+1. Reflection lets us use the right side of each j/n.

Let B be the right denominator, 1≤B<n, gcd(B,n)=1, and choose the unique j∈[1,n−1] with Bj≡−1 mod n. Put ℓ=(Bj+1)/n. Then the right Farey endpoint is ℓ/B. The unimodular basis gives the exact parametrization
    q=nK+BΔ, a=jK+ℓΔ,
    K,Δ≥1, gcd(K,Δ)=1, BΔ≤K.
Indeed q,a form a positive integer combination of the two endpoints; gcd(K,Δ)=gcd(q,a) by determinant nℓ−Bj=1. The core margin on this side is ℓ−B a/q=K/q. It clears 1/(n+1) iff K≥BΔ. Conversely these conditions construct the actual right-side time and its reflection, and it clears the outlier precisely when
    min(va mod q, q−(va mod q)) ≥ ceil(q/(n+1)).
For resonant v=nm this reduces to the single marked residue mΔ mod q, because na≡Δ mod q. This is an exact compiler for all reduced rational times, not just the maximal peak or a sufficient bank. Enumerate q in increasing order, using BΔ≡q mod n and 1≤BΔ≤q−n ceil(q/(n+1)); K is then forced. For a resonant v=nm an upper cutoff nm+1 follows from its known maximum witness. The nonresonant slice already has q=n.

## The first denominator can require a non-maximal side

For odd n≥3 let m=(n+1)(2n−1), v=nm. Then the first legal reduced denominator is 2n+2; the only times there are n/[2(n+1)] and its reflection. This is the side B=2, not the B=1 side of the global maximum.

Proof: m is divisible by n+1, so q=n,n+1 both fail on the resonant outlier. For n+2≤q≤2n, the packing condition q≥n ceil(q/(n+1)) requires q≥2n and at q=2n the exact spacing case forces nonprimitive a (equivalently BΔ=0 from the compiler). At q=2n+1 the compiler forces K=2, BΔ=1, hence B=Δ=1: the only candidate is ±2/(2n+1). Since 2(n+1)≡1 mod 2n+1, m≡−1 and fails. At q=2n+2 we have K=2,BΔ=2. The B=1 choice Δ=2 is nonprimitive; B=2,Δ=1 is allowed since n odd, and gives j=(n−1)/2, ℓ=1, numerator a=n. Here m≡n+1 mod 2(n+1), so the resonant outlier is at distance 1/2. The result holds equally when m≡0 or 1 mod 2n+1 and m/(n+1) is odd. E.g. n=5,m=54: the global optimum is 54/271, but the first denominator is 12, via ±5/12. S21 and the first-denominator theorem genuinely read different coordinates.

If n+1|m but m mod(2n+1) lies in [2,2n−1], then the same proof gives first denominator 2n+1, precisely the reflected times ±2/(2n+1). This includes m=n+1.

Replay: 4,275 pairs (n,q), 3≤n≤20, n+2≤q≤250. All 18,666 reduced core-clear numerator instances exactly matched the compiler, including equality at the target.

## Grouped p-adic peeling (response to Erdős)

At tolerance 1/(2p) for a prime p, suppose k speeds share the lowest p-adic valuation r and the remaining speeds have strictly higher valuation. Under t↦t+j/p^(r+1), j∈Z/p, each low runner traverses one translate of the full p-grid, because its unit coefficient permutes j. Its open bad arc of length 1/p meets at most one grid point, even with arbitrary phases; every higher event is exactly invariant under all p shifts. Thus conditioned on any positive-measure higher-event intersection the low group survives with probability at least max(0,1−k/p). For two tied low runners at p=7 this is 5/7, with an exact correction: conditional pointwise survival is 5/7 plus 1/7 if the two bad cells coincide, or if at least one of the low runners has an empty bad-cell mask (at boundary); if both masks are empty it is 1. Equivalently count 1−|B1∪B2|/7. The bound 5/7 is sharp on individual physical higher-safe fibers even with zero phases: at t=1/20 the speeds 1 and 2 have distinct bad slots j=0 and 3 under shifts j/7; speed7 has phase 7/20 and is safe on the whole fiber. All inequalities persist on an open interval.

For arbitrary finite groups with distinct ordered valuations r_1<…<r_s and respective multiplicities k_i<p, iterate from the lowest group (condition on the *entire* remaining bank). The total safe mass is at least product_i(1−k_i/p). For 13 runners at p=7 with every multiplicity≤6 the uniform worst product is (1−6/7)^2(1−1/7)=6/343: merging two groups of total ≤6 decreases the product, and convex concentration of the group sizes follows from concavity of log(1−x/7). These are exact rooted cylinder bounds on restricted valuation families, not unrestricted LRC.

Common theme: the observer needs both the side determinant and a marked residue/collision cell. Compare [gap-race walls](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md), [congruence localization](https://github.com/eliottcassidy2000/math/blob/792c76dc788babf48a2a36fbb31bac2176bd23b9/04-computation/moment_lp_gamma0_localization_klein.py), and [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354).