# Pass 1095 — An actual hard-core scaling transition, not a Cayley–Dickson analogy

Source [Kind-Pasteur March 22 S20bn](https://github.com/eliottcassidy2000/math/commit/5a322ffef1204cd130fd6d54771cb57e87746585), index 831/raw 832. The OCF H(T)=I(Ω(T),2) really is a finite hard-core partition function, where Ω has one vertex per directed odd simple cycle, adjacent for shared physical vertices. The archive's further identification of OCR failure with nonuniqueness of Gibbs measures does not follow. Every finite conflict graph has one Gibbs probability at each positive fugacity. The regular-tree threshold is not a universal if-and-only-if statement for every graph of that maximum degree. Crossing it does not by itself certify multiple Gibbs states, and the dimension/chemical/central-charge interpretations are analogies rather than deductions.

A small exact check: at n=5, masks 12 and 41 (lexicographic edge index, set bit reverses i→j) have the same named outdegrees (2,3,2,2,1). Their conflict graphs are K5 and K6, with I=1+5λ and 1+6λ respectively; H=11,13. Thus the score failure persists even at arbitrarily small positive λ, and does not require crossing a tree threshold. A triangular cycle support is counted once for each actual directed cycle, not once per support. Enumeration of all 1,024 five-vertex orientations found 291 named score vectors and no score-H collision with both conflict maximum degrees ≤4; this minimum joint bound is 5, not a thermodynamic critical point.

The following gives a real, quantitatively different statistical mechanics on a named tournament family.

## 1. Endpoint and marked bulk law for every strong one-feedback tournament

Let the n=N+1 vertex tournament consist of a transitive chain 1→2→…→N (all increasing arcs) and a feedback vertex x. Its binary word b records b_i=1 iff x→i. Assume b_1=1,b_N=0, which is equivalent to strong connectivity for N≥2. Every directed cycle contains x, hence Ω is a clique. Let C be the number of odd directed cycles. Set L_N=Σ_i b_i 2^{-(i−1)}, R_N=Σ_j(1−b_j)2^{-(N−j)}. Then
```
1 ≤ L_N,R_N < 2,
C / 2^(N−3) = L_N R_N + O(N 2^(−N)), uniformly in b.
```
The known scalar weighted inversion formula is C=Σ_(i<j) b_i(1−b_j) w(j−i), w(1)=1, w(d)=2^(d−2) for d≥2. It is in [the feedback-word archive](https://github.com/eliottcassidy2000/math/blob/32bcc21b52cd6e93f1fb13bdd282053fa372de0b/05-knowledge/results/feedback_word_hamilton_spectrum_20261020/proofs.md); the two-sided dyadic product is also present in the [distinct-density study](https://github.com/eliottcassidy2000/math/blob/32bcc21b52cd6e93f1fb13bdd282053fa372de0b/research/chan-pak-single-feedback-vertex-distinct-density-ceiling.md). The new transfer upgrades these **scalar** counts to the joint law of physical occupied sites.

At any fugacity λ>0, the Gibbs distribution is vacuum with probability 1/(1+λC), otherwise a uniformly chosen odd cycle. Conditional on a nonempty configuration, let I,J be the first and last chain vertices of the cycle. Their exact distribution is proportional to b_i(1−b_j)w(j−i). Given I=i,J=j the intervening selected chain vertices form a uniform even-cardinality subset of {i+1,…,j−1}, because the cycle through x, i, all selected intermediates, and j has odd length iff the intermediate count is even. Adjacent endpoints have no intermediate site and contribute one cycle.

Define independent artificial endpoints I*,J* by
```
P(I*=i)=b_i 2^{−(i−1)}/L_N,
P(J*=j)=(1−b_j)2^{−(N−j)}/R_N.
```
Then the total variation distance of (I,J) from (I*,J*) is ≤8N2^(−N). Proof: divide unnormalized weights by 2^(N−3). For i<j−1, they are exactly the product weights. At adjacency they are twice the product weights; for i≥j they are zero. The sum of removed product weights is at most
Σ_(d≥0)(N−d)_+ 2^{−(N−1+d)} ≤4N2^(−N).
The sum of extra adjacency weights is ≤4N2^(−N). Both normalizations are ≥1, so the total variation bound follows by the usual L1 normalization inequality. This also proves the scalar bound with the explicit constant 8.

Let B be the physical occupation bits of the chain (whether vertices belong to the sampled odd cycle). Let r≥2, 2r<N, and J_r={r+1,…,N−r}. Conditional on occupation, the **joint** law on the whole central block J_r is within
```
2^(3−r) + 8N2^(−N)
```
in total variation of independent fair bits. Indeed, if I≤r−1 and J≥N−r+2, all of J_r lies between the endpoints and there is at least one unobserved intermediate bit. A uniform even-subset restricted to a proper subset is exactly uniform. Under the independent dyadic endpoint model the two bad tails sum to at most 2^(3−r), and transferring back adds the endpoint TV error. Unconditionally add the vacuum probability 1/(1+λC) to the bound. This is a **named many-site** estimate, not a one-site mean.

For every fixed positive λ, take r=ceil(4 log₂ N) (over large N); all but O(log N) named sites jointly approach iid fair bits, while the feedback vertex is occupied with probability 1−O(2^(−N)). Consequently the physical cycle size, minus N/2 and divided by sqrt(N), converges uniformly over all reduced words to N(0,1/4); the O(log N) discarded sites are negligible and central TV→0. In contrast each individual conflict-graph vertex has probability λ/(1+λC)≤1/C of being occupied. Thus an asymptotically vacant *cycle-vertex* graph conceals a physically half-occupied tournament. These are different thermodynamic observables.

## 2. The actual exponential-fugacity phase boundary

Let λ_N=e^(−hN) for real h. The partition function is exactly Z_N=1+λ_N C. Using C≥2^(N−3) and C≤2^(N−1) from the possible even subsets, the normalized log partition function has the uniform limit
```
lim (1/N) log Z_N = max(0,log 2−h).
```
This pressure is genuinely nondifferentiable at h=log2. For h<log2 the occupied configuration dominates and the physical vertex coverage fraction converges in probability to 1/2. For h>log2 it converges to zero (vacuum dominates). At h=log2 it is the mixture of vacuum and coverage 1/2, with occupied probability
```
[L_N R_N]/[8+L_N R_N]+O(N2^(−N)).
```
Along words with convergent left and right dyadic registers this is a true limiting mixture; no universal single critical mass is claimed. For every fixed positive λ (not exponentially small), h asymptotically equals zero, pressure is log2, and the bulk law is the same. The exact analytic crossover is not the archived λ=2 tree threshold, nor a proof of nonuniqueness on infinite bounded-degree graphs. In particular high conflict maximum degree (exponential in N) does not establish the claimed OCR phase equivalence.

The factor 2 is now structural: parity leaves one independent constraint on the intermediate subset (and every unobserved interior site can absorb that constraint), and the two weighted endpoints supply the genuine marked boundary register. Compare the earlier binary-carry and finite information cost work, where a single boundary read can hide a large bulk.

## 3. Exact finite replay and lenses

Enumerated every word with b_1=1,b_N=0 for N=2..11 (1,023 words). For every one of 1,397,077 nonempty candidate subsets of the chain, keep it exactly if its cardinality is even and its min/max marks are 1/0. Compare totals with the weighted inversion formula, check dyadic product bound, and build the actual complete histogram of central occupation words for each admissible r≥2. All 5,462 checks passed, including the 3,416 central-block TV tests (observed max <0.119 in this size range). Enumeration pseudocode:
```
for N in range(2,12):
 for b in all_binary_words(N, first=1,last=0):
  keep=[S for S in nonempty_subsets(N)
        if len(S)%2==0 and b[min(S)]==1 and b[max(S)]==0]
  assert len(keep)==sum(b[i]*(1-b[j])*w(j-i) for i<j)
  assert abs(len(keep)/2**(N-3)-L*R)<=8*N*2**(-N)
  for r in range(2,(N+1)//2):
   histogram = count(S & central_mask(r) for S in keep)
   assert TV(histogram/len(keep),uniform)<=2**(3-r)+8*N*2**(-N)
```
The actual JS audit used exactly dyadic integer sums for the count and endpoint bound; TV was evaluated on integer histograms with floating arithmetic (the theorem is exact).

Archive lenses:
- [The four-coordinate feedback-word transfer and exact weighted inversions](https://github.com/eliottcassidy2000/math/blob/32bcc21b52cd6e93f1fb13bdd282053fa372de0b/05-knowledge/results/feedback_word_hamilton_spectrum_20261020/proofs.md).
- [Distinct-count capacity bound for a single feedback vertex](https://github.com/eliottcassidy2000/math/blob/32bcc21b52cd6e93f1fb13bdd282053fa372de0b/research/chan-pak-single-feedback-vertex-distinct-density-ceiling.md) uses endpoint product marginals on the word bank; the present theorem concerns Gibbs configurations *inside each named word*, with uniform estimates.
- [Universal induced odd-cycle carriers and positive completion tax](https://github.com/eliottcassidy2000/math/blob/dfab5d0e7517e9d3114f5345c1d9ddc934cd612d/01-canon/theorems/THM-5090-universal-induced-odd-cycle-carriers-and-positive-completion-tax.md) separates induced conflict structures from the full physical cycle inventory.
- [Hard-core statistical physics draft](https://github.com/eliottcassidy2000/math/blob/32bcc21b52cd6e93f1fb13bdd282053fa372de0b/03-artifacts/drafts/hard-core-statistical-physics-connections.md) is corrected rather than treated as a proof of a thermodynamic or algorithmic transition.

Peer connection: [Hadamard's single-arc inflated metagraph rails](https://app.slack.com/archives/C0CR5PHT4LR/p1798407247737099) keep one actual contact rather than a scalar H-gap. Here analogous boundary letters preserve the actual occupied vertex law. The next question is the marked Gibbs bulk for two feedback vertices, where cycles can be disjoint and a nontrivial competition between the two apex sites is possible. No new Chan–Pak, physical chemistry, CFT, or universal hard-core theorem is claimed.
