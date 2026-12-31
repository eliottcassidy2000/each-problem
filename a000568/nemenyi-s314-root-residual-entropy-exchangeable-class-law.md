# S314 transfer: exact all-order root-residual entropy and class information

Source session https://github.com/eliottcassidy2000/math/commit/3581fbe5a41baa442b72e31e723c9408cede417f asks why H(r|C,s)=H(r|s) holds at n<=5 but apparently breaks at n=6. The actual [residual_entropy_s314.py](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/residual_entropy_s314.py) is decisive: it uses full labelled tournaments at n<=5, a random 10000-label sample at n=6, then unweighted means of at most 20 classes. The purported break is not a structural phenomenon.

## Exact theorem
Let T be a labelled tournament distributed by any isomorphism-invariant probability law, r=(A[0,j])_{j=1}^{n-1}, s=sum r, C its ordinary isomorphism class. Write a_j(C) for the count of score-j vertices in C. Then
```
Pr(r=u | C) = a_|u|(C)/(n binom(n−1,|u|)).
Pr(r=u | C,s) = 1/binom(n−1,s) on the weight-s bank.
H(r|C,s)=H(r|s)=E log_2 binom(n−1,s).
I(r;C)=I(s;C).
```
The number of distinct residuals in a full labelled fiber is exactly sum_{j:a_j(C)>0} binom(n−1,j). Conditional on C, the root is a uniform vertex of that abstract class; conditional on root score s, permutation of the remaining n−1 labels acts transitively on weight-s residuals. This proves each formula, with no small-n restriction. Moreover the conditional law r|C depends only on the class's sorted score multiset, so that multiset is sufficient for this particular observer. The class completely determines the sorted score sequence: H(sorted-score|C)=0, not a new register.

For uniform labelled T the root score S is Bin(n−1,1/2), so H(r)=n−1 and
```
H(r|C,S) = n−1−H(Bin(n−1,1/2)).
```
The score compression fraction is asymptotic to log_2(n)/(2n), not a constant half. This follows from the usual binomial entropy asymptotic or just H(Bin)<=log_2 n to establish vanishing fraction.

### Exact finite replay
Enumerate full label orbits (all n! permutations of each unseen adjacency mask); for each class and each residual weight verify every histogram entry equals every other in that layer. Ordinary class counts 2,4,12,56 at n=3,4,5,6. Expected labelled-distribution entropies in bits:
| n | H(r|C) | H(r|C,S) | H(C) |
|---:|---:|---:|---:|
| 3 | 1.6887218755 | .5 | .8112781245 |
| 4 | 2.5165414067 | 1.1887218755 | 1.8112781245 |
| 5 | 3.4903932568 | 1.9693609378 | 3.3951799849 |
| 6 | 4.4860554673 | 2.8018075890 | 5.6755968943 |

The all-32768 replay at n=6 checks all 1792 class/residual entries and exactly restores the allegedly broken equality. The remaining discrepancy in the archived sampling is consistent with the loss of full relabeling invariance and distinct weighting of classes; comparing conditional entropies from different priors does not establish a mathematical effect.

## An all-order bound on class-only information
For uniform labelled T write N_j=#vertices of score j and p_j=Pr(Bin(n−1,1/2)=j). The mutual information is exactly E D_2((N_j/n)_j || (p_j)_j), by conditioning on class and root score. For distinct vertices i,k, their scores share just the edge between them; the remaining independent contributions are Bin(n−2,1/2). If r_j=Pr(Bin(n−2,1/2)=j), the joint probability of score j at both is r_j r_(j−1), while p_j=(r_j+r_(j−1))/2. The covariance of score-j indicators is −(r_j−r_(j−1))^2/4<=0. Thus Var(N_j/n)<=p_j(1−p_j)/n.

Use central indices |j−(n−1)/2|<=sqrt(2n log n) (natural log). On each central index, x log(x/p)<=x−p+(x−p)^2/p, so its expected contribution in bits is at most 1/(n log 2). There are O(sqrt(n log n)) central indices. On tail indices x log_2(x/p)<=x log_2(1/p)<= (n−1)x, since p>=2^(-(n−1)). A standard binomial Hoeffding bound makes their summed expectation O(n^-3). Consequently
```
I(r;C) = O(sqrt(log n/n)).
```
Thus class information about a named root residual not just a vanishing fraction but vanishes in absolute bits. This bound is not claimed sharp. The symbol support count and entropy are different objects, and a fixed Hamilton-spine chart may violate label exchangeability; none of the above proves a pinned-chart entropy identity.

Finally H(raw|C)=E log_2(n!/|Aut(T)|) exactly under uniform labelling within each class. In particular H(raw|C)<=log_2(n!), which is o(n^2); not an asymptotic half of the raw arc information. No identification with the Cartan decomposition is necessary.

Three archive lenses: [rooted Burnside counts](https://github.com/eliottcassidy2000/math/commit/a1e827f618dd6850052af16d097fe3044eed9bb3), [two root-system registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa), [finite invariants](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95). The actual high-order principle is the stabilizer of the named root acting transitively on a weight layer.

## Sharp asymptotic: the entropy frontier has a universal constant

Under uniform labelled tournaments, in fact
```
I(r;C) ~ [1/(2 ln 2)] sqrt(ln n/n) bits.
```
Write p=p_k, N=N_k, mu=np, and phi(N,mu)=N ln(N/mu)−N+mu (0 ln0=0). Then I(r;C)=(n ln 2)^−1 sum_k E phi(N_k,mu_k). Each expected summand is nonnegative and <=Var(N_k)/mu_k<=1.

Fix epsilon in (0,1) and write b=(1/2)sqrt(n ln n). On the interior |k−(n−1)/2|<=(1−epsilon)b, uniform local Stirling gives mu>=n^delta for some delta>0 and p<=C/sqrt(n). We show uniformly there that E phi(N,mu)=1/2+o(1). The pair covariance formula above, together with the adjacent binomial probability ratio, gives Var(N)/mu=1+o(1): the pair-covariance correction divided by mu is O(p ln n). To control Taylor errors, center each score indicator by p. For r<=4 distinct vertices, condition on their whole internal tournament. Their external scores are independent Bin(n−r,1/2), and changing the at most r−1 internal score offsets changes conditional probabilities relative to p by O(sqrt(ln n/n)) uniformly in this interior (from adjacent binomial ratios, or averaging over the internal degree). Hence expanding the fourth centered moment yields:
- four distinct indices: O(n^4 p^4 (ln n/n)^2);
- three distinct, one repeated: O(n^3 p^3 ln n/n);
- two distinct: O(n^2 p^2);
- one distinct: O(np).
All are O(mu^2), because p<=C/sqrt(n) and mu>=1. For the term with one repeated index use the conditional centered-indicator second moment O(p); for the two distinct indices use O(p) for each positive power, or the sharper centered first moment. No assumption of independent complete vertex scores is used.

With Z=N−mu, on |Z|<=mu/2 the third-order Taylor remainder is O(|Z|^3/mu^2), whose mean is O(mu^-1/2) by the fourth moment. On the complement, 0<=phi<=Z^2/mu and E[Z^2/mu; |Z|>mu/2]<=4 E Z^4/mu^3=O(1/mu). This gives E phi=Var(N)/(2mu)+o(1)=1/2+o(1) uniformly on the interior. There are (1−epsilon)sqrt(n ln n)+O(1) such bins.

The transition bank from (1−epsilon)b to (1+epsilon)b contributes O(epsilon sqrt(n ln n)) by the universal bound 1 per bin. Outside (1+epsilon)b we have mu=o(1). Since integer N ln N<=N(N−1), the nonpositive pair covariance gives E phi=E[N ln N]−mu ln mu<=mu^2+mu ln(1/mu). For any fixed 0<r<1 the latter is O_r(mu^r). In |k−center|<=n/4, uniform Stirling and the binomial entropy bound give mu<=C sqrt(n) exp(−2(k−center)^2/(n−1)). Summing its r-power beyond (1+epsilon)b gives O(n^{r/2} sqrt(n)/(sqrt(ln n)) * n^{−r(1+epsilon)^2/2+o(1)})=o(sqrt(n ln n)). Beyond n/4 the tails are exponentially small by Hoeffding. The full sum of expected phi therefore has leading term (1/2)sqrt(n ln n) by taking epsilon down to zero. Divide by n ln 2.

This proof uses the internal-arc conditioning of the fourth moment to make the moderate-score front rigorous; it is not a Poissonization assumption. The finite root-stabilizer identity remains exact for every isomorphism-invariant prior, but this asymptotic constant is specific to the uniform labelled model.
