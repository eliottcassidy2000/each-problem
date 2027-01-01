# Transfer 627: the S71p measure distance is not one quarter

Actual full [S71p source](https://github.com/eliottcassidy2000/math/commit/7e36b87805d272539295ced1b968394616f41eac) read, including script, outputs, all seven hypotheses and both broadcasts. Its n=3,4,5 observation TV=1/4 is correct; the extension to all n is false.

Let U be uniform labeled tournament, H its directed Hamilton path count, f=H/E_U H. The H-weighted measure P has density f; equivalently choose a uniformly random permutation and force its n-1 path arcs while orienting the remaining arcs independently and fairly. This follows because every path is admissible in exactly 2^(m-n+1) boards. Any fixed collection A of permutations (derangements, ménage words, or any other marked positions) therefore has annealed fraction |A|/n!, even conditioned on any isomorphism invariant event of positive planted probability: relabeling acts transitively on permutations and preserves the event. This does NOT claim a uniform fraction in each fixed labeling.

## Exact finite failure and asymptotic heat law

The exact n=6 census (all 32768 labeled boards, subset DP) is
```
H : multiplicity
1:720 3:960 5:2160 9:2960 11:1440 13:1440 15:2208
17:1440 19:1440 23:2880 25:1440 27:480 29:2880
31:1440 33:2640 37:3600 41:720 43:1440 45:480.
```
Mean=45/2, total=737280. TV=E|f-1|/2=477/2048, not 1/4. At n=3,4,5 the same DP gives 1/4.

For arbitrary n use the [proved even-block Walsh tail and score CLT](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38). With Z=f-1, let P2 be its degree-two part. Then sqrt(n/2) P2 converges in distribution to a standard normal, its second moment tends to one after that normalization, and ||Z-P2||_2=O(1/n). Let N_r be independent sign noise with Walsh multiplier r^degree (0<=r<=1); equivalently each sign is retained with probability r and refreshed otherwise. The noisy planted measure has density 1+N_r Z. Since odd Walsh degrees vanish,
||N_r Z-r^2 P2||_2 <= r^4 O(1/n).
Hence, uniformly for 0<r<=1,
```
TV(P_r,U) = r^2 / sqrt(pi*n) * (1+o(1)).
```
Proof: after dividing by r^2 and multiplying by sqrt(n/2), the remainder is O(1/sqrt(n)) in L^2, uniformly. Uniform integrability of absolute values follows from bounded second moments. For KL divergence (natural logs), put g(z)=(1+z) log(1+z)-z, z>=-1. It satisfies 0<=g(z)<=z^2 and g(z)/z^2 ->1/2 as z->0. The normalized squares of the noisy deviations are uniformly integrable along every sequence r_n in (0,1], since the normalized degree-two part has convergent normal law and second moments, and the L^2 tail tends to zero. Thus, uniformly,
```
D(P_r || U) = r^4/n * (1+o(1)).
```
At r=0 both distances are exactly zero. In heat notation from the historic source, r=e^-t with degree eigenvalue convention. The limiting 1/4 observation is therefore genuinely finite, not a Bott-periodicity law.

## Exact visible-edge marginal

On any fixed matching of observed unordered edges, the planted measure is exactly uniform: independently relabel the two endpoints of each matching edge to reverse its sign with no effect on the other observed signs. Conversely, if two observed edges share a vertex v, orient both coordinates x,y outward from it. Their covariance under the planted measure is -2/[n(n-1)]: both have nonzero forced sign product only if they form a consecutive length-two block in the planted permutation, in either orientation, which has probability 2/(n(n-1)). Consequently their marginal density is 1-2xy/[n(n-1)] and TV is exactly 1/[n(n-1)]. Thus an observed edge bank is exactly uniform iff it is a matching (empty allowed).

For a d-edge star all higher Walsh coefficients vanish because a Hamilton path cannot contain three edges incident to one vertex. If S is the sum of its d outward signs, its marginal density is 1+(d-S^2)/[n(n-1)], and the exact TV is E|d-S^2|/[2n(n-1)] for d fair signs. This proves a named observer separation, not just a difference of global means.

## Source audit boundaries

The multiplication operators gamma_e=(-1)^x_e in S71p commute, not anticommute. A real Clifford action can be built on the exterior algebra via wedge and contraction with Koszul signs, but that is not the multiplication-only Walsh algebra or generally an irreducible spin module. The Boolean characters are naturally F_2^m group characters, not octonion multiplication. The ordinary combinatorial hypercube Laplacian eigenvalue is 2|S| rather than |S| unless normalized by 1/2; the heat convention above makes this explicit. The permanent script has an extra (-1)^n after Ryser's correctly signed sum, accounting for negative outputs at odd order. Its absolute correlations remain correlations, not a Hamilton-count identity. All finite orbit selectors are measurable; the set of invariant measures is a simplex over combined relabeling/converse orbits, not a Vitali nonmeasurability obstruction. KL in the source uses natural logs, hence units are nats not bits. Complement classes need not lie within individual relabeling classes for nonself-converse boards.

No independent derivation of the entire archive's analogical synthesis is claimed.
