# Polynomial recognition of wall-realizable tournaments by one anchored switching chart

Extends the [intrinsic switching/SCC theorem](https://github.com/eliottcassidy2000/each-problem/commit/ca75076e7712b9aaaf602b5de0a4bba0e6370605) and the [twelve minimal obstruction census through order nine](https://app.slack.com/archives/C0CR5PHT4LR/p1798698448619799). The original criterion enumerates all 2^(n-1) switches. The following gives all-order polynomial recognition without searching switches or geometric positions, while retaining the physical tied-block mark. It does not establish a bounded forbidden-induced-board list.

Let T be a named tournament and fix ANY one vertex r. Let B be its unique switching representative with r a source (switch precisely the in-neighbors of r; switching the complement gives the same board). Write X=V(T)-{r}. A module of B[X] means any set D such that every vertex of X-D sees all D uniformly. Include empty, singleton, and full modules.

**Anchored module criterion.** T is wall-realizable if and only if there is a module D of B[X] such that:
1. T[V-D] is transitive.
2. Every SCC C of B[D] induces a transitive tournament T[C] in the original board.

This holds for every choice of r, not just a suitable vertex. Thus the tied block containing r can be recovered as the complement of a module in a single source-normalized chart.

## Proof

By the source criterion, a realizing switch produces SCCs C1,...,Ck ordered from source to sink, each transitive in the ORIGINAL T. Let C_i contain r. Switch all vertices in C1 union ... union C_(i-1). This reverses exactly the cross-arcs between that prefix and its complement, cyclically rotating the SCC order to C_i,...,C_k,C_1,...,C_(i-1). The SCCs and their internal boards do not change. Choose this witness with C=C_i first. Then its normalization relative to r agrees with B on all vertices D=V-C, because the witness makes r dominate every D vertex. Passing to B only further switches vertices inside C other than r. Consequently D is a module of B[X]: its cross contacts to each vertex of C-r are uniform. Its SCCs in B are the other witness SCCs, so condition 2 holds, and condition 1 holds by the original source criterion. When D is empty this means T was transitive.

Conversely suppose a module D with the two conditions exists. If D is empty, T is transitive and no switch is needed. Otherwise take B and switch those vertices of C=V-D that D dominates. This is unambiguous since D is a module in B[X] and r dominates every vertex of D. Now every cross arc points C→D. The SCCs inside C are subsets of the transitive original T[C], while the SCCs inside D are precisely those of B[D], transitive in original T by condition 2. The source criterion certifies this switch. All operations preserve named physical vertices, not merely class histograms.

## Enumerating all modules by pair closure

In ANY tournament every module of size at least two is the smallest module containing some unordered pair. To compute this smallest module start with a pair and repeatedly add any outside vertex having mixed directions to the current set. Every module containing the pair must contain every added vertex, and the process ends at a module, proving minimality.

For the all-modules assertion apply the argument within a given module M. Its maximal proper submodules cover M (extend each singleton). If they are pairwise disjoint, choose a vertex from each of two different maximal proper modules; no proper submodule contains both. If two maximal proper submodules A,B overlap, their union is a module (every outside vertex sees both uniformly since they have a common point). By maximality A∪B=M. Choose x in A-B and y in B-A. Every vertex of A∩B distinguishes x,y because it lies between them in the induced order across A-B,A∩B,B-A (or in the reverse order). Thus their pair closure K contains A∩B. The module K∪A strictly contains A and hence equals M; likewise K∪B=M. It follows K contains both differences and the intersection, so K=M. A module within M is also a module of the entire tournament because outside M sees it uniformly. This proves the claim over the full board.

Consequently at most binom(n-1,2)+n+1 candidate modules need testing. With naive scans the test uses O(n^5) elementary adjacency operations; with queue-based pair closure and ordinary dense-graph SCC computation, each candidate is O(n²), giving O(n^4). No bound on the sizes of minimal obstructions is asserted. A minimal obstruction can now be checked in polynomial time without geometric probes, and one may use the actual list of failed anchored modules as its certificate.

## Exact replay

Exhaustive labelled tournament replay through n=6 plus 2,000 deterministic pseudo-random boards at each n=7,8,9,10, checked at EVERY root in the latter bank against the source's exhaustive switch test. Total 41,867 boards. Counts through n=6 recover 1,2,8,64,984,22080 labeled eligible boards exactly, with no disagreements.

```js
function trans(A,S){let n=A.length,V=[];for(let i=0;i<n;i++)if(S>>i&1)V.push(i);let d=new Set;for(let i of V){let k=0;for(let j of V)if(A[i]>>j&1)k++;if(d.has(k))return false;d.add(k)}return true}
function sccGood(A,B,S){let n=A.length,R=B.map((r,i)=>(r|1<<i)&S);for(let k=0;k<n;k++)if(S>>k&1)for(let i=0;i<n;i++)if((S>>i&1)&&(R[i]>>k&1))R[i]|=R[k];let left=S;while(left){let bit=left&-left,i=31-Math.clz32(bit),C=0;for(let j=0;j<n;j++)if((left>>j&1)&&(R[i]>>j&1)&&(R[j]>>i&1))C|=1<<j;if(!trans(A,C))return false;left^=C}return true}
function switchA(A,s){let all=(1<<A.length)-1;return A.map((r,i)=>r^((s>>i&1)?all^s:s))}
function brute(A){let all=(1<<A.length)-1;for(let s=0;s<1<<(A.length-1);s++)if(sccGood(A,switchA(A,s),all))return true;return false}
function modules(B,S){let n=B.length,R=new Set([0,S]);for(let i=0;i<n;i++)if(S>>i&1){R.add(1<<i);for(let j=i+1;j<n;j++)if(S>>j&1){let C=(1<<i)|(1<<j);while(1){let old=C;for(let x=0;x<n;x++)if((S>>x&1)&&!(C>>x&1)){let z=B[x]&C;if(z&&z!==C)C|=1<<x}if(C===old)break}R.add(C)}}return R}
function fast(A,r=0){let all=(1<<A.length)-1,S=all^(1<<r),B=switchA(A,S^A[r]);for(let D of modules(B,S)){if(trans(A,all^D)&&sccGood(A,B,D))return true}return false}
function board(n,m){let A=Array(n).fill(0),k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if((m>>BigInt(k++))&1n)A[i]|=1<<j;else A[j]|=1<<i}return A}
let count=0,good={};
for(let n=1;n<=6;n++){let nn=1<<n*(n-1)/2;for(let m=0;m<nn;m++){let A=board(n,BigInt(m)),a=brute(A),b=fast(A);if(a!==b)throw Error([n,m,a,b]);if(a)good[n]=(good[n]||0)+1;count++}}
let rng=123456789;for(let n=7;n<=10;n++)for(let m=0;m<2000;m++){
 rng=(Math.imul(rng,1664525)+1013904223)>>>0;let a0=rng;
 rng=(Math.imul(rng,1664525)+1013904223)>>>0;
 let A=board(n,(BigInt(a0)<<32n)|BigInt(rng)),a=brute(A);
 for(let r=0;r<n;r++)if(fast(A,r)!==a)throw Error([n,m,r,a]);count++;
}
console.log({count,good})
```

No unrestricted Lonely Runner or finite forbidden-basis theorem is implied.
