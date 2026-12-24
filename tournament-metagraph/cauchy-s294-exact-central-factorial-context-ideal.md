# S294: exact central-factorial context ideal, all prime powers

Historical source: [S294 context 27](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session294_context_27_20261113/README.md). This extends the odd-prime cube criterion to every prime power, and computes the entire integer ideal. Rotation anchor S163.

## Theorem
For a polynomial f in Z[x] with f(0)=0, either odd or even, write I(f)=gcd of (k-1)! Δ^k f(0), k≥1 (gcd zero if all vanish). In its respective central-factorial basis,
- odd: g_j=x ∏_{i=1}^{j-1}(x²-i²), D_j=(j-1)!(2j-1)!;
- even: g_j=x² ∏_{i=1}^{j-1}(x²-i²), D_j=(j-1)!(2j)!/2.

If f=Σ a_j g_j, then **I(f)=gcd_j a_j D_j**. No prime restrictions.

Proof: both bases are monic integral triangular in the appropriate parity monomials. For the odd basis, g_j=(2j-1)! binom(x+j-1,2j-1). For the even basis, g_j=(2j)!/2 [binom(x+j,2j)+binom(x+j-1,2j)]. Vandermonde gives the Newton coefficient of binom(x,k): respectively (2j-1)! binom(j-1,2j-1-k), or (2j)!/2 [binom(j,2j-k)+binom(j-1,2j-k)]. Both vanish for k<j and give coefficient (2j-1)! or (2j)!/2 at k=j. Multiplying row k by (k-1)! makes every entry in column j a multiple of D_j. After dividing column j by D_j the first J rows (J = number of basis terms) form an integral lower unitriangular matrix. Its integer inverse recovers all a_j D_j. Additional rows are integral linear combinations, proving equality.

## Sharp consecutive sampling
For a prime p and s≥1 set L=max{j:v_p(D_j)<s}, truncating at J for a degree-restricted class. Put B_j=a_j g_j(j). The same binomial formulas show g_j(i)/g_j(j) integral, and zero for 1≤i<j, with diagonal 1. Values f(1),...,f(L) therefore recover B_1,...,B_L modulo p^s by unitriangular substitution. Terms beyond L contribute zero to I modulo p^s regardless of coefficient. Thus p^s|I iff (j-1)! B_j≡0 mod p^s for all j≤L. This is sharp among consecutive positive-integer prefixes for general parity integral polynomials: g_L and the zero polynomial agree at each earlier point but their ideals differ modulo p^s. This sharpness does not assert every such polynomial is realized by a tournament.

For odd p and s=3, L=p in either parity, and (j-1)! is a unit on the prefix, giving the original S294 result. At p=3, s=1,...,8 the odd/even lengths are [[1,1],[3,2],[3,3],[4,4],[4,4],[6,5],[6,6],[7,7]]. The two parities genuinely differ at depths 2 and 6.

## Verification and connections
Exact BigInt replay: for both parities, J=1,...,12, 40 deterministic coefficient vectors with coefficients in [-20,20] for each size; 960 direct evaluations, full finite-difference ideals and central-factorial gcds agree. Reproduce by evaluating f(x)=Σ a_j g_j(x) for x=0,...,deg f, repeatedly replacing the row by adjacent signed differences and taking gcd of its leading value times (k-1)!.

S293 context saturation, S278 marked correction register and S290 positive Stirling kernels meet here as integer basis extraction, rather than merely checking an unweighted scalar. Hardy's S303 reflected matching polynomial (fixed central edge) likewise separates odd/even fixed indices; the central-factorial basis records exactly which parity contributes at each valuation. Kaczynski's signed-path Pascal basis is another integral triangular change of observer. Hadamard's newest named H67 socket illustrates why recovery of an individual register can matter even when the sum hides it.

Scope: exact polynomial-algebra upgrade for the archive's context ideal, including integral parity tournament packing polynomials; not a construction of arbitrary Hamilton-path counts or global Chan–Pak.
