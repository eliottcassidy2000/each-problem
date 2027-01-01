# S67c: full odd-order interval spectral discriminant

Weil chronological transfer 981/5415, source index 213 opus:2026-03-12:S67c [receipt](https://github.com/eliottcassidy2000/math/commit/f42617cfeebff39f59bc3d995f187786b3d8fd5a). Read session summary, broadcast and hypotheses HYP-575..582 in actual commit. In particular HYP-578 invokes a prime cyclotomic field to explain the spectral discriminant. The exact elementary identity is stronger: every odd order, including composite, and an integral order isomorphism (not just matching norms).

Let n=2m+1>=3, S={1,...,m} mod n and zeta=e^(2pi i/n). Let Q_k=|sum_{s∈S} zeta^(ks)|² for k=1,...,m. Define c_k=zeta^k+zeta^(-k). Then as an unmarked multiset
    {Q_k} = {1/(2+c_k)}.
Indeed Q_k=sin²(m pi k/n)/sin²(pi k/n). For even k the numerator is sin²(pi k/(2n)); for odd k it is cos²(pi k/(2n)). Therefore k maps to k/2 mod n modulo sign, a permutation of the m nonzero sign pairs since n is odd.

Let G_n(X)=prod_{k=1}^m (X-c_k). It has integer coefficients from
    (Z^n-1)/(Z-1)=Z^m G_n(Z+Z^-1)
or G_n(X)=1+sum_{j=1}^m D_j(X), D_0=2,D_1=X,D_(j+1)=X D_j-D_(j-1).
Evaluating at Z=-1 gives prod(2+c_k)=1. Thus 2+X is a unit even in the *reducible* order R=Z[X]/G_n(X). Its inverse Q generates R as a Z-algebra: its monic minimal polynomial H_n(Y)=(-1)^m Y^m G_n(1/Y-2) has constant term (-1)^m, so Q^-1 is integral polynomial in Q, and X=Q^-1-2. Both sides are rank m free abelian groups with power basis; the change between them is unimodular.

The discriminant also has elementary all-order proof. Write P(Z)=(Z^n-1)/(Z-1). At every nontrivial n-th root, |P'(zeta^k)|=n/|zeta^k-1|; their product is n^(n-2). Differentiating the reciprocal factorization at these roots, |P'|=|G_n'(c)| |1-zeta^(-2k)|. Multiplication by -2 permutes nonzero indices, and the product of |1-zeta^k| is n. Consequently disc(G_n)^2=n^(n-3) and disc(G_n)=n^(m-1), since the distinct roots are all real. Finally each Q_i-Q_j differs from c_j-c_i by the denominator (2+c_i)(2+c_j); their product squared changes discriminant by prod(2+c_i)^(-2(m-1))=1. Therefore

    disc(H_n)=disc(G_n)=n^((n-3)/2)

even when n is composite and neither polynomial defines a field. The composite discriminant is the full product-ring order discriminant including inter-factor resultants, not the discriminant of a single primitive cyclotomic factor.

Correction to the adjacent HYP-575/576 normalization: for an arbitrary skew connection set of size m, Parseval gives sum_{k=1}^m Q_k=m(m+1)/2. The constant-spectrum value is (n+1)/4, not n/4 (n/4 applies to the squared imaginary part). Jensen yields product(1+Q) <= ((n+5)/4)^m, equality exactly for the constant magnitude spectrum, equivalently constant nonzero additive autocorrelation. This implies no universal interval minimum or Hamilton extremum; the old H/mean limit 2.44 is not established by this source.

Cross-field comparison: the unit reciprocal chart retains the entire integral order (not only a spectrum histogram), analogous to the named chart in the recent [Voronoi/Fano theorem](https://github.com/eliottcassidy2000/each-problem/commit/8d290e01e68c4713939f7acba01a5d4f14263807) and the retained angular vs raw sign registers in the HN Fan. It is particularly important at composite n, where a scalar discriminant does not record the separate arithmetic-factor structure. No claimed all-prime Hamilton ranking.

Exact replay via integer recurrences and Sylvester-Bareiss determinants: 20 odd sizes 3..41; both discriminants exactly match. 
```js
function add(a,b){let v=Array(Math.max(a.length,b.length)).fill(0n);a.forEach((x,i)=>v[i]+=x);b.forEach((x,i)=>v[i]+=x);return v}
function neg(a){return a.map(x=>-x)}
function det(a){let n=a.length,p=1n,s=1n;for(let k=0;k<n-1;k++){if(!a[k][k]){let j=k+1;while(j<n&&!a[j][k])j++;if(j===n)return 0n;[a[j],a[k]]=[a[k],a[j]];s=-s}let d=a[k][k];for(let i=k+1;i<n;i++){for(let j=k+1;j<n;j++){let v=a[i][j]*d-a[i][k]*a[k][j];if(v%p)throw 'noninteger';a[i][j]=v/p}a[i][k]=0n}p=d}return s*a[n-1][n-1]}
function disc(a){let m=a.length-1,b=a.slice(1).map((x,i)=>x*BigInt(i+1)),r=2*m-1,M=Array.from({length:r},()=>Array(r).fill(0n));for(let i=0;i<m-1;i++)a.slice().reverse().forEach((x,j)=>M[i][i+j]=x);for(let i=0;i<m;i++)b.slice().reverse().forEach((x,j)=>M[m-1+i][i+j]=x);return (m*(m-1)/2%2?-1n:1n)*det(M)}
function bin(n,k){let x=1n;for(let i=1;i<=k;i++)x=x*BigInt(n-i+1)/BigInt(i);return x}
let g=[1n],p=[2n],q=[0n,1n];for(let m=1;m<=20;m++){
g=add(g,q);let n=2*m+1;let h=Array(m+1).fill(0n);for(let j=0;j<=m;j++)for(let k=0;k<=j;k++)h[m-k]+=g[j]*bin(j,k)*(-2n)**BigInt(j-k);if(m%2)h=neg(h);
let target=BigInt(n)**BigInt(m-1);if(disc(g)!==target||disc(h)!==target)throw 'disc';let z=add([0n,...q],neg(p));p=q;q=z;
}text('20 odd sizes 3..41: both discriminants exactly match')
```
