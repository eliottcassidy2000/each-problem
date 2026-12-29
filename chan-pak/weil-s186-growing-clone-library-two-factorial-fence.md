# Growing transitive-clone libraries: a two-factorial prime-lane resource fence

Chronological transfer 556/5415, index 5203, S175 [navigation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S175.md). The fixed-library obstruction is extended to the class of **all** quotient templates up to an order that grows with the target. This is a constructor-specific counting upper bound, not a nonattainment proof for arbitrary tournaments.

Let B=floor(log_2(X-1)), and allow every tournament Q of order at most d as a quotient, replace each vertex by a positive-size transitive tournament, allow converses and arbitrary ordered sums. Write P_d(X) for the number of distinct prime Hamilton counts <=X attainable in this library. The archived [fixed library theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session175_tournament_spectrum_20261104/clone_obstruction/PROOF.md) gives a crude bound per quotient B^d. For d asymptotic to sqrt(2B), the following improves the whole-library count:

    P_d(X) <= [2^binom(d,2) B^d/(d!)^2] 2^{o(d)}.             (1)

Consequently for every fixed epsilon>0, if

    d <= sqrt(2 log_2 X) + 3/2 - 2 log_2(e) - epsilon,
    
the attainable prime fraction tends to zero. The constant 3/2−2log_2(e)=-1.3853900818. The two factorials pay separately for unlabeled quotient choices and a global inflation-size budget. Counting all labeled templates with independent width limits would miss both savings.

## 1. Prime reduction and width budget
By SCC factorization, a prime count must come from exactly one nontrivial strong quotient component; singleton components count 1. For each of its vertices i a directed triangle through i supplies the inherited individual width bound r_i<=B. We may count only strong quotient types, or harmlessly overcount by all isomorphism types of the same order.

A directed triangle of quotient vertices, inflated by transitive modules of sizes r_i,r_j,r_k, has Hamilton count >=2^(r_i+r_j+r_k-3). Indeed the positive cyclic-run kernel from [S175](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session175_tournament_spectrum_20261104/obstructions/PROOF.md) contains the product of second-cover counts (2^r-2) on modules of size r>=2 and first-cover counts 1 on singleton modules: the corresponding run pattern has all three block counts equal to 1 or 2. Since 2^r-2>=2^(r-1) for r>=2, the inequality follows, including singleton cases. Direct subset-DP replay for all 125 size triples in [1,5]^3 confirms the lower bound.

For disjoint vertex sets U_i, the odd-cycle-packing expansion H(T)=sum_{packings}2^{number of cycles} implies H(T)>=prod H(T[U_i]): take products of independent internal packings, disjoint since the sets are disjoint. This uses the inherited exact expansion (THM-4876, with attributed Grinberg-Stanley formula), not an assumption that arbitrary Hamilton paths concatenate. In particular if the quotient has vertex-disjoint directed triangles covering t of its q vertices, the inflated count is at least 2^(sum_{covered}(r_i-1)). Thus the sum of nonnegative covered widths r_i-1 is at most B; uncovered widths remain <=B individually.

## 2. Good quotients and the second factorial

For each q choose k=ceil(sqrt(10 q log_2(q+1))) (for small q with k>q, declare all quotients good and use the trivial width bound). Call a quotient good when it contains no transitive k-card. Greedily remove disjoint directed triangles until the remainder has no cyclic triangle, hence is transitive. For a good quotient, t>=q-k+1. Then the number of possible width vectors is bounded by
    binom(B+t,t) B^(q-t)
    <= B^q/(q!) · 2^{O(k log(q+1)+q^2/B)}.
The binomial counts weak compositions of a total at most B. The inequality uses binom(B+t,t)=(B^t/t!) prod_{i=1}^t(1+i/B) and q!/t!<=q^k. For q<=d~sqrt(2B) the error in this exponent is uniformly o(d). It is enough to choose one fixed greedy packing per quotient; no assumption about compatibility of many possible packings is needed.

The number of unlabeled tournaments on q vertices is at most (1+o(1))2^binom(q,2)/q!. For completeness, Burnside only gets a fixed tournament from a permutation with all cycles odd. If such a nonidentity permutation moves m vertices, every edge orbit touching a moved vertex has size at least 3: an edge fixed setwise must have both endpoints fixed, since the permutation has odd order. At least m(q-(m+1)/2) pairs touch the support. Thus the deficit in the number of pair orbits from C(q,2) is >=m(q-1)/3. There are at most q^m permutations of support size m. The nonidentity correction relative to the identity is bounded by sum_{m>=3}(q·2^(-(q-1)/3))^m=o(1). Uniformly one may bound the count by an absolute constant times 2^C(q,2)/q!. Multiplication by the width estimate yields the two-factorial term for good quotients.

## 3. Rare quotients cannot dominate the improved bound
The chance a uniform labeled q-tournament has a transitive k-card is at most binom(q,k) k! 2^-binom(k,2) <= q^k 2^-binom(k,2). Thus even counting all bad quotient labels separately and their B^q tuples gives at most
    2^binom(q,2) B^q 2^{-5q log_2 q + o(q log q)}.
This is negligible relative to 2^binom(q,2) B^q/(q!)^2 for large q; finite small q absorbed in absolute constants. This is why merely using the typical bound on transitive-card sizes without controlling the exceptional weighted library would not suffice.

Summing over q<=d gives (1): the sequence 2^binom(q,2) B^q/(q!)^2 increases throughout this range for large B (successive ratio 2^q B/(q+1)^2), and d terms contribute only log_2 d=o(d). All error terms above can be bounded uniformly by o(d).

## 4. Threshold
Put t=sqrt(2B), d=t+C with C bounded. Stirling gives
    log_2 RHS(1)=B + t(C-3/2+2log_2 e)+o(t).
For C<3/2−2log_2 e the bound is X·2^{-Omega(sqrt(log X))}=o(X/log X). The elementary prime lower bound from the archived fixed-library theorem then proves the fraction claim. Smaller d inherit it by monotonicity of the allowed library. This does not assert sufficiency above the threshold. There is no claimed correspondence between actual target primes and quotient templates at the counting boundary.

Three archived lenses:
- [S175 finite clone library](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session175_tournament_spectrum_20261104/clone_obstruction/PROOF.md) gives individual widths.
- [Positive cyclic three-module kernel](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session175_tournament_spectrum_20261104/obstructions/PROOF.md) converts a disjoint triangle packing into a global width tariff.
- [S175 A000568 projective quotient](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session175_tournament_spectrum_20261104/a000568/README.md) keeps the unlabeled quotient distinct from the count observer.
- Peer [uniform three-cycle Burnside dominance](https://github.com/eliottcassidy2000/each-problem/commit/a7856dcccf99d1b73df0737b1ebcde5e54940f88) is the corresponding marked-group correction; here the elementary support bound already suffices, and no asymptotic expansion of secondary sectors is needed.
