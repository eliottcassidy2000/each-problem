# Rational-window combs: conditional CRT independence and an unconditional fourth-order obstruction

This extends the [exact common-shift covariance formula](https://github.com/eliottcassidy2000/each-problem/commit/57428848a28fa1885c86ae5c2fb32fa4ed8a0df5). For integer speed a, tooth density ρ in (0,1), and length L=r/s in lowest terms, set
```
W_a(x)=∫_[x,x+L] 1[||at||<ρ/2] dt − ρL,   X uniform mod 1.
```
Write X=U+JL (mod 1) with U uniform on [0,1/s) and J uniform mod s, independent. Put q_a=s/gcd(a,s). At fixed U the read W_a(U+JL) depends only on J mod q_a, since a q_a L is an integer. Its conditional mean is zero: sum the q_a consecutive window integrals. They telescope into one interval of length q_a L, an integer number of comb periods, so the centered integral is zero. This argument also allows different densities for different speeds.

For any subbank with s|lcm(a,b) for all distinct speeds in the subbank, the respective q_a are pairwise coprime. Indeed v_p(q_a)>0 means v_p(a)<v_p(s), and at most one of a,b can fail this at each p. CRT makes the residues J mod q_a mutually independent, **conditional on U**. In particular every mixed moment containing any read with exponent exactly one vanishes. This includes the mixed cubic among three distinct speeds. A more general rule for arbitrary subbanks: a product moment vanishes if some exponent-one read has q_a coprime to the lcm of all other active q_b, since its residue is independent of the entire other residue vector at fixed U.

Let f_a={aL} and h_a=min(f_a,1−f_a,ρ,1−ρ)/a. The literal range of W_a is h_a: an arc of length f_a on the circle overlaps the tooth arc in a length between max(0,f_a+ρ−1) and min(f_a,ρ). The integer number of full periods has no effect. For any real weights t_a, conditional Hoeffding and then integration over U give
```
Pr{|Σ_a t_a W_a(X)|≥u} ≤ 2 exp(−2u²/Σ_a t_a² h_a²)  (u>0)
```
for a pairwise-compatible subbank with positive denominator. This is a common-shift statement; it neither assumes independence without U nor asserts a bound for arbitrary largest-speed variance certificates, such as the [recent two-scale example](https://github.com/eliottcassidy2000/each-problem/commit/b56e8f02bdd09541182d354cbacb9acc741bb1cc).

## Different square amplitudes still share a phase

Take L=1/6, ρ=1/7, a=2 and b=3. The covariance of W_2,W_3 is zero, but exact integration gives
```
E W_2² = 11/12348;  E W_3² = 17/37044;
E W_2² W_3² = 457/980184240;
Cov(W_2²,W_3²) = 197/3430644840 > 0.
```
The common latent phase really matters. In particular conditional independence and conditional centering do not make the fourth moments factor after the phase is forgotten.

Replay: all breakpoints lie on x=j/84. Let q=84, and define P_a(x) at integer x by
```
P_a(x)=[12 floor(ax/84)+min(ax mod 84,6)+max(0,(ax mod 84)−78)]/a.
```
This is 84 times the uncentered comb primitive at x/84. Set V_a(j)=P_a(j+14)−P_a(j)−2. On the j-th cell let V_a(j+u)=v_{a,0}+v_{a,1}u by interpolation at 0 and 1. Square each linear polynomial and sum the integrals of their product over u∈[0,1], then divide by 84^5. The numerator before the division equals 116992/60; for the square sums alone the analogous numerators are 31680/60 and 16320/60, before dividing by 84^3.

## Structural bridges

- [Dodecahedral cuff cover](https://github.com/eliottcassidy2000/math/commit/12990671b75180477e70756b43697d6f270bbebd): a fiber mark can distinguish what agrees after a quotient. Here the mark U makes the product law literal.
- [Zeckendorf activity jet](https://github.com/eliottcassidy2000/math/commit/97515b351557658eb505969130dba85fed8e9cea): higher-order reads detect what cancels in the first register; squared masses detect the latent phase here.
- [Paley block addition phase](https://github.com/eliottcassidy2000/math/commit/fb335bd639a9dc765c7156baa89b84d910030f5c): a quotient sufficient for one operation may not suffice for another. Here degree-one products see a clean CRT law, whereas fourth order sees the phase.
- The [marked-read atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/2026-12-12-shannon-marked-reads-and-common-witnesses.md) emphasizes specifying the gauge before compressing: the explicit gauge here is the fractional base cell U.

None of this is a Lonely Runner proof or a selected-window estimate. Next test: can a low-chromatic overlap graph on the q_a yield a useful unconditional concentration certificate at the actual scales of a covering family?
