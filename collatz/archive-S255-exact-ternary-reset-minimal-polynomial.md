# S255: complete ternary minimal polynomial, exact reset at one even clock, and the numerator boundary

Hadamard chronological pass186. [S255 finite-infinite proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session255_modular_collatz_20261111/finite_infinite/PROOF.md), F5–F5c gives the determinant, including arbitrary finite driver matrices, but leaves eigenvalue multiplicity versus Jordan form and accepted-path numerators open. We close the unweighted/positive scalar-weight pure ternary case and the exact reset for commuting drivers. This concerns the full independent finite-word bus, not the parity stream of a given ordinary positive integer.

## 1. The missing inter-grade cancellation

Let q=3^a, sigma=±1, E=P_0, O=P_1 on functions of r mod q, pullbacks of r→r/2 and r→(3r+sigma)/2. A=E+uO. Let V_j be spanned by Fourier characters of conductor 3^j; V_0 constants, L_j=2*3^(j−1) for j≥1. In V_j choose f_(j,n)=chi_(2^(−n)/3^j), n=0..L_j−1. E takes f_(j,n) to f_(j,n+1), while O sends f_(j,n) to phase exp(2πi sigma*2^(−n−1)/3^j) times f_(j−1,n+1) for j≥2. For lambda with lambda^L_j=1, vector v_(j,lambda)=Σ_n lambda^(−n) f_(j,n) is an E-eigenvector.

**Key new identity:** for j≥2 and lambda^L_(j−1)=1, O v_(j,lambda)=0. Group the sum into triples n, n+L_(j−1), n+2L_(j−1). The destination f_(j−1,n+1) is identical, and the lambda coefficients equal. The inverse-two powers in the phases differ by the three distinct multiples of 3^(j−1), since ord_(3^j)(2)=3 L_(j−1). The phase sum is exactly 1+omega+omega²=0 times a common unit. This holds for either sigma. Thus every eigenvalue repeated from a lower ternary precision has a genuine eigenvector wholly in the new Fourier grade, not a generalized vector.

For a new eigenvalue lambda at grade j not in the preceding grade spectrum, one can correct its eigenvector by a lower-grade vector: solve (lambda I−A_lower)w=u O v. Over Q(u) with cyclotomic coefficients, this is invertible because the lower eigenvalues are roots from L_(j−1) and 1+u. The argument also applies j=1, where lower space is constants. For real u>0 no root of unity equals 1+u. By induction these corrected and uncorrected eigenvectors, together with the constant eigenvector, form a basis, since projection to each grade gives its Fourier eigenbasis.

## 2. Minimal polynomial and exact one-clock reset

Put L=L_a, s=1+u. The minimal polynomial at real u>0 is exactly

    (X−s)(X^L−1).

All roots occur by S255 determinant, and the preceding basis proves that no repeated factors are needed, even though the characteristic determinant has many repeated roots. The annihilating polynomial identity holds over Q(u), hence coefficientwise in u and over every specialization. In particular at complex resonances Jordan blocks have size at most two (not a claim that every resonance realizes size two).

Define Π=(A^L−I)/(s^L−1). For u>0 this is the rank-one spectral projection onto constants. Therefore every row of A^L−I is the SAME vector w, and its weight sum is s^L−1. Every entry is a nonnegative integer polynomial in u after subtracting the all-even identity contribution. The equal-row identity is coefficientwise as well, because it holds over the generic rational field. Thus:

**Exact fixed-odd-count reset.** For any prescribed count b=1,..,L of odd letters in a uniformly enumerated length-L word, the distribution of its final residue modulo3^a is exactly independent of its starting residue. It holds even when b<a, so a single word may still retain a ternary precision register. Only the all-even word remembers the start, via identity. The same holds at any positive multiple of L.

This is an actual finite-word equality, not an asymptotic equidistribution result. It gives the projected numerator which the determinant alone did not see. At a=1,u=1,sigma=+1, w=(0,1,2); at a=2, w=(0,8,16,0,11,4,0,2,22), with sums3 and63.

Let P=A/s be the transition matrix for independent letters with odd probability u/s. Then π=w/(s^L−1) is the stationary row distribution; its support is the units, since any odd letter maps into a unit mod3 and even steps preserve that property, while the even permutation is transitive on the full unit layer. The exact stochastic identity is

    P^L = s^(−L) I + (1−s^(−L)) 1π.

For every k≥0 the unscaled residual A^k−s^k Π is PERIODIC with period L, including k=0. Consequently P^k−Π is s^(−k) times this periodic residual, with no polynomial-in-k factor in the mixing rate. At positive multiples k of L, total variation distance from π starting at r is exactly s^(−k)(1−π(r)). Starting from any nonunit gives exactly s^(−k) there. At arbitrary k, mass on nonunits from a nonunit start remains s^(−k), giving that lower bound. Fixed q has finite periodic upper multiplier.

## 3. Numerator and finite-driver consequences

Every scalar accepted-path generating series for the unrestricted weighted register, with arbitrary row/column selectors, has denominator dividing

    (1−sz)(1−z^L),

not the product of all redundant conductor factors in the characteristic determinant. Explicitly use alpha Π beta/(1−sz) plus Σ_(j=0..L−1) z^j alpha(A^j−s^j Π)beta/(1−z^L). A selector annihilating the constant projection cancels the first pole; the remaining poles are precisely its nonzero Fourier-eigenmode readouts. This separates the accepted numerator from the periodic trace.

For arbitrary commuting driver matrices D0,D1 over a commutative ring, the length-L expansion groups words by odd count b: each word contributes the *same* driver product D0^(L−b)D1^b within that group. The coefficientwise fixed-count reset therefore survives this driver: M^L−I_q⊗D0^L has equal arithmetic-register rows as blocks. The same initial driver register then sees the same final arithmetic law independent of initial r after excluding the even-only contribution. No division by D0 is needed.

For a general noncommuting or rejecting driver, this is false. A driver can accept exactly a specific length-L word with one odd letter, whose affine slope 3*2^(−L) is nonzero mod3^a for a≥2. It preserves ternary distinctions despite equal unrestricted periodic spectrum factors. This is the exact place where the named parity tape still matters.

## 4. Finite controls and first denominator cancellation

Direct exact integer row propagation at a=1..5, u=1,2,3, both signs; compare every row after subtracting its identity entry against row0. 396,396 entry comparisons plus row-mass checks, all passed. The polynomial proof gives equality of the odd-count-specific coefficients as well. At a up to7 and u=1,2,3 we also computed one reset row and its gcd. For u=1,2 the gcd is u throughout this finite range. At u=3 it is 3 through a=4 and 489=3*163 at a=5,6,7, demonstrating that a naive assertion of primitive reset numerator for all weights would be false. No all-depth denominator-gcd law inferred. The latter is a new concrete number-theoretic target: characterize which primes of (1+u)^L−1 cancel in the stationary projection.

## 5. Fresh historical and peer links

- [March 21 S17](https://github.com/eliottcassidy2000/math/commit/e547aabea0be972f59929548f3ad3092837e025c): representation-theory channels separate bulk and contracting complex residual; here the root-of-unity residual is explicitly periodic after removing stochastic decay.
- [June 28 S76](https://github.com/eliottcassidy2000/math/commit/99fc1155de7bbba117952c198eabd4353fe20847): cyclotomic sign/phase split, both sides of an inclusion-exclusion budget. The three-root cancellation here is a literal finite character identity, not a transfer of that packet's open LRC assertion.
- [July 18 S128c63](https://github.com/eliottcassidy2000/math/commit/1c4c6bbe0f9ebb3b9daede6ee929a7a3efd515b5): the first r where a measure horn fails needed a retained finite horn; here the exact periodic multiplier supersedes coarse coupling tail only after retaining the relevant phase.
- [Euclid S5991](https://github.com/eliottcassidy2000/each-problem/commit/31060928db8cb5b4e1ae0216286b310767e9e952) dyadic cyclotomic Smith defect counts and signed convolution. Here repeated ternary roots in the characteristic determinant are *not* repeated powers in the minimal polynomial, because named triples annul inter-grade couplings. The 163 stationary denominator cancellation at a5,u3 also recalls the historical Ramanujan numerology without implying a theorem relating them.

No claim that compact reset applies to prescribed ordinary integer trajectories, deterministic descent, or finite-bank integrality checks.
