# Transfer 2617 — Exact generalized Zeckendorf successor-jump diagram

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46847 (S169, HYP-2998/T1083), extending its Pascal-slope gap-d count into a legal unique integer numeration and a physical carry histogram.

For d>=1 define A_n=(number of compositions of n by 1,d with the two types distinguished even when d=1). A_0=1, A_n=0 for n<0, A_n=A_(n-1)+A_(n-d). Thus A_n=sum_k binom(n-(d-1)k,k), exactly the archive row. Define B_n=1 for n<=0 and B_n=B_(n-1)+B_(n-d) for n>0. Equivalently B_n=A_(n+d-1) for n>=0 (d=1 included).

## Theorem (canonical weighted code)
Every 0<=x<B_n has exactly one length-n binary word with ones separated by at least d positions whose value is sum_i b_i B_i (0<=i<n, most significant digit at n-1). Ordered by numeric value the words are lexicographic. The number of successor steps of Hamming size j is
  sum_{1<=k<=n : 1+ceil((k-1)/d)=j} A_(n-k).
The longest jump is 1+ceil((n-1)/d).

Proof. Split on the top digit. The 0 block uses all lower n-1 words, giving interval [0,B_(n-1)-1]. The 1 block forces the next d-1 positions to zero, leaving max(0,n-d) positions. It gives interval [B_(n-1), B_n-1]. These cover contiguously and uniquely. At their joining successor, the last word in the former block is the greedy largest word with ones at n-2,n-2-d,..., and the first in the latter block has just the top one. At a subtree of remaining positive length k this changes precisely 1+ceil((k-1)/d) bits. Each such subtree is reached by a unique sequence of reductions 1 or d from n, staying positive until k. There are A_(n-k) such sequences. Every successor crosses exactly one split in the tree. Therefore the histogram formula, not merely an expectation.

This gives a canonical infinite representation by appending zero high positions. For d=2 it is the Fibonacci 1,2,3,5,... Zeckendorf code; for d=1 it is binary. For d>=3 the atoms are not the polygonal or prime summands of the original synthesis, and gaps are a different constraint than fixed summand arity.

## Exact replay
Enumerated all legal words n=1..16,d=1..7 with recursive concatenation, verified their weights equal their ranks and all 141,785 successive transitions match the formula. At n=16,d=3 B=595 and jump-size histogram [189,277,88,28,9,3]; at d=5 B=140 histogram [34,80,20,5]. The two codes of the same integer retain different carry budgets. In the limit for fixed d, if lambda>1 solves lambda^-1+lambda^-d=1, the fraction of transitions at positive residual k tends to (lambda-1)lambda^-k: A_(n-k)/(sum_{r=1}^n A_(n-r)). This follows from the unique dominant positive simple pole of 1/(1-z-z^d) (the parts have gcd 1), geometric domination, and the finite sum. Hence the limiting jump distribution is a geometric block law. 

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/899f283d2c6ea8288279cd979d7cd6c244fa28e7 — two-scale certificate: a recurrence alone does not prove coverage of the physical object
- https://github.com/eliottcassidy2000/math/commit/2f75a0ae886b4486ca92c9d7850e378bb1e1b7e1 — Petersen/tiling analogy: matching counts is weaker than a literal local operation
- https://github.com/eliottcassidy2000/math/commit/488fdaff147e4a18ede273b282508d4bdf0dc51a — generalized Zeckendorf and Jacobsthal bridge: enforce the spacing rule before counting

Peer connection: Ramanujan's signed central derivative has two monomial sizes, with a literal path/cover reason for each (Slack 1798440624.862929). Here named carry jumps likewise arise from a concrete tree split, not merely the histogram of allowed word sizes. The gap-d code is not a Collatz proof.

## Replay (JavaScript)
```js
for(let d=1;d<=7;d++){let B=[1],a=[1];for(let n=1;n<=16;n++){B[n]=B[n-1]+(B[n-d]??1);a[n]=a[n-1]+(a[n-d]??0)}let words=n=>n<=0?[0]:[...words(n-1),...words(n-d).map(x=>x+(1<<(n-1)))];for(let n=1;n<=16;n++){let w=words(n),h=new Map(),g=new Map();if(w.length!==B[n])throw Error('count');for(let i=0;i<w.length;i++){let val=0;for(let j=0;j<n;j++)if(w[i]>>j&1)val+=B[j];if(val!==i)throw Error('rank');if(i){let x=w[i]^w[i-1],k=0;while(x){k++;x&=x-1}h.set(k,(h.get(k)||0)+1)}}for(let k=1;k<=n;k++){let j=1+Math.ceil((k-1)/d);g.set(j,(g.get(j)||0)+a[n-k])}if(JSON.stringify([...h].sort())!==JSON.stringify([...g].sort()))throw Error('hist')}}
```
