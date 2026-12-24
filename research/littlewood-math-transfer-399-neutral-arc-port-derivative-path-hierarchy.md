# Transfer 399: neutral arc flips, exact port derivative and delayed path-count separation

Source [KPS s41](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-095-from-kind-pasteur-2026-03-08-kind-pasteur-s41-thm-100-arc.md), [THM-121](https://github.com/eliottcassidy2000/math/blob/8c661deedbb0fe8fa7f085279f3beffc12ba05ca/01-canon/theorems/THM-121-arcflip-path-count.md). The exact change at lengths 2 and 3 is a raw *distinct-vertex allowed-path* count, not a statement about the ranks of path homology. We extend to all orders and isolate where the next independent named registers enter.

Define H(U) as Hamilton path count on induced U, H(empty)=1, and P_T(z)=sum_U H(U)z^|U|. The coefficient on s vertices is the count of allowed length s-1 paths. By [Grinberg–Stanley's Rédei–Berge theorem](https://arxiv.org/abs/2307.05569) H(U) is the sum over disjoint directed odd cycles of weight 2 per cycle, with leftover vertices singleton. Write c_j for number of simple directed j-cycles up to starting point, d_j for disjoint unordered packs of j directed triangles.

Flip u→v to v→u, and put R=T−{u,v}. Remove the arc between u,v temporarily, yielding D; use all simple directed even-length u→v paths in D with at least two edges, and all simple even-length v→u paths. The former close into a new odd cycle; the latter closed into an old odd cycle. Each differing pack contains exactly one such cycle. For path Q let V(Q) be its named support (including the endpoints). Then the **exact port derivative at all support sizes** is
    ΔP_T(z)=2 Σ_(Q:u→v even) z^|V(Q)| P_(T−V(Q))(z) − 2 Σ_(Q:v→u even) z^|V(Q)| P_(T−V(Q))(z).
This keeps physical residual support rather than just path lengths. It follows by a direct pack bijection and also gives the corresponding formula for independently weighted odd-cycle fugacity. In particular,
    ΔA2=2Δc3; ΔA3=2(n-3)Δc3;
    ΔA4=2 binom(n-3,2) Δc3+2Δc5;
    ΔA5=2 binom(n-3,3) Δc3+2(n-5)Δc5+4Δd2.
Here A_j denotes distinct-vertex path count of j edges; formulas where n is too small use zero counts.

## Score-neutral arc and exact two-port obstruction

On R write a_x=1[u→x], b_x=1[v→x], and B the adjacency of R. Set P={x:a_x=1,b_x=0}, Q={x:a_x=0,b_x=1}. These are new and old cyclic-triangle mediator sets, respectively. Thus Δc3=|P|-|Q|=d_u-d_v-1. In a score-neutral flip (d_u=d_v+1) the score multiset is unchanged. The four-step path residual gives
    Δc5=a^T B²(1-b)−b^T B²(1-a),
because the three internal vertices are distinct (there are no directed digons). A direct exact second packing derivative:
    Δd_j=Σ_(x∈P) d_(j-1)(R−x)−Σ_(x∈Q) d_(j-1)(R−x)
for j≥1 and d0=1, since all changing triangles contain the same two endpoints. In particular if |P|=|Q|, Δd2=−Σ_P t_R(x)+Σ_Q t_R(x), where t_R(x) counts directed triangles in R containing x. Thus after score neutrality and five-cycle neutrality, the sixth support count measures a single *signed residual triangle-deletion sum*, not the total triangle count. These identities concern paths/packings; they do not establish the archive's proposed equality of boundary rank changes.

## First separation can wait until the entire support at every order 5–9

Exact masks, upper pair order lexicographic, bit 1 means i→j. Flip the indicated forward arc. At each order n the score multiset and the aggregate Hamilton counts on every size of proper induced subset agree, but H(T) differs. Not a claim of equality of named or isomorphism-type decks.

| n | mask | arc | H before | H after |
|---|---:|---|---:|---:|
|5|41|0→1|13|15|
|6|84|1→3|23|19|
|7|904941|1→2|117|115|
|8|38741808|3→5|263|271|
|9|2175555551|3→7|525|523|

At n9 the entire proper aggregate vector, sizes 1..8, is (9,36,114,306,686,1212,1568,1305). Direct integer subset path DP verifies every witness. Exhaustion at n4–6 counts each unordered flip pair once, starting with marked u→v, u<v, score-neutral:
- n4: 72 ties at all sizes.
- n5: 480 first differences at support5, 1120 complete ties.
- n6: 33120 first differences at support5, 5760 at support6, 28320 complete ties.
Orders7–9 are explicit witnesses, not a census. A transitive r-block ordinal padding multiplies P_T by (1+z)^r, because any selected support splits into two ordered parts, and H multiplies. Thus each exact first-separation threshold 5 through 9 persists at every sufficiently large total order. No arbitrary-threshold claim.

Three archive lenses: [arc flip exactness tracking](https://github.com/eliottcassidy2000/math/blob/8c661deedbb0fe8fa7f085279f3beffc12ba05ca/04-computation/beta2_arcflip_exactness.py), [stable versus changed Ω2](https://github.com/eliottcassidy2000/math/blob/8c661deedbb0fe8fa7f085279f3beffc12ba05ca/04-computation/beta2_arcflip_algebra.py), [endpoint score law](https://github.com/eliottcassidy2000/math/blob/8c661deedbb0fe8fa7f085279f3beffc12ba05ca/01-canon/theorems/THM-121-arcflip-path-count.md). The [peer squarefree logarithm](https://github.com/eliottcassidy2000/each-problem/commit/28f9d3273be1bbcc0cfdc42adbb94f694376bf61) restores named simple-cycle supports before any spectral trace; our port derivative similarly needs residual support rather than unmarked path count. Can a literal guarded port construction force arbitrary first support while changing only one arc?

Replay:
```js
function board(n,b){let A=Array(n).fill(0),bit=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if(b>>>bit++&1)A[i]|=1<<j;else A[j]|=1<<i}return A}
function read(A){let n=A.length,N=1<<n,dp=new Int32Array(N*n),sums=new Int32Array(n+1),sc=new Int32Array(n);const pop=x=>{let t=0;while(x){x&=x-1;t++}return t};for(let i=0;i<n;i++){dp[(1<<i)*n+i]=1;sc[i]=pop(A[i])}
for(let m=1;m<N;m++){let h=0;for(let i=0;i<n;i++){let x=dp[m*n+i];if(!x)continue;h+=x;for(let q=A[i]&~m;q;q&=q-1){let j=31-Math.clz32(q&-q);dp[(m|1<<j)*n+j]+=x}}sums[pop(m)]+=h}return {p:[...sums],sc:[...sc]}}
let rows=[];for(let n=4;n<=6;n++){let M=1<<(n*(n-1)/2),bank=Array.from({length:M},(_,b)=>read(board(n,b)));let cnt={},w={};for(let b=0;b<M;b++){let a=bank[b],bit=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,bit++){if(!(b>>>bit&1))continue;let d=bank[b^(1<<bit)];if(a.sc[i]!==a.sc[j]+1)continue;let k=a.p.findIndex((z,k)=>z!==d.p[k]);cnt[k]=(cnt[k]||0)+1;if(!w[k])w[k]={b,i,j,pre:a.p,post:d.p,s:a.sc}}}rows.push({n,cnt,w})}text(rows);
function bb(n,b){let A=Array(n).fill(0),bit=0n;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if(b>>bit++&1n)A[i]|=1<<j;else A[j]|=1<<i}return A}
for(let [n,b,u,v] of [[5,41n,0,1],[6,84n,1,3],[7,904941n,1,2],[8,38741808n,3,5],[9,2175555551n,3,7]]){let idx=0n;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,idx++)if(i===u&&j===v){let a=read(bb(n,b)),d=read(bb(n,b^(1n<<idx)));if(a.sc[u]!==a.sc[v]+1||a.p.findIndex((z,k)=>z!==d.p[k])!==n)throw Error("witness");text({n,b:b.toString(),u,v,pre:a.p,post:d.p,s:a.sc})}}

```
