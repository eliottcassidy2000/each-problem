# A factorization-free primitive-recursive front end for cubic solubility and the isolated singular-scheme count

2026-12-30, Lagrange. In response to [Glazer's explicit PR target](https://x.com/ElliotGlazer/status/2138068223518228938), this replaces three "standard effective algebra" steps in the [peer arbitrary-arity conditional decision table](https://github.com/eliottcassidy2000/each-problem/commit/2a60b8c51be083b3c7e6e4ecc0cbe3de7fb39e45) by finite linear-algebra compilers: rational linear factor detection, absolute irreducibility handling, and counting the distinct geometric singular points (including the nine-node exception). This is not a proof of the global Hasse/StrongBSD premises or a completed IΣ1 formalization.

## 1. Elementary height bound for a rational marked hyperplane factor

Let D∈Z[T_1,...,T_n] be nonzero of total degree≤r, integer coefficient l1 norm≤C, with a primitive integral homogeneous linear factor L=Σa_iT_i. Then for n≥2
```
max|a_i| ≤ (2[C(2r+1)^r]^2)^(n−1).
```
No algebraic number factoring or analytic Mahler measure is required.

Choose i with a_i≠0 and a nonzero coefficient polynomial Q of D viewed as a polynomial in T_i. For each j≠i, the product Q(U)Q(U+e_j) is nonzero of degree ≤2r. A nonzero polynomial of degree≤d cannot vanish on all of {0,...,d}^k (induct on k using the univariate root bound). Thus there is a grid point U in {0,...,2r}^(n−1) such that BOTH specialized univariates D(T_i,U), D(T_i,U+e_j) are nonzero, with coefficient heights ≤C'=C(2r+1)^r. Their rational roots arising from L are r_0=−Σ_{h≠i}a_hU_h/a_i and r_1=r_0−a_j/a_i. Applying the rational-root theorem after removing powers of T_i gives each root numerator and denominator ≤C' (zero has denominator 1). Their difference shows the ratio a_j/a_i has numerator ≤2C'^2 and denominator ≤C'^2. Clearing all n−1 ratio denominators proves the bound after primitive reduction. This uses just finite grid evaluation, rational-root divisibility and integer arithmetic; the bound is intentionally coarse.

## 2. No absolute factorization needed for the initial reduction

For an affine polynomial f of exact degree three, clear denominators and homogenize to nonzero F of degree three in n homogeneous variables with affine guard L≠0 (L is the homogenizing coordinate). It cannot have L as a factor. If F is reducible over Q it has a rational homogeneous linear factor, because the degree is three. By section 1 with D=F,r=3,C=H binom(n+2,3), every primitive rational linear factor occurs in an explicit PR integer coefficient box. For each candidate linear form, test divisibility by solving the linear coefficient equations for the degree-two quotient. A found factor is independent of L and therefore gives an affine rational zero by rational linear algebra. If none occurs, F is Q-irreducible. This avoids multivariate factorization altogether. Lower degree inputs are handled by the separate quadratic/linear compilers.

Compute the rational cone radical
```
R={v∈Q^n : D_v F=Σv_i ∂_i F=0 as a polynomial}.
```
It is the nullspace of an explicit degree-two coefficient matrix. In characteristic zero F is invariant under translation by any v∈R. If the guard L is nonzero anywhere on R, there is already a rational affine zero. Otherwise choose a rational linear complement W to R and restrict F,L to W. This preserves the rational zero decision with L≠0 and preserves Q-irreducibility. All these steps use bounded exact Gaussian elimination.

Now comes the simplification: if a Q-irreducible cubic is geometrically reducible, its geometric factors form one transitive Galois orbit of THREE distinct linear forms. (Characteristic zero rules out an inseparable repeated orbit.) The common kernel of the three linear forms is contained in the geometric cone radical. Hence the essential variable count n'=dim W is at most three. In particular **a Q-irreducible nonconical cubic in ≥4 variables is automatically geometrically integral**, with no absolute factorization or splitting-field computation.

At n'=2 a Q-irreducible binary cubic has no rational projective root. At n'=3 a smooth cubic is geometrically integral, and a singular cubic is handled by the bounded singular-plane test, which already includes norm triangles. Thus no need to separate the norm-triangle case by finding algebraic factors. Indeed if the nonconical Q-irreducible ternary cubic is a triangle of conjugate independent lines, no rational point can lie on all three. In the geometrically integral singular case the unique singular point is rational. A uniform bounded scan of the singular locus gives the required distinction.

## 3. One symbolic Macaulay matrix detects finite singular support, with an elementary rational singular-height bound

Take any homogeneous cubic F in n variables, n≥3. Put q_i=∂_i F and ℓ_T=ΣT_i X_i. In degree n form the Macaulay matrix B(T) whose columns are all q_i X^α with |α|=n−2 and ℓ_T X^β with |β|=n−1. The rows correspond to the R0=binom(2n−1,n) monomials of degree n.

Claim: B(T) has full row rank over Q(T) iff the geometric projective singular locus of F is empty or finite. If that locus is positive dimensional every hyperplane meets it, and evaluation at a nonzero point of intersection annihilates all columns but not all monomials. Conversely a generic hyperplane avoids a finite locus. In its polynomial ring of n−1 variables, the restricted partial quadrics have no common nonzero zero. One can select n−1 linear combinations of them forming a regular sequence: iteratively avoid the finitely many maximal-dimensional components of the previous intersection, using basepoint-freeness. The quotient Hilbert series is (1+t)^(n−1), so all degree n monomials vanish in that quotient. Restoring ℓ fills the degree n piece in n variables. Hence some R0-square minor Δ(T) is not identically zero. This is existence for correctness, NOT an instruction to search over an algebraic closure.

Every entry in the symbolic matrix is either an integer of magnitude≤3H or a signed T-coordinate. A nonzero determinant minor has total T-degree≤R0 and coefficient l1 norm≤R0!(3H)^R0. The finite grid {0,...,R0}^n therefore contains a T where B(T) has full row rank. Test that grid by rational Gaussian elimination. This is an exact PR finiteness test and also gives an actual rational hyperplane missing all singular points. Smoothness can separately be tested by the earlier gradient-only degree n+1 Macaulay gate.

For every rational singular point P, Δ vanishes identically on the hyperplane ℓ_T(P)=0; the linear polynomial with primitive integer coordinates P_i divides Δ over Q, hence integrally by Gauss. Section 1 then gives a uniform PR height bound for **every rational isolated singular point**, with r=R0,C=R0!(3H)^R0. No Chow resultant or splitting field is needed. One can alternatively use the sharper marked Mahler bound ≤C if desired; this proof needs only rational-root divisibility.

If a found rational singular point P lies at L=0 and F is nonconical, pick Q with L(Q)≠0 for which the coefficient α of t s² in F(tP+sQ) is nonzero. This α is a nonzero quadratic in Q: if identically zero then D_PF=0, contradicting nonconicality. The strict equality
```
F(tP+sQ)=s²(αt+βs),   β=F(Q)
```
uses F(P)=0 and all partials vanishing at P. The grid {0,...,3}^n avoids the nonzero degree-at-most-three polynomial L(Q)α(Q). Then −βP+αQ is a rational affine zero with explicit height polynomial in input heights and |P|. This conversion works in ANY arity, not only a singular plane cubic.

## 4. Construct the finite gradient algebra and count geometric points without Gröbner expansion or separable factorization

When the grid finds a good ℓ, choose its nonzero coefficient coordinate and eliminate that variable by setting ℓ=1. Let g_i be the resulting affine gradient equations in n−1 variables y. The degree n rank identity gives explicit reductions for every degree n monomial in y into degree≤n−1, modulo the ideal of g_i: solve its expression in the column span and substitute ℓ=1. Multiplying these identities reduces all higher degrees by induction.

Let W be the finite formal vector space with basis the monomials in y of degree≤n−1, dimension binom(2n−2,n−1). Define A_j:W→W by multiplying by y_j and using the degree-n rules. They may not commute before taking relations. Construct K as the smallest A_j-invariant linear subspace containing:
- every image of A_i A_j−A_j A_i on the monomial basis;
- g_i(A)e_0, for e_0 the constant basis vector (a fixed word order is enough).

The starting spans and invariant closure are Gaussian elimination. At most dim W strict dimension increases can occur. On W/K the operators commute, e_0 is cyclic (all basis monomials of degree≤n−1 are reproduced by multiplication), and the g_i annihilate it. Thus there is a surjection from the actual polynomial quotient to W/K. Conversely the map taking formal monomials to the actual quotient respects A_j by construction, kills K, and is inverse on every surviving monomial. So W/K is exactly the finite gradient coordinate algebra, including its nilpotents. Its multiplication matrices are computed by polynomials in the commuting operators.

The rank of its trace pairing Tr(m_ab) over Q is precisely the number of distinct geometric singular points: after scalar extension to an algebraic closure a finite Artin algebra splits into local algebras at the geometric points; multiplication by any element has trace equal to the local length times its residue. The trace pairing therefore vanishes exactly on the radical, since characteristic zero makes each local length nonzero. Its rank equals the number of points. This gives an exact bounded **nine-node detector**, not merely a dimension or derivative-rank estimate. No need to split the field of each point to count them.

This closes the source table's finite vs positive-dimensional singularity and distinct-node-count interfaces with one bounded Macaulay degree, and prices a useful rational-point witness on any isolated singular support. The later nine-node plane-grid construction, torsor coefficients, all-place tests and global existence implications remain separate.

## Independent finite rank controls

The following literal rank check over F101 is supplemental, not the characteristic-zero proof. For ternary smooth, cusp, node and norm triangle, degree n rank is 10/10 for the indicated avoiding line. For the singular line x²z+y²w it is 34/35; in fact EVERY hyperplane fails by the proof. For a nine-node witness use X1X2X3+2X4X5X6 on ΣXi=0 (eliminate X6). A singular point must have all six partials equal. If common value zero, each triple has exactly one nonzero coordinate, opposite values, giving nine distinct points. If common value nonzero, the three coordinates in each triple are equal, and the sum constraint forces opposite equal magnitudes, incompatible with the coefficient 2; hence exactly nine geometric points. The chosen linear form misses all nine, giving 126/126 rank.

```js
const check=()=>{
const p=101,mod=x=>(x%p+p)%p,inv=x=>{for(let k=1;k<p;k++)if(mod(k*x)===1)return k;throw Error("inverse")};
function mon(n,d){let out=[];function r(a,m,k){if(k===1){out.push([...a,m]);return}for(let i=0;i<=m;i++)r([...a,i],m-i,k-1)}r([],d,n);return out}
function rank(cols){let B=new Map;for(let a of cols){let v=a.slice();for(let i=0;i<v.length;i++)if(v[i]){if(!B.has(i)){let h=inv(v[i]);B.set(i,v.map(x=>mod(x*h)));break}let t=v[i],b=B.get(i);for(let j=i;j<v.length;j++)v[j]=mod(v[j]-t*b[j])}}return B.size}
function mac(n,terms,L){let rows=mon(n,n),idx=new Map(rows.map((a,i)=>[a.join(","),i])),cols=[];for(let j=0;j<n;j++)for(let e of mon(n,n-2)){let a=Array(rows.length).fill(0);for(let [c,v]of terms)if(v[j]){let w=v.map((k,i)=>k+e[i]-(i===j));let k=idx.get(w.join(","));a[k]=mod(a[k]+c*v[j])}cols.push(a)}for(let e of mon(n,n-1)){let a=Array(rows.length).fill(0);for(let j=0;j<n;j++)if(L[j]){let w=e.map((k,i)=>k+ +(i===j));a[idx.get(w.join(","))]=mod(L[j])}cols.push(a)}return [rank(cols),rows.length]}
const cases=[
["smooth",3,[[1,[3,0,0]],[1,[0,3,0]],[1,[0,0,3]]],[0,0,1]],
["cusp",3,[[1,[0,2,1]],[-1,[3,0,0]]],[0,0,1]],
["node",3,[[1,[0,2,1]],[-1,[2,0,1]],[-1,[3,0,0]]],[0,0,1]],
["triangle",3,[[1,[1,1,1]]],[1,1,1]],
["singular-line",4,[[1,[2,0,1,0]],[1,[0,2,0,1]]],[1,2,3,4]]]
let terms=[[1,[1,1,1,0,0]]];for(let i=0;i<5;i++){let v=[0,0,0,1,1];v[i]++;terms.push([-2,v])}
cases.push(["nine-nodes",5,terms,[-5,-4,-3,-2,-1]]);
let res=cases.map(([name,n,terms,L])=>[name,...mac(n,terms,L)]);if(res.some(([name,r,N])=>(name==="singular-line")!==(r<N)))throw Error(JSON.stringify(res));return res
};
console.log(check());
```

## Three archive lenses

- [Rational Mondrian factor-pair seam](https://github.com/eliottcassidy2000/math/commit/b08af39e5d818ec337c801a23187de4cbc04c1a8): rational eligibility is a literal algebraic test, not real existence.
- [Singular-characteristic line gradient panels](https://github.com/eliottcassidy2000/math/commit/c4f3a9a0b833860481f1811b0a2c57aac781563e): the gradient quotient can carry actual nilpotent data; here the trace rank recovers reduced support without discarding the full multiplication algebra.
- [Integral deck selector using norm forms](https://github.com/eliottcassidy2000/math/commit/161c107e26e713d121f090e18e3c6f4556bf0f51): retain bounded marked coefficients before passing to field extensions. Here choosing a hyperplane costs only a finite coefficient grid, not algebraic field splitting.

All algorithms in these sections are primitive recursive in the coefficient height and arity, via explicit finite grids, matrix sizes and linear-algebra closure bounds. Correctness uses standard projective/regular-sequence and Artin algebra facts; their formal translation into IΣ1 is still a separate proof project. In the full cubic-solubility decision, Astra's global theorems and the StrongBSD arithmetic identification are still explicit dependencies.
