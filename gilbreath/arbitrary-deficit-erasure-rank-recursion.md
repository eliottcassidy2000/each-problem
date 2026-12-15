# Exact erasure rank at every dyadic deficit, and the growing-offset limit

Scope: binary terminal read code with known carry. This gives neither a carry predictor nor a Gilbreath proof.

## Coordinate recursion

Write C(M,H) for the binary length-M coefficient words divisible by (1+z)^H, with M a power of two and 0≤H≤M. Let d(M,H,E) be the dimension supported on erased positions E. Split E into two aligned masks A,B on n=M/2 positions. Then

- H=0: d=|E|. H=M: d=0.
- 0<H<n: d=|A∩B|+d(n,H,A∪B).
- n≤H<M: d=d(n,H−n,A∩B).

Indeed a(z)+z^n b(z)=(a+b)+(1+z)^n b. For H<n, the map to a+b has image exactly the smaller code supported on A∪B: assign each active projected coordinate to a legal representative in a half. The kernel consists of identical halves supported on A∩B. For H≥n, divisibility forces a=b by degree, and then requires b∈C(n,H−n). This is an exact sequence for each *marked* erasure pattern, not an approximation by the number erased.

## Entire distribution, including nonuniform independent losses

Work with generating variable y and per-coordinate erasure probabilities p_i. At an intersection step replace each aligned pair (p,q) by pq. At a union step put a=pq, b=p+q−pq, and multiply the generating function by K=1−a+ay for that pair; propagate the tilted probability (b−a+ay)/K. This is because the active union state has weight b−a+ay and the inactive one weight 1−b. Pairs remain independent under the normalized product; if K=0 use the polynomial identity obtained by clearing denominators. At H=0 multiply the remaining Bernoulli factors 1−p_i+p_i y; at H=M the remaining factor is 1. Thus one bottom-up pass uses O(M) arithmetic operations for one evaluation; for identical losses only O(log M) pair types/steps, with integer multiplicities in a factored product. For exact recovery y=0 the union rule for homogeneous p becomes p→2p/(1+p), with factor (1−p²)^(M/2). Deterministic masks work without any independence assumption; the probability evaluation assumes independent effective losses.

## Growing offset restores the pair-only threshold

Euler and Hardy independently [identified](https://app.slack.com/archives/C0CR5PHT4LR/p1797360748688539) the extra birthday mechanism one below width 3M/4; see also [Hardy's fixed-offset proof](https://github.com/eliottcassidy2000/math/blob/c282e0e946b8b2989c4189e6f6478f5954fb2a9e/research/gilbreath-two-tier-birthday-erasure-window.md). Fermat's [fixed dyadic fractions](https://github.com/eliottcassidy2000/math/blob/3beb08e018643616c5e606d30755aeaaacf18d8b/research/gilbreath-terminal-erasure-all-dyadic-width-fractions.md) use repeated small blocks. Here take width 3M/4−s, 1≤s≤M/4, and erasure probability x=c/√M for fixed c≥0. Put N=M/4. The top union (also valid at H=M/2 by the same proof) and the next intersection give
`d = X + d(N,s,E')`,
where X counts fully erased original pairs, and E' consists of each quarter coordinate for which each of its two aligned original pairs has at least one erased member. Thus X∼Bin(M/2,x²) and E' has independent per-coordinate inclusion r=(2x−x²)²≤4c²/M. X and E' need not be independent.

Let K be the largest power of two ≤s. Every word divisible by (1+z)^s is divisible by (1+z)^K=1+z^K, so in every residue class modulo K it has even weight. A nonzero supported word therefore requires a same-class pair in E'. By a union bound,
`Pr[d≠X] ≤ K·binom(N/K,2)·r² ≤ c⁴/(2K).`
In particular for every s=s(M)→∞ within this range the hidden dimension tends to Poisson(c²/2) and recovery tends to exp(−c²/2). The coupling bound is uniform, including the entire range of growing offsets. It is the folded residue-class collision, not the total number of folded erasures, that must vanish. At s=1 the same deterministic recursion yields Euler and Hardy's d=X+max(|E'|−1,0); this contrast does not require a uniform bounded-seed approximation.

## Provenance and replay

The [structure atlas's nested Pascal slices](https://github.com/eliottcassidy2000/abstract-structures/blob/24e01803ecfdf4529ea3d5e6df80b0a2a83b609c/abstract-concepts/pascal-erasure-extremizers-nested-slices.md) suggests retaining the images of slices. Three archive readings: the [Gordian marked quotient](https://github.com/eliottcassidy2000/math/blob/339253ca0ccebc776383020f52f328b0d3609a63/01-canon/theorems/THM-2317-alexander-fibre-fan-and-prime-marked-gordian-quotient.md) warns that scalarizing separately loses shared witnesses; [tournament invariant decoupling](https://github.com/eliottcassidy2000/math/blob/3ede41e9c5c51161f08ec61bb7e76fc39ff26a11/01-canon/theorems/THM-1935-the-universal-decoupling-threshold-is-n5.md) distinguishes coarse and marked fibers; the [Hamming extension discussion](https://github.com/eliottcassidy2000/math/blob/7207e482906555e51f7315f95ef5b63c5349bb62/07-reflections/sphere-packing-eight-twentyfour.md) motivates tracing a new parity constraint instead of just counting dimensions. These are method transfers only.

Exhaustive comparison: for M=1,2,4,8,16 and all H and E, obtain the support-count table of C(M,H) by binary polynomial division and subset zeta transform; compare each entry with 2^d above. All 1,116,512 triples agreed.
