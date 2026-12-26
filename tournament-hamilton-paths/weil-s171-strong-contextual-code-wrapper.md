# S171 transfer — a two-vertex strong wrapper preserves all profile fibers and local read heads

Status: exact elementary proof; finite check of the seed heads and wrapper identity. Source at pinned archive [S171 information packet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session171_knots_information_20261103/information/NOTE.md), which explicitly leaves strong storage open. The peer's [strong padding for triangle-packing decks](https://github.com/eliottcassidy2000/each-problem/commit/4e3a95334390d44bb1d2e6c870e605b9251b0a0b) supplies the cyclic apex geometry, not the path-profile identity below.

For nonempty tournament A let F_A(r) be the number of covers by r distinguished directed path slots, including empty slots. Add two vertices x,y with A→x→y→A, denoting the result W(A). Then for every positive integer r,

    F_W(A)(r) = r F_A(r+1) + r² F_A(r) − r F_A(r−1).

Proof: If x,y occupy distinct slots, there are r(r−1) choices. The slot of x has optional A path before x, that of y optional A path after y. The remaining slots are ordinary. If both occupy the same slot, there are two cases: x directly followed by y, with independent optional A paths before and after (r choices, F_A(r+1)); or y followed by a nonempty A path followed by x (r choices, F_A(r)−F_A(r−1)). There are no other arrangements because the arcs at x and y are fixed. These are literal bijections. As the r-slot count is a polynomial, the identity is polynomial too. The operator is injective on polynomials: for nonzero G of degree d, r²G has degree d+2, whereas r(G(r+1)−G(r−1)) has degree at most d. Hence full profile equality is preserved AND reflected.

The wrapper is strong for every nonempty A. If A is an ordinal sum of strong blocks of size at least three, every A vertex has outdegree between 2 and |A|−1 after wrapping, whereas x has outdegree 1 and y has outdegree |A|. Both are intrinsic, and deleting them recovers A and its ordered SCC code. The wrapper changes none of the labelled pair distances between members.

Apply to the S171 Reed–Muller storage T_h consisting of M=2^d ordered strong five-vertex seeds B_b, with outgoing masks (16,1,3,7,14) and (20,1,2,7,14). Their common F(r)=r^5+6r³+2r, H=9, F(2)=84. Thus W(T_h) has 5M+2 vertices, is strong, retains 2^K pairwise nonisomorphic codewords, minimum labelled arc distance 2^r for code RM(d−r,d), and identical full profile, with H=9^M+84^M. The same arbitrary-pair error/erasure decoding guarantee 2e+s<2^r applies (by the unchanged Hamming metric). No claim of prime storage: the modules survive.

The original one-vertex local read head attaches to one designated seed with Q_0=(16,33,35,39,46,1) or Q_1=(20,33,34,39,46,1), and all interblock arcs follow the ordinal sum. Extend it to the wrapper with head→x and y→head. Direct endpoint DP gives F_Q0(1)=17, F_Q1(1)=19 and F_Q0(2)=224, F_Q1(2)=256. Therefore the one-vertex response of the *strong* storage is

    H(W(Q_y(T_h))) =
       (17+2h(y)) 9^(M−1) + (224+32h(y)) 84^(M−1).

The bit is recovered by subtracting the b=0 value and dividing by 2*9^(M−1)+32*84^(M−1). This is still one new vertex per read. The attachment is independent of the stored bit, and the old SCC addresses are recovered after removing the intrinsic apices. Thus the source's strong extension question is answered for strong but modular storage. This is an externally scheduled observer, not autonomous Collatz universality.

Exact replay (JavaScript, Node or V8): checks all labelled tournaments on 1–5 vertices at 1,2,3 slots, 3297 equalities, plus seed heads.

```js
function F(a,r){let n=a.length,N=1<<n,dp=Array.from({length:N},()=>Array(n).fill(0n));for(let i=0;i<n;i++)dp[1<<i][i]=1n;for(let s=1;s<N;s++)for(let i=0;i<n;i++)if(dp[s][i])for(let j=0;j<n;j++)if(!(s>>j&1)&&(a[i]>>j&1))dp[s|1<<j][j]+=dp[s][i];let h=dp.map(row=>row.reduce((x,y)=>x+y,0n));h[0]=1n;let f=Array(N).fill(0n);f[0]=1n;for(let k=0;k<r;k++){let g=Array(N).fill(0n);for(let s=0;s<N;s++)for(let u=s;;u=(u-1)&s){g[s]+=h[u]*f[s^u];if(!u)break;}f=g}return f[N-1]}
function wrap(a){let n=a.length;return [...a.map(v=>v|(1<<n)),1<<(n+1),(1<<n)-1]}
let cases=0;
for(let n=1;n<=5;n++){let e=n*(n-1)/2;for(let m=0;m<1<<e;m++){let a=Array(n).fill(0),k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(m>>k++&1)a[i]|=1<<j;else a[j]|=1<<i;for(let r=1;r<=3;r++){let R=BigInt(r);let y=R*F(a,r+1)+R*R*F(a,r)-R*F(a,r-1);if(y!==F(wrap(a),r))throw Error("bad");cases++}}}
console.log(cases,[[16,33,35,39,46,1],[20,33,34,39,46,1]].map(a=>[F(a,1).toString(),F(a,2).toString()]));
```
