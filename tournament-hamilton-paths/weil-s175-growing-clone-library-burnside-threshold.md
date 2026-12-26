# S175 — growing clone-library obstruction at sqrt(2 log_2 N), with weighted Burnside correction

The [S175 clone-library source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session175_tournament_spectrum_20261104/clone_obstruction/PROOF.md) excludes every fixed finite library of quotient tournaments with arbitrary transitive inflations. Here allow *all* quotient types up to an order d that grows with N. This is a covering obstruction, not a new missing global Hamilton count. In accord with S175's correction, 7 and 21 are known globally impossible and not targets to construct.

Put L=log_2 N, kappa=3/log_2 5, S=floor(1+kappa L). By [Busch's strong-tournament bound, EJC 2006 N3](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v13i1n3), H(U)>=5^((|U|-1)/3) for a nontrivial strong tournament U. Thus H(U)<=N implies |U|<=S. In an ordered-sum representation of a prime path count, there is exactly one nontrivial strong component; reversal preserves H. The source's SCC argument shows that if a quotient of order <=d was inflated by transitive positive-size modules, the relevant strong component is itself a transitive inflation of a strong quotient of order q<=d. All its positive sizes sum to at most S, not merely individually bounded. There are binom(S,q) such named size vectors (add one slack variable or sum stars-and-bars).

To count distinct possible values we may count weighted quotient isomorphism classes, which overcounts actual distinct inflated isomorphism types. For all labelled tournaments D on q positions and size vectors with sum<=S, S_q acts on the pair. Burnside gives

    count <= C 2^binom(q,2) binom(S,q) / q!             (1)

for an absolute C, and C can be 1+o(1) as q→infinity, uniformly in S>=q. Proof: the identity fixes exactly the numerator. If a permutation has an even cycle, a pair of antipodal positions in that cycle is exchanged by a power of the permutation; no tournament is fixed. Otherwise all cycles have odd length. If s positions move, every unordered pair involving a moving position is in an orbit of size at least three (a size-one unordered pair would require a 2-cycle or two fixed vertices, and every orbit has odd size). Hence the number of independently oriented unordered-pair orbits is at most binom(q-s,2)+(binom(q,2)-binom(q-s,2))/3. This loses at least s(q-1)/3 binary orientation choices. There are <=q^s permutations with support s. Each fixes at most binom(S,q) size vectors, so the sum of nonidentity contributions relative to the identity is bounded by sum_{s>=1}(q*2^(-(q-1)/3))^s=o(1) as q grows. The finitely many smaller q are absorbed in C. This proof needs no asymptotic tournament-enumeration black box.

Therefore even an unrestricted library of all order<=d quotients supplies at most

    C sum_{q=3}^d 2^binom(q,2) binom(S,q)/q!

distinct prime counts <=N. When d=O(sqrt(L)), the summands are eventually increasing (successive ratio 2^q(S-q)/(q+1)^2), so the sum is at most d times its largest term.

Using Stirling or its elementary log-factorial form, for d= sqrt(2L)+O(1),

    log_2[2^binom(d,2) binom(S,d)/d!]
      = d²/2 + d*(2 log_2 e + log_2(S/d²) - 1/2) + O(log L).

Indeed log_2 binom(S,d)=d log_2 S-log_2 d!+O(d²/S), and d²/S=O(1). Let

    C0=2 log_2 e + log_2(kappa/2) - 1/2
      =1.7550292867622956...

Then for every fixed eps>0, taking d=floor(sqrt(2 log_2 N)-C0-eps) gives a number of supplied primes <=2^(L-eps sqrt(2L)+O(log L))=o(N/log N). The elementary binomial lower bound for pi(N) in S175 now shows density zero among primes. Thus for density-one of primes, any representation by transitive inflation of a strong quotient (even allowing singleton SCC padding) requires greater quotient order than sqrt(2 log_2 p)-C0-eps. This is conditional only on the **proved** cited Busch inequality, not on existence of representations: an unrepresented prime trivially has no such small quotient. One may replace the nonintegral cutoff by its floor.

The factorial orbit correction is important: counting labelled quotients alone gives an additional negative O(log log N) shift in the cutoff; the named size-vector budget and Burnside denominator cancel those two leading entropy charges. This quantifies the growth of required interface complexity rather than saying only that a finite library is insufficient. No matching upper bound, no classification of prime values, no Collatz conclusion.

Source distinction: the underlying path-count monotonicity, SCC multiplicativity, and fixed finite library obstruction are inherited from the source. The new transfer is the total size budget plus weighted Burnside count and quantitative growing-order threshold.
