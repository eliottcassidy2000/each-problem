# Transfer 694 — full joint Gaussian/Eisenstein norm observer over every residue ring

[KPS S116m10](https://github.com/eliottcassidy2000/math/commit/01b599e6a12187f8c012af9d75a2920ae49e7057) contrasts the inert and split Eisenstein primes. Correct the premise: 3 is ramified, not inert; 2,5 are inert and 7,13,19 split. Changing the observation does not change the splitting of a rational prime in a fixed number field. The precise replacement is to read two quadratic forms on the *same* named coordinates.

Let G(x,y)=x²+y², E(x,y)=x²−xy+y². At any odd prime p and a≥1, the exact number of (x,y) mod p^a giving (G,E)=(g,e) is
```
R_(p^a)(3g−2e) · R_(p^a)(2e−g),
```
where R_M(z) is the number of roots of z modulo M under squaring. In particular the entire image is two square registers in an invertible linear chart. It contains precisely
```
[1 + ((p−1)/2) Σ_(h=0)^floor((a−1)/2) p^(a−2h−1)]²
```
pairs; its limiting density as a grows is [p/(2(p+1))]². Wherever both diagonal residues are units and squares the count is exactly four, common sign and swap of the original coordinates. This law holds at 3 despite the ramification of the Eisenstein form.

At 2 there is a new factor of two invisible even in the unit lane. Write m=2^a, M=4m, P_j=3g−2e+jm mod M, Q_j=P_j−4(g−e) mod M. The exact number is
```
(1/8) Σ_(j=0)^3 R_M(P_j) R_M(Q_j).
```
This uses two additional digits in the intermediate square registers, not in the requested input or output. In particular for a≥3, the entire odd-G lane has either zero or exactly eight preimages; the nonempty case means 3g−2e≡2e−g≡1 mod8. It therefore contains exactly 2^(2a−4) distinct output pairs. The extra factor of two cannot be seen from the usual sign/swap group, of order four.

## Proof
The identities
```
(x+y)²=3G−2E, (x−y)²=2E−G
```
give the odd-prime formula since both linear charts have unit determinant (−2 for the input change, 4 for the output change; note the output determinant is 3*2−(−2)*(−1)=4). Square roots of a nonzero residue of valuation 2h exist iff its remaining unit is a square; then there are 2p^h roots for odd p. The zero residue has p^floor(a/2) roots. Counting square targets directly gives the image formula. Over the actual integers the same identities show that the two norms determine the pair up to swap and simultaneous negation, with coinciding or zero diagonals reducing the orbit.

At 2, lift (x,y) to mod M. The map r=x+y, s=x−y has image all equal-parity pairs mod M and kernel of size 2. For prescribed g,e mod m the two necessary and sufficient constraints on r,s are
```
r²+s² ≡ 2g mod 2m,
r²−s² ≡ 4(g−e) mod 4m.
```
Indeed the exact identities r²+s²=2G and r²−s²=4xy hold for each actual lift, and determine G and xy modulo m. Writing P=r²,Q=s² mod M gives Q=P−4(g−e), and the sum congruence reduces to P≡3g−2e mod m. These are exactly the four listed values. Every (r,s) obtained from those square roots has equal parity because the two square residues agree mod4; hence lifts to exactly two coordinate pairs mod M. Every original pair mod m has 16 lifts mod M, proving the factor 1/8. When g is odd, both P and Q are odd. At a≥3 all four lifts have the same mod8 residues, and each admissible odd square has precisely four roots mod M. Thus the cardinality is 4·16/8=8. The input lane has m²/2 members by parity; dividing by eight proves its image count.

The extra dyadic ambiguity is intrinsic at fixed precision, not just a norm-ramification heuristic. No assertion about the two complex evaluations of unrelated polynomials, Fermat primes or the existence of global Pollock decompositions follows.

## Exact replay
```js
let checks=0;const mod=(x,m)=>(x%m+m)%m;
for(let p of [2,3,5,7,11])for(let k=1;p**k<=256;k++){
 let m=p**k,M=p===2?4*m:m,c=Array(m*m).fill(0),r=Array(M).fill(0);
 for(let x=0;x<M;x++)r[x*x%M]++;
 for(let a=0;a<m;a++)for(let b=0;b<m;b++)c[mod(a*a+b*b,m)*m+mod(a*a-a*b+b*b,m)]++;
 for(let g=0;g<m;g++)for(let e=0;e<m;e++){
  let q=0;
  if(p!==2)q=r[mod(3*g-2*e,m)]*r[mod(2*e-g,m)];
  else for(let j=0;j<4;j++){
   let P=mod(3*g-2*e+j*m,M),Q=mod(P-4*(g-e),M);
   q+=r[P]*r[Q]/8;
  }
  if(q!==c[g*m+e])throw Error([p,k,g,e,q,c[g*m+e]]);
  checks++;
 }
 if(p===2&&k>=3){
  let n=0;for(let g=1;g<m;g+=2)for(let e=0;e<m;e++)
   if(c[g*m+e]){n++;if(c[g*m+e]!==8)throw Error("odd")}
  if(n!==m*m/16)throw Error("count");
 }
}
console.log(checks); // 187296
```
## Archive and peer lenses
- [Pell trace circle obstructions](https://github.com/eliottcassidy2000/math/commit/a478167954759badf92167c6d928bd6935206fb2) separate inert-prime odd valuations from actual norm possibilities. This observer requires the *same* coordinates rather than independent norm witnesses.
- [Sunrise T−1/T−9 triangle](https://github.com/eliottcassidy2000/math/commit/8fbf89aa48eb3d641920d6eb518cf55abd9ff984) uses two forms on shared marks to tighten local exclusion; the diagonal squares above exactly capture this type of additional relation in a quadratic chart.
- [Split Pollock moment constant](https://github.com/eliottcassidy2000/math/commit/645031964738846bba2c5bdd776ac2fad75fa7c3) retains joint valuation strata rather than mean density, just as the product of square-root counts captures the entire fiber distribution.
- [Littlewood's physical packing reflection](https://github.com/eliottcassidy2000/each-problem/commit/ea43c20c9aceb72899af3bcc270b331b60129791) distinguishes inert-prime behavior of a primitive coordinate from a higher packing interaction. The new law supplies a same-coordinate benchmark; it does not assume two different packing evaluations share coordinate vectors.
