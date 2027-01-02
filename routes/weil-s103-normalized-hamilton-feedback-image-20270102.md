# S103 normalized Hamilton entropy is independent of macroscopic feedback density

AI-assisted mathematics. Source [S103 receipts](https://github.com/eliottcassidy2000/math/commit/8bd0ed74190b93538276d8e0093b16c0a77207a6), [full script](https://github.com/eliottcassidy2000/math/blob/bbd5853ecee842c68f506576ff1f1df828d31e55/04-computation/wild_ideas_final.py) and [actual output](https://github.com/eliottcassidy2000/math/blob/bbd5853ecee842c68f506576ff1f1df828d31e55/05-knowledge/results/wild_ideas_final.out). The output stops at idea5 with the unescaped n in the f-string, so later axioms are printed proposals, not checked results. The normalization in idea3 is well-defined for n>=2; call it D_H(T)=log H(T)/log(n!). It must not be conflated with the distinct published ranking-dimension definition. No real-world protocol or music synthesis is undertaken.

Let tau(T) be the minimum number of backward arcs in a total ordering, equivalently the minimum feedback arc set. Normalize it as R(T)=tau(T)/binom(n,2).

**Theorem.** Even restricted to strongly connected tournaments on every sufficiently large order n:
1. Each alpha∈[0,1] occurs as a limit of D_H while R tends to zero.
2. Each beta∈[0,1/2] occurs as a limit of R while D_H tends to one.
These are two full line segments in the joint asymptotic image, not a claim about the whole image. In particular the proposed normalized Hamilton scalar cannot control macroscopic distance from transitive consensus.

### Exact order-two strongification budget

Take an ordinal sum A of arbitrary boards B_i on disjoint sets of sizes b_i, total N. Add two singletons x,y with A→x→y→A (retaining all inner arcs). The resulting tournament T is strong. Every Hamilton path of A extends by x,y, and H(A)=prod H(B_i). Conversely, delete x,y from any Hamilton path of T; the original A vertices lie in at most three contiguous pieces, each visiting blocks in increasing order. Assign each original vertex to one of these three pieces (at most 3^N choices), and fix the order of x,y (two choices). Within each block, product of factorials of its piece sizes is at most b_i!, so
prod H(B_i) ≤ H(T) ≤ 2·3^N prod b_i!.
These are literal upper/lower counts, with no independence assumption on the three pieces. Also
sum tau(B_i) ≤ tau(T) ≤ sum tau(B_i)+2N+1,
by restricting any order to each block and conversely using the optimal block orders in ordinal order, paying at most all arcs incident with x,y. Thus the two-vertex operation changes neither of the asymptotic budgets below.

For alpha<1 choose blocks of size floor(N^alpha) except the final remainder (alpha=0 gives singletons). Choose each block with H(B_i)≥b_i!/2^(b_i−1), which exists since each permutation is a path with probability 2^(-(b_i−1)) in the uniform tournament. The two inequalities give log H(T)=sum log b_i!+O(N), hence D_H→alpha by Stirling. Meanwhile tau(T)≤sum binom(b_i,2)+2N+1=o(N²). For alpha=1 use block size floor(N/log N), giving sum log b_i!=N log N−O(N log log N), still R→0. This proves all of the first segment.

For beta∈(0,1/2], take theta=sqrt(2 beta), one block of size m=floor(theta N), and divide the remaining positions into blocks of size floor(N/log N) as above. Choose the large block with both H≥(1−o(1))m!/2^(m−1) and tau=(1/2−o(1))binom(m,2). Existence requires no second-moment input: in a uniform m-tournament, backward count for a named order has Binomial(binomial(m,2),1/2) law. Union bound over the m! orders gives P(tau<(1/2−epsilon)binomial(m,2))≤m! exp(−2 epsilon² binomial(m,2)). Set epsilon=m^(-1/4), so this is exp(−Omega(m^(3/2))). On these bad boards H≤m!, hence their entire contribution to E H is negligible relative to m!/2^(m−1). The good set contains a board achieving at least (1−o(1)) times the unconditional mean. The reverse-order pairing always ensures tau≤binomial(m,2)/2. Therefore the large block has the desired simultaneous two parameters. All other blocks are chosen as in the first proof. The factorial-sum bound again yields D_H→1 and the feedback budget gives R→theta²/2=beta. beta=0 is the previous construction.

For an entirely explicit positive-density endpoint example (not requiring search for a good random block), take a cyclic join of three transitive m-blocks. Repeated ABC color order realizes (m!)³ Hamilton paths by choosing independent internal permutations, hence D_H→1. Each triple with one site in each block is a directed triangle, and each cross-arc meets exactly m such triples; every feedback set therefore has at least m² arcs. Ordering the blocks breaks exactly m². Thus R→2/9, versus R→0 for the same limiting D_H in the two-apex construction.

The archive's typical-random value 0.5 is also incorrect under the corrected variance asymptotic ([prior Walsh tail](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38)): H/EH→1 in probability, and log EH/log(n!)→1. No claims about blockchain finality, biology, materials, or the NeurIPS ranking metric follow. For the polymer analogy, the independence polynomial of a complete graph is 1+nλ, not (1+λ)^n (the latter belongs to an empty graph).

### Exact small-board replay
```js
function path(A){let n=A.length,M=1<<n,dp=new Float64Array(M*n);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let s=1;s<M;s++)for(let v=0;v<n;v++)if(s>>v&1){let p=s^(1<<v);if(!p)continue;for(let u=0;u<n;u++)if((p>>u&1)&&A[u][v])dp[s*n+v]+=dp[p*n+u];}return Array.from(dp.slice((M-1)*n)).reduce((a,b)=>a+b,0)}
function feedback(A){let n=A.length,M=1<<n,dp=Array(M).fill(Infinity);dp[0]=0;for(let s=1;s<M;s++)for(let v=0;v<n;v++)if(s>>v&1){let p=s^(1<<v),c=0;for(let u=0;u<n;u++)if((p>>u&1)&&A[v][u])c++;dp[s]=Math.min(dp[s],dp[p]+c);}return dp[M-1]}
function build(parts,seed){let N=parts.reduce((a,b)=>a+b,0),n=N+2,A=Array.from({length:n},()=>Array(n).fill(0)),lo=0,blocks=[];for(let m of parts){let B=Array.from({length:m},()=>Array(m).fill(0));for(let i=0;i<m;i++)for(let j=i+1;j<m;j++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;B[i][j]=seed>>>31;B[j][i]=1-B[i][j];}for(let i=0;i<m;i++)for(let j=0;j<m;j++)A[lo+i][lo+j]=B[i][j];for(let i=0;i<lo;i++)for(let j=lo;j<lo+m;j++)A[i][j]=1;blocks.push(B);lo+=m;}for(let i=0;i<N;i++){A[i][N]=1;A[N+1][i]=1;}A[N][N+1]=1;return [A,blocks]}
function fact(n){let v=1;for(let i=2;i<=n;i++)v*=i;return v}
let count=0;for(let parts of [[1,1,1],[3,3],[2,3,4],[4,4],[5,3,2],[1,2,3,4],[6],[2,2,2,2,2]])for(let seed=1;seed<=8;seed++){let [A,B]=build(parts,seed),N=A.length-2,H=path(A),lower=B.reduce((x,b)=>x*path(b),1),upper=2*3**N*parts.reduce((x,m)=>x*fact(m),1),tau=feedback(A),tauA=B.reduce((x,b)=>x+feedback(b),0);if(H<lower||H>upper||tau<tauA||tau>tauA+2*N+1)throw Error("budget");count++}
for(let m=1;m<=4;m++){let n=3*m,A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>{let a=Math.floor(i/m),b=Math.floor(j/m);return a===b?+(i<j):+((a+1)%3===b)}));if(feedback(A)!==m*m||path(A)<fact(m)**3)throw Error("three-block");}
text({count,cyclic:4});
```
64 strongification charts, and four explicit cyclic joins, agree by direct path and feedback subset DP. Bounds from the proof are all-order.