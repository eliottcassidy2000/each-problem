# KPS S21 transfer: the two-shore extension mean depends only on balanced cut capacity

[Source THM-5126](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5126-unit-offset-rays-two-adic-lines-isolation-of-7-and-21-extension-mean-law.md) proves the extension mean when all arcs containing a new vertex are uniformly random. Keep both induced shores T,U fixed, and allow either a bias or a prescribed total number of bridges. The result is a scalar mean, not a realization of any particular integer path count.

Let n,m>=1 be shore sizes and N=nm. Let P_j(T) and P_j(U) count ordered j-tuples of nonempty directed paths covering their respective shores, with P_j=0 outside 1..shore size. Define

    A_i = P_(i+1)(T) P_(i+1)(U)
          + P_(i+1)(T) P_i(U) + P_i(T) P_(i+1)(U), i>=0.

The formula uses P_0=0. Then for independent cross arcs of bias p from T to U, the expected Hamiltonian-path count is exactly

    E_p H = sum_{i>=0} A_i [p(1-p)]^i.                       (1)

For a uniform cross board with exactly q of N arcs from T to U it is

    E_q H = sum_{i>=0} A_i (q)_i (N-q)_i/(N)_(2i),           (2)

where (x)_i is the falling factorial, terms with A_i=0 are omitted, and an empty product is 1. All nonzero terms have 2i<=N. The exact count of Hamilton paths summed across the binom(N,q) cross boards is

    sum_i A_i binom(N-2i,q-i).

Thus the *entire mean profile* is a nonnegative combination of balanced binomial rows.

## Proof

Every spanning path splits uniquely into alternating maximal shore runs, giving ordered covers of T and U. The numbers j,l of runs differ by at most one. Counts of the choices of runs are P_j(T)P_l(U).

If j=l=i+1, the two starting shores give crossing direction counts (i+1,i) and (i,i+1). In the independent model the two probabilities add to [p(1-p)]^i. In the fixed-size model their sum is

    [(q)_(i+1)(N-q)_i + (q)_i(N-q)_(i+1)] / (N)_(2i+1)
    = (q)_i(N-q)_i/(N)_(2i).

This follows by extracting N-2i; if 2i+1>N then the corresponding alternating path cannot exist, and in fact j=l=i+1 for nonempty shores implies N>=2i+1. If j=i+1,l=i, or vice versa, there is one starting shore and exactly i cross arcs in either direction, giving the same coefficient. Each path's tested cross pairs are distinct, so the fixed-size probability is the displayed hypergeometric ratio. The three cases exhaust all runs. Summing proves (1) and (2). Multiplying (2) by binom(N,q) gives the integer profile without divisions.

## Consequences

1. Each A_i is nonnegative. Among all fixed tournament shores of given sizes, *both transitive* minimize the mean for every p or q. For every j, P_j(T)>=j!S(n,j) by the archived ordered-partition proof. Uniqueness (up to respective shore isomorphism) follows from A_0=H(T)H(U), with H=1 exactly for a transitive tournament. This holds also at p=0,1, where all positive-degree terms vanish.
2. For fixed shores, p=1/2 maximizes the mean, uniquely unless both shores are singletons. In the fixed-cardinality model the mean maximizes exactly at q=floor(N/2),ceil(N/2), and strictly increases toward these except for the trivial N=1 case. Each falling-factorial ratio is nondecreasing toward balance: for q>=i and N-q>=i, its numerator is the product of q(N-q)-r(N-r) for r=0..i-1. Before both capacities reach i, it is zero. The i=1 coefficient is strictly positive as long as at least one shore has size >=2, because its P_2>=2 and the other H>=1. Symmetry around q=N/2 is exact, even when the fixed shores are not self-converse.
3. Full mean for fixed q=0 or q=N is H(T)H(U). Formula (1) is the binomial mixture of (2). Averaging further over U uniform reproduces S21's original extension mean via the same unique run split. No assumption of transitive or random *internal* arcs was used.

## Replay

Exhaustive labelled shore pairs 1<=n,m<=3; enumerate all cross masks, group by q, count Hamilton paths by the ordinary subset DP and ordered covers by all permutations plus cuts. 35,026 extensions and 962 fixed-cardinality mean banks agree with the integer profile. This is a finite control; the alternating-run proof is all-order.

```js
function T(n,mask){let A=Array.from({length:n},()=>Array(n).fill(0));let e=0;
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let x=(mask>>e++)&1;A[i][j]=x;A[j][i]=1-x}return A}
function perm(a){if(!a.length)return [[]];return a.flatMap((x,i)=>perm(a.slice(0,i).concat(a.slice(i+1))).map(p=>[x,...p]))}
function covers(A){let n=A.length,z=Array(n+1).fill(0);for(let p of perm([...Array(n).keys()]))for(let b=0;b<(1<<(n-1));b++){
if(p.slice(1).every((v,i)=>(b>>i&1)||A[p[i]][v]))z[b.toString(2).split("1").length]++}return z}
function H(A){let n=A.length,D=Array.from({length:1<<n},()=>Array(n).fill(0));for(let i=0;i<n;i++)D[1<<i][i]=1;for(let s=1;s<1<<n;s++)for(let i=0;i<n;i++)if(D[s][i])for(let j=0;j<n;j++)if(!(s>>j&1)&&A[i][j])D[s|1<<j][j]+=D[s][i];return D[(1<<n)-1].reduce((a,b)=>a+b,0)}
function C(n,k){if(k<0||k>n)return 0;let r=1;for(let j=1;j<=k;j++)r=r*(n-j+1)/j;return r}
let extensions=0,banks=0;for(let n=1;n<=3;n++)for(let m=1;m<=3;m++){let N=n*m;for(let x=0;x<1<<(n*(n-1)/2);x++)for(let y=0;y<1<<(m*(m-1)/2);y++){let A=T(n,x),B=T(m,y),P=covers(A),Q=covers(B),sums=Array(N+1).fill(0);for(let bits=0;bits<1<<N;bits++){let R=Array.from({length:n+m},(_,i)=>Array.from({length:n+m},(_,j)=>i<n&&j<n?A[i][j]:i>=n&&j>=n?B[i-n][j-n]:i<n?bits>>(i*m+j-n)&1:1-(bits>>(j*m+i-n)&1)));let q=bits.toString(2).split("1").length-1;sums[q]+=H(R);extensions++}
for(let q=0;q<=N;q++){let L=i=>C(N-2*i,q-i);let s=0;for(let j=1;j<=Math.max(n,m);j++){s+=L(j-1)*(P[j]??0)*(Q[j]??0);if(2*j<=N)s+=L(j)*((P[j+1]??0)*(Q[j]??0)+(P[j]??0)*(Q[j+1]??0))}if(s!==sums[q])throw Error(JSON.stringify([n,m,x,y,q,s,sums[q]]));banks++}}}
console.log(extensions,banks);
```

The even-length run matching shares a mathematical structure with marked AP lane mean counts: once the multiplicity of each direction is fixed, the *mean* is exact, but it forgets the named arrangement. Chan–Pak and the actual integer spectrum remain open.
