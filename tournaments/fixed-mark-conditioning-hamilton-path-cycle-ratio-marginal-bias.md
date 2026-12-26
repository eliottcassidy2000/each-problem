# Fixed marked conditioning: first-order Hamilton path/cycle bias from the local marginals

Extension of [Lagrange's exact single-cover formulas](https://app.slack.com/archives/C0CR5PHT4LR/p1798269473477449?thread_ts=1798068356.969559&cid=C0CR5PHT4LR) and [Gauss's covering-pair law](https://github.com/eliottcassidy2000/each-problem/commit/245364ac80f374e9d7a25275268ce859162e0763). This is a ratio of conditional means, not a conditional expectation of the ratio. It does not assert Collatz convergence.

Let k fixed marked vertices be in a random tournament of order n. Allow any fixed distribution on the internal marked arcs. Independently, for each unmarked vertex x sample its k outgoing-from-mark bits (1 if marked vertex i points to x) from a fixed joint law, independently for different x. All unmarked-unmarked arcs remain fair and independent. Write p_i for the probability of bit i=1; assume 0<p_i<1 for all i. Put H for directed Hamilton paths, HC for directed Hamilton cycles counted up to rotation. Let h=n!/2^(n−1) and g=(n−1)!/2^n their unconditional means.

**Theorem.** With W=∏_i 4p_i(1−p_i) and J=Σ_i[1/(2p_i(1−p_i))−2],

E[HC]/g = W+O_k(1/n),

E[H]/h − E[HC]/g = WJ/n+O_k(1/n²),

n E[HC]/E[H] = 1/2 − J/(2n)+O_{k,p}(1/n²).

Constants may depend on fixed marked law; no uniformity in growing k or vanishing marginals. Correlations within an outsider's k-bit state influence the two means at first order individually but cancel from their difference to first order. The coefficient J is nonnegative, zero iff all marginals fair.

## Proof

A uniform cyclic ordering plus independent uniformly chosen cut produces a uniform linear ordering. For a specified cyclic order C, use normalized success weight w(C)=2^n Pr(all its arcs). For its cut path P use w(P)=2^(n−1) Pr(all its arcs). These average exactly to E[HC]/g and E[H]/h.

If the cut removes an edge between two unmarked vertices, weights are equal because that edge is independent fair. In all cases weights are bounded by 2^(2k): at most 2k edges touch a marked vertex, all others fair independent.

Call a cyclic ordering good when no two marked vertices lie at cyclic distance ≤2. A union bound gives bad probability ≤4 binom(k,2)/(n−1). Conditional on any ordering, the chance of cutting an incident edge is ≤2k/n. Thus the bad orders contribute O_k(n^-2) to the **difference** of average weights (rather than O(1/n), the error in either mean).

On good orders, all 2k adjacent unmarked vertices are different. By independent outsider states their contributions yield w(C)=W exactly, irrespective of marked internal arcs or correlations within a row. Cutting the incoming edge of i divides this weight by 2(1−p_i); cutting outgoing divides by 2p_i. Every other cut does not change w. Averaging over n cuts therefore gives w(P)−w(C) exactly WJ/n. Multiplying by probability of a good order changes it by O(n^-2), as required. The first formula follows by bounded weights on bad orders. Finally h=2ng, and taking the ratio of the two asymptotic means proves the final formula. QED.

## Cover-pattern specializations

If a mark u covers v (u→v and N^+(v)⊆N^+(u)), then each outsider's bits satisfy b_u≥b_v; for a collection of such relations the conditional law is uniform on their monotone patterns. The constraints among marks involve only the internal board and factor independently of the outsider rows. Thus:
- one cover: p=(2/3,1/3), W=64/81, J=1/2, coefficient −1/4 (Lagrange's result).
- common coverer for two victims: p=(4/5,2/5,2/5), W=9216/15625, J=31/24, coefficient −31/48. Common victim is the converse and has identical coefficient.
- ordered chain of three: p=(3/4,1/2,1/4), W=9/16, J=4/3, coefficient −2/3.
- disjoint cover pairs: additive J; r disjoint pairs give coefficient −r/4.
- common coverer of m victims: p_center=2^m/(2^m+1), p_leaf=2^(m−1)/(2^m+1), so the coefficient grows exponentially in m in the fixed-m asymptotic (not n-uniform).

Notice the first-order coefficient distinguishes the two-cover star from two disjoint covers and a chain, but does not distinguish common victim from common coverer. It is a strict local-marginal observer, even when the total number of imposed implications is the same.

## Exact finite replay

Enumerate only the named positions, not all tournament boards; internal marked board and outsider bit masks are counted with exact integers. Columns: case, n, number of ordered placements, numerator of EHC/g, numerator of EH/h, common denominator. The single-cover formula is independently checked at every listed n; star and chain counts give finite values as well.

```
cover 6 30 1104 1556 2430
star 6 120 624000 1594000 3750000
chain 6 120 49152 155648 491520
cover 8 56 2496 3012 4536
star 8 336 2757120 4577680 10500000
chain 8 336 245760 465920 1376256
cover 12 132 6816 7460 10692
star 12 1320 15194880 19300240 41250000
chain 12 1320 1560576 2087936 5406720
cover 24 552 32064 33092 44712
star 24 12144 181679616 197210512 379500000
chain 24 12144 20889600 22928384 49741824
```

```js
function bank(n,k,relations){
const allowed=Array.from({length:1<<k},(_,i)=>i).filter(m=>relations.every(([a,b])=>!((m>>b)&1)||((m>>a)&1)));
let pairs=[];for(let i=0;i<k;i++)for(let j=i+1;j<k;j++)pairs.push([i,j]);
const boards=Array.from({length:1<<pairs.length},(_,x)=>pairs.reduce((B,[i,j],l)=>{B[i][j]=!!(x>>l&1);B[j][i]=!B[i][j];return B},Array.from({length:k},()=>Array(k).fill(false)))).filter(B=>relations.every(([a,b])=>B[a][b]&&Array.from({length:k},(_,c)=>c).every(c=>c===a||c===b||!B[b][c]||B[a][c])));
const q=BigInt(allowed.length), D=BigInt(boards.length)*q**BigInt(2*k), pos=Array(n).fill(-1);let total=0n,cy=0n,pa=0n;
function weight(edges){
 let masks=Array(n).fill(0),ones=Array(n).fill(0),cons=[],touch=0;
 for(let [i,j] of edges){let a=pos[i],b=pos[j];if(a<0&&b<0)continue;touch++;
 if(a>=0&&b>=0)cons.push([a,b]);else{let ext=a<0?i:j,m=a<0?b:a;masks[ext]|=1<<m;if(a>=0)ones[ext]|=1<<m;}}
 let w=BigInt(boards.filter(B=>cons.every(([a,b])=>B[a][b])).length)*2n**BigInt(touch), count=0;
 for(let i=0;i<n;i++)if(masks[i]){count++;w*=BigInt(allowed.filter(x=>(x&masks[i])===ones[i]).length)}
 return w*q**BigInt(2*k-count);
}
let path=Array.from({length:n-1},(_,i)=>[i,i+1]),cycle=[...path,[n-1,0]];
function rec(j){if(j===k){total++;cy+=weight(cycle);pa+=weight(path);return}for(let i=0;i<n;i++)if(pos[i]<0){pos[i]=j;rec(j+1);pos[i]=-1}}
rec(0);return [total,cy,pa,D*total];}
let table=[];for(let n of [6,8,12,24])for(let [name,k,rel] of [['cover',2,[[0,1]]],['star',3,[[0,1],[0,2]]],['chain',3,[[0,1],[1,2]]]]){let [N,C,P,D]=bank(n,k,rel);if(name==='cover'&&(C*81n*BigInt(n-1)!==D*BigInt(64*n-200)||P*81n*BigInt(n*(n-1))!==D*BigInt(64*n*n-168*n+260)))throw 'cover discrepancy';table.push([name,n,N.toString(),C.toString(),P.toString(),D.toString()])}text(table);store('0717exact',table);
```
