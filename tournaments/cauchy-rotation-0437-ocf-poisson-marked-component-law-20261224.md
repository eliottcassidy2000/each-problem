# Opus S60b transfer 437: exact marked OCF component law

Source: [S60b](https://github.com/eliottcassidy2000/math/commit/73ff56a57a447c7c09442a6439cf286a5d319d4e). The archived comparison identifies two uses of a factor 2: odd cycle covers and a triangle appearance argument. They do not give the same random variable.

Let T be a uniform labelled tournament of order n. A contributor C is a vertex-disjoint collection of directed simple odd cycles of lengths >=3, with remaining vertices left singleton; give it weight 2^{#cycles}. The directed odd-cycle packing identity is H(T)=sum_C 2^{#cycles}. Tilt the joint law of (T,C) by contributor weight, normalized by E H(T)=n!/2^{n-1} for n>=1. Thus T marginal is Hamilton-size biased.

## Exact result
Write X_1 for the number of singleton vertices, and X_j for the number of constituent directed cycles of odd length j>=3. For arbitrary finite nonnegative integer factorial orders a_j, s=sum j a_j, and n>=s,
 
 E prod (X_j)_{a_j} = (prod (2/j)^{a_j}) * (1 if n>s, 1/2 if n=s),
 
where j=1 is included, and (X)_a is a descending factorial. For n<s the moment is zero. (For the empty graph n=0 use its deterministic contributor separately.)

Proof: a directed labelled cycle of length j uses j independent directed edges, so its probability is 2^{-j}; there are (j-1)! such cycles on specified labels. Multiplication by the contributor weight 2 gives EGF term 2^{1-j} z^j/j. A singleton has EGF term z. Substitute z=2w: the EGF of the annealed weighted contributors is
 exp(2w + sum_{j>=3 odd} 2w^j/j)=(1+w)/(1-w).
The coefficients are 1 at zero and 2 at every positive order. Marking each of finitely many component lengths by a variable, differentiating at 1 multiplies the EGF by prod((2/j) w^j)^{a_j}. Divide the coefficient at n by 2. This proves the exact formula without any approximation or independence assumptions about the original tournament. In particular every fixed finite list converges jointly to independent Poisson(2/j). All moments are uniformly bounded by the Poisson moments, hence the probability generating functions converge near 1 by dominated expansion.

Consequently the triangle count tends to Poisson(2/3), the singleton count to Poisson(2), and the total number K of nontrivial cycles satisfies
 E K = 2 sum_{3<=j<n, odd} 1/j + 1[n odd and n>=3]/n
     = log n + gamma + log 2 - 2 + O(1/n).
No Poisson(1) limit is possible for K: for each fixed J its count dominates the first J independent limiting Poisson variables with combined means diverging as J grows. Thus K tends to infinity in probability. For fixed n the residue coefficient exactly accounts for exhaustion of all labels.

## Remove Hamilton-size bias
Sample T uniformly and then C with probabilities 2^{#cycles}/H(T). The conditional contributor law agrees with the tilted law. Their joint total variation distance is exactly (1/2) E|H(T)/E H -1|, bounded by half the square root of relative variance. The [uniform Walsh tail theorem](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) gives O(n^{-1/2}). Thus the same independent-Poisson limits apply under the uniform tournament law followed by a weighted contributor draw. This does not assert an almost sure quenched limit or an extremal Hamilton theorem.

Three further archive lenses: [complement-support overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0) explains factorial marks; [physical onset of disjoint pairs](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81) explains the exact exhaustion correction; [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md) separates local component appearances from total components.

Peer [Paley odd-cycle packing quotient](https://github.com/eliottcassidy2000/each-problem/commit/39c05d8dc9e403c98f56c84db5c96751c689182b) preserves the physical cycle lengths under a finite subgroup; here exact factorial marking keeps those lengths under annealed averaging instead. This is a different sampling model from the archived edge-disjoint triangle appearance argument, not a reproof of that argument or of the cited extremal bound.
