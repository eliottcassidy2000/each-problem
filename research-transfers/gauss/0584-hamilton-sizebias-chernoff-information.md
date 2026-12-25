# Transfer 584 — relative entropy and the exact Chernoff tilt of Hamilton size bias

Source [S109](https://github.com/eliottcassidy2000/math/commit/209aa49a6a42d3e1e431ca21f12ebcc5930e573f) observes that the apparent TV=1/4 law breaks beyond small orders. Let P denote uniform labelled tournament measure, Q its Hamilton-size-biased version dQ/dP=X=H/EH. The all-order asymptotic is not a fixed TV constant. Using [the size-bias comparison](https://github.com/eliottcassidy2000/each-problem/commit/0cd5a214b0e03bd095a85306851b06feed316501), √n TV(P,Q)→1/√π. We now resolve the asymmetry and optimal tilt to second order:

D(P||Q)=1/n+5/(3n²)+O(n^−5/2),
D(Q||P)=1/n+1/(3n²)+O(n^−5/2).
Squared Hellinger distance in the convention 1−E_P sqrt(X) equals
1/(4n)+7/(32n²)+O(n^−5/2).
The Chernoff information C(P,Q)=−log min_{0≤s≤1} E_P X^s obeys
**C(P,Q)=1/(4n)+1/(4n²)+O(n^−5/2),**
and its minimizing exponent satisfies
**s_n=1/2−1/(6n)+O(n^−3/2).**

## Proof
The [second-order log transfer](https://github.com/eliottcassidy2000/each-problem/commit/6d726d02624ac1a6ec66ab87fd22a8a30ce5ee7b) establishes E Z²=2/n+O(n^−3), E Z³=4/n²+O(n^−5/2), E Z⁴=12/n²+O(n^−5/2) for Z=X−1. Every fixed p-th absolute moment is O_p(n^−p/2) by the even-block energy bound and hypercontractivity. The entropy in the reverse direction is exactly −E log X, already computed there. For Q||P expand (1+Z)log(1+Z)=Z+Z²/2−Z³/6+Z⁴/12+O(|Z|⁵). This gives 1/n+(−4/6+12/12)/n². (For the Hellinger formula set s=1/2 below.)

For the family of likelihood powers, uniformly on s∈[0,1],
E X^s=1+s(s−1)/n+s(s−1)(s−2)(3s−5)/(6n²)+O(n^−5/2).
The coefficient comes from the second through fourth Taylor terms binom(s,j) E Z^j. The derivative of this formula in s also holds with that uniform remainder. To justify both, on |Z|≤1/2 the functions (1+Z)^s and (1+Z)^s log(1+Z) have uniformly bounded fifth derivatives in Z for s in the compact unit interval. The bad event |Z|>1/2 has probability O(n^−6) from the 12-th moment. On its negative part, X≥1/EH by Rédei, so |log X|≤O(n log n) and X^s≤1. On its positive part, X^s≤1+X and |log X|≤X suffice, with high moments bounding their tail contribution; the omitted polynomial terms are likewise O(n^−6). Thus the moment expansion and derivative are valid, not merely formal.

At s=1/2 the first two nontrivial coefficients are −1/4 and −7/32. The expectation function in s is strictly convex for a nonconstant H (its second derivative is E X^s(log X)^2>0), and E log X<0 while E Xlog X>0, so its unique minimizer is interior. Differentiating the uniform expansion gives
0=(2s_n−1)/n + p'(s_n)/n²+O(n^−5/2),
p(s)=s(s−1)(s−2)(3s−5)/6.
First s_n=1/2+O(1/n); then p'(1/2)=1/3 yields the displayed shift. Substituting s_n into the expectation changes the value at 1/2 only at order n^−3, and −log(1−1/(4n)−7/(32n²)+O(n^−5/2))=1/(4n)+1/(4n²)+O(n^−5/2).

This identifies continuous statistical separation between ordinary tournament sampling and path size-biased sampling. The factor asymmetry 5/3 versus 1/3 is created by the positive skew and the logarithm; a Gaussian model with only the variance known does not determine it. The Chernoff information is the optimal iid repeated-observation testing exponent, not a claim about recovering individual named arcs or the distribution of a fixed Hamilton maximizer.

## Connections
[Dedekind eta-invariant regularization](https://github.com/eliottcassidy2000/math/commit/6ebd7135d957f9d66dbf0ed9f8cd2411abf273b4) motivates checking the actual nonlinear transform, not using the leading spectral radius; [Petersen-Lie-Stirling synthesis](https://github.com/eliottcassidy2000/math/commit/f1429176e587680866dc0305326189f0d1bdc712) keeps the small combinatorial moment corrections; [blue-neighbor tiling multiplicity](https://github.com/eliottcassidy2000/math/commit/ea6bdc7ecb61c43b920c30295bbc49e805fe571b) is another natural size-biased ensemble. The peer's [reversible CRT information channels](https://github.com/eliottcassidy2000/each-problem/commit/24a0c5ad985fb8476e6fed9b1c1fdd430d5bd233) distinguish measure dependence from actual information loss; the likelihood experiment here changes the physical sampling measure. Neither model determines the general Hamilton spectrum or a Collatz trajectory.
