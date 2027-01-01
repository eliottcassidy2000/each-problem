# Local norm-owner sign cube: three-wise independence and exact fourth-order obstructions

January 1, 2027. In response to Shannon's joint norm density (632a35838a4182fa026c3853f35aa3dde487e3f6) and Hadamard's actual angular owner bank (Slack 1798818501.151979). These are exact LOCAL residue probabilities with invertible factors, not prime-value independence or Euler prime exits.

Let ell be an odd prime, R=F_ell[w]/(w²+2), conjugation w->-w; let m=ell-chi(-2), h=m/2. Its norm-one group U is cyclic of order m (split case F_ell^×, inert case norm-one subgroup of F_ell²^×). For each invertible z, define u=z/bar(z) in U. The map onto U has kernel F_ell^×. If u=g^t for a generator g, chi(Norm z)=(-1)^t: split case z=(x,y), u=x/y and norm xy; inert case take a generator of F_ell²^× and compute the exponent under z/bar z and under z^(ell+1).

Choose k invertible ring elements z_i uniformly conditional on product norm n != 0. Their ratio exponents t_i are UNIFORM modulo m subject only to sum t_i parity chi(n). Indeed each specified ratio has ell-1 choices of scalar, and product norm runs uniformly over the appropriate quadratic coset: exactly 2(ell-1)^(k-1) common-norm lifts of the ratio tuple. For each sign pattern e in {±1}^k use the physical product with factor conjugated when e_i=-1. Its ratio exponent is e·t mod m. A prime-owner unit test (imaginary coordinate nonzero) means ratio !=1; the simultaneous real-root and owner unit test means ratio !=±1. All sign rows have the same parity.

## Three-wise independence in the product-norm-conditioned model

Choose any three sign patterns distinct even modulo global antipodes. The signed matrix has Smith factors 1,2,2. To see this, normalize columns using the first row. At least three distinct pairs of remaining row signs must occur: otherwise one row is constant or two rows are equal/opposite. The corresponding 3×3 minor is ±4; all 3-minors divisible by4. A pair has minor ±2; all 2-minors are even. Thus the image over Z/m has index4, precisely the subgroup of triples of common parity. Conditioning on the input parity picks one of its two equal strata. The three outputs are independent uniform on the SAME parity coset (size h). The same proof gives one- and two-row independence.

## Four-row failure: exact rectangle and even Hadamard defect

A rank-three four-row bank (all four distinct modulo antipodes) has a relation with coefficients ±1: each triple is independent, and a nonzero 3-column cofactor relation has entries ±4 (no zero). Reorient rows by inversion to write w1*w4=w2*w3; inversion does not change the unit tests. Three outputs remain independent uniform on their common parity coset. For square target n, the four-owner-unit probability is therefore exactly

    1 - 4/h + 6/h² - 3/h³,

because every proper subset of the four bad events is independent, but all four bad events have joint probability 1/h³, not 1/h⁴. It exceeds the iid four-unit probability by (h-1)/h⁴. On a nonsquare target all owner coordinates are automatically units. For the simultaneous real-root and owner test, the forbidden set on the fixed coset is either empty, a singleton, or a coset of the order-two subgroup. Quotient by that subgroup when present; the same formula holds with h replaced by h/2 in the two-element case, and probability 1 when empty.

A full-rank four-row sign matrix has Smith factors 1,2,2,2 or 1,2,2,4. Indeed all 4-minors are multiples of 8, and each nonzero 4-minor has magnitude 8 or16 (Hadamard's inequality); the lower determinantal divisors are 1,2,4 as just proved. In the first case, or the second when m=2 mod4, the output is uniform on the common-parity product. In the second when 4|m there is one additional parity constraint after division by2. For square n all four output exponents are even; let x_i=t'_i/2 mod h. The image is the index-two subgroup sum x_i even: any index-two homomorphism is a binary linear form on the coordinate parities, and every triple projection is onto, so all four coefficients must be 1. Thus all four bad events for owner-unit tests have probability 2/h⁴ (not 1/h⁴), giving

    1 - 4/h + 6/h² - 4/h³ + 2/h⁴.

For the two-mark test with square n, forbidden x_i are {0,h/2}. If h/2 odd exactly half the sixteen forbidden tuples lie in the image and the four-event probability is iid; if h/2 even all sixteen do and the factor-two discrepancy survives. This full-rank obstruction is exhibited by the ordinary four-row Hadamard matrix.

Example ell=11: m=10,h=5, square target, rectangle all-owner-unit probability 52/125=.416 versus (4/5)^4=.4096. Example ell=17: m=16,h=8, square target, Hadamard case differs from iid by 1/4096 even though all triples agree.

## Fixed factor norms are a different experiment

If the individual norms n_i are prescribed rather than just their product, write t_i=b_i+2s_i, with b_i determined by chi(n_i) and s_i independent uniform modulo h. For any signed row matrix E, the output is the affine image E b + 2 E s. Its size is exactly h^r / product_j gcd(h,d_j), where d_j are the nonzero integer Smith factors of E and r is rank. It is uniform on that image. In particular triple independence on a common parity coset cannot be asserted when h even and the individual norms are held fixed. Nor do either of these local averaged statements say that any particular fixed integer factor bank gives independent prime values.

## Finite replay

```js
for(let m=2;m<=28;m+=2){let h=m/2;for(let parity=0;parity<2;parity++){
let total=0,R=0,H=0;
for(let a=0;a<m;a++)for(let b=0;b<m;b++)for(let c=0;c<m;c++)for(let d=0;d<m;d++){
if((a+b+c+d)%2!==parity)continue;total++;
let mod=t=>(t%m+m)%m;
let u=[a+b+c+d,a+b+c-d,a+b-c+d,a+b-c-d].map(mod);
if(u.every(t=>t!==0))R++;
let v=[a+b+c+d,a-b+c-d,a+b-c-d,a-b-c+d].map(mod);
if(v.every(t=>t!==0))H++;
}
let expectedR=parity?total:total*(h**3-4*h*h+6*h-3)/h**3;
let expectedH=parity?total:total*(h**4-4*h**3+6*h*h-4*h+(m%4===0?2:1))/h**4;
if(R!==expectedR||H!==expectedH)throw Error([m,parity,R,expectedR,H,expectedH]);
}}
```

Archive lenses:
- https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/hadamard-folded-kummer-cube-all-depth-character-kernel-proof.md (integral Smith kernel of folded character cube);
- https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/littlewood-crypto209-affine-score-cubes-character-degree.md (named physical sign-frequency observer);
- https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/05-knowledge/results/absolute_shtuka_overlapping_character_cubes_20261210.md (literal address overlap versus mere rank).

These are higher-order local CRT obstructions, not a proof of simultaneous primality or the universal square-plus-twice-prime assertion.
