# Exact all-degree trace-tournament criterion and invariant trace basis

S69 [Paley7 field atlas](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session69_prime_ports_power_aliquot_20261026/README.md) identifies x->y iff Tr(y/x)=0 on F8*, and gives an explicit F32 hostile. Here the obstruction is completely classified for all binary extension degrees, and a repaired trace-budget carrier is explicit.

## 1. The single trace rule

For F=F_(2^m), define an arc between distinct nonzero x,y when Tr_F/F2(y/x)=0. This is a tournament exactly at m=1 (one vertex, vacuous) and m=3 (the seven-vertex Paley case).

Proof: put M=2^m-1. For m even, Tr(1)=0, so among ratios a in F* excluding 1 there are 2^(m-1)-2 trace-zero elements rather than the required (M-1)/2=2^(m-1)-1. Thus even m fails.

For m>=3, the exact tournament condition is

    Tr(a)+Tr(a^(-1)) = 1   for all a!=1 in F*.

Its left side is zero at 1 automatically. Over F, as functions on F*, represent polynomials uniquely with degree <M (by reducing exponents mod M; uniqueness follows because a polynomial of smaller degree cannot vanish at all M points). The desired indicator, 1 away from 1 and 0 at 1, is

    sum_(j=1)^(M-1) a^j.

Indeed the full geometric sum from j=0 to M-1 equals 0 at a!=1 and equals M=1 in F at a=1.

The left side in this basis has one coefficient at each exponent ±2^i mod M, i=0,...,m-1. For m>=3 the 2m exponents are all distinct: powers of 2 in the given range are distinct, and a positive/negative collision would imply 2^i+2^j=M (or 2^i= -2^j mod M), impossible because M has m ones in its binary expansion and a sum of two powers of two has at most two. Therefore equality of the two unique representatives requires 2m=M-1=2^m-2 and suffices when this holds. The only m>=3 solution is m=3. This proves the claim and supplies an all-degree value-space obstruction, not merely more inverse-pair counterexamples.

## 2. All Frobenius-invariant skew predicates

More generally let f:F* -> F2 be Frobenius-invariant, f(a²)=f(a), and require f(a)+f(a^-1)=1 for a!=1. (The value f(1) is unconstrained; no loop.) Such predicates exist exactly when m is odd.

Indeed the Frobenius orbits on F* excluding 1 must occur in distinct inverse pairs. When m is odd, an orbit could equal its inverse only if the order of doubling on some nontrivial a had an even divisor (a^(2^j)=a^-1), impossible because this order divides odd m. If m even then F* contains order-three elements and squaring interchanges the two inverses, so such an invariant skew predicate cannot exist.

For odd m put

    O_m=(1/m) sum_(d|m) phi(m/d)*(2^d-2).

This is the exact number of Frobenius orbits on F* minus {1}, by Burnside: Frobenius^i fixes 2^gcd(m,i)-2 of these nontrivial ratios. The number of invariant skew predicates off 1 is therefore 2^(O_m/2), choosing one value in every inverse orbit pair. If f(1) is also specified as part of the function, multiply by two for its free value.

### Canonical trace representation and sharp budget

For odd m, the same pairing is visible in the polynomial coefficient register indexed by residues j mod M. Any F2-valued Frobenius-invariant function on F* has a unique polynomial expansion of degree <M with coefficients in F2 constant on doubling orbits. To see this, use the unique expansion and the equality f(a²)=f(a): since doubling permutes residues, its coefficients are constant on the doubling orbits. Also f(a)^2=f(a) implies the coefficient at 2j equals the square of that at j. Combining shows each coefficient is in F2.

The skew equation imposes c_j+c_-j=1 for all nonzero exponent residues (and no condition on c_0). Thus exactly one orbit of each opposite exponent-orbit pair has coefficient one. For any nonzero exponent j, its orbit has length ell|m and

    Tr(a^j) = sum_(i=0)^(m-1) a^(2^i j)
            = sum_(i=0)^(ell-1) a^(2^i j),

because m/ell is odd. Hence every such function has a canonical representation, up to selecting exponent representatives, by a constant plus precisely O_m/2 distinct trace-monomial terms. No representation by fewer distinct nonconstant trace-monomial orbit terms works, because of the forced disjoint coefficient supports. The constant is the unconstrained loop-value bit, determined after specifying f(1).

Examples: m=3,5,7,9 give O_m/2 respectively 1,3,9,29, so the F8 single-trace construction is exceptional and the repaired F32 version needs three trace-orbit terms. This is a literal finite field construction of Frobenius-invariant circulant tournaments on 31,127,511,... vertices. It does not say that all resulting tournaments are Paley or that their automorphism groups are exactly the displayed semilinear subgroup. The count is of labelled predicates, not ordinary isomorphism classes.

The theorem unites the archive's nonlinear 1+3+3 Walsh field decomposition, S59 cyclic normal-basis orbit counts, and S62 skew-half clock criterion. It also explains the 3→5 jump in the trace budget without interpreting it as a universal Moore transition. No A000568 scalar formula or arbitrary-prime classification follows.
