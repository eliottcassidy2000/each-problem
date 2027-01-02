# GLn finite Artin character weights: exact prime-power Fourier Smith precision

Pinned constantterm/gln 9924a353b78b2920c20fdf585ae0e302d6206451. Personally read consecutive Challenge.lean L36561–37160 after the [modular deck pass](https://github.com/eliottcassidy2000/each-problem/commit/dca33e672cab87694f3fc33c40758d5550ccd1eb).

- [36561–36640](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L36561-L36640): DeRham criterion, ArtinType (open kernel, extended-by-zero trace, Contains), ArtinSystem irreducibility/completeness/stabilizer, coset-weighted sum, split and homology family.
- [36641–36740](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L36641-L36740): field of an open subgroup, cyclotomic multiplier, almost-all Frobenius, weighted Hecke eigenvalue, form ranks, eigenform central/abelian/integral clauses, matching and twists, form towers and their isomorphism. Explicit sorry in NumberField(fieldOf) L36666.
- [36741–36856](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L36741-L36856): extension-to-law, Weil layers, actual Galois action and quotient, eigenform/automorphy/determination/tower/curve theorem-shaped propositions, full curves and multiplier, tower existence.
- [36857–36997](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L36857-L36997): marked asymmetry using normalized trace difference, nonzero weights, normalization theorem, exact matching/tower/curve, example, asymmetric curve/tower existence.
- [36998–37160](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L36998-L37160): pro-p geometric group criterion, Weil/automorphic layers, curve uniqueness, Tate-module/Produces and eigenforms-are-curves, asymmetric variants, every-prime statements (including separate closed and punctured), start coverPullback (continue at 37161). No Lean kernel replay; these are declarations and one explicit placeholder, not independently established global arithmetic.

## 1. Artin-weight marker and representative issue

The literal sum L36624–36627 uses a chosen representative h.out of each coset and arbitrary a_i on G. For a finite extension E→G with kernel K, D_i the preimage of a stabilizer of an irreducible K-character χ_i, suppose χ_i extends to a representation of D_i and choose one i per conjugation orbit. On restriction of the weighted sum to K, the terms are exactly the distinct conjugate characters χ_i(h^-1 x h), each weighted by a_i(proj(h)). They are linearly independent in characteristic zero by character orthogonality. Thus the full restriction retrieves precisely the marked coset coefficients. This is an actual finite character argument, not a claim that the source's arithmetic weights meet the hypotheses. Independently of selecting h.out, representative invariance of this expression for arbitrary e holds iff each used a_i is constant on the right B_i-cosets gB_i (B_i=proj D_i). Conjugation by d∈D_i leaves its extended character unchanged; at e=1, varying only one representative sees positive dim precisely times its weight difference. A fixed choice of h.out is a definition even without this extra invariance, so this is not a syntactic error in the source; actual Hecke weights need their own check.

## 2. Exact local precision theorem for an abelian kernel

Let K=product_i C_(p^a_i), every a_i≥1, let A≥max_i a_i, and take O=Z_p[ζ_(p^A)] with uniformizer π=ζ−1, e=φ(p^A), residue field F_p. Consider arbitrary integral weights c_χ∈O and their complete marked character read f(x)=Σ_χ c_χχ(x). The matrix is a tensor product of cyclic Fourier matrices. For a single C_q with q=p^a and normalization π_a=ζ_q−1 its EXACT ordered Smith exponents are

    s_{p,a}(j) = Σ_{d=1}^j p^{v_p(d)}
               = j+(p−1)Σ_{b=1}^{a−1}p^{b−1} floor(j/p^b), 0≤j<q.

Proof: use Newton polynomials P_j(X)=∏_{l<j}(X−ζ_q^l). The monomial-to-Newton coefficient basis is unimodular. Its evaluations at ζ_q^m vanish for m<j. For m≥j, v_{π_a}(P_j(ζ_q^m)) is the sum of p^{v_p(d)} over the j consecutive integers m−j+1,…,m. Every such interval contains at least floor(j/p^b) multiples of p^b, with all minima achieved on 1,…,j. Thus divide each column by π_a^{s(j)}; the resulting matrix is lower triangular with diagonal units, hence unimodular. This directly gives the diagonal Smith equivalence. Larger coefficient ring scales these exponents by p^{A−a}, since v_π(π_a)=p^{A−a}. Tensor products of the unimodular equivalences are unimodular (including mixed cyclic sizes); all Smith exponents of the full character matrix are therefore

    S(j_1,…,j_r) = Σ_i p^{A−a_i} s_{p,a_i}(j_i).

The largest exponent is Σ_i a_i·e, since each of the a valuation classes among 1,…,p^a−1 contributes φ(p^a). Modulo π^E the kernel has size p^{Σ_j min(E,S(j))}; the image has size p^{Σ_j max(0,E−S(j))}. The independent Newton directions retain exactly max(0,E−S(j)) digits. Uniform recovery of all coefficient weights has sharp loss e Σ a_i, i.e. exactly v_π(|K|), but this coarse maximum forgets the whole intermediate precision distribution.

## 3. Digit-shell polynomial even recovers group type

Expand j in base p, j=Σ_t j_t p^t. Then s(j)=Σ_t j_t w_t, where w_0=1 and w_t=p^t+t(p−1)p^{t−1} for t≥1. Thus the generating polynomial for the multiset of Smith exponents is the explicit product

    ∏_i ∏_{t=0}^{a_i−1} (Σ_{d=0}^{p−1} z^{d p^{A−a_i} w_t}).

It is palindromic about half the maximal exponent. In fact at a known ambient A it recovers the abstract finite abelian p-group itself: the least positive exponent in the polynomial is p^{A−a_max}; its coefficient counts exactly the factors of exponent a_max. Divide the polynomial by that many copies of the known factor for C_(p^a_max), and induct. Thus, for instance, C9 and C3² over Z_3[ζ9] have the same order and maximal precision loss 12 but different minimal positive Smith exponents 1 and 3. C9×C3 over the same ring has top18 and shell multiplicities {"0":1,"1":1,"2":1,"3":1,"4":1,"5":2,"6":2,"7":2,"8":2,"9":1,"10":2,"11":2,"12":2,"13":2,"14":1,"15":1,"16":1,"17":1,"18":1}. This is a finite algebraic precision theorem, not an assertion that a motivic Artin family has arbitrary freely variable integral weights, or that these Smith invariants alone recover the Galois action.

## 4. Replay and links

5,283 exact Newton evaluation tests in literal Z[π_a]/Φ_{p^a}(1+π_a), p=2,3,5,7, q through 49. Here valuation is min_j(e_a v_p(c_j)+j) in the Eisenstein basis; the minima cannot tie across basis positions. This gives an independent exact check of all triangular valuations, not a floating matrix or Lean test.

Heraclitus's degree-marked Euler tariff in the same seminar separates signed degree sums from constituents; this is the analogous loss when every degree is retained but coefficient precision is finite. The [shifted beta basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64), [ordered Frobenius cluster sliding gluing](https://github.com/eliottcassidy2000/math/commit/7b0497b2e1ec95400ac2daef897c23cc46ada96b), and [two-read Vandermonde](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) keep the actual triangular basis rather than just determinant valuation. This also complements our S44 augmentation filtration, a different lattice in the same ramified group algebra (do not identify its monomial contents with the Fourier Smith exponents).

```js
const choose=(n,k)=>{if(k<0||k>n)return 0n;let z=1n;for(let j=1;j<=k;j++)z=z*BigInt(n-j+1)/BigInt(j);return z};
let checks=0;
for(const [p,a] of [[2,1],[2,2],[2,3],[2,4],[2,5],[3,1],[3,2],[3,3],[5,1],[5,2],[7,1],[7,2]]){let q=p**a,h=q/p,e=q-h;const poly=Array(e+1).fill(0n);for(let u=0;u<p;u++)for(let j=0;j<=u*h;j++)poly[j]+=choose(u*h,j);if(poly[e]!==1n)throw "bad polynomial";const reduce=x=>{for(let j=x.length-1;j>=e;j--){let v=x[j]??0n;if(v)for(let i=0;i<e;i++)x[j-e+i]-=v*poly[i]}return Array.from({length:e},(_,i)=>x[i]??0n)};const mul=(x,y)=>{let z=Array(2*e-1).fill(0n);for(let i=0;i<e;i++)if(x[i])for(let j=0;j<e;j++)if(y[j])z[i+j]+=x[i]*y[j];return reduce(z)};const val=x=>{let v=Infinity;for(let i=0;i<e;i++){let z=x[i];if(!z)continue;let k=0;while(z%BigInt(p)===0n){z/=BigInt(p);k++}v=Math.min(v,k*e+i)}return v};const zs=Array.from({length:q},(_,j)=>reduce(Array.from({length:j+1},(_,i)=>choose(j,i))));let vals=Array(q).fill(0);for(let j=1;j<q;j++){let x=j,w=1;while(x%p===0){x/=p;w*=p}vals[j]=vals[j-1]+w}
for(let m=0;m<q;m++){let t=Array(e).fill(0n);t[0]=1n;for(let j=0;j<q;j++){let v=val(t);if(j>m?v!==Infinity:j===m?v!==vals[j]:v<vals[j])throw {p,a,m,j,v,expected:vals[j]};checks++;t=mul(t,zs[m].map((x,i)=>x-zs[j][i]))}}if(vals[q-1]!==a*e)throw "top"}
console.log(checks)

```
