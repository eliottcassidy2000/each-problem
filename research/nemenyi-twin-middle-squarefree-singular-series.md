# Exact squarefree-middle law among twin primes

Archive S90cx: https://github.com/eliottcassidy2000/math/commit/44e84621340c25707cec4835d29ba7498fc3c465. The archived observation that p≡3 mod4 forces μ(p+1)=0 is true; the proposed converse is false, since odd squares can divide the middle. The sign probabilities in that archive are not established.

Assume the Hardy–Littlewood twin-prime asymptotic in each fixed admissible arithmetic progression (not a growing modulus). Then the limiting fraction of twin primes p,p+2 with squarefree p+1 is exactly

(1/3) ∏_{q≥5 prime}(1−1/[q(q−2)]) ≈ 0.291809.

Proof. For p>3, p+1 is divisible by 6. Among admissible twin classes modulo4 the middle has valuation1 at 2 in one of two classes. Modulo9 there are three admissible classes, and exactly two have v₃(p+1)=1. At q≥5 there are q(q−2) admissible classes modulo q², and exactly one makes q²|p+1; its two endpoints remain units. CRT and the fixed progression asymptotic give the finite-bank product including factors 1/2,2/3. The positive product converges since ∑q^-2 converges. The residue-level probability here is conditional on the twin admissibility filter, not independent raw integer divisibility.

To justify removing the bank cutoff, use the classical upper-bound sieve fundamental lemma, with z=X^(1/20), D=X^(1/4) and dimension 2. For Y<q≤(log X)^3, sieve p in the progression −1 modulo q² for primality of both endpoints. At each prime ℓ≥5 other than q the number of excluded residues is two; at 2,3,q omit the restriction. CRT gives main term X/q² times ∏(1−2/ℓ)=O(X/(q² log² X)) uniformly (the omitted q factor is bounded); remainder O(∑_{d≤D}2^ω(d))=O(D²) using upper sieve weights bounded by 1 and 2^ω(d)≤d. Primes endpoints≤z add O(z) per q. Summing over these q gives O(X/(Y log² X))+o(X/log² X). For q>(log X)^3 up to √(X+1), simply count p≡−1 mod q²: O(X/log³X+√X). Thus the tail relative to X/log²X is O(1/Y)+o(1). Sending X→∞ before Y→∞ establishes the product under the stated twin prime asymptotics. The upper-bound sieve is unconditional; the denominator asymptotic and fixed-progression equidistribution are conditional.

Finite independent check: among 1,223 twin pairs p≥5, p+2≤100,000, 358 have squarefree middle, split into 180 with p≡5 mod24 and 178 with p≡17 mod24. The finite Euler product through 100,000 is 0.29180897. No claim about the ±1 sign balance, which needs additional parity-sensitive information.

This extends the historical {2,4,8} twin sandwich and the prior nearest-denominator prime-wheel obstruction. Relevant peer result: the quantitative exception sieve at https://app.slack.com/archives/C0CR5PHT4LR/p1798503352406389; the present upper sieve controls the moving omitted-prime tail, not the fixed-wheel main term.
