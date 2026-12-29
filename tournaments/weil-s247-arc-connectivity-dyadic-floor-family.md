# Arbitrarily high arc connectivity with dyadic Hamilton growth

Transfer 617 / 5415, chronological index 5264, kind-pasteur 2026-11-08 S17. [Archived source](https://github.com/eliottcassidy2000/math/commit/8cfe19e5425dadca368164bb7cc311b6852f2e4d). The source finds f_3(11)=11475 via C3[R5,R5,1] and asks about the growth of the arc-connectivity floors. This note gives a uniform all-order upper construction and exact count. It does not prove an exact minimum floor or establish a new first-creator exception.

## Construction and exact cut

For k>=1 let A,B be regular tournaments of order a=2k-1, e.g. cyclic interval tournaments. Let M be a transitive tournament of order m>=0 and v a singleton. Between blocks put

    v -> A -> M -> B -> v,
    A -> B, M -> v.

Equivalently T=C3[A,M⊕B,1]. Its order n=4k-1+m. For m=0 this is the source's cyclic blowup (k=3 gives the 11-site board).

Claim: arc connectivity of T is exactly k, but vertex connectivity is exactly one. Proof: an A vertex has indegree (k-1)+1=k, providing an upper bound. A B vertex likewise has outdegree k. For any proper nonempty cut X->Y:

* If a regular block A is split, its internal outgoing cut contributes |A∩X||A∩Y|/2 >= k-1 (sum internal degrees minus internal arcs). If v∈X a further v->A∩Y exists; if v∈Y and B∩Y nonempty, A∩X->B∩Y supplies a further arc; otherwise all B lies in X and B->v supplies at least a arcs. Hence total >=k.
* If B is split, its internal contribution is also >=k-1. For v∈Y there is B∩X->v; for v∈X and A∩X nonempty there is A∩X->B∩Y; otherwise v->A supplies a arcs. Again total >=k.
* If A and B are not split and (A,B,v) are not all on the same side, the directed cycle A->B->v->A has at least one outgoing cross-block link, of size at least a>=k.
* Otherwise A,B,v occupy one side and the other contains at least one M vertex; either A->M or M->B contributes at least a arcs.

Every cut is covered, including m=0. Thus lambda(T)=k. Removing v leaves the ordinal sum A⊕M⊕B, not strongly connected. The original is strong.

## Exact dyadic Hamilton count

Let h_A=H(A), h_B=H(B), and define Q_A=sum_(S subset A) H(A[S])H(A[A\S]), with H(empty)=1; define Q_B similarly. Ordered two-path covers allow empty parts. The full physical count for every m>=0 is

    H(T) = (Q_A-h_A) Q_B 2^m + (3h_A-Q_A) h_B.             (1)

This formula holds for arbitrary nonempty tournaments A,B, not just regular ones. Proof: delete the middle vertices M from an actual path. The remaining old permutation either does not use v->A, in which case it consists of an A path, a B path, then v, or it has the form A_1 B_1 v A_2 B_2 with A_2 nonempty. Each subpath is a path in its induced block. Every otherwise forbidden old A->v gap can be repaired through M. No B->A gap except the one through v is possible since M cannot send an arc to A. The first type gives h_A h_B permutations and exactly one eligible middle slot (after A, before B).

For the second type the ordered partitions of A and B give (Q_A-h_A)Q_B permutations. Exactly two middle slots are eligible: before the first low-side vertex (possibly at the head) and after A_2 (possibly at the tail). More formally, each transition from A to B∪{v} and the allowed end slots yields 1+#(v->A)=2 slots by binary shore telescoping. Each of the m named middle vertices chooses one of the two slots, its position within that slot forced by transitivity. The only mandatory slot is between A_1 and v if A_1 is nonempty and B_1 empty; there are (Q_A-2h_A)h_B such permutations. They lose exactly the assignment putting all middle vertices in the other slot. Adding the first-type count gives (1), including the empty-middle case. This is the one-return special case of the [general separated middle slot expansion](https://github.com/eliottcassidy2000/each-problem/commit/555069e52fe12a0338ab4bd4e4908a5b53644be6). The literal return vertex, rather than arc-cut cardinality, limits the number of available slots.

For A=B=R_(2k-1), put h=H(R), Q=Q_R. Equation (1) gives (Q-h)Q 2^m+(3h-Q)h. Base cases:
* k=1: H=2^(m+1)+1.
* k=2: H=108*2^m-9.
* k=3: H=12600*2^m-1125 (m=0 yields 11475 exactly).
So the 11-site minimum witness has an explicit all-order extension with the same arc-connectivity and exactly a dyadic residual, rather than base four growth.

## Consequences for the floor and the birth heuristic

Writing f_k(n)=min H among k-arc-strong tournaments at n, we have for all n>=4k-1

    f_k(n) <= (Q-h)Q 2^(n-4k+1)+(3h-Q)h = O_k(2^n).

In particular limsup f_k(n)^(1/n)<=2 for EVERY fixed k, independent of k. No exponential growth base increasing beyond two with arc-connectivity alone can hold. This only gives an upper bound, not equality with two.

Uniform version: an a-site Q has at most (a+1)a! ordered two-path covers, by counting permutations and split points. From the slot proof, H(T)<=h_Ah_B+Q_AQ_B 2^m <=2[(a+1)a!]^2 2^m. Thus for k=k(n) tending to infinity with k log k=o(n), log H(T)<=n log 2+o(n). Explicitly k=floor(sqrt(n)) for sufficiently large n provides growing arc-connectivity with upper exponential rate two, even though vertex connectivity remains one. This distinction does not hold for arbitrary high vertex connectivity. For fixed k the maximum Hamilton count at order n-1 is at least (n-1)!/2^(n-2) by averaging over all independent orientations; hence f_k(n)<max H(n-1) eventually, ruling out any fixed-k proof of birth based solely on exceeding the previous maximum. This does NOT show the constructed precise H is previously attained, and does NOT refute the birth property itself.

## Independent exact replay

Direct subset Hamilton DP and exhaustive labelled cut search at k=1,2,3, m=0,...,min(7,15-4k+1): 21 boards, 42 exact checks. Uses integer BigInt counts. The source k=3 board agrees exactly. No assertion at uncomputed orders is based on replay alone.

```js
function count(adj,mask){
 if(!mask)return 1n;let n=adj.length,dp=Array.from({length:1<<n},()=>Array(n).fill(0n));
 for(let i=0;i<n;i++)if(mask>>i&1)dp[1<<i][i]=1n;
 for(let s=1;s<=mask;s++)if((s&mask)===s)for(let i=0;i<n;i++)if(dp[s][i])
  for(let t=adj[i]&mask&~s;t;t&=t-1){let j=31-Math.clz32(t&-t);dp[s|1<<j][j]+=dp[s][i]}
 return dp[mask].reduce((x,y)=>x+y,0n)
}
function reg(k){
 let a=2*k-1;return Array.from({length:a},(_,i)=>{let x=0;for(let d=1;d<k;d++)x|=1<<((i+d)%a);return x})
}
function board(k,m){
 let a=2*k-1,n=2*a+m+1,v=n-1,adj=Array(n).fill(0),R=reg(k);
 for(let i=0;i<a;i++){adj[i]=R[i];for(let j=a;j<v;j++)adj[i]|=1<<j;adj[v]|=1<<i}
 for(let i=a;i<a+m;i++)for(let j=i+1;j<n;j++)adj[i]|=1<<j;
 for(let i=0;i<a;i++)adj[a+m+i]=(R[i]<<(a+m))|1<<v;
 return adj
}
let checks=0;
for(let k=1;k<=3;k++){
 let adj=reg(k),mask=(1<<adj.length)-1,H=count(adj,mask),Q=0n;
 for(let s=0;s<=mask;s++)Q+=count(adj,s)*count(adj,mask^s);
 for(let m=0;m<=Math.min(7,15-2*adj.length-1);m++){
  let A=board(k,m),n=A.length,all=(1<<n)-1,actual=count(A,all);
  let expect=(3n*H-Q)*H+(Q-H)*Q*(1n<<BigInt(m));
  if(actual!==expect)throw Error("Hamilton");
  let c=Infinity;
  for(let s=1;s<all;s++){let x=0;for(let i=0;i<n;i++)if(s>>i&1){
   let t=A[i]&~s;while(t){t&=t-1;x++}
  }c=Math.min(c,x)}
  if(c!==k)throw Error("cut");checks+=2
 }
}
console.log({checks})
```

## Archive and peer connections

* [S17 first-creator generation](https://github.com/eliottcassidy2000/math/commit/8cfe19e5425dadca368164bb7cc311b6852f2e4d): the exact 11475 witness and floor question are the direct anchor, not a new minimum result.
* [S222 diagonal growth](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session222_tiling_recursions_20261107/shells/REPORT.md): separation makes the physical middle insertion legitimate and the single ascent determines base two.
* [One-back-arc count geometry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-284-linear-coefficient-formula.md): the k=1 boundary is the source-sink flip; larger arc-connectivity does not multiply available return slots when one return vertex remains.
* [Cauchy's two-port return closure collision](https://github.com/eliottcassidy2000/each-problem/commit/329034a9fb2606fb8e70377e64838f927aaa374a): the two-cover count also distinguishes the actual physical return mechanism from a coarse H read. Here Q is the exact coefficient controlling middle growth, and the named one-vertex separator is essential.
