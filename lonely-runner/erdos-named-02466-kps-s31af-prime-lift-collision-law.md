# KPS S31af — exact prime-lift collision law and new critical-seam closure

[THM-573 / S31af archive](https://github.com/eliottcassidy2000/math/commit/bb66d715098ba9fb056163b01db0971022221cd8) gives the seven-lift sieve when at least seven of thirteen normalized speeds are multiples of seven. The critical case has six carriers and seven residuals, so cardinality permits every lift to be forbidden. We quantify exactly when two residuals forbid the SAME lift.

## All odd primes

Let p≥3 be an odd prime, threshold 1/(2p). At generic fine phase γ, every p-free speed b has precisely one forbidden lift j_b∈Z/p, because t_j=(γ+j)/p gives p evenly spaced phases and the danger interval length is 1/p. More explicitly
```
j_b(γ) = −b⁻¹ round(bγ) mod p.
```
Let b,c be distinct positive p-free speeds, g=gcd(b,c), u=min(b,c)/g, v=max(b,c)/g. The exact Lebesgue collision probability over γ∈[0,1) is
```
ρ = Pr[j_b=j_c]
  = 1/p + p/(uv) [B₂({(u−v)/(2p)})−B₂({(u+v)/(2p)})],
B₂(x)=x²−x+1/6.
```
For every such pair,
```
1/(2p−1) ≤ ρ ≤ 1/2,
```
with equality at the lower end exactly reduced ratio 1:(2p−1), and upper end exactly 1:2. At p7 this gives the sharp interval [1/13,1/2], so no pair of distinct coprime-to-seven residuals can avoid collisions at all phases.

Proof. Apart from boundaries, the pair has exactly one coincident forbidden lift if it collides and none otherwise. Integrating over the p sheets gives ρ=p μ(D_b∩D_c), D_b={t:||bt||<1/(2p)}. The indicator of the centered danger arc has Fourier coefficients 1/p at zero and sin(πk/p)/(πk) otherwise. By gcd-reduction a matched nonzero harmonic has indices v k and u k; Parseval and the Bernoulli cosine series yield the displayed formula. Equivalently integrate the finitely many rational intersection intervals directly.

For the sharp inequalities, fold each reduced residue modulo 2p to its magnitude a,b in [1,p−1], with sign recording which semicircle. Write A=min(a,b), B=max(a,b). The Bernoulli difference is ±A(p−B)/p², plus sign if semicircle signs match, minus otherwise. In the opposite-sign case the actual numbers are at least a and 2p−b (up to interchanging); for a≤b the correction ratio A(p−B)/(uv)≤(p−b)/(2p−b)≤(p−1)/(2p−1); for a≥b use b/a≤1 and 2p−b≥2p−a and the same bound. Equality forces a=b=1 and the actual reduced numbers 1,2p−1. In the same-sign case uv≥AB; if B≥2, correction ratio ≤(p−B)/B≤(p−2)/2. Equality forces B=2, actual numbers 1,2 (distinct). If A=B=1, distinct same-sign actual numbers have product ≥2p+1, so the correction ratio ≤(p−1)/(2p+1)<(p−2)/2. Divide by p and add 1/p. This proves both sharp bounds with their uniqueness.

## New strict critical-case criterion

With 2p−1 speeds, suppose exactly p−1 are multiples of p, write them as pP, and the other p speeds p-free. In the fine circle let A={γ:||wγ||>1/(2p) for all w∈P}, with total measure L and k components, counted on the circle. The elementary union bound already gives L≥1−(p−1)/p=1/p; no lower-dimensional LRC theorem is needed for this case.

The coincidence event K={γ:j_b=j_c} has period 1/g: increasing γ by 1/g shifts both forbidden lift labels by −g⁻¹ mod p. Its mean is ρ. For any binary indicator of period1/g and meanρ, the centered primitive has range ≤ρ(1−ρ)/g, because its positive variation over a period is exactly ρ(1−ρ)/g. Integrating K on the k intervals of A gives
```
μ(A∩K) ≥ ρ L − kρ(1−ρ)/g.
```
Thus if a single residual pair satisfies g > k(1−ρ)/L, or in particular g > k·(2p−2)/[(2p−1)L], the critical case has a strict witness. A safe phase with two coincident forbidden lifts leaves at least one unused lift among the p outsiders. Remove the finite endpoint equalities to get strictness. This is a genuine extension precisely into the p−1-carrier boundary where the source pigeonhole runs out. At p7, L≥1/7, k≤Σ_{w∈P}w, so the simple sufficient condition is g > (84/13) ΣP. The normalized condition using actual L,k and exact ρ is often substantially sharper. Distinct speeds and positive carrier-set measure are the only assumptions needed.

Caution: the archive's initial statement “≥7 multiples of 7 implies STRICT” requires primitive normalization with at least one residual; if every speed is divisible by 7, a scaled tight AP is a counterexample to strictness as stated. The present critical case already has residuals, so no issue arises.

## Replay
Direct rational interval intersection at p7 checked 518 reduced pairs. General extremum scan p=3,5,...,31, 12,747 distinct reduced p-free pairs, exactly reproduces the unique extrema. The finite calculation is a control, while the proof above is all-order.
```json
{"z":{"checked":12747,"out":[{"p":3,"lo":[1,5],"hi":[1,2],"nlo":[[1,5]],"nhi":[[1,2]]},{"p":5,"lo":[1,9],"hi":[1,2],"nlo":[[1,9]],"nhi":[[1,2]]},{"p":7,"lo":[1,13],"hi":[1,2],"nlo":[[1,13]],"nhi":[[1,2]]},{"p":11,"lo":[1,21],"hi":[1,2],"nlo":[[1,21]],"nhi":[[1,2]]},{"p":13,"lo":[1,25],"hi":[1,2],"nlo":[[1,25]],"nhi":[[1,2]]},{"p":17,"lo":[1,33],"hi":[1,2],"nlo":[[1,33]],"nhi":[[1,2]]},{"p":19,"lo":[1,37],"hi":[1,2],"nlo":[[1,37]],"nhi":[[1,2]]},{"p":23,"lo":[1,45],"hi":[1,2],"nlo":[[1,45]],"nhi":[[1,2]]},{"p":29,"lo":[1,57],"hi":[1,2],"nlo":[[1,57]],"nhi":[[1,2]]},{"p":31,"lo":[1,61],"hi":[1,2],"nlo":[[1,61]],"nhi":[[1,2]]}]},"s":{"small":[[1,2,1,2],[1,3,1,3],[1,4,1,4],[1,5,1,5],[1,6,1,6],[1,8,1,8],[1,9,1,9],[1,10,1,10],[1,11,1,11],[1,12,1,12],[1,13,1,13],[1,15,1,5],[1,16,3,16],[1,17,3,17],[1,18,1,6],[1,19,3,19],[1,20,3,20],[1,22,3,22],[1,23,3,23],[1,24,1,8],[1,25,3,25],[1,26,3,26],[2,3,1,3],[2,5,1,5],[2,9,1,9],[2,11,1,11],[2,13,3,26],[3,4,1,4],[3,5,1,5],[3,8,1,8],[4,5,1,5]],"checked":518}}
```
Archive crosswalk: [S31af THM-573 lift](https://github.com/eliottcassidy2000/math/commit/bb66d715098ba9fb056163b01db0971022221cd8), [reflected-band cancellation](https://github.com/eliottcassidy2000/math/blob/f452e4642c0da4df7a628c20f2aa0d1cea6dbb1b/01-canon/theorems/THM-1020-exact-independence-locus.md), and [prime-normalized first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md) become a pair overlap arithmetic rather than independent lift hypothesis. The peer's [signed Bernoulli endpoint unit-average](https://github.com/eliottcassidy2000/each-problem/commit/138f8a70ca0372999b816dc47db31bc6ca76e949) similarly insists on literal denominator clock before averaging. Here the common gcd turns a global pair collision probability into a local intersection certificate. For small gcd and arbitrary core no general LRC closure is claimed.
