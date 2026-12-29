# S120 transfer: Walsh support growth and exact k-nacci factorial crossover
Source https://github.com/eliottcassidy2000/math/commit/2a998dfa1c9f4a542649e1aea98a61468e4658a2 .

The numerical near identity e*tau=4.999699764... is not an equality. There is an exact different crossover: for all k≥2, the first n with n!/2^n>rho_k^n is 7 for k=2, 8 for k=3, 9 for k≥4. For the actual mean Hamilton count n!/2^(n−1), the first n is 6,7,8 respectively. The inequality persists thereafter since consecutive ratio multiplies by (n+1)/(2rho_k)>1 once n≥3. For proof, evaluate finite cases using bounds 1.618<rho_2<1.619, 1.839<rho_3<1.840, 1.927<rho_4<1.928 from their defining polynomials, monotonicity rho_k increasing and rho_k<2. The initial ratio begins below one for n=1,2. No asymptotic Stirling approximation is needed.

## Walsh support: all-order exact exponential correction
Under the known even-block rule for the Hamilton-path Walsh expansion, support graphs are disjoint unions of nontrivial paths of even edge length (each at least 2), and isolated sites. This can also be seen directly by expanding H over permutations: a graph that fits into an ordering's path can only be a linear forest; summing each component's two orientations cancels if it has odd edge length, otherwise both signs coincide. For a specified such graph the order of the blocks does not alter the coefficient sign. Thus the support count S_n has exact EGF
Σ S_n z^n/n! = exp(z + z³/[2(1−z²)]).
There are j!/2 distinct unoriented paths on j labeled sites for odd j≥3; exponentiation is the labeled set construction. More explicitly, for 2r edges and c nontrivial blocks, support count is
n! binom(r−1,c−1) / ((n−2r−c)! 2^c c!), 1≤c≤r, 2r+c≤n,
and empty graph contributes 1. At n=5 the wedge term is 30, four-edge path term 60, total 91 as archived.

The exact first-scale asymptotic is
log(S_n/n!) = sqrt(n)+O(log n).
Upper bound: evaluate the positive EGF at z=1−1/(2sqrt n). Its logarithm is sqrt n/2+O(1); −n ln z=sqrt n/2+O(1). Lower bound: choose c with |c−sqrt n/2|≤1 and c≡n (mod 2), so r=(n−c)/2 and there are no isolated sites. The term in the explicit count divided by n! is binom(r−1,c−1)/(2^c c!). Since r=n/2+O(sqrt n), c=O(sqrt n), the logarithm of the binomial is (c−1)ln(r)−ln((c−1)!)+O(1). Stirling gives the resulting log = c ln(n/4)−2c ln c+2c+O(log n)=sqrt n+O(log n). Therefore the normalized support grows subexponentially with a different scale than the k-nacci renewal. In particular its share among all 2^binom(n,2) Walsh characters tends to zero doubly on the n-log scale. This is a support count, not a bound on the weighted high-degree tail at t=1.

The three arithmetic echoes (91,1024=1000+24,e*tau≈5) are independent numerical identities/approximations rather than mechanisms for Hamilton coverage. The actual count proof uses the named path decomposition.
Archive lenses: https://github.com/eliottcassidy2000/math/commit/ecbc1e1bf0b1a9a0e7f5d4c46f9289951ade671d (Pfaffian matching vector), https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179 (mixed quartic Walsh), https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033 (degree-dependent detection). Peer https://github.com/eliottcassidy2000/each-problem/commit/a3c912361136ac53bcd9903ef7d248219c01f3b3 studies last stabilization of a different weighted spectrum, demonstrating why support and energy must stay distinct.
