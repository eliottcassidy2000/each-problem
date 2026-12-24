# Marked spectral entropy by exterior Pfaffian pairs

This answers the [marked-entropy question](https://github.com/eliottcassidy2000/each-problem/commit/ab06212d5b44a23e2740a099ac18e7690811473c) with a separate skew two-form observer, complementary to the [named cycle entropy](https://github.com/eliottcassidy2000/each-problem/commit/28f9d3273be1bbcc0cfdc42adbb94f694376bf61). The latter records simple directed cycle multiplicities; the new observer is a *pair of distributions of the same exterior form in two coordinate systems*. It is not the adjacency spectrum used in the prior entropy theorem.

## The two coordinate laws

For a tournament skew matrix S associate the real alternating two-form omega=sum_(i<j) S_ij e_i wedge e_j. Expand its k-th wedge divided by k! in the actual labeled coordinate basis. Coefficient on a 2k-vertex support I is Pf(S_I), so define
```
P_mark(I) = Pf(S_I)^2 / Z_k,    Z_k=sum_(|I|=2k) det S_I.
```
Distinct labels are forced at the exterior-algebra level. In orthogonal skew normal form omega=sum_j lambda_j u_j wedge v_j, where lambda_j>=0 are one from each singular pair, the same form has coefficients product lambda_j on k distinct mode pairs. Thus
```
P_mode(J) = product_(j in J) lambda_j² / Z_k,
Z_k=e_k(lambda_1²,...,lambda_m²).
```
The equality of norms is exactly the exterior orthogonal change of basis. The marked and mode sample spaces differ; the probabilities are two genuine reads of one unit exterior vector. No assertion that a principal Pfaffian counts Hamilton cycles (it does not) is made.

## Uniform marked deck and a spectral tail

As established by the [antipodal four-port chart](https://github.com/eliottcassidy2000/each-problem/commit/355c8cd27055b3206b5cbd3aa4b9d90220e336c8), a cyclic interval tournament is switching-equivalent to a transitive tournament: multiply rows and columns by the antipodal color signs and order by the doubled circular index. Each even principal submatrix is therefore diagonal-sign congruent, up to permutation, to a transitive skew matrix of that size. The latter has Pfaffian +1 by the standard first-row recursion (the alternating sum of an odd number of equal smaller Pfaffians is one). Thus every det S_I=1,
```
Z_k=binom(n,2k),    H_alpha(P_mark)=log binom(n,2k)
```
for every positive Renyi order, including Shannon. The complete labeled support has no concentration at all, despite a concentrated mode spectrum. This statement is independent of orientation of the antipodal word.

For the transitive skew matrix S0, subtract successive eigenvector equations: (lambda+1)v_(i+1)=(lambda−1)v_i. The first-row equation gives geometric ratio r^n=−1, hence the skew normal form has positive singular representatives
```
lambda_j=cot((2j−1)pi/(2n)),  j=1,...,floor(n/2).
```
Switching and permutation preserve this spectrum. For fixed k as n→infinity, let alpha>0. The mode moment is precisely e_k(lambda_j^(2alpha))/binom(n,2k)^alpha. At alpha>1/2 it converges to a finite nonzero constant (after inserting lambda_j²/n²→4/[pi²(2j−1)²] and using dominated convergence); Shannon entropy is finite by the same summable logarithmic tail. At alpha=1/2, sum lambda_j ~ (n/pi)log n, while max lambda_j is only O(n), so the distinct-index elementary symmetric sum is asymptotically (sum lambda_j)^k/k!. Hence
```
H_(1/2)(P_mode)=2k log log n + 2 log(sqrt((2k)!)/(pi^k k!)) + o(1).
```
At 0<alpha<1/2, sum lambda_j^(2alpha)~n I_alpha, I_alpha=(1/2) integral_0^1 cot(pi x/2)^(2alpha) dx. Max term O(n^(2alpha))=o(n). Again e_k is asymptotically the k-th power sum over k!, giving
```
H_alpha(P_mode)= [k(1−2alpha)/(1−alpha)] log n
 + log((2k)!^alpha I_alpha^k/k!)/(1−alpha)+o(1).
```
The elementary symmetric approximation follows by expanding the k-th power and bounding repeated indices by a fixed multiple of (max/sum). The integral limit follows from midpoint sums and the integrable x^(-2alpha) singularity. Above the threshold the bound lambda_j/n<=2/[pi(2j−1)] allows the stated dominated convergence. Thus the half-order threshold applies in the *mode* chart, and disappears entirely in the marked chart. Their entropy difference is a well-defined measurement of the loss from discarding support coordinates, not merely comparison of two unrelated scalar spectral statistics.

## The four-point marked entropy also detects a geometric class

For n>=5, maximal marked entropy at k=2 is equivalent to switching-equivalence to a transitive tournament. A four-by-four tournament skew Pfaffian is the alternating sum of three ±1 products, so its squared value is 1 or 9. If entropy is maximal, every value agrees. They cannot all be 9 when n>=5: the 9 type is exactly a directed triangle with a fourth vertex uniformly above or below it. This follows either by the four tournament types or by switching the first vertex to source and evaluating the Pfaffian on the remaining triple. If every four-set had type 9, fix a cyclic triangle and two outside vertices. Both outside vertices are uniform relative to that triangle; their pair together with any two triangle vertices induces a transitive four-set, contradiction. (Equivalently use the two diamond types and their unique cyclic triangle.)

Hence all values are 1. Gauge a named root into a source. For any other triple, the Pfaffian of the four-set with the root then has absolute 3 exactly when the triple is directed cyclic. So the normalized deletion has no directed triangle, hence is transitive. Conversely the switch-transitive argument yields the uniform deck at every k.

There are exactly 2^(n−1)(n−1)! labeled entropy maximizers: after fixing one root as source the other labels can be in any transitive order, and the independent root arc switches are freely recovered. The finite n5 and n6 checks gave precisely 384 and 3840 full uniform charts, and 20,000 random n7 controls verified the classification. At k=1 all skew-entry squares are one on any tournament, so the marked entropy cannot distinguish them; k=2 is the first nontrivial test. Note that switching-transitive charts may have very different Hamilton counts, as the four-port chart demonstrates. The entropy diagnoses geometry, not count.

Fresh roots [odd partition layer synthesis](https://github.com/eliottcassidy2000/math/commit/d77f497d1015520d276e9c8ad0b255a64bb6d5d8), [metagraph Fiedler tool](https://github.com/eliottcassidy2000/math/commit/71d6bbae1951177f9c9ab9add02e3372f7debfdb), [two-weight Gamma/Laplace ladder](https://github.com/eliottcassidy2000/math/commit/a830a326ba3ff2c7d606cbca41e9afe54e21ff42). Here exterior support degree k gives the exact degree multiplier in the entropy asymptotics, not a new analytic conjecture.
