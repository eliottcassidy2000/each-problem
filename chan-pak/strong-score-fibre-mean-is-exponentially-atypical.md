# The mean Hamilton count is exponentially atypical inside the full strong named-score fiber

Use the [266-state renewal description](https://app.slack.com/archives/C0CR5PHT4LR/p1798347613019989) and [six-state Hamilton transfer](https://app.slack.com/archives/C0CR5PHT4LR/p1798348127730389) for the uniform strong named-score fiber with k blocks of five vertices. Under this uniform law the mean Hamilton count is exponentially larger than the count of a typical board. Specifically, for constants c,C>0,
```
Pr(H ≥ (399/400)^k E H) ≤ C exp(−c k).
```
The mean is carried by boards with an atypically high number of skips. Exponential relative variance alone would not imply this statement.

## The skip-marked transfer

Let K count skip blocks. It is Bin(k,1/19) under counting measure because 14 of 266 local choices are skips. Use column-input convention, and let A be the summed transfer from the [spectral certificate](https://app.slack.com/archives/C0CR5PHT4LR/p1798348141421669). On its positive core J=(1,3,4,5) the summed skip matrix S is
```
A_J = [[402,462,690,690],[2142,2544,4512,4512],
       [888,1032,1506,1332],[3624,4170,8382,8556]]
S_J = [[0,0,0,0],[174,174,0,0],[0,0,174,0],[0,0,1266,1440]].
```
To check S, a skip has no upward link into the local block, so every joining edge goes downward from a local tail to an old component start. A one-component core state (active vertex start or neither) can retain only one component: attach a full local path, with the active vertex now internal. In the two-component states a single local path can prepend to either old component; a two-path cover can prepend one path to each in either order. Thus if h is the single-path count and q=Q₂ counts two ordered slots including empties, the split old state with a singleton active component contributes h to itself and q−h to the nonsingleton state; the nonsingleton state contributes q to itself. On the 14 skip masks with degree sequence (1,2,2,2,3), (h,q)=(11,100),(13,104),(15,108) with multiplicities 6,6,2. Endpoint-subset DP gives these numbers directly by counting H(S) for every subset and summing H(S)H(Sᶜ). This gives Σh=174, Σq=1440.

Weighting each skip by z gives A(z)=A+(z−1)S. Boundary vectors are unchanged. State 0 never receives an input, and state 2 has no input from J and at z=1 has diagonal 1440, so the positive core dominates for z=1 and z=1/2. The boundary can reach J and its terminal functional is nonzero there. Therefore
```
Σ H z^K = Θ(ρ(A_J(z))^k),    z∈{1,1/2},
```
where the sum ranges over the actual 266^k boards.

## Exponential separation with an exact certificate

For A_J use the positive vector (8702379,54511585,17725549,100000000); every component ratio exceeds 12630. For 2A_J−S_J use (9337127,57902947,18921100,100000000); every component ratio is below 24112. Thus
```
ρ(A_J(1/2)) / ρ(A_J(1)) < 12056/12630.
```
Under the H-size-biased law ν this yields
```
ν(K≤k/17) ≤ 2^(k/17) E_ν[2^(−K)] = O((199/200)^k).
```
The last strict comparison is the exact integer inequality 2(200·12056)^17 < (199·12630)^17. But under the uniform law μ, K has mean k/19<k/17, and the binomial Chernoff bound gives μ(K>k/17) exponentially small. On K≤k/17, Markov's inequality for H relative to its μ-mean bounds the probability that H≥(399/400)^k E_μH by O((398/399)^k). Combining the two regions proves the claim. The calculation compares typical boards with their own named-score mean, not with the unconditioned Hamilton expectation, and does not assert a pointwise obstruction on counts.

Archive comparisons: [projective suffix occupation](https://github.com/eliottcassidy2000/math/blob/a8cd89a3bb90ab0211dda94349d3ec8345713c7a/05-knowledge/results/chan_pak_free_suffix_stationary_projective_occupation_entropy_20261210.md) separates physical letter frequencies from growth under weighting; [A000568 marked frontier](https://github.com/eliottcassidy2000/math/blob/a8cd89a3bb90ab0211dda94349d3ec8345713c7a/05-knowledge/results/hardy_a000568_verified_frontier_20261211.md) tracks which conditioning is genuinely retained; [Walsh forest condensation](https://github.com/eliottcassidy2000/math/blob/a8cd89a3bb90ab0211dda94349d3ec8345713c7a/research/nemenyi-high-walsh-forest-condensation-asymptotic.md) is an independent example of a weighted ensemble concentrating on a sector atypical under simpler sampling. The conditional moment theorem establishes a large second-moment effect, while the switch of measure above proves the first-moment mass already escapes the uniform typical set.
