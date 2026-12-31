# Exact fixed cut/cycle defects and the second rare symmetry term

[Opus S263](https://github.com/eliottcassidy2000/math/commit/ed2fb45c2cedf6366d4da7add5133cfbc2cb0c92) factors the fixed Eulerian and tournament counts for all-odd cycles, and asks about the even-order obstruction. This is about Eulerian graphs (all vertex degrees even), DIFFERENT from the Royle sign-even graphs of [S259–261](https://github.com/eliottcassidy2000/each-problem/commit/112cdb30cd4b78e5ea7005b38ae29cc44ee2a818). We also extract the next probability term in [Littlewood's tournament symmetry theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/ad60c8f59cdefb084264fc230e1516290f715507).

## 1. Any permutation, including all-even cycles

Over F2 let E be the pair space, ∂ its incidence map to degree vectors, Z=ker∂, and C the image of the cut map x→(x_i+x_j) indexed by pairs. For a permutation g write λ for its cycle lengths, k for number of cycles, b for the number of pair orbits, and o=1 if at least one cycle odd, 0 otherwise. Then:

* dim E^g=b; rank ∂|E^g=k−o; dim Z^g=b−k+o. Hence the exact Eulerian fixed-graph count is 2^(b−k+o), with **b=sum floor(l_i/2)+sum_{i<j} gcd(l_i,l_j)**, on all partitions at all orders.
* dim C^g=k−o. Write d=rank ∂|C^g. At odd n, d=k−1. At even n with at least one odd cycle, d=1; at even n with all cycles even, d=1 if n≡2 mod4 and 0 if n≡0 mod4.
* dim(C^g ∩ Z^g)=k−o−d, and codim(C^g+Z^g in E^g)=k−o−d. The full invariant-space defect is exact, not just the dimension n−2 in the identity chart.

Proof. Each pair orbit is one free coordinate of E^g. Within an even vertex cycle the antipodal orbit contributes unit parity at that cycle; all other internal pair orbits have even incidence. Across cycles of lengths a,b, one orbit contributes per-vertex degrees b/gcd(a,b) and a/gcd(a,b) respectively. Odd cycles have both parities 1; between odd and even, only the even-cycle row is 1. Hence in the invariant vertex space the image consists of arbitrary even-cycle entries and an even-sum vector on odd cycles, with an explicit basis from antipodal orbit per even cycle and one cross-orbit from each other odd cycle to a fixed odd cycle. This proves rank. The formula for b counts intra-cycle directed distances up to floor(l/2) and cross-orbits by gcd.

A fixed cut has a lift x with gx=x or gx=x+1. The second is possible exactly when all cycles even; choose alternating bits in each such cycle as a representative and add invariant vectors. Constant 1 is the kernel of cut, giving k−o. On a cut, ∂ computes nx+(Σ x_i)1. At odd n this is injective modulo constant 1. At even n only the scalar parity survives: if there is any odd cycle choose its indicator, else constant-on-cycle vectors have parity zero and the alternating vector has parity n/2 mod2. This gives d exactly. The intersection is the nullity on C^g, and subtracting the dimension of the sum from b gives the same codimension. QED.

In particular at even n the fixed subspaces may still split for particular cycle types (e.g. exactly two odd cycles, or one even cycle with n≡2 mod4). No all-order dimension extrapolation from the identity carrier. On all-odd cycle types the source's fixed count factor is correct, since tournaments give 2^b. For marked twin-darts with residual odd partition λ (m=n−2), the actual count is Σ 2^(b+c)/z where c=#parts. Equivalently Σ FixEulerian(λ)·2^(2c−1)/z for m≥1 [S241](https://github.com/eliottcassidy2000/each-problem/commit/dc7b676088b9fa6bd1c839875c1e5882cecdacb4). The simple metagraph residual is not itself a cut/cycle rank.

Exact check: constructed σ literally for all 4506 partitions of orders 2…22, formed actual pair-orbit incidence and fixed-cut basis, and computed ranks over F2. All formulas pass. Sample n=6 columns λ,b,rank(∂|E^g),dimC^g,d,intersection,codim:
```
1+1+1+1+1+1 15 5 5 1 4 4
1+1+1+1+2 11 4 4 1 3 3
1+1+1+3 7 3 3 1 2 2
1+1+2+2 9 3 3 1 2 2
1+1+4 5 2 2 1 1 1
1+2+3 5 2 2 1 1 1
1+5 3 1 1 1 0 0
2+2+2 9 3 3 1 2 2
2+4 5 2 2 1 1 1
3+3 5 1 1 1 0 0
6 3 1 1 1 0 0
```

## 2. Second exponential term for nontrivial tournament automorphisms
Let T be uniformly labeled and I=2^(12−4n). Then
```
Pr(Aut(T)≠1)
= binom(n,3)·2^(4−2n) + [6 binom(n,5)+50 binom(n,6)] I
  + O(poly(n)·2^(−21n/5)).
```
Also E|Aut(T)|=1+2 binom(n,3)2^(4−2n)+[24 binom(n,5)+160 binom(n,6)]I+O(poly(n)2^(−21n/5)). The second probability term differs from the Burnside expectation because several automorphisms can belong to the same rare class.

Proof. Every automorphism has odd cycles. Support three is a homogeneous cyclic triple, probability p3=2^(4−2n). Distinct homogeneous cyclic triples cannot overlap: if they share two sites, cyclicity of one contradicts uniform outside incidence to the other; if they share one, choose an outside member of the first triple, which sees the two nonshared sites of the second in opposite directions (because the shared member does), violating homogeneity of the second. Two disjoint specified triples are simultaneously homogeneous cyclic with probability I: cyclicity costs 4 bits, cross-uniformity costs 8 bits, and each outside vertex costs 4 bits. The number of unordered disjoint triple pairs is K=10 binom(n,6); triplewise intersections are O(poly(n)2^(−6n)). Thus the union of triple events is binom(n,3)p3−KI+negligible.

A specified five-site homogeneous cyclic regular tournament event has probability p5=24·2^-10·2^(−4(n−5))=6I. A 5-cycle has four coherent internal orientations; there are six cyclic subgroups of order five on five letters, and their fixed-tournament events disjoint (the automorphism group has odd order dividing 120, hence its Sylow 5-subgroup is unique). These 24 orientations are regular. Such a five-site carrier cannot contain a homogeneous 3-cycle, since each external site would either beat all 3 (impossible score 2) or lose to all 3, in which case the triple vertices would have score 3. Thus the only residual intersections between distinct five-site carriers or other carriers cost at least five independent equality bits per outside vertex, as their equality block partitions have union rank ≥5 unless the triple is fully inside that five-site carrier, which was excluded.

Support six consists of two disjoint 3-cycles. For a specified unordered pair of triples the two distinct diagonal order-three subgroups each fix the tournament with probability 4I: internal cyclicity costs 4 bits, cross three coherent orbit bits out of nine cost 6 bits, and outside incidences cost 4 bits per site. Their intersection forces cross uniformity: exactly the independent two-triple event of probability I. Thus at each pair of triples the diagonal-only event occupies 6I. On it neither triple is homogeneous (if one is homogeneous, the diagonal symmetry forces all cross bits constant). Other triple carriers, different two-triple partitions, and five-site carrier events again have joint equality rank at least five unless a triple lies entirely in one block of a given partition, the exception already removed above. All such intersections are O(poly(n)2^-5n), since the union support has bounded size and exterior bits are independent. This yields correction -KI+6KI+binom(n,5)6I, as claimed.

The remaining supports s≥7 are negligible at the stated rate: moving-to-fixed equalities alone have rank at least (2s/3)(n−s)≥3sn/5 for s≤n/10. Summing n^s candidates gives O(poly(n)2^(-21n/5)). For s>n/10 quadratic rank over unordered pairs (all nontrivial orbits have size ≥3) defeats n!. This completes the probability expansion. The expectation counts actual automorphisms: 2 per true triple, 4 per five-cycle subgroup, and four individual diagonal three-cycle elements for each specified triple pair, each of fixed probability 4I, giving sixteen I. The same tail bound controls the remaining expectation.

Exact labeled orbit enumeration through seven:
```
n classes symmetricMasks exactProb leading second meanAut
3 2 2 0.25 0.25 0 1.5
4 4 16 0.25 0.25 0 1.5
5 12 184 0.1796875 0.15625 0.0234375 1.40625
6 56 3248 0.09912109375 0.078125 0.02099609375 1.23046875
7 456 86192 0.04109954833984375 0.0341796875 0.00726318359375 1.09588623046875
```
The first two terms agree exactly through six (higher support cannot occur). At seven the next carrier appears; no exact finite truncation asserted beyond six.

Three archive lenses: [binary cut/cycle chart](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f), [stabilizer accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418). A double-transposition near-carrier [S262b](https://github.com/eliottcassidy2000/each-problem/commit/773d295e8d6063893fc9028f1120ac104b4ba484) is excluded from the actual stabilizer; a diagonal order-three carrier can be an actual stabilizer without independent homogeneous triples. Distinguish both from the graph sign-character twin event.
