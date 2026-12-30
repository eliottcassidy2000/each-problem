# S81: finite-order Cayley tournaments, the determinant seam and odd-order classification

Source: [Klein S81](https://github.com/eliottcassidy2000/math/commit/6ca7e9471dcdc1373620fd8c68ef0ab81ebcb539), HYP-3814. Transfer 466, logical 2748.

Let S=A-A^t be the integer skew tournament matrix and U=(I-S)(I+S)^(-1). The Cayley map is an equivariant bijection on the *marked matrices*, not on their unmarked spectra. U is orthogonal and has no -1 eigenvalue; converse acts by U->U^t. Every skew spectrum is already conjugation invariant; palindromicity of the spectrum is therefore not an SC test. SC does equal permutation-conjugacy of U and U^t.

## 1. Sharp determinant and finite-order gate

Every even principal submatrix of S is invertible integrally modulo 2: it reduces to J-I, whose square is I in even dimension. Its integer skew determinant is a positive **odd square** (Pfaffian squared), hence at least 1. Odd principal minors vanish. Therefore
    D=det(I+S)=sum_even I Pf(S_I)^2 >= 2^(n-1).
Also D is a multiple of 2^(n-1) directly: I+S has all its entries odd, and subtracting its first row from each later row exposes the factor.

If U has finite order, its rational characteristic polynomial is a product of integral cyclotomic polynomials, so det(I+U) is a positive integer. Since I+U=2(I+S)^(-1),
    det(I+U) = 2^n / D.
Consequently D must be either 2^(n-1) or 2^n. This sharply excludes every larger determinant without any root-of-unity numerical test.

For *odd* n, +1 is always an eigenvalue, indeed SIMPLE: deleting any one row and column gives an invertible even minor, so rank S=n-1. The primitive kernel vector consists of odd coordinates, since its Pfaffian cofactor vector has all entries odd. The finite-order characteristic polynomial contains Phi_1 and det(I+U) is then divisible by 2. Hence odd n finite-order forces D=2^(n-1).

## 2. The minimum determinant is exactly the integral signed-cycle class

Equality D=2^(n-1) implies EVERY even principal Pfaffian equals ±1, especially size four. Diagonal-switch S by vertex signs so vertex 0 has every arc outgoing. Such switching preserves squared principal Pfaffians. Any cyclic triple among the remaining vertices produces a Pfaffian of absolute value 3 on those three vertices plus vertex 0: with vertex 0 first, the signed formula is s_jk-s_ik+s_ij. Thus no cyclic triple remains, the induced tournament is transitive, and the full switched tournament is transitive.

Conversely a transitive tournament has a concrete integral Cayley matrix. Let V be a signed n-cycle with V^n=(-1)^(n-1)I, moving each basis vector to the next and closing the cycle with the required sign. Since (-V)^n=-I,
    (I-V)(I+V)^(-1) = sum_{k=1}^{n-1} (-V)^k.
Every off-diagonal entry is ±1, and conjugating by alternating vertex signs yields the transitive skew board (up to its converse). So switching a transitive board produces an integral signed-cycle U, of finite order.

Conversely if U is integral orthogonal it is a signed permutation. It must consist of a single cycle: multiple cycles give a block diagonal inverse Cayley S with prohibited zero off-diagonal entries. Its cycle sign is (-1)^(n-1), because -1 is excluded. Hence det(I+U)=2 and D=2^(n-1).

**Theorem, all n>=2.** The following are equivalent: (i) U integral, (ii) D=2^(n-1), (iii) tournament switching-equivalent to transitive. There are exactly 2^(n-1)(n-1)! such labelled tournaments, counting signed n-cycles with specified product sign. For odd n these are ALSO equivalent to U finite-order. The Cayley order is n for odd n and 2n for even n on this class. This completely classifies odd finite-order Cayley tournaments, without conflating the vertex roots-of-unity loop with the Cayley spectrum.

For even n, finite-order nonintegral examples can only be on D=2^n. Moreover cofactors of I+S are multiples of 2^(n-2), so U=2(I+S)^(-1)-I is half-integral there. Each row of a half-integer orthogonal matrix has either a unique ±1 entry or exactly four ±1/2 entries. This is a concrete residual support gate, not a complete classification at even orders. The n=4 skew conference matrix (S²=-3I) has U=(-I-S)/2, both eigenpairs primitive third roots; hence finite order does NOT imply integral for even n.

## 3. Exact finite census and even-order counterexamples

Normalize one vertex to a source by diagonal switching. This chooses one unique representative per orbit of the 2^(n-1) effective switching signs, so no boards are lost. For n=2,...,7 enumerate all orientations of the remaining n-1 vertices. The characteristic polynomial of U is computed over Q from that of S:
    Q_U(z) = det((z-1)I+(z+1)S)/D.
Check exact division into cyclotomic polynomials Phi_j for j<=2n²; this finite bound is sufficient since phi(j)²/j=prod_{p^a||j} p^(a-2)(p-1)²>=1/2 for all j. Orthogonality gives diagonalizability, so this polynomial condition is equivalent to finite order.

| n | source-normalized boards | integral finite | nonintegral finite | nonintegral order |
|---|---:|---:|---:|---|
|2|1|1|0| |
|3|2|2|0| |
|4|8|6|2|3|
|5|64|24|0| |
|6|1024|120|0| |
|7|32768|720|0| |

At n=8 the 272 merged converse classes of the normalized seven-site remainder suffice (every tournament has a Hamilton path; see [S77 transfer](https://github.com/eliottcassidy2000/each-problem/commit/5b7b7287fd1963e90cd903d95332fe2ea20f4c7a)). Converse of the remainder is implemented by global converse and switching the source vertex, so it preserves Cayley characteristic polynomial. There are exactly six qualifying merged remainder classes: one transitive, four nonintegral with characteristic polynomial Phi_30, and one nonintegral with Phi_12². These supply **orders 30 and 12 at order eight**, so a tempting even finite-order conjecture that only the tetrahedral exception exists is false.

Representative remainder masks (spine i->i+1; free arcs lexicographic, 1 means forward): 627,639,4095,27135 for order 30; 2207 for order 12. The former have S characteristic polynomial x⁸+28x⁶+134x⁴+92x²+1; the latter x⁸+28x⁶+198x⁴+28x²+1. Every one has D=256. Four order-30 remainder classes have trivial automorphism groups and are non-SC, giving 10,080 normalized labels apiece. The order-12 remainder class has automorphism order 3, non-SC, giving 3,360. Thus labelled n=8 finite Cayley count is 2^7(5040+40320+3360)=6,236,160, including 5,160,960 of order30, 430,080 of order12, and 645,120 integral order16. These counts are not asserted beyond n=8.

The exact algorithm used: obtain c_k of det(xI-S) by Faddeev–LeVerrier (integer arithmetic); D=sum even c_k; form numerator sum_k (-1)^k c_k(z-1)^(n-k)(z+1)^k; verify coefficient divisibility by D; divide repeatedly by cyclotomic polynomials formed recursively from z^j-1. This is reproducible without an eigensolver.

## 4. Circle distinction and scope

For Paley-p, cos(theta)=(1-p)/(1+p). At p=3 this IS -1/2, giving finite order3 (integral signed cycle); for p>=7 it cannot be the rational cosine of a root of unity, since twice that cosine would be a rational algebraic integer outside {-2,-1,0,1,2}. In all tournaments the unmarked Cayley spectrum is a rational Möbius transform of the skew spectrum and contains **no additional spectral information**. In particular the Eisenstein runner cloud cannot literally be a Cayley spectrum for n>=4: for n even its n-1 points are odd in number yet lack +1; for n odd its AP-plus-pin set fails conjugate symmetry (2n's negative is not on the list). It is a distinct marked geometric construction.

Archive mechanisms: [two root-system registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa), [support-six coimage](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54346-L54355), and [real/integral score-return circle](https://github.com/eliottcassidy2000/math/blob/cb648f61698f5e6b1bd303088244598ca12c708f/07-reflections/why-pi.md). Cauchy's [two-/three-cycle capacity plateau](https://github.com/eliottcassidy2000/each-problem/commit/8154f5f426f8abd5a4fd2df9f03c107d7472b9a9) likewise distinguishes a deterministic finite carrier from its scalar moments. The next question is the complete even-order half-integral cyclotomic classification, especially orders congruent to 2 modulo 4. No inference about general LRC, Chan–Pak, or Fermat primes follows.
