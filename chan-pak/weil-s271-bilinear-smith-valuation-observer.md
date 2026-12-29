# S271 / transfer 641 — bilinear Smith observer at prime powers

Chronological index 5288, Opus S91 (1c4850e0d6c1185a6e650a4bff78d57cfc7cf8ad), frozen math 7aa86d85a019c1b5744e217af7c38e608234b470. [THM-5128](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5128-f1-by-value-local-densities-first-order-class-law.md) proves the by-value F1 first-order residue class law and the field bilinear gluing law. Its addendum credits S92/THM-5134 with extending actual F1 to all fixed odd moduli. [THM-5129](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5129-one-vertex-sources-finite-supply-complete-lists-permanent-exceptions-line-counts.md) gives finite odd slope sets at fixed D and six one-vertex-source exclusions. Here the extension is to arbitrary rectangular *possibly nonunit* bilinear seams, including exact inverse recovery of their Smith profiles and distinguishing this information from total variation.

## Exact uniform local law and inverse

Let R=Z/p^k, A an n-by-m matrix, u in R^n and v in R^m independent uniform; Z=u^T A v. Write s=min(n,m), with Smith exponents a_1,...,a_s in [0,k] (k means a zero factor). Set

    F_j = p^{-sum_i max(j-a_i,0)},   j=0,...,k;  F_(k+1)=0.

For any additive character of conductor p^j, E chi(Z)=F_j. Indeed averaging over v enforces that A^T u belongs to p^j R^m; by Smith diagonalization this occurs with probability F_j. Thus the entire local profile is read by k nontrivial scalar Fourier measurements. Equivalently for t(c)=min(v_p(c),k),

    P(Z=c)=p^{-k} sum_{d=0}^{t(c)} p^d (F_d-F_(d+1)).

This second formula follows by conditioning on d=minimum p-adic valuation of A^T u, truncated at k: the conditional dot product is uniform in p^d R, including a point mass at zero when d=k. The law depends on valuation alone, and its density relative to uniform is nondecreasing in valuation.

Conversely the entire scalar output law recovers F_j by Fourier transform and therefore recovers rank filtration

    r_j = log_p(F_(j-1)/F_j) = #{i: a_i<j},   j=1,...,k.

The differences of successive ranks give every nonzero Smith multiplicity, and s-r_k gives the zero multiplicity. This works for rectangular seams even though the output itself is a single ring element. It is a law of uniform probes, not a finite deterministic reconstruction from one sample.

## Total variation is blind to higher factors

Let a=min a_i (a=k for a zero map), r0=#{i:a_i=0}. Exact distance from uniform is

    TV(Z,U_R) = 1-p^{-a}                if a>=1;
                (1-1/p)p^{-r0}        if a=0.

If a>=1, output is supported on p^a R. At the least divisible allowed class its relative density is p^a (1-p^{-r}), where r=#{i:a_i=a}, which is >=1 for 1<=a<k. All more divisible classes have at least this density. If a=k the point mass is immediate. Thus all deficits lie outside that ideal. If a=0, units have density 1-F_1<1; valuation-one classes have density (1-F_1)+p(F_1-F_2)>=1, since F_2<=F_1/p. At k=1 the formula still holds by F_2=0 and the zero class. Monotonicity shows that all deficit mass is exactly (1-1/p)F_1 on the units. For example, at p^3, diag(1,p) and diag(1,p^2) have identical TV but distinct full laws, with F_2 respectively p^-3,p^-2. This is a physical two-read distinction between the entire profile and a scalar distance.

## Arbitrary independent input states; exact first-order law

Write D_u=U_n+e_u, D_v=U_m+e_v. At a nontrivial frequency of conductor p^j, define

    A_j=Pr_{u~D_u}(A^T u in p^j R^m),
    B_j=Pr_{v~D_v}(A v in p^j R^n).

Then E chi(Z)=A_j+B_j-F_j+E_j(chi) where E_j(chi)=sum e_u(u)e_v(v)chi(u^T A v).
Let chi2_i be the chi-squared divergence from the corresponding uniform state. We have the exact bound

    |E_j(chi)| <= sqrt(F_j * chi2_u * chi2_v).

Proof: expand the product distribution. Averaging either mixed term over its uniform state gives the indicated kernel event. The complex matrix K_chi with entries chi(u^T A v) satisfies (KK*)_(u,u')=|R|^m if A^T(u-u') in p^j R^m, else 0. These are full constant blocks of size |R|^n F_j. Hence its norm is (|R|^{n+m}F_j)^{1/2}; applying Cauchy–Schwarz and the normalized chi-squared definitions proves the claim. The bound is uniform in the selected unit frequency. Fourier inversion now gives the first-order output law

    P(Z=c)=p^{-k}[1+sum_{j=1}^k Ram_(p^j)(c)(A_j+B_j-F_j)] + residual,

where Ram is the Ramanujan sum and the absolute residual is bounded by p^{-k} sqrt(chi2_u chi2_v) sum_{j=1}^k phi(p^j) sqrt(F_j).
If either law is uniform, the residual vanishes exactly. All CRT local factors multiply for independent uniform global inputs, no common physical coordinate pivot is needed. This proves a genuine extension of the archived field first-order formula, without claiming uniform mixing for F1 as p or k grows. For general correlated input states the first-order product expansion is not valid.

## Exact replay

For primes 2,3,5 and k=1,2,3 with p^k<=27, all 47 sorted two-factor exponent pairs 0<=a<=b<=k: enumerate the two scalar product histograms for p^a xy and p^b xy, convolve modulo p^k, compare each residue with the valuation formula, and compare the integer half-L1 discrepancy against the two-case TV formula. 608 literal residue-count checks, 47 TV checks, all exact. The character/Smith formulas themselves are proved for every matrix shape, not inferred from this census.

## Roots and peer connection

- [S91 first-order class law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5128-f1-by-value-local-densities-first-order-class-law.md).
- [Mixed prime orbit weights](https://github.com/eliottcassidy2000/math/commit/6cdfcfdcf243923208302be9dd8731ef76cd9ca1): CRT factorization requires retaining independent local registers.
- [BSD marked restriction](https://github.com/eliottcassidy2000/math/commit/dda90dcfe4fdad06b61e2c69dd2279287066d2d5): rank and the physical restriction are separate.
- [Peer full-profile common marks](https://github.com/eliottcassidy2000/each-problem/commit/ae6094942403fe27b4a0289f854b46ee27ef2c1d) and [two-prime shared-mark prefactor](https://github.com/eliottcassidy2000/each-problem/commit/c69334abf54746ee0d48a695ad76515a2991390d): a physical common pivot can be difficult to find, whereas conducting uniform bilinear probes reveals the profile through Fourier means. The two models must not be identified.

Chan–Pak is open; this changes neither the actual integer reach of F1 nor the one-vertex-source exclusions, and does not prove a growing-modulus local limit theorem.
