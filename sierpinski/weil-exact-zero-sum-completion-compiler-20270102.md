# Exact marked zero-sum completion compiler at every length

This answers the short-sequence question following [Riemann's actual 24737 norm-class computation and long completion theorem](https://github.com/eliottcassidy2000/each-problem/commit/bba2974a46b5a54fad2654fcbcf59a17a45c9ceb). The previous threshold of 23 blocks from Savchev–Chen and [higher-block tariff](https://github.com/eliottcassidy2000/each-problem/commit/795ab13fe913e9d2d671b66425e40950f32e9701) can be sharpened to exact abstract maxima of 17 and 13, with no lower-length restriction.

## Compiler

Let A be a given nonempty proper marked portion of a potential minimal zero-sum sequence in a finite abelian group G of order h (the actual quotient class group). If A already includes a nonempty zero-sum subsequence, no proper minimal completion exists. Otherwise let S be the distinct subset sums of A, including 0. A new term a can be appended while remaining zero-sum-free precisely when −a∉S, and the new state is S∪(S+a). This state, not individual multiplicities or order, determines the admissible future extensions.

Every admissible move strictly increases |S|: if S+a=S, translate repeatedly by −a and use 0∈S to get −a∈S, contradiction. Hence this is a finite DAG of at most 2^(h−1) states and maximum path depth h−|S|. Starting at the literal bank, compute depth frontiers as sets of subset-sum sets; do not merge different depths when counting the maximum. If d is the last nonempty depth, the maximum total length of a minimal zero-sum completion containing A is exactly |A|+d+1. Proof: remove any one term outside A from a minimal completion; the remaining sequence is zero-sum-free, so its additional length is at most d. Conversely append any longest path's terms to A, then one final term equal to minus the total sum. The full sum is nonzero before that last term, and only the full subset can have the total sum (otherwise its nonempty complement has zero sum). Thus this closes a minimal zero-sum sequence, of the claimed length. This is an exact all-length *abstract* completion theorem, but the completion may use class labels that are not actual prime-power blocks of the number.

## Actual marked class banks, independent replay

For k=24737 and odd n, the parity field Q(√−49474) has oriented quotient Cl/Cl[2] cyclic order45 as in the linked source. Independently reproduced the 45-class cyclic chart by reducing the forms from the successive doubled powers of the oriented 7-ideal (r=3 mod7), with all 45 distinct; reproduced all the source's listed prime powers and quotient classes using Hensel lifts, not a recomputation of all class numbers. At n=1023 the actual bank (7,149,359) has coordinates (1,25,39); at n=6399 the bank (7,11,929,68711) has coordinates (1,12,39,17), every valuation one. At n=2031 the class pair 25,20 from 43159 and59263 sums to zero.

For the first two banks, exact unpruned depth-frontier sizes in C45:

    n=1023: 1,37,563,2454,1138,341,126,79,48,26,13,7,3,1,0
    n=6399: 1,30,214,83,45,19,11,3,1,0

The abstract maxima are **17 and 13** respectively, compared to the previous common-frame bound 23 for each. For the 6399 bank a maximizing sequence is (1,12,39,17,17,23,23,23,23,23,23,23,23), with total 270≡0 mod45 and no proper nonempty zero-sum selection. A unique-norm term with at least 14 actual prime-power blocks at n=6399 would therefore be impossible; this is not a claim it has ≥14 blocks. A second principal norm root gives a nontrivial factor in the established oriented setup.

Unpruned exact replay:
```js
const h=45,mask=(1n<<45n)-1n;
const rot=(s,a)=>((s<<BigInt(a))|(s>>BigInt(h-a)))&mask;
for(const A of [[1,25,39],[1,12,39,17],[1,15,40,17,12,25,20]]){
 let s=1n,ok=true;
 for(const a of A){if((s>>BigInt(h-a))&1n){ok=false;break} s|=rot(s,a)}
 if(!ok){console.log(A,"no proper completion");continue}
 let X=new Set([s]),L=[1];
 while(X.size){let Y=new Set;for(const s of X)for(let a=1;a<h;a++)
  if(!((s>>BigInt(h-a))&1n))Y.add(s|rot(s,a));L.push(Y.size);X=Y}
 console.log(A,L,A.length+L.length-1)
}
```

The exact receiver can be used below the half-order range of the common-unit index theorem; the price is potentially exponential in h. Each actual partial block chart is reusable, and enlarging the marked bank can only decrease admissible full completions. The subset-sum count alone is not the state, as different same-sized S can have different allowed signed extensions. No positive prime witness or Sierpiński minimality proof follows.
