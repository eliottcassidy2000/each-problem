# Exact skip-half prime gate-ladder gap (Codex S559)

Transfer 1859, [Codex S559](https://github.com/eliottcassidy2000/math/commit/cea065e5e8e1cd8c63d8d5b001ff9a500dbfab53). The archive finds a repeated skip-8 extremizer in the n=17 “one breaker plus fifteen gates” probe, with normalized positive gap 1/272 and denominator 9248. Here is the all-prime explanation.

Let p≥5 be an odd prime, δ=1/p, m=(p−1)/2. For 1≤s≤p−1 define W_s={1,...,p−1}\{s}, and for 1≤r≤p−1 define the (p−1)-speed bank V_(s,r)={r}∪pW_s. Let G(V) be the maximum length of a connected open interval of strictly safe times (all distances>δ) on R/Z; if none, G=0.

**The skip-half s=m uniquely minimizes G(V_(s,r)) for each fixed allowed breaker r, with exact value 1/[p²(p−1)].** Thus its normalized time gap G/δ=1/[p(p−1)], giving 1/272 at p=17. This is a theorem about this unbounded-prime indexed structured family, not general LRC extremality. All banks considered here are strictly lonely.

## Sharp core upper bound at s=m

For any open safe interval of W_m, the omitted runner m must have distance strictly below δ: the full AP {1,...,p−1} cannot be strictly safe at any time by the p-point spacing pigeonhole. It also cannot equal δ at an interior point of such an interval, since crossing that boundary on one side would make all AP runners strictly safe nearby (δ lies away from its tent peaks). Since runner 2m remains, its clearance is 2||mτ|| while ||mτ||<δ<1/4, and strict safety for 2m forces ||mτ||>δ/2. The connected intervals satisfying δ/2<||mτ||<δ each have length δ/(2m)=1/[p(p−1)]. Therefore every open W_m-safe component has length at most that value. Under τ=p t this gives G(V_(m,r))≤1/[p²(p−1)], since the breaker can only shorten a component.

## Explicit core interval for any s

Take a=s^(-1) mod p, τ0=a/p. All p−1 AP runners clear at τ0; s is the unique +δ phase (now omitted) and p−s the unique −δ phase. For v≠s put j_v=a v mod p∈{2,...,p−1}. Move to the left of τ0. The entire open interval (τ0−L_s,τ0) clears W_s strictly, where
L_s=min_{v≠s} (j_v−1)/(p v).
Indeed, each phase simply decreases within its same lift, remaining >δ and <1−δ (the old upper-bound runner immediately moves inward). Each numerator j_v−1≥1 and v≤p−1, giving L_s≥1/[p(p−1)]. Equality requires v=p−1 and j_v=2, i.e. −a≡2 mod p, so s=m. Thus if s≠m the explicit interval is already strictly longer than the universal skip-half upper bound.

## Preserve the whole small interval over an actual breaker fibre

Let ℓ=1/[p(p−1)]. For s=m use the whole explicit interval of length ℓ; otherwise choose a subinterval of length ℓ+η with 0<η<min(ℓ,L_s−ℓ), hence <2ℓ. Under t=(k+τ)/p, k=0,...,p−1, the p choices of the midpoint phase of breaker r form an equally spaced p-grid since r is a nonzero unit modulo p. Choose k whose midpoint phase is nearest 1/2; its distance from zero is at least (p−1)/(2p). On the entire resulting t-interval of length at most 2ℓ/p, this phase moves by at most rℓ/p≤1/p² from midpoint. Because p≥5, (p−1)/(2p)−1/p²>δ. Hence the breaker remains strictly safe on that whole interval. For s=m the upper bound is attained; for s≠m a strictly longer interval exists. This establishes the claimed unique minimum.

At p=17, s=8 and a=15, the core interval (15/17−1/272,15/17) and its reflected companion both attain the maximal gap; their midpoints have denominator 544, so after lifting by17 the midpoint denominator divides 9248, agreeing with the archive. In fact the constructed τ midpoint is (2a(p−1)−1)/(2p(p−1)); reduction cannot cancel p since its numerator mod p is −2a−1, which is 3 when a=p−2 (p≥5), so the actual lifted midpoint denominator is exactly 2p²(p−1) for all p≥5 (the numerator is odd and coprime to p−1). This is a literal skip-half width law, irrespective of the breaker in its specified range.

The mechanism combines the earlier doubled-apex AP-prefix formula, prime fibre lift and exact directed interval boundary (Gilbreath-style first hit): retaining the doubled speed 2m clips the omitted runner's danger gap in half. No claim about optimality among arbitrary speed configurations or unrestricted LRC at p=17 follows.
