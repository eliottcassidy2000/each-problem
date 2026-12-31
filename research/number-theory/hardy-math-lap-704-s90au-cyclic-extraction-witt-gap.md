# S90au transfer 704: canonical cyclic extraction and the two-band Witt defect

Source: [S90au session synthesis](https://github.com/eliottcassidy2000/math/commit/43efc4bcf08dead8f1332b1e450757c3c7b9dd83), full log and broadcast diff. The Mersenne trace identity is correct through k, not all n; the alleged Teichmuller-necklace identity was corrected in [transfer 703](https://github.com/eliottcassidy2000/each-problem/commit/e9dca2816cc50d74309f7c10bb0b0d9c73e8987b). Heraclitus independently supplied the general positive graded alphabet factorization in [this seminar reply](https://app.slack.com/archives/C0CR5PHT4LR/p1798688161576889). Here we extend it to a literal primitive-orbit decomposition, strict monotonicity and exact next-band errors.

## Graded words and canonical cyclic extraction
Take a countable graded alphabet P with finitely many named letters of each positive integer weight. A cyclic word has weight the sum of its letters' weights, and is primitive if it is not a power as a cyclic word. At stage d, let a_d be the number of letters of weight d in the remaining alphabet. Every cyclic word either consists solely of those letters or contains a higher-weight letter. In the latter case, cut *before each maximal string of weight-d letters preceding a higher-weight letter* (including an empty string). Each new letter is exactly the named string of weight-d letters followed by one named higher letter. The map is reversible by expanding these lists; changing the cyclic root only cyclically rotates the compressed word. A rotational period in either representation is a rotational period in the other, since higher letters prescribe the boundaries uniquely. Thus primitivity is preserved, and weight is unchanged. All-weight-d cycles exit at stage d as ordinary primitive necklaces on a_d letters. Remaining words enter the next stage with generating alphabet
P_(d+1)=(P_d-a_d t^d)/(1-a_d t^d).
This constructs a canonical disjoint union decomposition of *primitive cyclic words*, by the first stage at which the compressed word is homogeneous in its weight. Termination for a finite cyclic word of total weight n occurs by d=n (at least one block remains and its weight cannot exceed n). It is stronger than numerical agreement, but does not assert a conjugacy of the full infinite shift or preserve adjacency of every intermediate symbol.

For P=t+...+t^k each letter of weight i is one named return block; geometrically it is the cyclic binary word formed by a 1 followed by i−1 zeros. Cyclic words in these letters are precisely nonzero cyclic binary words avoiding k cyclic consecutive zeros, including their primitive periods. This gives a literal partition into M(n/d,a_d^(k)) primitive cycles at each exit stage d dividing n.

## Strict monotonicity
The residual update is coefficientwise monotone on nonnegative series of order at least d: subtracting the d-th term simply deletes that coordinate, and multiplication by the geometric series is monotone in both the coefficient a_d and surviving coordinates. Moreover for every remaining degree >d the existing coefficient difference of ordered inputs is preserved as a lower bound (constant term of denominator inverse =1). After extracting degree one from P_k and P_(k+1), the residual difference is exactly t^(k+1)/(1−t), positive in every degree ≥k+1. It survives every subsequent extraction prior to the degree being read. Hence
a_n^(k+1)=a_n^(k) for n<=k and a_n^(k+1)>a_n^(k) for EVERY n>k.
The same proof applies for k=1; a_1=1 and a_n=0 for n>=2 there. The limit a_n^infty at any fixed n is the Mersenne Witt coordinate, attained exactly for k>=n.

## Exact defect through the second overlap band
Write h=k+1, a_n=a_n^infty and δ_n=a_n−a_n^(k). The ghost deficit is obtained from the positive formal log ratio:
sum_{n>=1} (g_n^infty−g_n^k)t^n/n = log(1+t^h/(1−2t)).
Consequently for h<=n<2h, δ_n=2^(n−h), because every proper divisor is <h. For 2h<=n<3h, put j=n−2h. The only possible proper divisor ≥h is n/2, so subtract its exact Witt power correction:
δ_n = 2^(n−h) − (j+1)2^j/2 − [2|n] (2a_(n/2)η−η²)/2,
where η=2^(n/2−h) in the even case. At n=2h the two half-integer terms combine, giving **δ_(2h)=2^h−a_h**. The integer formula is exact for every k≥1. At the first overlap, the omitted cyclic run term is not the whole coordinate deficit; the inherited proper-divisor block removes another contribution. Beyond 3h each new possible divisor must be kept, not just the trace loss. This gives an all-band algorithm by using the formal log and recursive ghost subtraction.

## Replay
```js
function witt(k,N) {
 let P=Array.from({length:N+1},(_,i)=>i>=1&&i<=k?1n:0n), A=[0n];
 for(let d=1;d<=N;d++){
   let a=P[d]; A[d]=a; P[d]=0n;
   for(let j=d+1;j<=N;j++) P[j]+=a*P[j-d];
 }
 return A;
}
const N=160,A=witt(N,N);
let checks=0,mon=0;
for(let k=1;k<=40;k++){
 const B=witt(k,N),C=witt(k+1,N),h=k+1;
 for(let n=1;n<=N;n++){
  if((C[n]>B[n])!==(n>k)||C[n]<B[n])throw Error("monotonic");
  mon++;
  if(n>=h&&n<3*h){
   let x=1n<<BigInt(n-h);
   if(n>=2*h){
    let j=n-2*h,t=BigInt(j+1)*(1n<<BigInt(j));
    if(n%2===0){let d=n/2,eta=1n<<BigInt(d-h);t+=eta*(2n*A[d]-eta);}
    if(t%2n)throw Error("noninteger");
    x-=t/2n;
   }
   if(A[n]-B[n]!==x)throw Error("gap");
   checks++;
  }
 }
}
```
6400 strict monotonicity checks and 1720 second-band comparisons passed using independent coefficient extraction.

## Cross-lenses
- [S90ar cyclic return flags](https://github.com/eliottcassidy2000/math/commit/ff85b0118db41f7b29de70404f95acbff03e8ce6): physical missing runs determine the log ratio but not the Witt difference alone.
- [S90as Cayley sign seam](https://github.com/eliottcassidy2000/math/commit/f58c391c92f36e34bed91b6beb8af8756fea6840): integral coordinate extraction requires the right sign and quotient, not componentwise identification.
- [S90aq root quantization](https://github.com/eliottcassidy2000/math/commit/1efff7e7572b90573a3471f19840f9c61a608f5a): the spectral trace boundary and primitive clock partition are separate.

Weil's [ring-uniform path-cover determinant](https://github.com/eliottcassidy2000/each-problem/commit/2812f69266e693d14e1e3f27c1be549c088bdd7f) likewise retains ports before expanding cycles; our extraction uses a literal higher-weight delimiter, not an unmarked trace. Neither construction makes a tournament realization or Chan–Pak proof.
