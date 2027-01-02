# Transfer 1086 — S110g: exact signed gap-band inertia, discrete Legendre spectrum

Read all 377 lines of the actual [tiling_fourier.py](https://github.com/eliottcassidy2000/math/blob/54f9ed0597b40be88a8393452c94eeee89c3fa9c/04-computation/tiling_fourier.py) and 251-line [output](https://github.com/eliottcassidy2000/math/blob/54f9ed0597b40be88a8393452c94eeee89c3fa9c/05-knowledge/results/tiling_fourier.out). The full unconditioned converse symmetry does kill odd Walsh degrees, and independent reversal of each even path block gives the factor 4^r. Neither operation alone is a color flip preserving a fixed directed spine: on a three-site forced spine 0->1->2, the free 0->2 sign x gives H=2-x, which has nonzero linear term. The archive's fixed-path and unrestricted cube must therefore be distinguished. Its speculative duality of gap and vertex structure has the following exact unrestricted-cube extension.

## Signed gap profile

Use n named vertices 0,...,n-1, independently orient each edge i<j with expected sign t_(j-i). The normalized Hamilton count H/E_uniform H has expected value a polynomial in the profile t. Its quadratic homogeneous term is 2/(n)_2 times Q_n(t), where
  Q_n(t)=sum_c (n-2c)_+ t_c² - 2 sum_(c<d) min(c,n-d) t_c t_d.
Indeed an even two-edge path contributes sign + if its two ascending-label edges are consecutive in one direction, and sign - if they have a shared head or shared tail. For equal gap c there are (n-2c)_+ wedges, all aligned. For c<d there are 2(n-c-d)_+ aligned wedges and 2(n-d) oppositely aligned wedges. Hence the signed difference and the unsigned total 2[(n-c-d)_+ + n-d] are both exact. The result is a degree-two Taylor response for independent gap biases, not the conditional slice with fixed spine.

Let m=floor(n/2), u_c=min(c,n-c), D=diag(n-c), and K_cd=min(u_c,u_d). Then Q=t^T(D-K)t, including the correct diagonal for both parities.

## The fold, factorization and exact inertia

Group c and n-c. For each r<n/2 put g_r=t_r+t_(n-r), z_r=t_r-(r/n)g_r. Directly,
  (n-r)t_r²+r t_(n-r)² = n z_r² + [r(n-r)/n]g_r².
The linear map (t_r,t_(n-r))->(g_r,z_r) has determinant of modulus 1. For even n the final singleton g_m=t_m has cost n/2 times g_m². Thus write h_r=r(n-r)/n for ordinary pairs, and h_m=n/2 for the even singleton. Since K depends only on the folded index, its exact quadratic form is sum_(r=1)^m (sum_(i>=r)g_i)². Tail totals y_r=sum_(i>=r)g_i, y_(m+1)=0, form another determinant-one triangular chart. We obtain
  Q=n sum z_r² + sum_(r=1)^m h_r(y_r-y_(r+1))² - sum_(r=1)^m y_r².

The remaining m-dimensional matrix is exactly the restriction of a weighted path Laplacian to its reflection-odd subspace, minus the identity. On the full path of sites r=1,...,n with conductances H_r=r(n-r)/n between r and r+1, impose Y_(n+1-r)=-Y_r. For odd n the center vanishes; for even n the middle edge contributes 4H_m y_m², and dividing the whole quadratic form and norm by 2 gives exactly h_m=2H_m=n/2. The other edges pair, giving the displayed tail form.

The full path Laplacian L has eigenvalues j(j+1)/n for j=0,...,n-1, and its j-th eigenvector has reflection parity (-1)^j. Elementary proof: act with nL on polynomials in r (their evaluations on n distinct sites form a basis through degree n-1):
  n L f(r)=(r-1)(n-r+1)(f(r)-f(r-1))+r(n-r)(f(r)-f(r+1)).
This sends r^j to j(j+1)r^j plus lower powers: cancellation of the would-be r^(j+1) terms, the coefficient difference 2r-(n+1), and the second-order binomial term yield 2j+j(j-1). Hence its matrix in the monomial basis is triangular with distinct diagonal entries. Reflection commutes with L; its action on the leading coefficient of degree j gives the stated parity. Thus the folded form has eigenvalues j(j+1)/n - 1 for ODD j<n.

**Exact signature:** the number of negative directions of Q is # {1<=j<n : j odd and j(j+1)<n}; nullity is 1 precisely when n=j(j+1) for odd j, otherwise 0; all remaining directions are positive. In particular the negative count is sqrt(n)/2+O(1). This is an inertia statement for the original bias coordinates (congruence, not equality of their eigenvalues). The literal paired antisymmetric differences all have positive coefficient n in the new chart.

**Exact determinant:** let p=n-1-m be the number of paired differences. The determinant-one coordinate changes give
  det(D-K) = n^(p-m) product_(j odd<n)(j(j+1)-n).
In odd order p=m so it is the integer product; in even order p=m-1 divide that product by n. The first nondegenerate-to-degenerate transition above n=3 is n=12, then 30,56,90,132,... . The first-degree term in a free chord after conditioning still cannot be inferred merely from the unrestricted signature.

## Replay
Enumerated every distinct pair of edges through n=30; 4,494 gap-bin signed and unsigned counts match. Independent exact BigInt tridiagonal determinant sign-chain replay at every n=3,...,500 gives the same inertia. The null orders in this range are 12,30,56,90,132,182,240,306,380,462. Example negative counts at 100,500,1000,5000,10000: 5,11,16,35,50. No numeric eigenvalue threshold was used.

```javascript
for(let n=3;n<=500;n++){
  let m=Math.floor(n/2),p0=1n,p1=0n,prevS=1,neg=0;
  let h=r=>BigInt(r===0?0:(n%2===0&&r===m?n*n/2:r*(n-r)));
  for(let r=1;r<=m;r++){
    let p=(h(r)+h(r-1)-BigInt(n))*p0-(r===1?0n:h(r-1)**2n*p1);
    let s=p<0n?-1:p>0n?1:0;
    if(s&&s!==prevS)neg++;
    if(s)prevS=s;
    p1=p0;p0=p;
  }
  let expected=0,z=false;
  for(let j=1;j<n;j+=2){
    if(j*(j+1)<n)expected++;
    else if(j*(j+1)===n)z=true;
  }
  if(neg!==expected||(p0===0n)!==z)throw Error(n);
}
```

The archive's gap bands are not independent Fourier modes: their signed coupling is Brownian-minimum covariance after folding, and then an odd-parity discrete Legendre operator. Related lenses: [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [reflection marks](https://github.com/eliottcassidy2000/math/commit/b978b5a9b02e24d376c9a46a426172c865ccb3ce), [finite read/degree-sensitive moments](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033). Littlewood's two-band Toeplitz certificate similarly shows that raw maximum frequency and actual spectral support are different. Next test: explicit higher-degree correction along the null Legendre profiles and whether their signs distinguish the two parity classes at the next order. Not an actual Chan–Pak count-realizing constructor or complete Hamilton extrema theorem.
