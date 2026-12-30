# S609 independent self-converse local Hamilton replay and growing separated subclass

The S609 restricted question is whether Hamilton path counts distinguish self-converse (SC) locally transitive tournaments of a given order. The [reviewed complemented necklace and converse refinement](https://github.com/eliottcassidy2000/each-problem/commit/ccfea22b94479eb686e791b84f96350e56998589) gives actual isomorphism classes via bit words w of length n, T cyclic shift with complementation at the seam; for i<j, arc i→j iff w_i=w_j. Converse represented by reversing the word. We independently executed a subset Hamilton recurrence using incoming neighbors, with exactly one representative per SC orbit. No two distinct SC classes had equal H within the same order through n=16.

|n|SC classes|distinct H|minimum|maximum|
|--:|--:|--:|--:|--:|
|3|2|2|1|3|
|4|2|2|1|5|
|5|4|4|1|15|
|6|4|4|1|45|
|7|8|8|1|175|
|8|8|8|1|653|
|9|16|16|1|3267|
|10|16|16|1|15565|
|11|32|32|1|93027|
|12|32|32|1|531141|
|13|64|64|1|3711175|
|14|64|64|1|24855901|
|15|128|128|1|198464295|
|16|128|128|1|1522320909|

Every DP entry is integer ≤16!<2^53, including sum over endpoints, so Number arithmetic is exact.

```js
let result=[];
for(let n=3;n<=16;n++){let N=1<<n,visited=new Uint8Array(N),T=w=>(w>>>1)|((1-(w&1))<<(n-1)),R=w=>{let x=0;for(let i=0;i<n;i++)x=(x<<1)|(w>>i&1);return x},SC=[];
for(let w=0;w<N;w++)if(!visited[w]){let orb=[],x=w;do{orb.push(x);visited[x]=1;x=T(x)}while(x!==w);if(orb.includes(R(w)))SC.push(w)}
let dp=new Float64Array(N*n),hs=new Map,small=Infinity,large=0;
for(let w of SC){let incoming=new Uint32Array(n);for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j&&(i<j?((w>>i&1)===(w>>j&1)):((w>>i&1)!==(w>>j&1))))incoming[j]|=1<<i;
dp.fill(0);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;
for(let M=1;M<N;M++){let ends=M,base=M*n;while(ends){let bit=ends&-ends,j=31-Math.clz32(bit),prev=M^bit,Ps=prev&incoming[j];if(prev){let sum=0,b=prev*n;while(Ps){let v=Ps&-Ps;sum+=dp[b+31-Math.clz32(v)];Ps^=v;}dp[base+j]=sum;}ends^=bit;}}
let H=0;for(let i=0;i<n;i++)H+=dp[(N-1)*n+i];if(!Number.isSafeInteger(H))throw Error("precision");if(hs.has(H))throw Error(JSON.stringify({n,H,w,other:hs.get(H)}));hs.set(H,w);small=Math.min(small,H);large=Math.max(large,H)}
let row={n,classes:SC.length,minH:small,maxH:large,unique:hs.size};result.push(row)}
console.log(result)
```

## A growing all-order restricted family (proved, not conjectural)

For fixed n define T_(n,a)=C3[TT_a,TT_a,TT_(n−2a)], with a≥1 and n−2a≥1. Here A→B→C→A cyclically and each block internally transitive. Every in- or out-neighborhood is an ordered union of transitive pieces, so the tournament is local. An anti-isomorphism swaps the equal A and B blocks and fixes C, reversing the order inside each block. Hence it is SC.

A directed Hamilton path travels through monochromatic runs in cyclic block order. If the numbers of runs are r_A,r_B,r_C, then r_A,r_B≤a and r_C≤a+1 (between two C runs a complete A,B passage is necessary), so at most 3a+1 runs. A fixed sequence has weight ∏ r_i! S(s_i,r_i), where S is the Stirling number of the second kind: assign the s_i distinct vertices surjectively to their r_i consecutive runs, then order each run uniquely by the transitive order. The weight is at most a^(2a)(a+1)^(n−2a) by dropping surjectivity. There are at most 3(3a+1) possible sequences, determined by run count and initial block. Thus
    H_(n,a) ≤ (9a+3) a^(2a) (a+1)^(n−2a).

For a+1 write t=a+2≥3, c'=n−2t+2. The Hamilton paths with sequence C,A,B,C,A,B,...,C ending in C use t C-runs and t−1 singleton A runs and B runs. Choose any fixed order for the t−1 individual A and B vertices; choosing surjective assignments of the C vertices to their t runs gives at least t^c'−t(t−1)^c', by a union bound on an empty run. This is ≥t^c'/2 whenever c'≥t log(2t).

For n≥8t² log t that last condition holds. The old upper bound is at most 9 t^(2t+1)(t−1)^n, so
    H_(n,a+1)/H_(n,a) ≥ (t/(t−1))^n / (18 t^(4t−1)) > 1,
using log(t/(t−1))≥1/t, hence the logarithm of the lower bound is ≥n/t−(4t−1)log t−log18>0. All three block sizes are positive under these assumptions.

Therefore at every n, the members with a in an initial integer range satisfying 8(a+1)^2 log(a+1)≤n (along with the initial a=1 when n≥3) have pairwise distinct Hamilton counts, strictly increasing with a. The size of this separated SC local subclass is Ω(sqrt(n/log n)). This is a quantitative all-order restricted result, not injectivity on arbitrary SC local necklaces or Chan–Pak.

The finite census remains exactly that: absence of collisions through order16 cannot establish global injectivity.
