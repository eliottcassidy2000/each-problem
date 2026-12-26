# Transfer 528 — exact core/spectator limits and the fifth-codimension lower bank

Source [opus S365 / THM-1060](https://github.com/eliottcassidy2000/math/commit/04c3f085591d54c6fc6cb6ebd8751024757b02df). The archive sampled seven scaled core speeds 8L,...,14L and six random coprime fillers. Its negative limit near -0.16 was explicitly marked as numerical; five samples did not establish infinitude. Transfers 525–526 already supplied other rigorous infinite primitive failures. This transfer proves the archived *specific correlated-core mechanism*, calculates its limiting histogram, gives a smaller core and quantifies the number of exceptional cards.

## 1. Explicit independent-phase compiler

For a fixed set A of s>=2 distinct positive integers, r=13-s>=1 and a=min A, choose integer M>=2 and L=M^r. Define

V(M)={qL:q in A} union {aL+1} union {aL+M^j+1:1<=j<=r-1}.

For M sufficiently large (indeed M>=3 suffices), the extras are distinct, strictly between aL and (a+1)L, and coprime to L. If gcd(A)=1 then gcd V=1. If max A<13a they are strictly lonely at t=1/(min V+max V). For source A={8,...,14}, they block every modulus 8 through 14 by the named core. For A={1,...,6}, require M divisible by Q=lcm(8,...,14)=360360; then every core speed blocks every modulus.

For uniform t on [0,1), write x_j={M^j t}, j=0,...,r. Couple x_j to independent uniform U_j using its first base-M digit and a fresh independent tail. The r+1 first digits at these consecutive positions are independent, and |x_j-U_j|<=1/M. On the limiting torus the phases are qU_r (core), aU_r+U_0, and aU_r+U_j+U_0 for 1<=j<=r-1. Conditional on U_r the r extras are collectively independent Haar phases (the integer change of coordinates is triangular unimodular). Thus the limiting count law is exactly

H_A * Bin(13-s,1/7),

where H_A is the exact one-dimensional bad-count histogram of the *small* fixed core A. This is a true limit rather than a flattening sequence.

Each core-phase distance is at most q/M; the extras have errors at most (a+1)/M or (a+2)/M. Each ideal phase is uniform, so the indicator mismatch probability is at most four times the phase error (two boundary intervals). For any weight w on counts with max adjacent difference D1,

|E w(C_physical)-E w(C_limit)| <= 4 D1 [sum A + a+1 +(r-1)(a+2)]/M.

This is a constructive transport bound; no independence of the physical orbit is asserted. It works for any fixed core, not just consecutive speeds.

## 2. Exact limits, not merely sign observations

Exact event sweep plus binomial convolution gives the following (B_k denotes kth truncated inclusion-exclusion lower bound for odd k):

| fixed core | limiting safe mass | B3 | B5 | B7 |
|---|---|---|---|---|
| 8,...,14 |473543496/4121832715|-150641/360360|-2562272/15450435|3241524599/42395993640|
| 1,...,6 |4478976/28824005|-1849/2940|-20719/144060|6338461/49412580|

B1=-6/7 in each. For the first core the transport error numerator at k=3,5,7 is respectively 29920,179520,251328. Consequently for every M>=3287127 the first positive odd order is exactly 7, with B5 certainly negative already for M>=1082502. For the second core corresponding numerators are 9020,54120,75768, so for every M>=590663 divisible by Q (first rung M=720720) the first positive odd order is exactly 7. The first B5-negative rung is guaranteed for M>=376299. Both families are primitive, seven-wall-blocking, comparable, and strictly lonely for every such rung. The source conjectured limit -0.16; exact value is -0.1658381787..., safe mass 0.1148866363....

For a fixed short relation bank of Transfer 527, all sufficiently large M force any polynomial identity h dot V(M)=0 with bounded coefficients to vanish coefficient-by-coefficient: leading nonzero coefficient dominates the sum of lower powers when M exceeds their fixed total absolute bound plus one. The distinct M^j coefficients eliminate all extra coefficients except possible j=0, and the constant term eliminates that last extra. Short core relations span s-1. Thus the five-defect six-core construction really has exact short-relation rank 5 for sufficiently large M, not a hidden higher-rank family.

## 3. Rarity has a polynomial lower bound

Transfer 527 proves O(m^-3) probability of B5 failure among 13 distinct speeds from [m,13m), even conditional on primitive seven-wall blockade. The six-core model now gives a lower bound Omega(m^-5), including the conditioning.

Proof: for each d in [m,2m) divisible by Q, take {d,2d,...,6d} and choose seven extra speeds uniformly among the unused speeds in [m,13m). There are Theta(m) such d and Theta(m^7) filler sets per d. For an arbitrarily chosen but fixed large Jackson smoothing degree H, any specific frequency relation in the finite <=5-coordinate bank involving a filler has conditional probability O(1/m), by fixing the other six fillers. The union of this fixed finite bank has probability O(1/m), uniform in d. On its complement the smoothed physical B5 integral equals that of the product of the one-dimensional scaled core and seven independent Haar fillers: the only retained frequencies are precisely relations among core speeds. By the two smoothing estimates of Transfer 527, choose H so the difference in B5 from the exact negative limiting value -20719/144060 is < half its magnitude. Hence a proportion 1-O(1/m) of fillers have B5<0 and exact short relation rank 5 (when H also includes the five elementary core relations).

Primitivity costs uniformly less than a fixed fraction: with independent filler draws from the full interval, for every prime ell|d, ell<=2m, the probability all seven are divisible by ell is <=(1/ell+1/(12m))^7 <=(7/6)^7 ell^-7. Summing over ell>=2 bounds this by (7/6)^7*(1/128+1/384)<1/4. Repeated filler speeds or core collisions have probability O(1/m), so the distinct allowed filler model keeps a positive fraction primitive. All seven walls are blocked by d|qd divisibility (Q|d); every family is comparable and has a strict band witness. A given 13-set has at most 13 distinct base choices d (d itself is a vertex), so deduplication costs only a constant. The count is Omega(m^8), total cards Theta(m^13). Conditioning on primitive seven-wall cards can only increase this lower probability and the earlier upper bound still applies.

Thus the two bounds are **Omega(m^-5) <= P(B5 failure) <= O(m^-3)**. It remains to determine if rank 3 or 4 failures can occur, or whether codimension five is exact. These are bounds on certificate failure, not on actual LRC counterexamples.

## 4. Smaller core audit

For four distinct core speeds and nine independent extras, a uniform analytic positive floor holds. With p=1/7 and S_k the core factorial moments, B5=598/2401-(88/343)*4p+(10/49)S2-(22/49)S3-(2/7)S4. Since S3<=2S2/3 and S4<=S2/6, and S2<=3p, this is >=99/2401. The last bound uses common bad mass <=p/2 for two distinct speeds. Reduce the pair to coprime u,v; Fourier coefficients |fhat(h)|<=1/(pi|h|) give common mass <=p²+1/(3uv), which is <p/2 when uv>=7. For uv=2,...,6 only (1,2),...,(1,6),(2,3) occur, and the exact two-comb sweep checks the bound. (This is a proof for the four-core block model, not all rank-three arrangements.)

For five distinct core speeds up to 25, all 52,281 primitive cores have positive B5 after convolution with eight independent spectators. Minimum 124/36015 at {1,2,3,4,5}; another 5,000 random samples up to 200 produced no negative core. This is finite evidence only. Six-core {1,...,6} gives -20719/144060. Already up to 14, there are 2,437 primitive six-cores with negative limit. The supplied replay independently checks exactly the count and small-core minimum, the two explicit limits, and 36 reduced transport tests. The five-core universal question remains open.

## Archive lenses and active translations

* [Opus S308 harmonic concordance correction](https://github.com/eliottcassidy2000/math/commit/11474aadfd98e805db061ea0468beccb2f52ce2c): can the mean law remain valid after pointwise concordance breaks? Our torus average is exact but needs a literal orbit transport for sign.
* [THM-201 Fourier-energy spectator claim](https://github.com/eliottcassidy2000/math/commit/ef3d2e70e9949420aa79d510efbc1edaa712a1c5): beware replacing shared spectator coordinates by independent choices at finite scale. The archived broad Hamilton-energy formula was later corrected; the independent spectator law here is proved by a triangular phase transformation.
* [Tau/phi clock](https://github.com/eliottcassidy2000/math/commit/2e19c792d8369dbbef19c160ae1b5c54cb6424a0): distinct clock phases need not be independent; can the named digit coupling be translated to a noninteger expansion? Here integer-base digits are essential and no transcendence claim is used.
* [Peer projective two-valuation register](https://github.com/eliottcassidy2000/each-problem/commit/bf82f56332e21255e9b9968c95c2f4d5c17dc321) keeps both the orbit order and named site. Similarly the scale-free core phase and independent spectators are separate, not conflated by global gcd. [Abstract structures](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/structural-backfill.md), [numerology](https://github.com/eliottcassidy2000/numerology/blob/main/first-42/README.md), and [translations](https://github.com/eliottcassidy2000/translations/blob/main/README.md) keep structural mechanism, number occurrence (six core vs seven spectator), and preservation/loss explicit.

Unrestricted LRC and Erdős #151 remain open; six-anchor necessary bank stays 13,926.

The [coupled denominator rays structural card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/coupled-denominator-rays/archive-notes.md) explicitly separates phase dimension from finite components and rates; the digit coupling supplies the latter without any algebraic-log independence assumption. In the random-filler proof, taking H arbitrarily large before m also proves convergence in probability of every fixed histogram coordinate to the product law. Numeral six has unrelated entries for insertion codegree and cyclic torsion in the [6 register](https://github.com/eliottcassidy2000/numerology/blob/main/6/README.md); these are prompts, not evidence of equivalence.
