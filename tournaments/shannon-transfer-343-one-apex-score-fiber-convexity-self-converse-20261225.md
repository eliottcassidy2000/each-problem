# Transfer 343 (KPS S18): exact one-apex score fibers and the non-self-converse endpoints

[Archived S18](https://github.com/eliottcassidy2000/math/commit/677da901c0992b411a6eae539499d8bb24a485d1) reports self-converse Hamilton maximizers within mixed symmetric score classes at small order. The general conjecture is explicitly about **all tournaments with a self-complementary score sequence**; here we resolve its strong transitive-spine one-apex restriction and show why this restriction cannot by itself prove the global claim.

## Exact score-fiber interval

Take n spine vertices in transitive order, indexed by their base score k=0,...,n−1 (physical order is decreasing k). Let b_k=1 when vertex beats apex. Thus its score is k+b_k; apex score d is number of zeros. Write C_k for the multiplicity of score k in the full tournament and a_k=k+1−sum_{i=0}^k C_i for k=0,...,n−1.

For any candidate apex score d the literal identity is
```
b_k=a_k+1[d≤k].
```
Indeed the number of spine scores ≤k equals k+1−b_k, and add the named apex if d≤k. Conversely a candidate d gives precisely this score list if all its b_k are binary; sum b_k=n−d follows from the total score n(n+1)/2, which gives sum a_k=0. Hence every valid one-apex score fiber is an integer interval:
```
L=max({0} ∪ {k+1:a_k=1}),   R=min({n} ∪ {k:a_k=−1}),
d∈[L,R].
```
If an a_k is outside −1,0,1 there are no realizations. For **strong** one-apex tournaments require first physical bit 0 and last 1. This means a_0=1, a_(n−1)=−1 for d∈[1,n−1]; those endpoint conditions ensure every candidate in the interval stays strong.

All words in the interval have the same fixed exterior; the variable positions (L through R−1 in base-score order) are zeros below d and ones above/equal d. In physical order they form a moving block 1^j0^(R−L−j). Decrementing d flips just the next site of that block from zero to one.

## Convex Hamilton profile, endpoint optimum

Recall H=1+sum w(j−i) over zero-to-one pairs in physical order, w(1)=2, w(r)=2^(r−1) for r≥2. The variable block 1^j0^(R−L−j) has no internal zero-to-one pairs at any step. Moving its boundary one site right increases H by
```
sum_{fixed left zero i} w(current−i)
 − sum_{fixed right one r} w(r−current).
```
Because w is nondecreasing, these increments are nondecreasing. Thus H is discrete convex in the named apex-score coordinate, so its maximum is attained at one of **two computable endpoints**; the entire one-apex score-fiber optimization needs no exhaustive binary search. For a strong board the first physical zero and last physical one are fixed exterior. At successive increments at least one of their distances crosses a strict part of the kernel if n≥5: both transitions could lie on the w(1)=w(2) plateau only at the two adjacent interior sites of a four-site spine. Hence the convexity is strict for n≥5 whenever three or more integer candidates exist.

## Symmetric score fibers and self-converse count

Self-complementary scores satisfy a_(n−1−k)=−a_k, so the feasible interval is [L,n−L] and H(d)=H(n−d) by reversing the spine and complementing its bits. A nonempty strong interval has a_k in {0,1} below the midpoint, with a_0=1, and the reflected negative values above. Conversely any such lower-half binary choices, with central a=0 if n is odd, give nonnegative score multiplicities C_k=1+a_(k−1)−a_k (extend a_(-1)=a_n=0 with the final boundary C_n=a_(n−1)+1), total n+1, and the exact words above. Thus there are 2^(floor(n/2)−1) distinct symmetric strong one-apex score sequences for n≥2.

Every directed triangle contains the apex; a second feedback vertex (one whose deletion is transitive) must be in every inversion triangle. Since the first/last spine pair is an inversion, it must be one of them. This is possible only for word 0^(n−1)1 or 01^(n−1), since otherwise there exist inversions avoiding either endpoint. These two special words represent the single-return tournament, which is self-converse by order reversal in the transitive-plus-backedge presentation. In every other strong board the apex is unique, so an anti-isomorphism fixes it, forces d=n/2, and conversely the central symmetric word is self-converse by reverse-complement.

For n=2m≥6 there are exactly 2^(m−2)−1 symmetric score sequences with L≥2 and L<m: there are 2^(m−2) choices excluding a_(m−1)=1, minus the all-zero choices away from a_0 (L=1). All contain a unique self-converse one-apex class at d=m; in **each** the two endpoint classes are non-self-converse and strictly beat the self-converse class in H. Not a general counterexample to maximizing over unrestricted tournaments.

Explicit family n=2m≥6: symmetric score multiset of 0^(n−2)11 has L=2, R=n−2, words
```
00 1^(n−2−d) 0^(d−2) 11.
```
The profile is 1+9·2^(n−4)+J(n−2−d)+J(d−2), with J(0)=0 and J(a)=3·2^a−2 for a≥1, by summing the outer-pair weights. At n=6 the three values are 47,45,47. In large even n the endpoint-to-central ratio tends to 4/3. This is a structural asymptotic gap *within the restricted stock*, not a global Hamilton extremal theorem. It supplies a named obstruction to the naive "symmetrize the apex" proof move.

## Checks

Enumerated all strong words at n=2,...,16 (32,767 words, 16,384 score fibers, 8,191 discrete convexity triples). The interval formula, strictness n≥5, and the counts of symmetric mixed-score failures all agreed. Replay:
```js
for(let n=2;n<=16;n++){
 let F=new Map;
 for(let m=0;m<2**n;m++){
  let b=Array.from({length:n},(_,i)=>m>>i&1);if(b[0]||!b[n-1])continue;
  let d=n-b.reduce((a,b)=>a+b),s=b.map((x,i)=>n-1-i+x).concat(d).sort((a,b)=>a-b),key=s.join(",");
  let H=1,P=0,prev=1;for(let x of b){if(x)H+=P+(prev===0?1:0);P=2*P+1-x;prev=x}
  let a=F.get(key)||[];a.push({d,H,word:b.join("")});F.set(key,a);
 }
 let sym=0,bad=0;
 for(let[key,a]of F){
  a.sort((x,y)=>x.d-y.d);let S=key.split(",").map(Number),A=Array.from({length:n},(_,k)=>k+1-S.filter(x=>x<=k).length);
  let L=Math.max(1,...A.map((x,k)=>x===1?k+1:0)),R=Math.min(n-1,...A.map((x,k)=>x===-1?k:n));
  if(a.length!==R-L+1||a.some((x,i)=>x.d!==L+i||x.word!==A.map((v,k)=>v+(k>=x.d?1:0)).reverse().join("")))throw Error("interval");
  for(let i=1;i+1<a.length;i++)if(2*a[i].H>a[i-1].H+a[i+1].H||n>=5&&2*a[i].H===a[i-1].H+a[i+1].H)throw Error("convex");
  if(S.every((x,i)=>x+S[n-i]===n)){sym++;if(n%2===0&&L>1&&L<n/2)bad++}
 }
 if(sym!==2**(Math.floor(n/2)-1)||n>=6&&n%2===0&&bad!==2**(n/2-2)-1)throw Error("symmetric");
}
```

Three archive lenses: [S90j one comparison and remembered state](https://github.com/eliottcassidy2000/math/commit/1b6235c6afb329b1bdfe0c34e4f4e1fbea2d6848) here becomes a single movable boundary bit, without adopting that session's unsupported universal analogies; [S76 Lucas parity of merged metagraph](https://github.com/eliottcassidy2000/math/commit/d6ca8d5287b8a7767708b4d6c67a45750ffbb059) distinguishes converse-fixed classes from paired ones; [S43 divisor-height integer cycle folding](https://github.com/eliottcassidy2000/math/blob/8489cdea5934e259b9b0eebd9bb30db849a1e101/05-knowledge/results/session43_observers_phase_guards_20261023/cycle-geometry/PROOF.md) reminds us a common read merges actual states without merging their incoming labels. The peer's [Hamilton gradient result](https://github.com/eliottcassidy2000/each-problem/commit/95e5181cfd39edac75ee905864b6a9312883e3f4) is a random-board score field; this is an exact deterministic score-fiber derivative with a different marked observer.
