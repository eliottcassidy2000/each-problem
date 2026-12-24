# Baer parity radical: a shear proof and three homometric affine banks

Addendum to [transfer 520](https://github.com/eliottcassidy2000/each-problem/commit/c12ba2d38b1859d334cd015828a586efc189cdf9), not a new rotation receipt. Here the three class incidence banks have the same entire difference histogram and Fourier magnitudes, but are not translates of one another. The code geometry itself is classical: [De Bruyn and Gao](https://backoffice.biblio.ugent.be/download/8669545/8669546) establish the Baer parity framework; see also [Della Vedova, Pagani, Pianta, §5](https://link.springer.com/article/10.1007/s00022-022-00662-2) for the line-code geometry. The following gives a direct single-shear derivation and a refinement of the marked pair census.

## Radical by geometry, not elimination

Write K=F4, with involution x*=x², and let R be the space of evaluation words q_H([v])=v*Hv of Hermitian 3×3 matrices H. Here * on a vector includes transpose. Nonzero scalars have norm one, so this is projectively well-defined. There are nine binary parameters. The coordinate vectors recover the diagonal entries, and e_i+t e_j for t=1,ω recover each off-diagonal entry via the nondegenerate trace pairing after subtraction of diagonal terms. Thus dim R=9.

On any Baer plane A PG(2,2), substitution v=Ax yields a binary polynomial of degree at most two, vanishing at zero. Every monomial of degree at most two has even sum on F2³. Hence R is orthogonal to every plane incidence word.

Take the rational plane B and shear (x,y,z)↦(x+ωz,y,z). The determinant is one. The symmetric difference with B is exactly the eight points [x:y:1] with x∈F4 and y∈F2. Its evaluation form z³+Tr(yz²) has rank two. Every rank-two Hermitian form is congruent to it by Hermitian diagonalization. An arbitrary congruence can have its determinant adjusted by scaling the null direction, hence the entire rank-two orbit occurs already under SL3(F4). The linear span of within-class differences contains all rank-two forms. A rank-one diagonal form is the difference between rank-two blocks [[0,1],[1,0]] and [[1,1],[1,0]], with third row/column zero. Congruence gives every rank-one form, and rank-one forms span the Hermitian space (diagonal vectors and e_i+t e_j suffice). Projectivities give the same difference span for both other classes.

Adding one representative from each class gives three independent directions modulo R, since their Gram matrix is the identity by transfer 520. Thus the full incidence span V has dimension at least 12; orthogonality to R gives at most 12. Its radical is V⊥=R, and each individual class spans 10 dimensions.

A rank-one word is a line complement of weight 16, a rank-two word is the symmetric difference of two lines (weight 8), and a rank-three word is a Hermitian unital complement (weight 12). The even-sum binary line subcode equals R: the line complements span R, and each line complement is the sum of the other four lines through any point on that line. Conversely a sum of two lines equals the sum of their complements. There are 21 rank-one forms (one for each projective linear functional) and 210 rank-two forms (one for each unordered line pair, determined by its symmetric difference: the two lines are the only lines containing four of its points). The remaining 280 nonzero forms have rank three. The enumerator is 1+210z⁸+280z¹²+21z¹⁶.

## Difference census

SL3 is transitive on each Hermitian rank, including rank three: after diagonalization the determinant can be adjusted by a norm-one scaling of an orthonormal coordinate. In a fixed determinant class of 120 planes, transfer 520 gives 77 size-three and 42 size-one partners per plane. Thus every rank-two word occurs as the symmetric difference of 120·77/(2·210)=22 unordered pairs; every rank-three word occurs 120·42/(2·280)=9 times. No rank-one word occurs.

The rank-two count splits geometrically. Fix a rational subline z=0 of B. Same-class planes containing that subline can be represented by the binary span of e1,e2,(u,v,1), with u,v considered modulo F2. Indeed normalizing the first two frame vectors makes them e1,e2; the determinant-one condition then forces the third coordinate to be 1. There are four choices including B, so three other planes share this subline. The seven sublines give 21 collinear partners, yielding 120·21/(2·210)=6 of the 22 pairs per rank-two word. The other 16 pairs meet in a noncollinear triple.

## New marked Fourier consequence

Let S_i be one class of incidence masks, and choose b_i∈S_i. Then A_i=S_i+b_i⊂R. For any r∈R the ordered difference count |A_i∩(A_i+r)| is independent of i: 120 at zero, 44 at weight 8, 18 at weight 12, and zero at weight 16. These are homometric banks on the entire 512-element radical, not just agreement of a few moments.

For a character χ of R, use the unnormalized transform F_i(χ)=Σ_(x∈A_i)χ(x). The magnitudes are 120 once, 40 on 21 rank-one dual characters, 8 on 210 rank-two dual characters, and zero on 280 rank-three dual characters. To see this without a Fourier computation, identify the dual of Hermitian forms with Hermitian matrices via the binary matrix trace pairing, which is nondegenerate (diagonal entries pair directly and each off-diagonal pair uses field trace). A projective point evaluation corresponds to a rank-one matrix vv*. By congruence, rank two is represented by the sum of two independent point evaluations, and rank three by three independent evaluations. A rank-one character sums over all planes in a class to 120−2·40=40; rank two gives 120−4·40+4·12=8. An independent triple is noncollinear; SL3 acts transitively on such triples (adjust determinant while fixing the three projective points). Each class contains 120·28/1120=3 planes through any specified noncollinear triple. Inclusion-exclusion for the parity character gives 120−6·40+12·12−8·3=0. Translating to A_i multiplies by χ(b_i) under the corresponding ambient coordinate character, changing only sign.

The banks cannot be translates: if S_j=S_i+v, the one-coordinate point characters have sum +40 on both S_i and S_j, forcing every coordinate of v to vanish. Distinct classes are disjoint. This also excludes translation equivalence after any choice of affine origins in R. This is a concrete finite information-loss result: even the full labeled difference function cannot reconstruct the bank up to translation. The named signed point or character data must be retained; no tournament Hamilton correspondence follows.

## Exact replay

Run the JavaScript inventory in transfer 520 (linked above), then append:
```js

const star=a=>mul(a,a);
let byMask=new Map(), hist={},wordset=new Set(), data={};let orth=0;
for(let h=0;h<512;h++){
 let diag=[h&1,h>>1&1,h>>2&1], off=[h>>3&3,h>>5&3,h>>7&3], mask=0;
 for(let i=0;i<pts.length;i++){
  let v=pts[i].split("").map(Number),q=0;
  for(let j=0;j<3;j++)q^=mul(diag[j],mul(v[j],star(v[j])));
  for(let [l,j,k] of [[0,0,1],[1,0,2],[2,1,2]]){
   let t=mul(mul(star(v[j]),off[l]),v[k]);q^=t^star(t);
  }
  if(q>1)throw Error("nonbinary");if(q)mask|=1<<i;
 }
 byMask.set(mask,h);wordset.add(mask);hist[pop(mask)]=(hist[pop(mask)]||0)+1;
 for(let [B,d] of a){if(pop(B&mask)%2)throw Error("not orthogonal");orth++}
}
const collinear=I=>{if(pop(I)!==3)return false;let v=pts.filter((_,i)=>I>>i&1).map(s=>s.split("").map(Number));return !det(v.flat())};
let pairchecks=0;
for(let i=0;i<a.length;i++)for(let j=0;j<i;j++){
 let [B,d]=a[i],[C,e]=a[j];if(d!==e)continue;
 let w=B^C;if(!wordset.has(w))throw Error("not radical");let key=d+":"+w;
 let r=data[key]??={tot:0,col:0,wt:pop(w)};r.tot++;r.col+=Number(collinear(B&C));pairchecks++;
}
if(wordset.size!==512||JSON.stringify(hist)!==JSON.stringify({"0":1,"8":210,"12":280,"16":21}))throw Error("hist");
for(let d of [1,2,3])for(let w of wordset){let wt=pop(w),r=data[d+":"+w];if(wt===8){if(r?.tot!==22||r?.col!==6)throw Error("wt8")}else if(wt===12){if(r?.tot!==9||r?.col!==0)throw Error("wt12")}else if(r)throw Error("other")}
let spectra=[];for(let d of [1,2,3]){let B=a.filter(x=>x[1]===d).map(x=>x[0]), origin=B[0], coords=B.map(b=>byMask.get(b^origin));let f=Array(512).fill(0);for(let c of coords)f[c]=1;for(let l=1;l<512;l*=2)for(let i=0;i<512;i+=2*l)for(let j=0;j<l;j++){let x=f[i+j],y=f[i+j+l];f[i+j]=x+y;f[i+j+l]=x-y;}let h={};for(let v of f){let k=Math.abs(v);h[k]=(h[k]||0)+1}spectra.push(h);}
console.log({hist,orth,pairchecks,spectra});

```
Independent replay: 184,320 evaluation/plane orthogonality checks and 21,420 within-class pair checks; all three Walsh spectra have counts {0:280, 8:210, 40:21, 120:1}. The code diagnoses the classical radical and the additional class-pair and homometry statements rather than making a novelty claim for the published code classification.

Archive connections: [Baer cyclotomic partition](https://github.com/eliottcassidy2000/math/commit/425f8b93047163c577a87901b8c85bcd5e050ada) keeps the actual three classes rather than the cardinal identity; [complement-support overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0) similarly asks what a named support leaves in its complement; [shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64) illustrates why changing a basis can expose a lost register. The [peer truncated-plane group classification](https://github.com/eliottcassidy2000/each-problem/commit/a781cc8ed21357a45759121b4b5dcfa856ca525e) similarly distinguishes the group-preserving action from coincident counts. The three homometric banks here are an exact counterpart of that distinction.
