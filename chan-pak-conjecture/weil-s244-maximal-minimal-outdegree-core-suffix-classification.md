# S244 transfer: all-order equality-core reduction and exact largest k=3 core census

[Source THM-5116 proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session244_even_gap_anchoring_20261110/logic/ROUND3.md) gives the sharp maximum order n=(k+1)(k+2)/2 of an inclusion-minimal tournament of minimum outdegree k, via a degree-k set S. This note characterizes all equality candidates by a smaller *weighted suffix peeling* test. It also counts all labelled largest k=3 cores at order10 without enumerating 2^45 tournaments.

## Equality reduction

Let S be the literal set of vertices of outdegree exactly k in an inclusion-minimal core of maximal possible order n. Equality in the source inequality n<= (k+1)s-s(s-1)/2 forces s=|S| in {k+1,k+2}. Also every outside vertex has exactly one incoming arc from S: minimality implies at least one such arc, and equality gives exactly n-s arcs from S to its complement. Call the unique tail its owner. For each u in S its owned vertex count is exactly k-d_S^+(u). Every outside vertex beats all other members of S.

Conversely take any tournament on s=k+1 or k+2 vertices with all d_S^+<=k and form exactly that owner extension with arbitrary tournament O on the owned vertices. Require all outside vertices to have original degree >k, so that S is indeed the entire degree-k set. This last condition is automatic at s=k+2 and says O has minimum outdegree >=1 at s=k+1. The constructed T has minimum outdegree k and maximal order. The following test is exact for whether it is inclusion-minimal.

Any induced subgraph of T with minimum degree at least k that keeps some u in S must keep every one of u's original outneighbors (its degree in T is exactly k). Therefore its intersection S' with S is closed under outgoing arcs in S: it is either empty or a terminal suffix of the uniquely ordered strong components of S. It must also retain all owned vertices of S'. For a vertex v of O, define its remaining required outdegree *within O* by
    t_v(S')=k-|S'|+[owner(v) in S'].
This follows because v beats exactly |S'|-[owner in S'] members of S'.

For each proper suffix S' (including empty), iteratively peel outside vertices failing their individual threshold t_v(S') until a greatest surviving set O* remains. It is the greatest because any subset satisfying the thresholds is preserved throughout the peeling. A forbidden proper induced minimum-k subgraph exists iff this greatest surviving set contains all owners' required vertices and S' union O* is nonempty. Indeed, a qualifying O* produces such a subgraph, since all retained S' keep their original outneighbors. Conversely any qualifying subgraph has precisely this shape and its outside subset lies in O*. The full S'=S forces every outside vertex, hence gives the whole graph and is not tested.

Therefore the candidate is inclusion-minimal iff every one of these proper suffix tests fails. This is an all-order characterization, at most s tests on the smaller outside board, rather than searching arbitrary subgraphs.

In particular, if S is strong, the only proper suffix is empty. Then maximal minimal cores with that S are *exactly* the stated owner extensions whose outside tournament is outdegree-(k-1)-degenerate (and meets the original strict outside-degree condition). The source's transitive outside construction is one special case; nontransitive outside carriers are possible. For larger S, the threshold test handles nonstrong S without assuming propagation through all low-degree vertices.

## Exact k=3 maximal cores

At n=10 the possibilities are s=4,m=6 and s=5,m=5. Enumerate all labelled S of its size with outdegree<=3. Put outside vertices in a canonical owner order (demand 3-d_i), enumerate labelled O of size m with the strict outside degree condition, and apply the suffix test. To count ALL labelled T with a fixed specified set S, multiply each passing O count by m!/product of factorials of owner demands. Finally multiply by binom(10,s), because the degree-3 set S is intrinsic and distinct choices cannot double-count.

|s|eligible S|canonical owner-ordered candidates|passing|weighted for fixed S|all labelled|
|--:|--:|--:|--:|--:|--:|
|4|64|1,703,936|850,912|140,448,000|29,494,080,000|
|5|704|720,896|719,936|30,382,720|7,656,445,440|

Hence exactly **37,150,525,440 labelled** inclusion-minimal minimum-outdegree-3 tournaments achieve the ten-vertex order bound. This is NOT an isomorphism class count. Among the owner-ordered pass bank, 638,976 (s4) and 557,056 (s5) have S strong; hence equality need not have a strong low-degree set. An explicit s4 nonstrong-S witness has S rows [10,0,3,6], outside rows [4,1,2,7,15,31] and owners [0,1,1,1,2,3]. It is not merely the source's strong-S construction.

## Exact replay (no randomness needed)

```js
function T(n,b){let out=Array(n).fill(0),e=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(b>>e++&1)out[i]|=1<<j;else out[j]|=1<<i;return out}
const pc=Array.from({length:64},(_,i)=>i.toString(2).split("1").length-1);
function fact(x){let a=1;for(let i=2;i<=x;i++)a*=i;return a}
for(let s of [4,5]){
 let k=3,n=10,m=n-s,Sfull=(1<<s)-1,Ofull=(1<<m)-1,pass=0,weighted=0,Os=[];
 for(let c=0;c<1<<(m*(m-1)/2);c++){
  let O=T(m,c);if(s===k+1&&O.some(x=>x===0))continue;Os.push(O)
 }
 for(let b=0;b<1<<(s*(s-1)/2);b++){
  let S=T(s,b),deg=S.map(x=>pc[x]);if(deg.some(x=>x>k))continue;
  let own=deg.flatMap((x,i)=>Array.from({length:k-x},()=>i)),
  mult=fact(m)/deg.reduce((z,x)=>z*fact(k-x),1),suffix=[];
  for(let z=0;z<Sfull;z++)if(S.every((row,i)=>!(z>>i&1)||!(row&~z))){
   let forced=0;for(let i=0;i<m;i++)if(z>>own[i]&1)forced|=1<<i;
   suffix.push({z,forced,thr:own.map(i=>k-pc[z]+(z>>i&1))})
  }
  let local=0;
  for(let O of Os){
   let minimal=true;
   for(let {z,forced,thr} of suffix){
    let R=Ofull;while(true){
     let W=R;for(let i=0;i<m;i++)if(R>>i&1&&pc[O[i]&R]<thr[i])W&=~(1<<i);
     if(W===R)break;R=W
    }
    if((R&forced)===forced&&(R||z)){minimal=false;break}
   }
   if(minimal)local++
  }
  pass+=local;weighted+=local*mult;
 }
 console.log(s,pass,weighted,weighted*fact(n)/(fact(s)*fact(n-s)));
}
```

Also checked the suffix test independently against complete peeling after each deletion at every 997th canonical candidate: 1,709 and 723 checks, respectively; all agreed. A separate random equality-candidate control at k=2..6 likewise agreed, but the proof is the exact suffix characterization.

This sharpens the graph grammar obstruction and retains actual ownership, not just scalar degrees. It does not classify the Hamilton-count image of the grammar or prove Chan–Pak.
