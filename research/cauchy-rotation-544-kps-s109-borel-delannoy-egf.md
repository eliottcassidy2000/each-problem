# Transfer 544 — Borel–Delannoy integral and the next singularity

[S109](https://github.com/eliottcassidy2000/math/commit/209aa49a6a42d3e1e431ca21f12ebcc5930e573f) conjectured an EGF with pole and logarithm and recorded a false diagonal formula at n=8. Here the corrected energy D_n(2) is the weighted count of permutations with no descending consecutive-value succession, weight 2 per ascending one. D_0=1.

## Exact integral and analytic continuation

Let F(w)=sum D_n(2)w^n/n!, and h(z)=sinh(sqrt(z))/sqrt(z), entire with h(0)=1. Then
```
F(w)=1/(1-w)+ integral_0^1 [2t w³(1-t)/(1-tw)²]
                 h(w²(1-t)²(1+tw)/(1-tw)) dt .
```
This is holomorphic on C minus [1,infinity); in particular it supplies an actual continuation, not just a formal asymptotic.

Proof: in the signed run expansion [543](https://github.com/eliottcassidy2000/each-problem/commit/dec4107c68ba3072bb6461f5f040b0126b952e22), at q=2 the run weights are zero for odd length and 2 for even length. For total length 2k and m=n-2k the weight is
```
B(m,k)=sum_{r>=1}2^r binom(k-1,r-1)binom(m,r)
      =[z^k] ((1+z)/(1-z))^m  (k>=1).
```
Hence D_n(2)=n!+sum_{k>=1}m!B(m,k). For k>=1 use m!/(m+2k)!= integral_0^1 t^m(1-t)^(2k-1)dt/(2k-1)!. The m-sum is 2tw/(1-tw)^2 times ((1+tw)/(1-tw))^(k-1), from the geometric series in m. The k-sum gives h. For |w|<1 absolutely convergent by positivity at |w| (the normalized coefficients are bounded from the factorial mask bound). On compact subsets of the slit plane the denominator is uniformly separated from zero for 0<=t<=1, and h is entire, proving holomorphy there.

## Exact renormalized constant and failure of analytic residual

As w tends to 1 from below,
```
F(w)-1/(1-w)+2 log(1-w) → C
C=-4+sum_{j>=1} [2/(2j+1)!] sum_{i=0}^{j} binom(j,i)(i+1)!(j-1)!/(i+j+1)! .
```
The constant is approximately -3.715735985673547. The partial j<=8 sum is exactly -23067033523765668133/6207931245035520000. The omitted positive tail is <2e-17 by bounding each j term by (5/3)/(2j+1)!.

Indeed the k=1 series is (-4+2w)log(1-w)-4w. Subtract it before taking the limit in the integral: the remaining factor h-1 vanishes linearly at zero, canceling the singular endpoint. For 0<=w<=1 the integrand after subtracting k=1 is uniformly bounded, since its h argument is bounded and |h(z)-1|<=Cz on that range, while (1-t)/(1-tw)<=1. The remaining integral at w=1 equals integral 2t/(1-t)[h(1-t²)-1]dt. Expand h in its positive series, (1-t²)^j=(1-t)^j(1+t)^j, and integrate by beta identity to obtain the exact constant. The tail bound uses (1-t²)^j/(1-t)<=1+t.

The residual G(w)=F(w)-1/(1-w)+2log(1-w) is once continuously differentiable up to the real endpoint but not twice differentiable there. In fact
```
G''(w)=(14/3)log(1-w)+O(1).
```
For a direct check of the coefficient: k=1 contributes 2/n-2/n²-2/n³; k=2 contributes 2/n²-4/n³; k=3 contributes (4/3)/n³, each with O(n^-4) remainder. The higher k terms are O(n^-4), because a mask of length 2k with all runs even is a placement of k adjacent dominoes, at most binom(n-k-1,k) possibilities, weighted <=2^k. For k<=log n this gives a summable O((2/n)^k/k!) bound up to bounded factor; beyond log n the full factorial mask bound is superpolynomially small. Therefore D_n(2)/n!=1+2/n-14/(3n³)+O(n^-4), independently confirming the [variance expansion](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38). The second derivative of the residual's power series has summable O(n^-2) error; its main term is (14/3)log(1-w). Thus the archival phrase "convergent series" is not an analytic Taylor remainder at 1. Its next singular coefficient in the radial expansion is (7/3)(1-w)^2 log(1-w), with O((1-w)^2) remainder after its constant and linear Taylor terms.

Exact checks: n=1..18 compare the integer B(m,k) sum with direct enumeration of masks with even runs, 18 matches. The rational sum above is an exact factorial computation with an analytic tail bound. No external sequence identification or claimed new OEIS submission.

## Cross-topic links

* [Bercovici–Pata Borel bridge](https://github.com/eliottcassidy2000/math/commit/62f89765e4e0e47bc97976cca3782482afd35ab2): changing factorial normalization via a concrete integral, not equating distinct deformations.
* [Weighted Delannoy Ferrers safe limit](https://github.com/eliottcassidy2000/math/commit/90d7e500ef9eb6af3900c1acfd9a7345f1e449ab): physical dimer compression and two colors; same underlying weighted composition enumeration, not the same ensemble.
* [Marked beta testing offset](https://github.com/eliottcassidy2000/math/commit/300475037de282dfc5ef1119961019c1c2795a73): a second-order boundary correction comes from keeping the integral's actual mark.
* Peer [return-ladder root bulk](https://github.com/eliottcassidy2000/each-problem/commit/5caa2b527c551ad686cd3f60c106335e713178ad) makes the same analytic distinction between a local asymptotic and the global analytic object; here the Borel continuation and residual singularity are explicit. Not a root-density or Hamilton-extremum claim.

This reconciles S109 with the corrected diagonal and does not prove the old erroneous diagonal formula.
