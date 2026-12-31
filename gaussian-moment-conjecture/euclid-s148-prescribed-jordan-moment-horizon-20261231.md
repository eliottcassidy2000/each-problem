# S148 — exact Gaussian quadratic moment horizon for prescribed Jordan carriers

Read [mac-mini S148 / THM-1720](https://github.com/eliottcassidy2000/math/commit/b64a61b876f8142fdd1f422f2efa3d78442fa713), including its six-pattern output and exact moment-ideal script. The per-pattern Rabinowitsch tests are not universal degree bounds; the further [Erdős simple-spectrum Catalan theorem](https://github.com/eliottcassidy2000/each-problem/commit/068ecabed9bdd9a988589c9b78f306bccba8233b) is an actual finite quadratic bound. Here the repeated-eigenvalue and nonsemisimple strata have their own sharp bound and exact projective count, with no need to assume a generic spectrum.

## Theorem
For a complex symmetric quadratic P = a + X^T M X/2 + b^T X in independent standard real Gaussians, prescribe q>=1 distinct nonzero eigenvalues (vary their values), algebraic multiplicities m_i>=1 and full Jordan partitions of largest part s_i>=1. A zero-eigenvalue primary block is allowed, with largest part s_0 (0 if absent). Put S=sum_i s_i, T=S+s_0.

The exact maximum number of consecutive vanishing positive moments of a **nonnull** P on this stratum is T+q. Thus the sharp first-witness horizon is T+q+1, not 2 dim X+1 in general. There are exactly

    (T+2)(T+3)...(T+q) = (T+q)!/(T+1)!

distinct labeled nonzero projective eigenvalue banks attaining it (empty product 1). Each has a unique required mean and scalar marked resolvent. At least one physical marked vector realizes each bank for the prescribed Jordan partitions. This counts labeled spectral banks, not all marked-vector orthogonal orbits. For q=0 the first-witness cap is s_0+1, sharp (and all-moment null examples exist).

## 1. Rational upper bound with literal pole orders
Formal Gaussian completion of squares gives F=E exp(tP),

    L=log F=a t - (1/2) sum_i m_i log(1-lambda_i t) + t² H(t)/2,
    H=b^T(I-tM)^(-1)b=N/D,
    D=prod_i(1-lambda_i t)^s_i, deg N<=T-1.

The polynomial part of H is of degree <=s_0-1, and absent if s_0=0. The derivative R=L' has poles of order <=s_i+1 and grows at infinity at most O(t^s_0). Thus J R is a polynomial of degree <=T+q, where J=D prod_i(1-lambda_i t). Its zero order is at least h if the first h moments vanish. It cannot vanish identically when any nonzero eigenvalue exists: the logarithmic term has residue -m_i/2 at t=1/lambda_i, and a derivative of a rational function has zero residue at every finite pole. This proves the upper bound and, at extremality, the exact identity

    R=K t^(T+q)/J, K!=0.

All top pole orders are attained; if s_0>0 the polynomial part of H has degree exactly s_0-1. For q=0, L is a polynomial of degree <=s_0+1, and a reversal-Gram Jordan block with b on its last basis vector attains that degree alone.

## 2. Projective existence with weighted spectral multiplicities
Treat eigenvalue variables as initially unconstrained (possibly zero or repeated). Set a=-sum_i m_i lambda_i/2 and define
    U(t)=sum_(k>=2) (sum_i m_i lambda_i^k)/k * t^k.
Then L=(U+t² N/D)/2. Choose N to be minus the coefficients of degrees 2 through T+1 of D U, shifted by t². It has degree <=T-1. The remaining conditions are precisely

    [t^j] D U=0, j=T+2,...,T+q.

There are q-1 homogeneous equations of respective degrees T+2,...,T+q in q variables. Over the algebraic closure of Q a nonzero common solution exists by the homogeneous height theorem. At each solution N is forced. It need not be assumed that these formal solutions correspond to the physical pole bank.

Let r=deg D, and u be the number of DISTINCT nonzero values of the trial eigenvalues. At a coinciding nonzero value the sum of its s_i is its denominator multiplicity, and the sum of m_i is its strictly positive logarithmic multiplicity. Now J=D rad(D) (normalized constant 1) has degree r+u. At infinity L' grows at most O(t^(T-r)); the leading numerator degree is <=T+u. Since L'=O(t^(T+q)), any loss u<q would force L'=0 identically, contradicting the nonzero logarithmic residue at some nonzero eigenvalue. At least one exists since the original trial vector is nonzero. Therefore every nonzero projective solution retains all q distinct nonzero eigenvalues with precisely the prescribed denominator. This also proves each of the q-1 defining equations is an actual hypersurface: specializing lambda=(1,0,...,0), its coefficient for j>s_1+1 is nonzero (see the integral identity below).

## 3. Physical realization of all poles
Realize the desired Jordan blocks over C using J_s e_i=e_(i-1), with reversal Gram G (G_ij=1 when i+j=s+1). J_s is self-adjoint for G. As G is nondegenerate symmetric, choose C with C^T C=G; C J_s C^-1 is complex symmetric. On a longest block of each nonzero eigenvalue the resolvent is a linear combination of the functions t^j/(1-lambda t)^(j+1), j=0,...,s-1; these form a basis for its proper partial fraction space by their distinct maximal pole orders. The polynomial zero-eigenvalue part similarly uses 1,t,...,t^(s0-1).

The marked coefficients are w_j=b^T G J_s^j b in reversal-Gram coordinates. In decreasing j, w_(s-1)=b_s² and w_(s-1-k)=2 b_s b_(s-k)+a polynomial in already chosen coordinates, for k=1,...,s-1. The highest coefficient is nonzero by the extremal derivative identity, so choose a square root and solve the triangular equations. Set the marked vector to zero on all other blocks. All coefficients can be algebraic, and transforming by C supplies a genuine complex symmetric Gaussian quadratic. This realizes exactly the formal H and its moment horizon for every prescribed partition.

## 4. Exact projective count
At a physical bank, differentiate the interpolation constraints. A tangent variation delta(lambda) determines delta(a),delta(N). The induced delta L is rational, regular at 0, zero to order >=T+q+1 there. Its denominator can be J (varying a pole of order s_i adds at most one and varying the logarithm gives a simple pole); at infinity growth <=s_0+1. Hence
    delta L=K' t^(T+q+1)/J.
Scaling all lambda by a common scalar scales P and produces delta L=t L'=K t^(T+q+1)/J. Subtract the appropriate scaling variation. The residual delta L is identically zero. The top pole at each nonzero mark is of order s_i+1, with nonzero coefficient times delta(lambda_i), since H has its full order s_i. Thus every residual delta(lambda_i)=0. The affine tangent is exactly the scaling line. Projective intersection points are simple and isolated; Bézout gives the asserted product of degrees.

For s0=0, one can also divide this count by the product of factorials of multiplicities of identical prescribed Jordan types. There is no nontrivial scaling-permutation stabilizer: the coefficient of 1/t in the infinity expansion of R=K t^(S+q)/J is minus sum m_i/2, by the sum of finite residues. It forces the weighted reciprocal sum sum_i(s_i+1)/lambda_i to be nonzero. Any scalar preserving the typed bank must preserve this nonzero sum, so is 1. For s0>0 we assert only the labeled count; a scaling stabilizer needs a separate check.

When all s_i=m_i=1 and s0=0, T=q=n and quotient by n! gives the peer's Catalan count. A single nonzero eigenvalue with any multiplicity has horizon s1+s0+2 and precisely one labeled projective spectrum. The horizon uses the largest Jordan length, not total multiplicity.

For the hypersurface nonzero claim in Section 2, lambda=(1,0,...,0) gives D=(1-t)^s1 and U=m1(-log(1-t)-t). At j>=s1+2, [t^j]DU=m1 sum_(a=0)^s1 (-1)^a binom(s1,a)/(j-a)=m1 integral_0^1 x^(j-s1-1)(x-1)^s1 dx !=0. This also verifies the one-pole case directly.

## Independent finite controls (576)
For q=2 set lambda2=1 and lambda1=x. Independently construct the sole homogeneous equation of degree j=T+2 by expanding D U; check that its dehomogenization has both endpoints nonzero, is nonzero at x=1, has no repeated complex root, and has no common root with [t^(j+1)]DU (which is the next potential first-witness coefficient). We used BigInt, clearing denominators by j!, and Euclidean gcd over the prime 1000000007 with leading degrees preserved. A modular gcd of 1 guarantees the rational gcd is 1. All 576 choices s1,s2=1..4, m_i=s_i..s_i+2, s0=0..3 pass. Example s1=2,s2=1,m1=2,m2=1,s0=1; j=6, ascending coefficients of 6![t^6]DU are [-24,72,-60,0,0,-48,24]. The next polynomial 7![t^7]DU has ascending coefficients [-120,336,-252,0,0,0,-168,96]. No root is repeated or lost at either spectral collision. The proof does not depend on these checks.

Replay formula: initialize integer arrays Q[0..j]; for every a=0..s1,b=0..s2, k=j-a-b>=2 set w=(-1)^(a+b) binom(s1,a) binom(s2,b) j!/k; add m1*w to Q[a+k] and m2*w to Q[a]. Check leading coefficient Q[j] mod p !=0, next equation's leading coefficient mod p !=0, then gcd(Q,Q')=gcd(Q,Q_next)=1 mod p. Check Q[0],Q[j],Q(1) nonzero in Z. 

Archive links: [THM-1685 exact saturated toral varieties](https://github.com/eliottcassidy2000/math/commit/07b863a01c823203144431aa808cb985f095e90d), [THM-1700 bottom-up cross-shell](https://github.com/eliottcassidy2000/math/commit/9d63951c9456c8b72c357bc5eac55cdb0e38791c), [THM-1730 charge-radius lock](https://github.com/eliottcassidy2000/math/commit/3bee7223b9a5b229f8588b155848f10b03ee791a). Here a prescribed multiplicity profile gives a quantitative pole-order compiler; it does not establish the analogous unknown bound for arbitrary Gaussian polynomial ideals. No new general Gaussian Moments Conjecture or cubic rational-solubility result follows.
