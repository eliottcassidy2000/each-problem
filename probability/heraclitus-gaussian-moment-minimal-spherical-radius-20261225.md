# Exact minimal spherical radius for matching Gaussian moments

25 Dec 2026. Source-reading receipt: anthropics/crypto-notes pinned [map.md L661–740](https://github.com/anthropics/crypto-notes/blob/a9d52cd52f439085d5bcb306a8c318cd258878e9/notes/000001-threshold-ml-dsa/map.md#L661-L740), mathematical summaries B9–B46 and chart start. B9 uses a one-dimensional orthogonal-polynomial moment threshold. We extract only this pure probability/geometry idea, unrelated to any operational cryptographic mechanism. The theorem below is independent of the source's protocol models and is not a security or attack claim. It extends the earlier archive's spheroid, spherical-design and tensor-moment questions into an exact dimension-dependent support cutoff.

For a probability law μ in R^d, require its mixed moments of total degree ≤2j to equal those of a standard Gaussian N(0,I_d). Among all such laws, let R(d,j) be the smallest possible radius of a centred ball containing the support. Define α=d/2 and the gamma probability law dγ_α(s)=s^(α−1)e^(−s)ds/Γ(α), s≥0. Let λ_m(α) denote the largest zero of the monic degree-m orthogonal polynomial for γ_α (generalized Laguerre, parameter α−1).

**Theorem.**
    R(d,2m−1)^2 = 2λ_m(α),
    R(d,2m)^2   = 2λ_m(α+1).
In the first case the unique extremal *radial* law is m-point Gaussian quadrature for γ_α; in the second it is the (m+1)-point quadrature with prescribed node zero and m positive roots of the γ_(α+1) polynomial. A uniform independent sphere direction gives an attaining multivariate law. We claim uniqueness only of the radial distribution, not of angular arrangements.

## 1. Reduce to a scalar moment problem without losing geometry

If μ matches the mixed moments, S=||X||²/2 has the first j moments of γ_α, because S^l is a polynomial of total degree 2l. Conversely any nonnegative scalar S with those moments, multiplied by uniform independent direction U on the unit sphere via X=√(2S)U, matches the original constraints: odd total-degree moments vanish; a degree-2l monomial factors into (2S)^l times the same angular moment as the Gaussian, by rotational decomposition of its density. Ball radius R means S≤R²/2. Thus radial support threshold and full mixed-moment threshold coincide exactly, even for a non-rotational original law.

## 2. Odd radial degree: compressed multiplication and Gauss quadrature

Suppose matching through degree j=2m−1 and support S≤B. For every polynomial p of degree≤m−1,
    ∫ s p² dγ_α ≤ B ∫ p² dγ_α.
All terms use moments of degree≤2m−1. The largest Rayleigh quotient of multiplication by s compressed to polynomials through degree m−1 is λ_m(α). To see this, orthonormalizing the monomials gives a symmetric tridiagonal Jacobi matrix with positive off-diagonal entries (the multiplication three-term recurrence); its characteristic recurrence is the monic orthogonal polynomial recurrence. Thus B≥λ_m(α).

For completeness, use the m simple positive roots λ_i (the eigenvalues of that Jacobi matrix; positivity follows from ∫s p²>0). Interpolation at them defines a quadrature exact through degree m−1. Every polynomial f of degree≤2m−1 divides by the monic orthogonal polynomial with quotient of degree≤m−1 and remainder degree<m; the quotient term integrates to zero and vanishes at the nodes. Thus the quadrature is exact through degree2m−1. Its weights are positive by evaluating squared cardinal polynomials (degree2m−2). This proves attainability.

At equality, take a maximizing eigenpolynomial p. ∫(B−s)p² dμ=0, hence μ is supported on the zeros of (B−s)p(s). The eigen-equation means (s−B)p is orthogonal to every polynomial in the compression. It is nonzero of degree m (otherwise it would be orthogonal to itself), hence proportional to the degree-m orthogonal polynomial. Thus the support is contained in exactly its roots. Moments through degree m−1 determine the quadrature weights uniquely by Vandermonde inversion.

## 3. Even radial degree: the zero-radius shell is forced

For j=2m, use the weighted inequality
    ∫ s² p² dγ_α ≤ B ∫ s p² dγ_α,  deg p≤m−1.
The measure s dγ_α is α times γ_(α+1). The same argument gives B≥λ_m(α+1). Let λ_i be the m Gaussian nodes for the positive measure s dγ_α with weights w_i (total α). Place weights w_i/λ_i at λ_i, with leftover weight at0. The resulting signed quadrature integrates constants by definition and all f(s)=f(0)+s g(s) with deg f≤2m by the previous exactness of the weighted Gaussian quadrature. The leftover weight is positive: integrating the nonzero nonnegative polynomial Π_i (s−λ_i)^2/Π_i λ_i² gives exactly the weight at0. Thus the quadrature is a probability law. At equality the maximizing p now forces support on {0}∪zeros((s−B)p); the same Jacobi argument and Vandermonde uniqueness give exactly these nodes and weights.

The threshold alternates between two spectral ladders, rather than a simple repeated radial shell rule. In dimension one it recovers the parity split of Gaussian-Hermite quadrature. For d arbitrary, matching through total degrees 2,4,6,8 requires respectively
    R²=d,
    R²=d+2,
    R²=d+2+sqrt(2d+4),
    R²=d+4+sqrt(2d+8).
At degree4 the radial law has atom 0 of weight 2/(d+2), and an outer sphere of weight d/(d+2). Hence even allowing arbitrary angular or spherical-design choices cannot reduce the maximal required radius. This is a different notion from minimizing the number of design sites on one prescribed sphere.

## Exact orthogonality controls

Use Y=2S whose integer moments for any positive integer d are M_l=Π_{i=0}^{l−1}(d+2i). Its monic orthogonal polynomial of degree m has coefficient at Y^k equal to (−1)^(m−k) binom(m,k)Π_{i=k}^{m−1}(d+2i). Orthogonality follows by factoring M_m from the dot product of coefficients with M_(k+l), leaving the mth finite difference of a polynomial of degree l<m. This is an exact finite-difference / Pascal triangle transfer, not just a root analogy.

```js
function C(n,k){let x=1n;for(let i=1;i<=k;i++)x=x*BigInt(n-i+1)/BigInt(i);return x}
let cnt=0;
for(let d=1;d<=42;d++)for(let shift of [0,2]){let D=d+shift;
let M=[1n];for(let l=0;l<24;l++)M.push(M.at(-1)*BigInt(D+2*l));
for(let m=1;m<=12;m++){let P=[];for(let k=0;k<=m;k++){let x=C(m,k);for(let i=k;i<m;i++)x*=BigInt(D+2*i);P.push((m-k)%2?-x:x)}
for(let l=0;l<m;l++){if(P.reduce((a,x,k)=>a+x*M[k+l],0n)!==0n)throw Error("moment");cnt++}
}}
if(cnt!==6552)throw Error("count");
```

Three historical mechanisms: [simplicial face counts](https://github.com/eliottcassidy2000/math/commit/011ddbff5f470213469a5727a759eb7c7680b391), [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), and [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The pure result concerns Gaussian moments and radial geometry. Source cursor next map.md L741.