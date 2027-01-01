# S89 transfer: exact onset of failed upset monotonicity and Morse census

2027-01-01. Actual [S89 session](https://github.com/eliottcassidy2000/math/commit/78822f618ac13f305f6aa8c10118d6433f66a2e3) and full [upset_monotonicity_deep_89.py](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/upset_monotonicity_deep_89.py) read. Source's finite checks <=6 are correct; its proposed general implication is not.

Let H count directed Hamilton paths, and call i->j an upset if out(i)<out(j). For one fixed representative of each unlabeled class, counting every named upset arc, exact census:

| n | classes | H decreases | ties | H increases | weak local min boards | weak local max boards | strict local max boards |
|---|---:|---:|---:|---:|---:|---:|---:|
|3|2|0|0|0|1|1|1|
|4|4|1|0|0|1|1|0|
|5|12|10|0|0|1|2|2|
|6|56|108|0|0|1|3|1|
|7|456|1566|2|0|1|8|4|
|8|6880|36774|22|40|1|12|1|

These are representative-arc incidences, not labeled arc totals or automorphism-quotiented marked-pair counts. Weak min/max refers respectively to no decreasing/no increasing flip. No strict local minima exist at these orders, because transitive tournaments have adjacent flips of H=1. At 7 the weak maxima have H=123,135,159 (three classes),171,175,189. At 8 they have H=477 (two),657 (four),661 (six). Thus local-min conjecture survives this census; strict upset monotonicity first fails at 7 and even weak monotonicity first fails at 8.

Explicit order-7 tie, zero-based out-neighbor masks [64,97,19,7,11,29,60], flip 1->6, scores 3->4, H=123 on both sides. Explicit **strong before and after** order-8 counterexample: masks [212,209,98,231,12,147,48,84], flip 4->2 (scores 2<3), H goes 409->413. In the original 52 Hamilton paths use the marked arc; after reversal 56 use the reversed arc; the 357 other paths are unchanged. Both boards strongly connected by literal directed reachability. Coning by arbitrary transitive sources or sinks preserves H and both score differences, so the failures persist at every n>=7 and strict increases at every n>=8 (strong connectivity not asserted for this padding).

There is nevertheless a true all-order bubble-sort law: flip i->j whenever out(i)<=out(j), allowing ties. Writing s_i outdegree, the change in sum binom(s_i,2) is s_j-s_i+1>=1, so the directed triangle count drops by exactly that amount. Every nontransitive board has such an arc: otherwise every arc strictly descends score, so sorting scores makes it transitive. Hence at most the initial number of cyclic triangles such flips reach a transitive board. Strict upsets alone cannot guarantee termination at transitive (a regular tournament has no strict upset). This is a genuine monotone potential, but H is not that potential.

One-flip-from-transitive formula: let d be the number of vertices strictly between endpoints a<b. If d>=1 the ascending order persists and contributes 1. Every path using the reversed arc b->a puts all vertices below a before b, all above b after a, and independently allocates each intervening vertex to the before or after segment; both segments must then be sorted. This gives exactly 2^d+1. If d=0, the original ascending order no longer exists and swapping the adjacent endpoints is the unique path. This fixes the source's ambiguous distance convention.

## Exact replay
Generate unlabeled representatives by adjoining one vertex to every smaller representative in every possible incident orientation, then canonicalize by sorting the scores and minimizing over permutations inside each tied score group. Invariants under isomorphism ensure completeness and uniqueness; induction on vertex deletion guarantees no missing class.
```js
function pop(x){let c=0;while(x){x&=x-1;c++}return c}
function canon(a){let n=a.length,groups=Array.from({length:n},()=>[]);a.forEach((r,i)=>groups[pop(r)].push(i));groups=groups.filter(g=>g.length);let order=[],best=Infinity;function rec(g,k){if(g===groups.length){let x=0,b=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,b++)if(a[order[i]]>>order[j]&1)x+=2**b;if(x<best)best=x;return}let V=groups[g];if(k===V.length){rec(g+1,0);return}for(let i=k;i<V.length;i++){[V[i],V[k]]=[V[k],V[i]];order.push(V[k]);rec(g,k+1);order.pop();[V[i],V[k]]=[V[k],V[i]]}}rec(0,0);return best}
function decode(n,x){let a=Array(n).fill(0),b=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,b++)if(x>>b&1)a[i]|=1<<j;else a[j]|=1<<i;return a}
function H(a){let n=a.length,N=1<<n,D=new Uint32Array(N*n);for(let i=0;i<n;i++)D[(1<<i)*n+i]=1;for(let m=1;m<N;m++)for(let i=0;i<n;i++)if(m>>i&1){let v=D[m*n+i];if(!v)continue;let nxt=a[i]&~m;while(nxt){let t=nxt&-nxt,j=31-Math.clz32(t);D[(m|t)*n+j]+=v;nxt^=t;}}let h=0;for(let i=0;i<n;i++)h+=D[(N-1)*n+i];return h}
let reps=[[],[0]];for(let n=2;n<=8;n++){let M=new Set;for(let x of reps[n-1]){let a=decode(n-1,x);for(let m=0;m<1<<(n-1);m++){let b=a.map((r,i)=>r|((m>>i&1)<<n-1));b.push(((1<<(n-1))-1)^m);M.add(canon(b))}}reps[n]=[...M]}
for(let n=3;n<=8;n++){let up=[0,0,0],weakMin=0,weakMax=0,strictMax=0,hist={};for(let x of reps[n]){let a=decode(n,x),h=H(a),s=a.map(pop),lo=0,eq=0,hi=0;for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(a[i]>>j&1){a[i]^=1<<j;a[j]^=1<<i;let t=H(a);a[i]^=1<<j;a[j]^=1<<i;if(t<h)lo++;else if(t===h)eq++;else hi++;if(s[i]<s[j])up[t<h?0:t===h?1:2]++}if(!lo)weakMin++;if(!hi){weakMax++;if(!eq)strictMax++;hist[h]=(hist[h]||0)+1}}console.log(n,reps[n].length,up,weakMin,weakMax,strictMax,hist)}
```
The exact census does not establish the all-order local-minimum question or Chan–Pak coverage. In particular score potential and Hamilton potential are provably different even on strong boards.
