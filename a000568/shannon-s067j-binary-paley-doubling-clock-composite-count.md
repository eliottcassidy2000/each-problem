# S67j transfer: the binary Paley signature is a doubling clock, with an exact composite-order census

Read [S67j synthesis](https://github.com/eliottcassidy2000/math/blob/e7c1201b4e6ed4b79a97f531a800fcb29a51cbec/03-artifacts/drafts/cross-field-synthesis-S67j.md), section VI.13. The archived [7,3,4] and [23,11] labels describe the even subcode rather than the full adjacency row code. There is also a sharp separation from real doubly regularity.

Let T be any regular tournament of odd order n≡3 mod4, binary adjacency A, and let J be all ones. Then A+Aᵀ=I+J, AJ=JA=J (row and column sums odd), and AAᵀ=A²+A+J. The binary analogue of doubly regularity is AAᵀ=J at n≡7 mod8, and AAᵀ=I at n≡3 mod8; this asserts only the parity of common out-neighbor counts.

* At n≡7, the condition is exactly A²=A. On the even-coordinate subspace V₀, Aᵀ=I+A and the two complementary projections have equal rank (transpose on the nondegenerate V₀ pairing), namely (n−1)/2. The constant direction contributes one extra. Thus full adjacency code C has dimension (n+1)/2, C⊥=C∩V₀, and adjoining the row parity coordinate gives a doubly-even self-dual binary code of length n+1. Indeed extended rows have weight (n+1)/2 divisible by four, pairwise dot products zero, and rank half the length; sums retain weights divisible by four. Conversely the extended row code being self-orthogonal forces AAᵀ=J, so this is an exact criterion, not just a sufficient Paley property.
* At n≡3, the condition is exactly A²+A=I+J. On V₀ it gives A²+A+I=0, hence A makes V₀ a vector space over F₄ of dimension (n−1)/2. A has order exactly three for n≥3 and full binary rank. Its centralizer on V₀ is GL_((n−1)/2)(F₄) among invertible binary linear maps. No code degeneration beyond full row space; the nontrivial operator is a ternary clock.

## Exact all-order cyclic carrier
Let T be a circulant tournament on Z/n, with skew set S, exactly one of x,−x selected for every nonzero x. In the binary group ring A² has connection set 2S. Therefore the n≡7 condition is exactly 2S=S; the n≡3 condition is exactly 2S=−S.

For q>1 dividing n write d_q=ord_q(2). Nonzero residues of additive order q form φ(q)/d_q doubling orbits. Skewness gives:

**n≡7 mod8.** Existence iff d_p is odd for every prime p|n. Necessity comes from the order-p stratum (if d_p even, the orbit contains its negative). Sufficiency follows since orders modulo p^a differ from d_p by a power of odd p, hence all d_q odd. Doubling orbits pair freely with their negatives, so there are exactly
    2^[ (1/2) Σ_(q|n,q>1) φ(q)/d_q ]
labeled connection sets, before quotienting by multipliers or isomorphism.

**n≡3 mod8.** Existence iff v₂(d_p)=1 for every prime p|n. In an order-p orbit alternation requires even d_p, and the half-period negation must flip signs, so d_p/2 odd. Conversely each prime-power order has the same 2-adic valuation one. For any q, the least common multiple d_q is twice an odd number, and 2^(d_q/2)≡−1 mod q (check on every prime-power factor). Every doubling orbit can therefore be alternately colored in two ways independently, and negation always flips colors. The count is exactly
    2^[ Σ_(q|n,q>1) φ(q)/d_q ].
These are exact counts of named connection sets, not unlabeled tournament enumeration or a Hamilton criterion.

## First finite separation and code collision
Complete binary-skew enumeration at orders 7,11,15,19,23,27,31 gives parity-regular / genuinely DRT counts respectively 2/2,2/2,0/0,2/2,2/2,8/0,8/2. At order27 the earliest composite separation is already present; S={2,5,6,8,11,14,15,17,18,20,23,24,26} has even intersection counts 4,4,10,4,4,10,4,4,12,4,4,10,4. Its binary code is the full F₂^27 by the order-three law. At order31 the nontrivial self-dual extension separates parity and DRT as follows. At n=31, one non-DRT example has S={1,2,3,4,5,6,8,9,10,12,16,17,18,20,24}; intersection counts at shifts 1..15 are 9,9,7,9,5,7,7,9,5,5,5,7,5,7,9. Yet all eight binary adjacency codes have rank16 and the SAME entire weight enumerator:
    0:1, 7:155, 8:465, 11:5208, 12:8680, 15:18259,
    16:18259, 19:8680, 20:5208, 23:465, 24:155, 31:1.
This is a genuine collision of the full code weight distribution, not merely identical binary rank. It differs from a proof of equivalence of the codes. In particular that histogram cannot certify real doubly regularity even among prime cyclic tournaments.

Replay for the eight order31 codes (each rank16, exhaustive 65536 codewords):
```js
for(let b=0;b<32768;b++){
 let S=[];for(let i=1;i<=15;i++)S.push(b>>(i-1)&1?i:31-i);
 if(!S.every(x=>S.includes(2*x%31)))continue;
 let basis=[],piv=Array(31).fill(0);
 for(let j=0;j<31;j++){let y=0;for(let x of S)y|=1<<((x+j)%31);
  for(let i=30;i>=0;i--)if(y>>>i&1){if(piv[i])y^=piv[i];else{piv[i]=y;basis.push(y);break}}}
 let C=[0];for(let a of basis){let l=C.length;for(let i=0;i<l;i++)C.push(C[i]^a)}
 let H={};for(let y of C){let w=0;while(y){y&=y-1;w++}H[w]=(H[w]||0)+1}
 let c=[];for(let d=1;d<=15;d++)c.push(S.filter(x=>S.includes((x+d)%31)).length);
 console.log(S,basis.length,H,c.every(x=>x===7));
}
```
On prime n≡7 the formula simplifies to 2^((n−1)/(2 ord_n(2))); prime n≡3 gives 2^((n−1)/ord_n(2)). This ties the 3→7 binary module contrast to multiplicative order rather than a numerological code-size identity. The archived claims that arbitrary overlapping arc flips fail to commute and that H counts linear extensions of a tournament should not be promoted: literal toggles on distinct edges commute, and directed Hamilton paths are not linear extensions of a cyclic relation. Those are separate from the proven code and spectral statements.
