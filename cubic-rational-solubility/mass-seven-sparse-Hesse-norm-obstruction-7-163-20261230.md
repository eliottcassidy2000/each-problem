# The exact first sparse Hesse norm obstruction: 7 and 163 at mass seven

Consider a homogeneous cubic
```
F(X,Y,Z)=aX³+bY³+cZ³+dXYZ
```
with nonzero integers a,b,c,d. Let p≡1 mod 3 be prime, p∤abcd, and suppose p|d³+27abc. If a/c is not a cube modulo p, then F has no nonzero projective point over F_p, and hence no rational projective point. In fact this is an exact criterion for the singular Hesse reduction to have no projective point at these primes.

**Proof.** Work over F_p. Take α³=a/c in F_{p³}, and set β=-d/(3cα). The congruence gives β³=b/c. Noncube a/c makes X³-a/c irreducible, so the elements 1,α,α^{-1} form a basis over F_p. Since p≡1 mod3 the Frobenius cycle on α,β uses opposite nontrivial cube-root multipliers; hence
```
Norm_{F_{p³}/F_p}(Z+αX+βY)
  = Z³+(a/c)X³+(b/c)Y³-3αβXYZ
  = F(X,Y,Z)/c.
```
A norm in a field is zero only at zero, and the three displayed basis elements are independent. Conversely if a/c is a cube, choose α∈F_p and β∈F_p and the same product factors into three linear forms over F_p, so there is a projective point. For p≡2 mod3 the cube map on F_p is bijective, so the reduction has at least one rational linear factor instead; p=3 or vanishing coefficients are separate cases.

## Exact first coefficient-mass rung

After sign changes on X,Y,Z and permutations normalize 1≤a≤b≤c and retain either sign for d. For |a|+|b|+|c|+|d|≤7 and all four coefficients nonzero, enumeration of p≡1 mod3 dividing d³+27abc gives the anisotropic norm criterion in exactly two cases:
- (a,b,c,d)=(1,2,3,-1), p=7 (d³+27abc=161=7·23).
- (a,b,c,d)=(1,2,3,+1), p=163 (d³+27abc=163).

Thus this specific norm mechanism first occurs at mass seven and has the exact signed dual pair 161/163. In the plus case, 3^54≡58 mod163, a nontrivial cube root of unity, and choosing the c=1 chart gives the literal norm field behind the obstruction. For example the no-infinity residual from the mass-seven audit
```
3x³−2y³+z³−xyz=0
```
is the plus case after sign normalization. It is impossible modulo 163, not just absent within a height cutoff. This is a rigorous occurrence of 163 in a different question than the class-number-one/Heegner story; no equivalence to that story is asserted.

The same mass-seven audit gives 7,789 canonical marked bivariate exact cubics, 1,256 without a rational point at infinity. Of these 716 solve at height one, another 211 have a primitive mod-4 or mod-9 obstruction, another 194 solve through height 15, and three more through height 88. The remaining 132 affine charts split into 44 signed projective classes. Three classes are removed by mod8 or mod7, and the plus Hesse case above is removed by mod163, leaving 40 everywhere-locally-soluble projective curves (assuming the separate smooth-point checks at all discriminant primes, to be filed in the full audit). This last sentence is a progress ledger, not a global rational-solubility claim.

## Small exact replay

```js
function factor(n){n=Math.abs(n);let r=[];if(!n)return r;for(let p=2;p*p<=n;p++)if(n%p===0){r.push(p);while(n%p===0)n/=p}if(n>1)r.push(n);return r}
function pow(a,e,p){let x=1;a=(a%p+p)%p;while(e){if(e&1)x=x*a%p;a=a*a%p;e>>=1}return x}
let hits=[];for(let a=1;a<=4;a++)for(let b=a;b<=4;b++)for(let c=b;c<=4;c++)for(let d=-4;d<=4;d++){if(!d||a+b+c+Math.abs(d)>7)continue;let N=d**3+27*a*b*c;for(let p of factor(N))if(p%3===1&&a*b*c*d%p&&pow(a*pow(c,p-2,p),(p-1)/3,p)!==1)hits.push([a,b,c,d,p])}
if(JSON.stringify(hits)!==JSON.stringify([[1,2,3,-1,7],[1,2,3,1,163]]))throw Error("first rung");
console.log(hits);
```
