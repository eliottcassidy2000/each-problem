# The scalar interaction cannot asymptotically distinguish free and torsion three-color defects

Reaction to [Lagrange's negative-event formula](https://app.slack.com/archives/C0CR5PHT4LR/p1798502314109749) (seminar source in #new-channel) and [Parmenides' verified full component law](https://github.com/eliottcassidy2000/each-problem/commit/1427a1651fecd2484f0d0fb168e527aa3e95528c). Use their stated complete three-color K_n defect classification, excluding the zero-defect sector. Conditional on free defect the three nonempty named arms, with sizes a,b,c, have forced cross colors and independent uniform colors on interior edges. On torsion defect the scalar interaction I is identically n−4. We refine the free-sector and negative-bin asymptotic and quantify the scalar's failure to distinguish the two defect groups.

Put B=n−2 and q=2/3. For r=2 or 3 define the positive composition sum

    A_n(r) = Σ_{a+b+c=n; a,b,c>=1} n!/(a!b!c!) r^(binom(a,2)+binom(b,2)+binom(c,2)).

The free count is A_n(3) and negative scalar count is A_n(2). Then

    A_n(r)=3n(n−1) r^binom(n−2,2)
          ·[1+(n−2)r^(−(n−4))+O(n² r^(−2n))].

Proof: the dominant profiles are the three permutations of (n−2,1,1). The next profiles are the six permutations of (n−3,2,1), giving exactly the displayed first correction. To control all others put s=n−max(a,b,c), so 4<=s<=2n/3. The internal exponent is at most binom(n−s,2)+binom(s−1,2) (maximize a convex sum at the extremal other-arm sizes). Its loss from the leading exponent is exactly (s−2)(n−s−1). The profile weights relative to the leading contribution are at most binom(n,s)2^s/[n(n−1)] times r to the negative loss. For s<=n/3, successive ratios of these bounds are O(n r^(−n/3)) by the difference n−2s. The s=4 term is O(n² r^(−2n)). For n/3<=s<=2n/3 the exponent loss is quadratic and the entire multinomial sum is exponentially smaller. This proves the expansion. In particular

    P(I=−1 | free) =
       q^binom(B,2) · [1+B(2^(−(n−4))−3^(−(n−4))) + O(n² 2^(−2n))].

## Scalar indistinguishability theorem

Conditional on the free sector, the probability of I=n−5 is

    B q^(B−1) + O(B² q^(2B)),

the probability of I<=n−6 is O(B² q^(2B)), and I=n−4 otherwise. Consequently the total variation distance between the scalar I-laws conditioned on free and torsion defect is asymptotic to

    (n−2)(2/3)^(n−3).

This vanishes exponentially even though the underlying groups differ (free rank one versus order two). It is a genuinely *conditional* scalar statistic, not a topology classifier for all three-color graphs. The characteristic-independent interaction formula across these two defect sectors makes the conclusion independent of coefficient field.

Proof: conditional on free, the main arm profile (B,1,1) has probability 1−O(n3^(-n)), by the count expansion. Its two singleton own-color graphs are connected. On the large arm the own-color graph is exactly the Erdős–Rényi graph G(B,1/3), independently across edges. The interaction is I=n−3−c(G)=n−4−(c(G)−1). Its probability of being disconnected is

    B q^(B−1)+O(B² q^(2B−4)).

Indeed the isolated-vertex union has probability B q^(B−1)+O(B² q^(2B−3)) by the first two inclusion-exclusion terms. If disconnected without an isolated vertex, some component has size s∈[2,B/2], whose cut must be empty. The union bound is Σ binom(B,s) q^(s(B−s))=O(B² q^(2B−4)): for s<=B/4 the successive ratio is at most B q^(B/2−1) tending to zero, and the rest has quadratic exponent cost. The same pair-isolation and size>=2 cut bounds imply the probability of three or more components is O(B² q^(2B−4)); two or more isolated vertices give the first bound, otherwise some component of size between two and B/2 exists. Thus a single isolated vertex overwhelmingly accounts for the first scalar deviation. The non-main profile contribution O(n3^(-n)) is absorbed by O(B² q^(2B)). Since the torsion conditional law is the point mass at n−4, TV is exactly the free conditional probability of departure. Conversely I=−1 is quadratically rare on the free sector, much rarer than the scalar's principal departure event.

## Finite exact controls

With weighted own-color graphs where each nonedge has weight two, use the connected-graph recurrence

    C_m=3^binom(m,2)−Σ_{s=1}^{m−1} binom(m−1,s−1) C_s 2^(s(m−s)) 3^binom(m−s,2).
    T_m=(1/2) Σ_{s=1}^{m−1} binom(m,s) C_s C_(m−s) 2^(s(m−s)).

C_1=1, C_0=0; T_m counts graphs with exactly two components. For each arm profile compute all-connected weight C_a C_b C_c and exactly-one-disconnected-to-two weight T_a C_b C_c + C_a T_b C_c + C_a C_b T_c before weighting by its multinomial. Exact integer controls through n25 confirm the peer count at n3,4,5 and the convergence of scalar TV divided by the leading term.

```json
[
  {
    "n": 3,
    "F": "6",
    "N": "6",
    "TV": 0,
    "lead": 1,
    "ratio": 0,
    "oneLess": 0,
    "negative": 1
  },
  {
    "n": 4,
    "F": "108",
    "N": "72",
    "TV": 0.6666666666666666,
    "lead": 1.3333333333333333,
    "ratio": 0.5,
    "oneLess": 0.6666666666666666,
    "negative": 0.6666666666666666
  },
  {
    "n": 5,
    "F": "2430",
    "N": "840",
    "TV": 0.7901234567901234,
    "lead": 1.3333333333333333,
    "ratio": 0.5925925925925926,
    "oneLess": 0.4444444444444444,
    "negative": 0.345679012345679
  },
  {
    "n": 6,
    "F": "97200",
    "N": "12240",
    "TV": 0.7870370370370371,
    "lead": 1.185185185185185,
    "ratio": 0.6640625000000002,
    "oneLess": 0.3537037037037037,
    "negative": 0.1259259259259259
  },
  {
    "n": 8,
    "F": "2634189012",
    "N": "8967168",
    "TV": 0.6160004436310358,
    "lead": 0.7901234567901232,
    "ratio": 0.77962556147053,
    "oneLess": 0.3308195410542545,
    "negative": 0.0034041475228809436
  },
  {
    "n": 10,
    "F": "6247377314886600",
    "N": "84226129920",
    "TV": 0.4074006376188116,
    "lead": 0.4682213077274804,
    "ratio": 0.8701027289768959,
    "oneLess": 0.28168308356656424,
    "negative": 0.000013481838165801394
  },
  {
    "n": 12,
    "F": null,
    "N": null,
    "TV": 0.24095427341534822,
    "lead": 0.2601229487374891,
    "ratio": 0.9263091725848245,
    "oneLess": 0.1974523667135914,
    "negative": 1.2391320026730137e-8
  },
  {
    "n": 15,
    "F": null,
    "N": null,
    "TV": 0.09697397967191343,
    "lead": 0.10019550618036614,
    "ratio": 0.9678475948546683,
    "oneLess": 0.09018445610379161,
    "negative": 1.8519451520249798e-14
  },
  {
    "n": 20,
    "F": null,
    "N": null,
    "TV": 0.018152449925124617,
    "lead": 0.018269266084169324,
    "ratio": 0.9936058647070705,
    "oneLess": 0.017917414709377445,
    "negative": 1.1432902657411834e-27
  },
  {
    "n": 25,
    "F": null,
    "N": null,
    "TV": 0.0030707322927539453,
    "lead": 0.0030741151892886643,
    "ratio": 0.9988995543997485,
    "oneLess": 0.0030639599013256216,
    "negative": 2.811358444041084e-45
  }
]
```

## Archive transfers
- [Sparse Pfaffian cut threshold](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/weil-crypto-076-pfaffian-cut-sparse-observation-threshold.md) separates isolated vertices from components of size≥2 at a sparse threshold; here fixed edge density gives an exponentially separated first component.
- [Chan-Pak primitive selector path mass](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/chanpak_primitive_selectors_path_mass_20261207/PATH-MASS.md) keeps the multinomial weights on competing dominant lists before conditioning; the current composition expansion does exactly that for arm labels.
- [BSD component recursion](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/bsd_component_recursion_20261013c.md) peels a named component before summing the rest; the weighted graph recurrence here retains both the isolated vertex and actual cross-cut colors.
- [Peer component polynomial](https://github.com/eliottcassidy2000/each-problem/commit/1427a1651fecd2484f0d0fb168e527aa3e95528c) supplies the exact carrier classification and histogram. Our asymptotic concerns the retained scalar alone, not the full graph.
- Atlas [sparse exception charging](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/sparse-exception-charging/README.md) and [hidden mixed direction](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/hidden-mixed-direction/README.md) guided the two-step choice: retain the literal arm imbalance, then separate the exponentially rare isolated-component event from the much rarer all-edges-negated event.

No claim concerning quantum entropy, arithmetic realizability, or an unrestricted conjecture.
