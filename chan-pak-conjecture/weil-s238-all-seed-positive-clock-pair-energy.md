# S238 transfer: all-seed positive clock decoding and exact pair-energy sidecar

[Source THM-5096 positive plane](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session238_planar_chanpak_20261110/planar_actions/PROOF.md) distinguishes physical positive A,C from formal group inverses. Its R decoder is stated at the singleton-derived seed R=2d. The following proves decoding at every physical seed and identifies the h-coordinate with the same binary pair-energy observer studied in S237/S91.

Fix d>0, k=x/2>0 and an actual sink-sheet seed (h0,R0) with R0>=2d. On this plane A(h,R)=(h,2R), C(h,R)=(h+kR,4R-2d). Give A weight1 and C weight2. Let n be total word weight, and m encode the position of each C by the number of vertices added after it. The archive normal form is
    R' = 2^n R0 - 2d m,
where m has no adjacent 1 bits and highest bit <=n-2, with m=0 allowed. Define rev_n(m) as reversal of all n binary digits, and
    z(m)=sum_{i<j both marked} 2^(j-i-2).
The exponent is nonnegative on these marked sets. Then the missing first-coordinate formula is
    h' = h0+k[(R0/2) rev_n(m)-2d z(m)].               (1)

Proof: for a C at marked suffix position i, its preceding weight is n-2-i. Any earlier marked C at j>i has already contributed -2d*2^(j-i-2) to R at this step. The increment of h at this step is k times the resulting R: sum over all such C, and observe sum_i 2^(n-2-i)=rev_n(m)/2. All A increments are zero. This gives (1) without reversing or adjoining any physical move.

## All-seed clock

Since m<=(2^n-1)/3,
    2^n(R0-2d/3)+2d/3 <= R' <= 2^n R0.
These intervals for successive nonnegative n are disjoint whenever R0>4d/3, hence at every actual seed R0>=2d. From any given final R alone (and the fixed seed), first read n from these intervals, then read m from the affine equation. The no-adjacent-bit condition is exactly the archived positive decoder; equation (1) tests the other coordinate. This is an exact membership criterion in the two-letter orbit, not in all physical tournaments.

Every n has exactly F_(n+1) distinct possible R's, where F_1=F_2=1 are the Fibonacci numbers: the code is a tiling of the n positions by A of length1 and C of length2. No different n or word can share R under the clock. In particular the joint positive orbit has counting order Theta(X^log_2(phi)) under an upper cutoff R'<=X, for every fixed physical seed; phi=(1+sqrt(5))/2. To see this, all words at n<=floor(log_2(X/R0)) are admitted, while no word with 2^n (R0-2d/3)>X is admitted. The two length cutoffs differ by a bounded constant depending only on the seed. Summing Fibonacci counts proves the exponent. This quantifies the genuine inverse-closure loss: a low-dimensional affine group orbit can be much larger than the positive orbit, and the exact positive count has a Fibonacci rather than full binary growth.

Equation (1) is also a precise restriction of the unrestricted binary pair-energy chart: only separated-bit addresses are admissible. The recent unrestricted guarded-modulus compiler does not automatically transfer to this no-adjacent-bit language. A useful next test is whether its stretched blocks can preserve the actual sidecar in this positive semigroup.

## Literal numerical replay

For d=1,2,3, all integer R0 from 2d to 6d, and all word weights n<=13, enumerate A,C words, apply their original affine maps at k=1,h0=0 and track m by m->2m (A), m->4m+1 (C). Compare h to (1), R to (4) of the archive and require the R set at each weight to be injective. All 26,622 checks passed. The proofs hold for all real physically allowed R0,d,k, not only the tested ones.

```js
let count=0;
for(let d=1;d<=3;d++)for(let R=2*d;R<=6*d;R++){
 for(let n=0;n<=13;n++){
  let q=[];
  function go(left,h,r,m){
   if(!left){q.push({h,r,m});return}
   go(left-1,h,2*r,2*m);
   if(left>=2)go(left-2,h+r,4*r-2*d,4*m+1)
  }
  go(n,0,R,0);let seen=new Set();
  for(let {h,r,m} of q){
   let marks=[];for(let j=0;j<n;j++)if(m>>j&1)marks.push(j);
   let hh=0;
   for(let j of marks)hh+=R*2**(n-2-j);
   for(let j of marks)for(let k of marks)if(k>j)hh-=2*d*2**(k-j-2);
   if(h!==hh||r!==2**n*R-2*d*m||seen.has(r))throw Error();
   seen.add(r);count++;
  }
 }
}
console.log(count);
```

The choice h0=0 in the affine-map replay is a numerical state-coordinate control, not a claim of an actual physical zero-count seed. Physical interpretation uses the inherited positive moves on the correct real seed.
