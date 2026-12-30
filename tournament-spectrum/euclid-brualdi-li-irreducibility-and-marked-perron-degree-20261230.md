# The half-plane trace budget gives all-order Brualdi–Li irreducibility and marked Perron degrees

Archive transfer 694, [S128c119](https://github.com/eliottcassidy2000/math/commit/c42528531c5ec98c6487753488597bfec688e489), specifically historical HYP-8385 and HYP-8390. The former was checked at 4 and 6; the latter is a cyclotomic degree question. The Perron maximization itself was proved by [Drury (2011/2012)](https://www.math.mcgill.ca/drury/research/brualdili/) and is NOT a new result. The following proof resolves the archive's characteristic-polynomial question for every even order >=4, and gives a marked eigenvalue degree law for arbitrary deletions of regular tournaments. No priority claim as to publication history.

## 1. Trace quantization lemma

Let T be the ordinary adjacency of an n-vertex tournament. Since T+T^t=J-I, every eigenvalue lambda, with a unit eigenvector u, satisfies 2 Re(lambda)+1=|1^t u|²>=0. Write rho for its Perron root and delta=(n-1)/2-rho. Since tr T=0, the sum of the non-Perron heights Re(lambda)+1/2, counted algebraically, equals delta. Suppose delta<1/2. Let f be any monic irreducible factor of the characteristic polynomial other than the one containing rho. The heights of its roots sum to tr(f)+deg(f)/2, a nonnegative half-integer (tr is sum of roots, integral by Gauss's lemma). It is at most delta<1/2, hence zero. All its roots lie on Re(lambda)=-1/2. Conversely a factor with a root on that line cannot also contain rho: if alpha is a boundary root, then its complex conjugate is -1-alpha, so its rational irreducible polynomial is invariant up to leading sign under x -> -1-x. Its roots all lie in the half-plane, so symmetry puts ALL of them on the boundary. Therefore exactly ONE irreducible factor contains the off-boundary roots (with no boundary ones).

For the applications here rho is simple by strong connectivity. In general the strict delta bound also excludes multiplicity of rho as soon as rho+1/2>=1/2. Consequently, for a strongly connected T with delta<1/2, the Perron minimal polynomial is exactly
p_T(x) / gcd(p_T(x), (-1)^n p_T(-1-x)).
The gcd is monic and contains precisely the boundary roots with their multiplicities: reflection preserves multiplicities there, and every off-boundary root is sent outside the allowed half-plane. In particular **if every eigenvalue is strictly right of -1/2, p_T is irreducible**. This is an arithmetic consequence of the half-plane and trace, not a numerical factorization.

## 2. Every deletion of a regular tournament

Let R be a regular tournament of odd order N=2m+1>=5 with ordinary adjacency A. It is normal: A=(J-I+S)/2 with S skew and S1=0, so J commutes with S. Its spectrum consists of m with normalized eigenvector 1/sqrt(N), and all remaining roots on Re=-1/2. Remove vertex v, giving the even tournament T of order n=2m. It has outdegrees m or m-1, both occurring, and is strongly connected: if a proper initial strong component U dominates the remainder V, its average outdegree is (n-1+|V|)/2, which exceeds m unless |V|=1; that last vertex then has degree zero, contradicting m-1>0. Thus rho>m-1 by a positive left Perron vector applied to T1, while rho<(n-1)/2 by the half-plane identity on a positive right eigenvector. Indeed equality in Cauchy-Schwarz would force regularity. Hence delta<1/2.

Let lambda run over distinct eigenvalues of A, let m_lambda be multiplicity, and let w_lambda=(E_lambda)_{vv}=||E_lambda e_v||²>=0 for the orthogonal spectral projection. In the cofactor formula
\[
p_T(x)=p_A(x)\sum_\lambda\frac{w_\lambda}{x-\lambda}
\]
retain only the s_v distinct eigenvalues with w_lambda>0. The Perron eigenvalue is always retained, w_m=1/N. At each retained lambda the cofactor multiplicity is m_lambda-1, since the pole in the sum is simple with nonzero residue. At each omitted lambda the cofactor contains its full multiplicity; it cannot acquire an extra zero there, because on the vertical boundary the real part of the resolvent sum is strictly negative (only the Perron term has nonzero real part). The same real-part argument excludes zeros of the sum anywhere else on that line. Thus boundary factors of p_T have total degree N-s_v; the remaining polynomial has degree s_v-1. By §1 it is the irreducible Perron factor.

**Marked degree law:** [Q(rho(T)):Q]=s_v-1, the number of distinct non-Perron eigenspaces visible at the deleted vertex. If the parent is vertex-transitive, every spectral projection has constant diagonal equal to its positive rank/N, so s_v is exactly the number of distinct parent eigenvalues. In particular any regular vertex-transitive parent with simple spectrum has an irreducible deletion characteristic polynomial. A doubly regular parent has 3 distinct eigenvalues, hence every deletion has a quadratic Perron root, not a full-degree one. This also explains why merely knowing the number of distinct eigenvalues is insufficient without the marked visibility condition in a nontransitive parent.

## 3. Brualdi–Li and tangent divisor factors

Take the interval carousel R_N: arc i->j iff j-i mod N is one of 1,...,m. The usual circulant Fourier sum gives skew eigenvalues i tan(k pi/N) as an unordered set, k=0,...,N-1. They are distinct. (For Fourier row j, the sum equals i[cos(pi j/N)-(-1)^j]/sin(pi j/N); the even and odd j cases interleave the tangent values.) Its ordinary adjacency has eigenvalue m on the constant vector and (-1+i tan(k pi/N))/2 for all nonzero k. Thus its deletion characteristic polynomial is irreducible by §2. Removing vertex 0 gives arc differences precisely the standard Brualdi–Li pattern (see Drury's displayed order-10 example). Consequently, for every even n=2m>=4, the extremal Brualdi–Li Perron value has algebraic degree n, as predicted by HYP-8385. At n=2 the matrix is nilpotent and the statement must exclude it. No general factorization claim about other near-regular tournaments is made beyond §1.

For odd d>1, put z=exp(2 pi i/d) and x=i tan(pi/d)=(z-1)/(z+1). Since z=(1+x)/(1-x), Q(x)=Q(z) exactly, not an index-two subfield. Hence the primitive tangent factors are irreducible of degree phi(d), a direct proof of HYP-8390. The monic factor is
\[
\Psi_d(x)=(1-x)^{\varphi(d)}\Phi_d((1+x)/(1-x)),
\]
since phi(d) is even and Phi_d(-1)=1 for odd d>1. Product over all d|N,d>1, multiplied by x, gives the odd part of (1+x)^N, equivalently the skew characteristic polynomial. This is classical cyclotomic arithmetic; the new archive resolution uses it together with the *loss of half-plane height* at the even deletion.

For vertex-transitive R_N the deletion polynomial also equals p_A'(x)/N from the sum of principal cofactors. Explicitly
p_A(x)=(x-m)[(x+1)^N+x^N]/(2x+1).
Differentiation recovers the known Brualdi–Li coefficients without enumeration. The derivative has no boundary roots either by the logarithmic derivative or §2; its polynomial irreducibility is the trace budget, not simple spectrum alone.

Sources: [Drury's solution and characteristic-polynomial formula](https://www.math.mcgill.ca/drury/research/brualdili/); [Hemasinha et al. 2003](https://www.sciencedirect.com/science/article/pii/S0024379502002653); [Chen 2013 asymptotic deficiency](https://onlinelibrary.wiley.com/doi/10.1155/2013/985654). The archive's two numerical deficiencies are of order 1/n, as that literature documents. This result resolves two explicitly posed archive hypotheses; it is not a Hamilton extremum or general Galois-group classification.
