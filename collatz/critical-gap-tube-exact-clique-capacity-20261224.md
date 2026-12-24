# Collatz critical gap tube: exact clique capacity and a dyadic recursion

The [shifted inverse cliques](https://github.com/eliottcassidy2000/each-problem/commit/ba5315fde443ed0a9a3690961d82063cca9f0902) and [maximum-area synchronized pair](https://github.com/eliottcassidy2000/each-problem/commit/642b7091ba28cdf26108ead200796e10864ed968) lie in a particularly simple exceptional gap tube. We now quantify *how large an actual set can be while all its gaps remain in that tube*. This is one piece of the full rare-gap extraction problem, not a bound on every exceptional gap type.

## Exact cyclic clique law

Fix R>=3 and an odd unit c. Declare a nonzero integer gap d critical if

    d/2^nu2(d) ≡ ±c mod 2^R.

For a finite n-bit ring define the truncated graph: different residue vertices x,y are adjacent iff, for v=nu2(x-y)<n, the odd part is congruent to ±c modulo 2^min(R,n-v). This condition is well-defined on residues. Multiplication by the inverse of c modulo 2^n takes the graph to c=1.

Let omega_R(n) be its largest clique. Then exactly

    omega(0)=1, omega(1)=2, omega(2)=4;
    omega(n)=4 for 3<=n<=R;
    omega(n)=max(omega(n-1), 2 omega(n-R),
                         omega(n-R)+2 omega(n-R-1)) for n>R.       (1)

Proof: if all vertices have one parity, translate/divide by 2 and obtain the n-1 graph. Otherwise consider occupied residue classes modulo 2^R (or modulo 2^n for n<=R). The across-parity incidence graph is the cycle connecting consecutive positions, because odd gaps must be ±1 mod this modulus. Each occupied class of one parity must be adjacent to every occupied class of the other. The cycle of length >=8 has maximum degree two and no K_2,2. Hence there are either two consecutive classes or three consecutive classes, with the two outer sharing parity. For n<=R, mixed parity allows at most 3 vertices and same parity reduces n by one, giving the stated base.

For n>R, a set in one class has capacity omega(n-R), and two opposite-parity consecutive classes can attain the sum of both capacities. For three classes, the two outer differ by ±2 modulo 2^R, and their actual differences must be ±2 modulo 2^(R+1). Exactly one of the two higher-bit lifts of their difference satisfies this condition (R>=3). Consequently each of the two outer classes occupies only one of its two lifts modulo 2^(R+1), with the other lift fixed by the first. The central class has no extra constraint. The capacity is therefore omega(n-R)+2 omega(n-R-1). It is attained by using residue classes 0,1,2 modulo 2^R, outer classes fixed at residues 0 and 2 modulo 2^(R+1), and independently inserting optimal lower-bit cliques inside each carrier. All cross pairs then satisfy the literal inequalities. This proves the recurrence with no relaxation at the finite-ring level.

The exponential growth constant lambda_R is the unique root >1 of lambda^(R+1)=lambda+2. Indeed lambda^R=1+2/lambda>2; thus in (1) the third branch has normalized multiplier exactly one on lambda^n, while the first two have multipliers <=1. Induction using min and max of omega(n)/lambda^n for 0<=n<=R gives omega(n)=Theta_R(lambda^n). For R=48, lambda≈1.0228321442 and log2(lambda)≈0.0325694.

## Consequence for actual synchronized groups and finite interval capacity

Any actual subset of an interval of at most 2^n consecutive integers with every gap in the tube injects into a clique of the truncated graph. It has at most omega_R(n) vertices. This is a stronger bound than counting all possible gap residues and does not assume Haar-typical selection. At R=48, omega(64)=12, omega(128)=36, omega(185)=108, omega(256)=972. Thus a synchronized group of more than 108 distinct starts in an interval of length <=2^185 must have at least one gap outside the specific ±1/3 critical tube. The same holds for any unit c. In a larger group of g vertices, Turan's theorem applied to the graph of tube gaps guarantees at least g^2/(2 omega)-g/2 unordered pairs outside the tube. Neither statement says that the other gaps avoid the *full* rare bank, or that these outside pairs have large area or macroscopic separation.

For contrast an actual integer lower construction takes c chosen as an odd integer representative, and ternary digits 0,1,2 at binary positions spaced R+1: numbers c*sum epsilon_j 2^((R+1)j). Any two differ first by ±1 or ±2 in the first nonzero digit, and every later digit is divisible by 2^R after factoring that first valuation. Their odd gap part is ±c modulo 2^R. Thus the physical lower dimension log2(3)/(R+1) is close to the finite-ring upper dimension. This explains why large synchronized inverse groups can concentrate on a sparse gap tube without that tube having full combinatorial capacity.

## Extension to any fixed rare-gap bank: bounds, not exactness

Let E_v be the allowed odd residues modulo 2^R when the gap valuation is v. For a set of integers in an interval of length 2^n, every first binary splitting level v with remaining depth at least R has occupied odd/even residue classes modulo 2^R in the rescaled coordinate. Fix one class of one parity. Its neighbors in the opposite parity occupy at most |E_v union (-E_v)| classes. The reverse statement gives at most twice that number of child classes in total. Within each child, the first v+R bits are now fixed, and the argument recurses with actual valuation index advanced by R. If there is no parity split, only a one-bit advance is needed.

This gives a max-branch capacity DP for arbitrary specified residue banks, with effective |E_v union (-E_v)| replaced by the size of its projection if the remaining ring depth is <R. For orientation-symmetric E_v, and a uniform bound q>=|E_v| across v<=n with 2q<2^R, a coarse induction gives <=2^(R-1)(2q)^floor(n/R) when n>=R, and <=2^n otherwise. This is a sub-full exponent for fixed q. The actual rare guard has a valuation-dependent exception density <=(v+1)*5.1e-12 at R=780; if the bad set is symmetrized, charge another factor two at worst. One can take a finite valuation cap and its largest projected degree in the DP. Unlike (1), a general residue bank may have far fewer compatible across-parity classes than the degree bound, so this DP is only an upper bound. It does not prove a population maximum has a group exceeding the capacity.

## Exact controls

The recurrence (1) was checked against complete clique searches of all finite rings for R=3..6,n=1..8: 32 graph controls. The adjacency test uses val(d) and the truncated unit congruence only; the search independently branches on a vertex and intersects the current candidate set with its neighbor set. Example R=3 values n=0..11: 1,2,4,4,4,8,12,12,16,28,36,40. R=48 evaluations follow the same integer recurrence. The cyclic law is exact; the finite-interval statements are upper bounds.

## Archive lenses

- [Pair-cell operation and A000568 projection](https://github.com/eliottcassidy2000/math/commit/bad4d306d323cbf736f5d79c653ed4a0bf009f03) keeps the actual named pair labels before projecting to a quotient. The tube graph uses normalized gap units, not merely gap valuation.
- [Hexagonal floor margin](https://github.com/eliottcassidy2000/math/commit/a80d125b1b59969d27d4d421452f1baab82128e6) distinguishes an exact pair denominator from a conjectured extremal object. Here the earlier tiny density does not imply the clique capacity; the cycle's actual common-neighbor geometry does.
- [Farey-rung and coupling search](https://github.com/eliottcassidy2000/math/commit/2ee50b619f25294b2978d223ada8dd777d3268a7) suggested pricing competing local recursion choices separately. Here the three-branch recurrence is proved by literal congruence compatibility, not extrapolated from initial values.

Next: compute a sharper clique/large biclique capacity for the entire target-aware guard and compare it with the marked population norm at its actual variational maximizer. The ordinary Collatz conjecture remains open.
