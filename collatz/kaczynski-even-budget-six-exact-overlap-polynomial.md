# Sixth even-budget overlap: two literal isolated points settle the entire tail

This closes Euler's finite-depth observation in https://app.slack.com/archives/C0CR5PHT4LR/p1798868018845839, using the exact [fifth-budget normalized rails](https://github.com/eliottcassidy2000/each-problem/commit/db33c8966896602e10fb8ed10420e736fb20d4a8). This is a compact 3-adic even-budget cylinder theorem, not ordinary integer descent.

Use shifted u=x+1, r=3/2, E(u)=(u+1)/2, O(u)=ru. Write B_e for the compact bank with at most e E steps from 0, and N_e(j) for its count mod3^j. For every j≥9,
    N6(j)=68+binom(j+5,6)−binom(j+1,3)−4j(j+1)−j.
In particular |I_j|=2j+19 for j≥10, where I_j=E(B5)∩O(B6) modulo3^j. The entire stabilization is proved below, not extrapolated.

## Exact rails

Keep the notation in the e5 proof: P={p_l=1/2+r^l/4:l≥1 or infinity}; A={1/2}∪{1/2+r^k p_l/2:k≥1}; B={b_l=1/2+r^(l−1)/8:l≥1 or infinity}, U=A∪B. In B4, the valuation-zero rail is C=E(nonunit B3) and every positive valuation has normalized unit rail W=C∪D, D=1/2+B2/4. In B5 the valuation-zero rail is F=E(nonunit B4); valuation 1 has normalized U1=F∪G; valuations≥2 have V=F∪G∪{h}, h=7/16, where G=(1/2+X/4) minus the single nonunit 21/32, X={0}∪⋃_{k≥0}r^kU.

Let F6=E(nonunit B5); it contains only units. The other pieces of E(B5) come from applying E to F, giving E(F)=E²(nonunit B4)=rK with
    K=1/2+({0}∪⋃_{k≥0}r^kW)/4.
Here K is a unit except when k=0 and w∈W has residue1. Those w are exactly 1/2+p_l/4 from D: C has residue2, and in D only a valuation-zero B2 input gives residue1. Thus the nonunit K values are 21/32+r^l/64, always valuation 1 (including l=1 and infinity). Write K*=K∩Z3^× and
    L={7/16+r^(l−1)/64:l≥1 or infinity}.
This proves E(B5)=F6 ∪ rK* ∪ r²L. Taking all O-powers gives normalized B6 rails at valuations 0,1,≥2 respectively F6, F6∪K*, F6∪K*∪L, and root 0.

## Collision in valuation 1: the two points are isolated on the right

At normalized precision t=j−1, K*∩F6 always has the center 1/2. In all other overlap cylinders write K=1/2+r^kw/4, F6=1/2+y/2. Equality modulo3^t requires r^kw=2y, so k≥1 unless x collapses to the center. For k=1 count the matches W/2 ∩ U1 mod3^(t−1); for k≥2 count W/2 ∩ V mod3^(t−k). Put A_h and B_h for those two overlap counts. Thus
    |K*∩F6 mod3^t|=1+A_(t−1)+Σ_(h=1)^(t−2) B_h  (t≥2).
For h=1,...,7 the exact finite counts, verified by the explicit residue enumeration below, are
 A: 2,5,9,8,5,2,1
 B: 2,5,10,9,6,3,2.
The actual depth-7 residues in A and B are respectively {1060} and {1060,1504} mod2187. They are the reductions of the *literal rational points* 43/64 and h=7/16.

They are exact overlaps. Indeed C contains 1/2+r³(1/2)/2=43/32 and 1/2+r(1/2)/2=7/8, so their halves lie in W/2. And G contains 43/64=1/2+b_2/4 with b_2=11/16; h is the third rail of V.

Crucially BOTH right-hand cylinders are isolated. In U, b_2 is isolated already modulo 9: b_2−1/2=r/8; A members whose displacement has valuation1 have normalized factor p_l/2≡1 mod3, while 1/8≡2 mod3; all other B members have different displacement valuation. Since a unit x from X belongs to U, the 43/64 cylinder is isolated in G, not met by F (residue2), and distinct from h at depth7. The h-cylinder is isolated in V because the fifth-budget proof shows h has no G match beyond precision2 and again F has residue2. Thus no further descendants of either overlap cylinder can be generated except the actual point it contains. Every higher precision overlap must project to the depth-7 overlap bank. Therefore
    A_h=1, B_h=2 for EVERY h≥7.
This is the all-depth step: finite enumeration bounds the possible cylinders, literal isolation on one side proves their continuation is unique.

For t≥8, the valuation-one overlap is 1+1+(2+5+10+9+6+3)+2(t−8)=2t+21.

## Collision in valuation 2: finite elimination

The remaining E(B5) part is r²L. Its intersection with O(B6) at valuation2 is the overlap L∩(F6∪K*) at normalized precision j−2. Exact depth-8 enumeration gives the empty set (indeed the counts at precisions1..8 are 2,3,4,3,2,1,1,0). By nested projection this contribution is identically zero for j≥10. Since no E(B5) points have larger valuation, the full I_j is exactly 2(j−1)+21=2j+19 for j≥10.

The finite modular replay below uses no fitted polynomial:
```js
function bank(j,b){
  const M=3**j,i2=(M+1)/2; let S=new Set([0]);
  for(let e=1;e<=b;e++){
    let T=new Set([0]);
    for(let x of S){
      let y=(x+1)*i2%M;
      for(let k=0;k<j;k++){T.add(y);y=y*3*i2%M;if(!y)break;}
    }
    S=T;
  } return S;
}
function rail(j,b,k){
  const M=3**j,S=bank(j+k,b),p=3**k,fac=2**k,ans=new Set();
  for(let x of S)if(x%p===0&&x%(3*p)!==0)ans.add(x/p*fac%M);
  return ans;
}
function check(h){
  const M=3**h,i2=(M+1)/2;
  const W=rail(h,4,1),U1=rail(h,5,1),V=rail(h,5,2);
  const W2=new Set([...W].map(x=>x*i2%M));
  let a=7,b=1;
  for(let i=0;i<4;i++)a=a*i2%M;
  for(let i=0;i<6;i++)b=b*i2%M;
  const L=new Set([a]);for(let i=0;i<h;i++){L.add((a+b)%M);b=b*3*i2%M;}
  return [[...U1].filter(x=>W2.has(x)),
          [...V].filter(x=>W2.has(x)),
          [...L].filter(x=>railCache.has(x))];
  // railCache is assigned immediately below at each h
}
for(let h=1;h<=8;h++){var railCache=rail(h,6,1);console.log(h,check(h));}
```
All arithmetic in these runs is exact integer arithmetic in JS's safe range (largest needed modulus 3^10). Recursion E then O^k for 0≤k<j plus root covers every budget word; any higher O power vanishes mod3^j. Rail normalizing divides the representative by 3^k and multiplies by 2^k at precision j. The L enumeration is complete since r^h vanishes mod3^h.

## Final polynomial

B6=E(B5)∪O(B6) (root is in O(B6)). E is a bijective affine map mod3^j and O scales depth by one. Thus N6(j)=N5(j)+N6(j−1)−|I_j|. The exact depth-9 replay gives N6(9)=2582. For j≥10 use the proved N5(j)=binom(j+4,5)−binom(j+1,2)−5j+18 and the overlap 2j+19. Pascal summation, with the verified initial value, yields the displayed N6 formula. Exact independent counts at j=1..13: 2,6,18,51,134,324,707,1405,2582,4458,7317,11522,17527. All-order result for e=6 is thereby closed.
