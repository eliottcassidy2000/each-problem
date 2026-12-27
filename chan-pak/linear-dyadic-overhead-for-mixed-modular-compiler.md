# Linear dyadic overhead in the mixed-modulus strong tournament compiler

Let M=2^k W with W odd. The normalized Hamilton count K=(H−1)/2 of a strong tournament has every residue modulo M at every fixed order
```
N ≥ C(1 + k + (log W)^2).
```
This replaces the O(k²) dyadic overhead in the [quadratic mixed-modulus compiler](https://github.com/eliottcassidy2000/each-problem/commit/5ccd259afd79a29892d046da9677146ef9b5efc9). In particular the dependence on k is linear for fixed W, and optimal in order for pure dyadic moduli within the one-cut-word carrier (r bits give at most 2^r different counts). No unrestricted integer coverage follows.

## The footer must cover z alone

In the guarded one-cut-word construction, the dyadic parts of K=f−z arise only from within-block z values: trailing zeros kill f modulo 2^k, and zero guards kill the cross terms. Therefore a usual dyadic read of K is not by itself a substitute for these footers. We need the pure quadratic statistic
```
z(w)=Σ_(i<j) 2^max(0,j−i−2) w_i w_j
```
to cover every residue modulo 2^k. A uniform word of length 11(k+1) does so, in fact with relative pointwise error at most 1/8. The proof below applies the distance matching idea to z without relying on a linear term in f.

Fix a nontrivial primitive character at conductor 2^t, 1≤t≤k. Set n=t+1. Within a physical segment of 11n positions, use four groups, each with an X arm and a Y arm of length n laid consecutively. Put n unused positions between consecutive groups. Condition on all unused bits and all bits outside the segment. The X and Y arms contain m=4n bits on each shore; these bits remain independent uniform. Cross-group coefficients are multiples of 2^t because their minimum distance is t+2. Within a group, in zero-based indices, the distance from X_i to Y_j is n+j−i. Thus the cross coefficients above the diagonal are zero modulo 2^t, and every diagonal coefficient is 2^(t−1).

Let A be the resulting cross matrix and M(X,Y)=exp(2πi a XᵀAY/2^t), with a odd. Rows are orthogonal. If two X strings differ, choose any group in which they differ and the last differing coordinate i in that group; the phase difference on Y_i has coefficient 2^(t−1) modulo 2^t, since earlier differences see zeros and later differences are absent. Summing over that bit cancels exactly. Each row has squared norm 2^m, so the matrix has operator norm 2^(m/2). Within-shore phases and terms from conditioned bits are unit-modulus factors on their own shores. Cauchy–Schwarz now gives the character bound 2^(−m/2)=2^(−2(t+1)). Averaging over conditioned bits does not change the bound, and summing all nontrivial characters gives
```
Σ_(t=1..k) 2^(t−1)·2^(−2(t+1)) < 1/8 .
```
Fourier inversion proves the claimed pointwise support. This is a length guarantee, not a polynomial-in-k search algorithm for the footer word.

## Assembly

Use two fixed-length 11(k+1)-bit footers. For each choice of the main X and Y banks choose a footer of the required z residue on its own side, e.g. the lexicographically least such word. The proof of the [mixed-modulus compiler](https://github.com/eliottcassidy2000/each-problem/commit/5ccd259afd79a29892d046da9677146ef9b5efc9) only needs a fixed-length footer that depends on its own side. It still prices the odd coupling by one scalar. All guards together cost O(k+1) because the number of main blocks is fixed, and the [exact nine-clock founder](https://github.com/eliottcassidy2000/each-problem/commit/00526eb1d225074aea5a233417cd1b95150d57b9) or the eight stretched pulses also fit in O(k+1). The odd forward/reverse bank costs O((1+log W)^2), and further trailing zeros allow every larger order. The leading 1 still forces strongness. The [physical separated-bit clock](https://github.com/eliottcassidy2000/each-problem/commit/751d4c6424d9585bb6b3df60285a6cc3012540f6) is a different, adjacency-forbidden provenance restriction; the arbitrary bits of this footer are not asserted to lie in that clock.

Archive lenses: [Smith layers of dyadic rectangles](https://github.com/eliottcassidy2000/math/commit/82dabf51c12783d1950286b44c24710509be0676) suggests pricing a literal triangular block rather than its ambient rank; [structured projection-defect probes](https://github.com/eliottcassidy2000/math/commit/5c56c586dadce55caa7464079b6bca3f2a5788dc) retains one differing coordinate before forgetting the rest; [principal self-converse paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c) keeps a named path observer rather than the whole count.

The replay checks 43,434 conductor-row cancellations and 25,720 finite reachability transitions. The observed shorter first complete z lengths for k=1,…,8 are 2,4,6,7,9,11,11,13; the theorem does not assume these empirical lengths continue.

```js
const assert=x=>{if(!x)throw Error('certificate')};
const ans=[];let rowChecks=0,edges=0;
for(let t=1;t<=7;t++){
 const Q=1<<t,n=t+1,C=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>(1<<Math.max(0,n+j-i-2))%Q));
 for(let a=0;a<1<<n;a++)for(let b=0;b<a;b++){
  const j=31-Math.clz32(a^b);let u=0;
  for(let i=0;i<n;i++)u+=(((a>>i)&1)-((b>>i)&1))*C[i][j];
  assert((u&(Q-1))===Q/2);rowChecks++;
 }
}
for(let k=1;k<=8;k++){
 const Q=1<<k,S=2*Q,full=Q-1;let cur=new Uint8Array(S*Q);cur[0]=1;
 for(let L=1;L<=11*(k+1);L++){
  const f=new Uint8Array(S*Q);
  for(let x=0;x<cur.length;x++)if(cur[x]){
   const r=Math.floor(x/Q),z=x&full;
   f[((r<<1)&(S-1))*Q+z]=1;
   f[(((r<<1)|1)&(S-1))*Q+((z+Math.ceil(r/2))&full)]=1;
   edges+=2;
  }
  cur=f;const Z=new Set();for(let i=0;i<cur.length;i++)if(cur[i])Z.add(i&full);
  if(Z.size===Q){ans.push([k,L]);break;}
 }
}
assert(ans.length===8);console.log({rowChecks,edges,firstZLengths:ans});
```
