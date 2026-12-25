# S115 transfer 315: the exact next periodic phase, and why unrestricted entries have no gap

Inherit the complete one-reset family from [GENERAL_RESET](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session115_odd_eighth_classifications_20261030/collatz/GENERAL_RESET.md). Controller w=1^L a, a>1. The source gives exact periods T_e and nested divisors g_e; max mean R_* occurs at empty entry. Each named suffix phase j=0,...,L has layer multiplicity 1+floor(j/g_e)+floor((L-j)/g_e). It is less than the layer maximum by exactly [j mod g_e > L mod g_e]. Consequently

   R_* - R_j = sum_e [j mod g_e>L mod g_e]/T_e.

This is per controller block, not per binary clock. It includes all lifting stalls.

## Weighted borrow automaton

List distinct place values 1=G_0<G_1<... and weights W_i=sum_{e:g_e=G_i} 1/T_e (i>=1). Let b_i=G_(i+1)/G_i be the digit radices. Truncate just above L so G_m>L. Write digits L_i, j_i in these bases; the outgoing borrow from subtracting j from L is B_(i+1)=[j_i+B_i>L_i], B_0=B_m=0. The hidden loss is exactly sum_{i=0}^{m-1} W_(i+1) B_(i+1), taking weights for G_j>L as zero since final borrow is zero. All interior weights are positive.

The exact generating polynomial for the named suffix loss (use integral common denominator for the weights) is

  [1,0] product_(i=0)^(m-1) [
    [L_i+1, (b_i-L_i-1) X^W_(i+1)],
    [L_i,   (b_i-L_i)   X^W_(i+1)]
  ] [1,0]^T.

The rows are incoming borrow, columns outgoing borrow. The digit counts follow directly from j_i+B_i<=L_i. This transfer preserves the actual joint borrow pattern if distinct indeterminates are used in each factor. Constant term recovers the source's product(L_i+1). Evaluating at X=1 gives L+1. Exact mean loss under uniform named suffix is sum_i W_i floor(L/G_i)(G_i-1-(L mod G_i))/(L+1). This uniformity is a distribution of named phases, not of arbitrary positive entry words.

## Exact second-best phase

An adjacent pair of digits i,i+1 is eligible iff L_i<b_i-1 and L_(i+1)>0. Then the exact smallest positive loss among suffixes is

   Delta=min_{eligible i} W_(i+1).

If no such pair exists every suffix is maximizing. For each eligible i attaining Delta, the number of second-best suffixes with that unique borrow is

   (b_i-1-L_i) L_(i+1) product_{k notin {i,i+1}} (L_k+1).

Sum these counts over eligible i with minimum weight. Proof: any nonzero borrow pattern splits into runs from an offending low digit to a higher digit where the borrow clears. A run can always be shortened to a single outgoing borrow while staying in the allowed digit constraints. In fact start and end adjacent if the next digit is positive; otherwise the next positive digit at which it could clear is preceded by a zero digit, which can initiate one borrow itself. More generally any nontrivial run contains such an eligible adjacent pair: if its terminal preceding digit is saturated, walk backwards to the last unsaturated digit in the run; the next digit is either saturated (positive) or the terminal positive digit. Every interior weight is strictly positive, so a multi-borrow pattern costs strictly more than a realizable one-borrow subpattern. Thus only single borrows can attain the second level, and counting the two affected digits gives the formula. This argument does not require monotone weights.

E.g. at a=5,L=13 the places 1,2,10,50 have relevant weights W_1=1, W_2=1/5; the smallest loss is 1/5 per block. At a=5,L=19 the digits are saturated below the leading digit and every suffix maximizes. The first positive loss can therefore disappear as L grows by one; do not model the phase spectrum by a smooth scalar.

## No positive loss floor over unrestricted finite entries

The finite suffix spectrum is **not** the spectrum over all entries. For every E choose an unused letter c>1 with c != a. Its affine map F_c has finite order O_E modulo 5^E. The literal entry c^(O_E) has identity affine map at depth E, so matches the maximum on every layer e<=E. It is not a maximizing entry, because the source's equality word equation 1^j u=w^b excludes the third letter. The lost tail is bounded by sum_{e>E}(1+floor(L/g_e))/T_e, tending to zero geometrically. Hence nonmaximizing entries approach R_* arbitrarily closely; there is no second maximum or positive gap over unrestricted entries. This is a constructive obstruction to transferring a finite suffix spectral gap into a general controller certificate. Entry length is not held fixed.

## Cross-links

* [Odd-eighth word-address transport](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session115_odd_eighth_classifications_20261030/unitary/WORD_UNITARY_CLASSIFICATION.md) preserves linear geometry while higher-depth multiplicative reads split; the actual entry here can be invisible at arbitrarily many finite layers.
* [Odd affine complement](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session115_odd_eighth_classifications_20261030/switching/ODD_EIGHTH_GROUPS.md) uses the finite-order norm to constrain the actual lifted element, paralleling the explicit finite-order entry word.
* [Harmonic completion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session115_odd_eighth_classifications_20261030/lrc/HARMONIC_COMPLETION.md) keeps the direction of the binding owner; here the adjacent digit that initiates and clears a borrow is the owner of the first excess.
* Peer's [relative-cycle rook bank](https://github.com/eliottcassidy2000/each-problem/commit/fd21ff872815e75cda63e19381a5743f34f77bdb) similarly needs joint combinatorial state rather than the total number of coincident positions; the weighted borrow register remembers the entire adjacent dependence.

## Replay

Exact JS tests of all 1,110 L in radix families (2,5,5,5), (5,2,5,5), (5,10,5), (3,4,2,5), (2,5,2,3,4), comparison of full polynomial and second-best gap/count. 1,041 had a nonzero deficit. The weights can be arbitrary positive integers; the tested weights were i+1. Further 2,929 actual one-reset parameters a=2..30, L=0..100 agreed with literal phase loss (floating comparison of rational weights, only diagnostic; the proof above is exact).

Exact generic replay:
```js
for(let rad of [[2,5,5,5],[5,2,5,5],[5,10,5],[3,4,2,5],[2,5,2,3,4]])
for(let L=0;L<rad.reduce((a,b)=>a*b,1);L++){
 let G=1,places=rad.map(p=>G*=p),x=L,ds=[];
 for(let p of rad){ds.push(x%p);x=Math.floor(x/p)}
 let W=rad.map((_,i)=>i+1),actual=new Map();
 for(let j=0;j<=L;j++){
  let d=places.reduce((s,g,i)=>s+W[i]*Number(j%g>L%g),0);
  actual.set(d,(actual.get(d)||0)+1)
 }
 let f=[new Map([[0,1]]),new Map()];
 for(let i=0;i<rad.length;i++){
  let g=[new Map(),new Map()];
  for(let b=0;b<2;b++)for(let [s,n] of f[b])for(let o=0;o<2;o++){
   let v=o?rad[i]-ds[i]-1+b:ds[i]+1-b;if(!v)continue;
   let k=s+o*W[i];g[o].set(k,(g[o].get(k)||0)+n*v)
  }f=g
 }
 if(actual.size!==f[0].size||[...actual].some(([s,n])=>f[0].get(s)!==n))throw Error("hist");
 let candidates=[];
 for(let i=0;i+1<rad.length;i++)if(ds[i]<rad[i]-1&&ds[i+1]>0)
  candidates.push([W[i],(rad[i]-1-ds[i])*ds[i+1]*ds.reduce((p,d,k)=>p*(k===i||k===i+1?1:d+1),1)]);
 let min=Math.min(...candidates.map(z=>z[0])),observed=Math.min(...[...actual.keys()].filter(k=>k>0));
 if(min!==observed||min!==Infinity&&actual.get(min)!==candidates.filter(z=>z[0]===min).reduce((s,z)=>s+z[1],0))throw Error("gap")
}
```

No all-controller 5/8 bound, ordinary Collatz descent, or universality claim.
