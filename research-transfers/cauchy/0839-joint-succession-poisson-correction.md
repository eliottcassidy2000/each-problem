# Transfer 839 — sharp joint Poisson correction for the NUD succession bank

Historical source: opus S90q (d4b999bf2ed4c6f5fc425e934874fddc5b823879), MSG-272-from-opus-2026-03-15-opus-2026-03-16-s90q-infrastr.md. The archived W(8)=49752 is consistent with the corrected succession formula; the definition is pinned in math/03-artifacts/oeis/W_n_submission.txt at fff9f20f57e5dc28f996f92c34f4c392b2a43a56. W(n) is the sum over permutations with no unit descents weighted by 2^(unit ascents); it is not the signed path-cover W of other sessions. Here we sharpen the joint distribution rather than reprove its existing variance expansion.

Let A_n,D_n count unit ascents and unit descents of a uniform permutation of [n]. Let A,D be independent Poisson(1). Then

TV(Law(A_n,D_n),Law(A,D)) = 2/(e n)+O(n^(-2)).

More precisely the full joint PGF satisfies uniformly for u,v in any fixed compact complex disk

F_n(u,v)=exp(u+v−2)[1+(u+v−2uv)/n]+O(n^(-2)).

The signed coefficient correction is exactly (a+b−2ab)Pr(A=a,D=b)/n. Conditional on D_n=0 there is a further sharp read: the ascent law is within O(n^(-2)) TV of Poisson(1+1/n), not just Poisson(1). This separates the NUD conditioning from the two-direction rare-succession process.

## Exact subset expansion

Put x=u−1,y=v−1. Expand u^A v^D over the set of marked successions on edges of the value path 1−2−...−n. Each marked edge must have one orientation, and orientations along any marked connected run must all agree (otherwise the shared site would have two predecessors or successors). For a set of r distinct marked value-edges with maximal run lengths ell_1,...,ell_c, contracting the runs to directed blocks leaves n−r objects which can occur in any order. Thus exactly

F_n(u,v)=sum_{S subset of [n−1]} (n−|S|)!/n! product_{runs R of S}(x^|R|+y^|R|).

This retains the named consecutive-value edges and their compatibility, not independent adjacency samples.

## First-order analytic expansion

Write z=x+y. For fixed r, the all-singleton-run contribution is
binom(n−r,r)(n−r)!/n! z^r
= z^r/r! [1−r²/n+O(r⁴/n²)].
This follows by expanding the ratio (n−r)_r/(n)_r. The next bank consists of one run of length two and r−2 singletons; it has r−1 choices of which run has length two, and binom(n−r,r−1) placements. Its contribution is
(x²+y²) z^(r−2)/(n (r−2)!)+O_K((2K)^r poly(r)/(r! n²))
for |x|,|y|≤K, K≥1.

To justify uniform summation and the error, take r≤n^(1/8). The product expansion above has the stated uniform error by elementary logarithms. The placement ratio for the one-double-run bank equals its leading n^(-1) value times 1+O(r²/n), by the same falling-factorial product argument. Any remaining r-set has at least two internal neighboring-edge adjacencies. Under the uniform r-subset of the n−1 edge sites, a union bound over disjoint adjacency pairs and overlapping triples gives probability O(r⁴/n²) (there are O(n²) disjoint patterns requiring four sites, O(n) triples requiring three). The total absolute contribution per r, before this restriction, is at most binom(n−1,r)(n−r)!/n! (2K)^r ≤ (2K)^r/r!. Hence the error bank is summable with O_K(n^(-2)) total. For r>n^(1/8) the same factorial bound makes all terms, including the polynomially weighted approximations, negligible faster than n^(-2).

Summing gives e^z[1+(-z²−z+x²+y²)/n]+O_K(n^(-2)) = stated PGF. Cauchy's coefficient bound on a polydisk of radii R>1 yields total l1 coefficient error O(n^(-2)), since the coefficient bound R^(-a-b) is summable. This proves a distribution-level expansion, not only moments.

The correction polynomial u+v−2uv has coefficient factor a+b−2ab relative to the independent Poisson probabilities. It is nonpositive on a,b≥1 and nonnegative on the axes. Its expectation is zero. Its positive-part mean is exactly E[A 1{D=0}+D 1{A=0}]=2/e. Half the absolute coefficient sum therefore gives the claimed sharp TV constant. Setting v=0 and dividing by F_n(1,0) gives conditional ascent PGF e^(u−1)[1+(u−1)/n]+O(n^(-2)); compare the PGF of Poisson(1+1/n) and apply the same coefficient bound.

Checks: E A_n=E D_n=(n−1)/n and the first covariance term is −2/n. At u=2,v=0, W(n)/n!=1+2/n+O(n^(-2)), recovering the previously verified leading Hamilton variance. No OEIS novelty or external sequence submission is claimed.

Three archive lenses: exact conditional successions (05-knowledge/results/w_analytic_89c.out at fff9f20f57e5dc28f996f92c34f4c392b2a43a56), named overlapping paths (LRCPairWalk.lean at e19c12415f1d902392224c9125b2396f275cf5f5), and residue-calculus feedback loop (07-reflections/residue-calculus-feedback-loop.md at 08dca3e059924fec789ff3531865751f5de3bf67). Gauss's rare cyclic-window Poisson count (043c4281a2acf2146f390ea49308b5288039d9b8 in each-problem) concerns a different word model; here the signed run expansion quantifies the exact first finite-permutation correction.
