# S159 — exact interval-chain cycle gas, Fibonacci seam and local limit

2026-12-23. Historical source (read-only): [S159 navigation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S159.md), especially [transfer knots](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session159_constructions_20261103/transfer_knots/NOTE.md). The original computes H at activity 2 and proves the literal interval/cap classification. Here retain the number of cycles, obtain a closed binomial coefficient, exact extremal layer and an all-depth local limit. These are scoped family theorems, not the general Chan–Pak conjecture.

## Exact full coefficient

On 0,...,2m+1 reverse precisely 2i+3 -> 2i for 0<=i<m. Let J_m(t) count disjoint odd-cycle packings with t per cycle. The historical interval proof says each cycle uses consecutive reversed arcs and exactly one of two boundary caps; at most two consecutive cycle blocks can occupy a maximal run, and if two occur their caps are forced. A run of length k>=1 therefore has activity 2t+(k−1)t². Consequently

    C(z,t)=2tz/(1−z)+t²z²/(1−z)²,
    sum_{m>=0} J_m(t)z^m=(1+C)/(1−z(1+C))
      =[1+(2t−2)z+(t−1)²z²]/[1−3z+(3−2t)z²−(t−1)²z³].

For j cycles and r occupied runs, j−r runs contain two cycles, the others a single cycle. Choose these runs in binom(r,j−r) ways; each single run has two caps. All j cycle blocks have positive length and the r−1 internal separating gaps are positive, with two exterior gaps allowed zero. Stars and bars gives binom(m+1,j+r). Thus

    [t^j]J_m(t) = sum_{ceil(j/2)<=r<=j}
                  2^(2r−j) binom(r,j−r) binom(m+1,j+r).

At j=0 use r=0, giving one empty packing. The support is exactly 0<=j<=floor(2(m+1)/3). Writing m=3q,3q+1,3q+2, the leading coefficients respectively are 2q²+5q+1, 2(q+1), 1, including q=0. For m=3q only r=q,q+1 can contribute at j=2q (the latter term zero when q=0); for the other two cases r=q+1 is forced. In particular the extremal layer can be unique while the whole packing population is exponential.

## Three states and a Fibonacci specialization

Maintain U (unused index), L (left-cap cycle currently active), R (right-cap cycle currently active). U can stay U or start L/R with weight t. L can stay L, end to U, or switch to a new R cycle at weight t. R can stay R or end to U. No R->L transition. A word of m indices starts after state U and ends anywhere:

    T(t) = [[1,t,t],[1,1,t],[1,0,1]],
    J_m(t) = e_U^T T(t)^m 1.

This is an exact named-boundary grammar: L->R marks the unique legal adjacent split. At t=1 the rational generating function becomes 1/(1−3z+z²), hence J_m(1)=F_(2m+2), with F_0=0,F_1=1. Since H=J_m(2), this gives a literal Fibonacci-sized packing ensemble underneath the Hamilton-path total, not a Zeckendorf labeling of individual Hamilton paths. The weighted population grows with Perron root lambda(t)=1+y(t), where y is the unique positive solution of y³−2ty−t²=0. This follows also from det(lambda I−T). Unlike the unsigned two-state Fibonacci specialization, activity cannot generally discard the split state: numerator and denominator have no common root for t>0,t!=1 (a common root would satisfy N=0 and (1−z)²=0; N(1)=t²>0). The denominator has degree three.

## Exact asymptotic mark budget

Fix t>0 and give each packing probability proportional to t^j. Let K_m be its cycle count. Set d=3y²−2t, u=(2y+2t)/d and v=(4u+2−6yu²)/d. The Perron root is simple and positive because T(t)^2 has all positive entries. Its positive eigenprojector gives J_m(t)=a(t)lambda(t)^m(1+O(eta^m)), a(t)>0, eta<1. The same analytic expansion holds in a fixed complex neighborhood, with the error exponentially small along with each fixed derivative. Consequently

    E K_m = m mu + O(1),   Var K_m = m sigma² + O(1),
    mu=t u/(1+y),
    sigma²=mu+t²[v/(1+y)−u²/(1+y)²].

These derivatives follow by implicit differentiation of the cubic. Positivity of sigma² also follows from the tilted Markov chain: transform T by its positive right eigenvector to a stochastic matrix. Additive edge rewards count the marked t transitions. A zero asymptotic variance of a finite irreducible Markov additive functional would require its centered reward to be a coboundary: solve the Poisson equation for the mean drift, subtract the resulting telescoping increment, and the remaining martingale differences have zero variance only when identically zero. The U self-loop forces the constant drift zero, whereas U->L->U has total reward one, contradiction.

In fact there is a uniform local Gaussian limit:

    sup_{k integer} |sqrt(m) Pr(K_m=k)
       − exp(−(k−m mu)²/(2m sigma²))/sqrt(2 pi sigma²)| -> 0.

Proof: on t*exp(i theta), absolute values of entries equal T(t). If an eigenvalue has modulus lambda(t), equality in the triangle inequalities with a positive Perron left eigenvector forces every transition phase to equal a shared eigenphase times a vertex coboundary. The U self-loop forces eigenphase 1; the U->L->U cycle then forces exp(i theta)=1. Away from theta=0, compactness gives a uniform spectral gap (polynomial matrix-power factors can be absorbed into a slightly larger exponential rate). Near 0 the analytic logarithm has expansion i mu theta−sigma² theta²/2+O(theta³). Fourier inversion, scaling theta by sqrt(m), dominated convergence on the small arc and exponential tail outside prove the displayed result, uniformly in k because its Fourier factor has absolute value 1.

At t=1 (uniform packs), mu≈.3416407865, sigma²≈.0821048988. At t=2 (binary-decorated packs corresponding in total count to Hamilton paths), mu≈.3975530894, sigma²≈.0784482487. This is a measure on decorated packings, not a claim of a path-by-path mark-preserving bijection. A single unmarked count cannot expose this fluctuation. Compare Hardy S276's exact SCC pole degree: here two boundary cap types change the coefficient law while preserving the three-state recurrence. Kaczynski S202's ring gluing similarly distinguishes pairwise feasible seams from global compatible tuples.

## Three historical cross-links

* [S159 parity-code](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session159_constructions_20261103/parity_code/NOTE.md): odd/even interval assignments; here adjacent caps replace global Fourier selection by a three-state exact grammar.
* [S159 automatic bank](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session159_constructions_20261103/automatic/NOTE.md): finite residue states and Mahler series; here the same transfer can retain degree as activity rather than reduce immediately mod q. Fibonacci count at activity one is an exact identity, not merely a numerical echo.
* [S159 odd-cycle gas](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session159_constructions_20261103/odd_cycle_gas/NOTE.md): determinant exponential formula for transitive blowups; interval overlaps yield the ordinary rational gas instead.

## Independent finite controls

Enumerated actual simple directed cycles on all subsets by endpoint DP with least vertex fixed, then obtained packings recursively by either leaving the least remaining vertex unused or choosing an odd cycle containing it. For m=0,...,6 the 35 coefficient comparisons (including zeros) against the binomial formula pass:
```
1
1,2
1,6,1
1,12,8
1,20,30,4
1,30,80,32,1
1,42,175,140,19
```
The proof, not the controls, covers arbitrary m. H(2) reproduces the historical 1,5,17,57,193,653,2209. No implication of all odd integers being realized.
