# Pfaffian-square size bias preserves the leading Hamilton Gaussian law

Use even n=2m, uniform independent sign skew adjacency A, normalized Hamilton count X=H/EH−1, and nonnegative density D=Pf(A)^2/(n−1)!!. The [exact forest/cycle Walsh orthogonality](https://github.com/eliottcassidy2000/each-problem/commit/57105c72783d0261b70983afabd54066d5ee4f63) gives E D=1, E[DX]=0, and the peer [mixed variance correction](https://app.slack.com/archives/C0CR5PHT4LR/p1798721464056289) yields suppression of the leading score variance by (n−3)/(n−1). These facts do not imply independence. Here is the full leading limiting law.

**Theorem.** Under probability measure D dP, sqrt(n/2) X converges in distribution and every fixed absolute moment to N(0,1). Every fixed ordinary moment of sqrt(n/2) P2 differs from the corresponding uniform moment by O_r(1/n). In particular the maximal probability of any exact Hamilton path count under the tilted measure tends to zero, although this argument does not give the uniform O(n^-2/5) rate.

## 1. Exact second moment of the density

The cited expansion gives on a disjoint pack of c even cycles of length at least four, using 2k vertices, coefficient (−2)^c (n−2k−1)!!/(n−1)!! in traversal signs. Define a_k=[z^k] exp(−z)/(1−z)=sum_{j=0}^k (−1)^j/j!. Squaring the coefficients with Walsh orthogonality gives the exact formula
```
E D² = sum_{k=0}^m a_k 4^k (m)_k²/(2m)_{2k}.
```
Indeed for an even cycle on 2l fixed vertices there are (2l−1)!/2 unoriented cyclic orders; weighting by 4 gives exponential labelled series term z^l/l after changing z to count pairs. Disjoint-pack enumeration therefore uses exp(sum_{l>=2} z^l/l)=exp(−z)/(1−z). Multiply by the falling factorial (2m)_{2k} to restore named sites, then by the double-factorial ratio squared; (n−2k−1)!!/(n−1)!!=2^k(m)_k/(2m)_{2k}. The all-empty term has coefficient 1. This proof retains undirected cycle supports, each counted once, not ordered matching pairs again.

Let c_j=4^j/binom(2j,j), c_0=1. The factor 4^k(m)_k²/(2m)_{2k}=c_m/c_{m−k}. Since c_j~sqrt(pi j) and a_k->1/e, the sum is asymptotic to (1/e)c_m sum_{j=0}^m 1/c_j ~ 2m/e=n/e. To justify replacing a_k by its limit, for fixed cutoff K the finitely many k<K each have c_m/c_{m−k}=O(1); the remaining uniform deviation tends to zero as K grows. Comparison with the sum of j^-1/2 proves the asymptotic. Thus ||D||_2=O(sqrt(n)), not the exponentially large general polynomial hypercontractive bound.

## 2. Fixed-moment comparison by a named cycle charge

Let Y=sqrt(n/2) P2. Its wedge monomials have coefficients of magnitude O(n^-3/2), with each wedge using two adjacent edges. Expand Y^r into ordered lists of r wedges, and write G for the union graph of all edges used. Only products whose odd-multiplicity edge support is a nonempty disjoint even-cycle pack can contribute to E[(D−1)Y^r]. Denote that pack's number of vertices (equal to its number of edges) by v, where 4<=v<=2r. Its D coefficient has magnitude O_r(n^-v/2).

Let s be the total number of vertices of G. At most (2r−v)/2 other distinct edges can occur, because all such edges have positive even multiplicity. Thus the union contains at most r+v/2 edges. Any component containing one of the parity cycles is cyclic. Every tree component of G must therefore have all edge multiplicities even, and consume at least four total edge occurrences: at least one wedge lies inside it, and a single wedge does not have even multiplicity. There are at most (2r−v)/4 tree components. A connected cyclic graph has at most as many vertices as edges; a tree has one extra. Hence
```
s <= r+v/2 + (2r−v)/4 = 3r/2+v/4.
```
For each fixed r there are finitely many abstract wedge incidence patterns. A pattern with s sites has O_r(n^s) named embeddings. The coefficient product is O_r(n^(-3r/2) n^(-v/2)). Its total contribution is therefore O_r(n^-v/4)=O_r(1/n). Summing the finitely many patterns yields
```
E[D Y^r] = E[Y^r]+O_r(n^-1).
```
This uses joint support patterns, not independence or merely the pair covariance. The v=4 class explains why the exact r=2 correction can occur at order 1/n. Uniform score moments converge to Gaussian moments by the [score CLT and hypercontractive bound](https://github.com/eliottcassidy2000/each-problem/commit/58eb56a47e4cf24179ec3d42488d941621dab588). The Gaussian law is moment-determinate; fixed even moment bounds give uniform integrability of smaller absolute moments. Thus Y has the same Gaussian limit under D dP.

## 3. Full H under the tilt

Put R=X−P2 (levels four and above). By the same uniform all-level bound and hypercontractivity, ||sqrt(n/2)R||_q=O_q(n^-1/2) for every fixed q>=2. For any fixed p>=2, Cauchy–Schwarz and the exact density second-moment bound give
```
E[D |sqrt(n/2)R|^p] <= ||D||_2 ||sqrt(n/2)R||_(2p)^p
                           = O_p(n^((1−p)/2)) ->0.
```
The first absolute moment also vanishes by the second. Transfer the distribution and all moments by Minkowski and Slutsky. Because the limiting distribution is continuous, the supremum mass of any one point of the approximants tends to zero (tightness plus uniform CDF convergence suffices). This does not establish a polynomial decay rate under the tilted law.

## Exact checks and scope

Using a_k above, the first values of E D² for n=2,4,6 are 1,7/3,43/15 respectively. All labelled boards at n=2,4,6 were independently enumerated using recursive signed Pfaffians and exact sums; the asymptotic is a separate claim. The result holds in the labelled determinant-weighted measure. It is not an unlabelled-class tilt, a maximal determinant or Hamilton bound, or a realization theorem for the integer Hamilton spectrum.
