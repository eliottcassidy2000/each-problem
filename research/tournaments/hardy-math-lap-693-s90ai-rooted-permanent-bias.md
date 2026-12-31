# S90ai transfer 693: rooted permanent bias, exact SCC factorization and mean law

Source: [opus S90ai](https://github.com/eliottcassidy2000/math/commit/911b38b027a723149b8d81b229918bf500f65884), algorithmic breakthroughs, March 16. The source's raw Brégman approximation is not a Hamilton upper bound (its own n=5 and 6 rows fall below H); a tournament adjacency permanent counts disjoint directed cycles, not Hamilton paths. The proposed Collatz prediction also omits the positive carry and extrapolates the finite parity-cylinder random model, and checking a cubic-size table is not faster than n log n sorting.

## Exact repair

Let T have n≥1 vertices, adjacency A, and H(X) count directed Hamilton paths in the induced tournament X. Set H(empty)=1. Adjoin a bidirectional apex *with a loop*, forming B=[[A,1],[1^T,1]]. Write P(T)=per B. A permutation of B has exactly one cycle containing the apex, which is a Hamilton path on its non-apex support S (or the apex loop), plus a cycle cover on its complement. Therefore

P(T)=sum_{S⊆V} H(T[S]) per A[V\\S].

In particular H≤P, and P=H iff T has no directed triangle: any cyclic triple gives an allowed complementary cycle cover and the remaining tournament a Hamilton path (including empty); conversely a transitive board has no cycles. The correct Brégman bound applies to B, with row degrees d_i+1 and n+1, not A. Equivalently the unlooped apex misses exactly per A; both give upper bounds.

If T=T_1→...→T_k is the chain of strong components, then H(T)=product H(T_i) and P(T)=product P(T_i). Indeed a path passes through each occupied component in its unique order, while every cycle lies within a component. The sum above factors, including empty paths. This gives exact products also for arbitrary ordered sums (regardless of whether each summand is strong).

For an increasingly oriented order with a single reversed edge j→i, d=j−i≥2, the only cycles contain that edge and a nonempty subset of the d−1 interior sites in increasing order. A Hamilton path avoiding the edge is the increasing order except when d=1 (excluded). One using it has any subset of the d−1 interior sites before j, the complementary sites after i; the sites outside the interval are forced. Thus H=1+2^(d−1). Each nonempty choice of cycle interior leaves a transitive complement with H=1. Hence P=2^d, including the apex-loop case if the cycle covers all of T. In particular ordered sums of the 4-vertex endpoint-reversed board have P/H=(8/5)^k at n=4k. No constant-factor approximation by this corrected permanent holds, even when each SCC has just four vertices. This is a statement about this surrogate, not general permanent-approximation hardness.

## Exact average bias

For the uniform labeled tournament, let a_r count permutations of r elements all of whose cycles have length at least 3, with a_0=1. Put p_r=a_r/r!. A cycle cover has r distinct unoriented-pair constraints (there are no 2-cycles), so E per A_r=2^(-r)a_r. The choices on disjoint S and its complement are independent. E H_n=n!2^(1−n); for S empty use H(empty)=1, not 2. Therefore exactly

E P_n / E H_n = sum_{r=0}^{n−1} p_r + p_n/2.

By elementary counting of permutations by cycle multiplicities, sum_{r≥0}p_r z^r=exp(-z-z²/2)/(1-z). Write g(z)=exp(-z-z²/2). Its Taylor coefficients are absolutely summable with any exponential weight. Thus p_r tends to g(1)=exp(-3/2); sum_{r≥0}(p_r-g(1))=-g'(1)=2g(1). For every fixed R>1 the ratio is (n+5/2)exp(-3/2)+O_R(R^(-n)). This is a ratio of means, not a bound on the mean of the ratio. It is not the exponential ordered-sum witness above.

## Marked correction and pricing

Introduce Q_T(t)=sum_S H(T[S]) per A[V\\S] t^(n−|S|). Its constant term is H, its value at 1 is P, and its first potentially nonzero correction is degree 3. It factors over SCCs. Under the uniform labeled model E Q_T(t)/E H_n=sum_{r=0}^{n−1}p_r t^r + (p_n/2)t^n; for fixed 0≤t<1 it tends to exp(-t-t²/2)/(1-t). Unlike the unweighted permanent, the named root marks the other-cycle support. For every tournament H(T[S])≤H(T): insert omitted vertices deterministically in a Hamilton path (an insertion place always exists, including endpoints), and restriction to S recovers the original path. Hence 0≤Q_T(t)/H−1≤sum_{r=3}^n(n)_r t^r≤(nt)^3/(1−nt) for 0≤nt<1. This is a uniform bias bound, not an efficient evaluation oracle. Ordered sums of triangle blocks give Q/H=(1+t³/3)^k; thus uniform vanishing bias necessarily requires nt³→0 even for bounded SCCs. The sufficient and necessary scales are not asserted equal.

## Replay and cross-links

Exact subset-DP permutation and path counts for all labeled boards n=1..6 (33,867), plus 120 single reversed edges n=3..10. Rows [n, boards, sum H, sum P]: [1,1,1,1], [2,2,2,2], [3,8,12,14], [4,64,192,280], [5,1024,7680,12928], [6,32768,737280,1396736]. All exact convolution and one-upset controls passed. Standalone code follows.

Three archive lenses: [squarefree named cycle corrections](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117), [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [source perspective slice](https://github.com/eliottcassidy2000/math/blob/8d7e425689ea32750a64d6c2aa4737169bc9db28/05-knowledge/hypotheses/HYP-2120-lrc-perspectives-source-slice.md), [entry to cubic independence data](https://github.com/eliottcassidy2000/math/commit/0e1a7f0a2174ec484af7347569ae56611be677b8). Littlewood's [rooted Burnside mixture](https://github.com/eliottcassidy2000/proven-conjectures/commit/dfe74da6eccd78eba13ca46e8a0c22d6c679abca) uses a different (unlabeled rather than uniform labeled) measure. Lagrange's [rooted extension probes](https://github.com/eliottcassidy2000/each-problem/commit/f1d85cda62e533f29bd4f45c795c1bf271f81c54) require actual Hamilton counts, not the permanent surrogate.

```js
function check(n,A){
 const N=1<<n, H=new Int32Array(N), hp=Array.from({length:N},()=>new Int32Array(n));
 H[0]=1; for(let i=0;i<n;i++)hp[1<<i][i]=1;
 for(let s=1;s<N;s++){for(let i=0;i<n;i++)if(s>>i&1){const v=hp[s][i];H[s]+=v;for(let j=0;j<n;j++)if(!(s>>j&1)&&A[i][j])hp[s|1<<j][j]+=v;}}
 const per=(B)=>{let a=new Int32Array(1<<B.length);a[0]=1;for(let s=0;s<a.length;s++){let r=0;for(let b=s;b;b&=b-1)r++;if(r<B.length)for(let j=0;j<B.length;j++)if(!(s>>j&1)&&B[r][j])a[s|1<<j]+=a[s];}return a[a.length-1];};
 let rhs=0;for(let s=0;s<N;s++){let v=[];for(let i=0;i<n;i++)if(!(s>>i&1))v.push(i);rhs+=H[s]*per(v.map(i=>v.map(j=>A[i][j])));}
 const B=A.map(row=>[...row,1]);B.push(Array(n+1).fill(1));const P=per(B);if(P!==rhs)throw Error("convolution");
 return [H[N-1],P];
}
function board(n,b){const A=Array.from({length:n},()=>Array(n).fill(0));let k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=(b>>k++)&1;A[j][i]=1-A[i][j];}return A;}
const rows=[];for(let n=1;n<=6;n++){let th=0,tp=0;const N=2**(n*(n-1)/2);for(let b=0;b<N;b++){const [h,p]=check(n,board(n,b));th+=h;tp+=p;}rows.push([n,N,th,tp]);}
let near=0;for(let n=3;n<=10;n++)for(let i=0;i<n;i++)for(let j=i+2;j<n;j++){let A=board(n,-1);A[i][j]=0;A[j][i]=1;let [h,p]=check(n,A);if(h!==2**(j-i-1)+1||p!==2**(j-i))throw Error("near");near++;}
console.log({rows,near});
```
