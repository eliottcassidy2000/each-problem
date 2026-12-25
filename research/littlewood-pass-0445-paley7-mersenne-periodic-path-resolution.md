# Pass 445 — Kind Pasteur S50: a complete standard-path resolution for Paley 7 and Mersenne doubling digraphs

The [S50 archive](https://github.com/eliottcassidy2000/math/commit/5066a1047fd3b11230fbdc6195b231e61a0a1e42) discusses a finite distinct-vertex Omega palindrome for Paley 7, a speculative Paley 11 extrapolation and top-degree vanishing. It is essential to maintain the path convention: the usual regular path complex permits nonconsecutive repeated sites, and does not have a top degree n-1. Here is an all-degree integral theorem in that standard convention.

## Theorem

For k>=3 put n=2^k-1 and let D_k be the Cayley digraph on Z/n with steps 1,2,...,2^(k-1). Then in standard regular path homology,

dim Omega_p = n binom(p+k-1,k-1),
H_0 = Z, H_p = 0 for every p>0,

integrally and with any field coefficients. For k=3 this is exactly Paley 7. Larger k in this family are digraphs, not tournaments or necessarily Paley graphs.

### 1. Exact quadratic constraint basis

The allowed p-paths are a starting site and a p-word in the k-step alphabet. The sum of distinct steps has binary weight two, is forbidden, and identifies a unique unordered pair; doubling a step is allowed and cycles to its next step, including 2*2^(k-1)=1 mod n. No sum of two steps is zero. A forbidden face from an interior deletion therefore fixes the deleted step pair up to exchange, and its position is uniquely identified by the lone forbidden step in the face. Thus the entire forbidden condition says the coefficient changes sign under any adjacent exchange of two *different* steps. Equal-step adjacencies are unrestricted.

For every multiplicity vector alpha=(alpha_0,...,alpha_(k-1)) of weight p and starting site r, form the signed sum of all words with that multiplicity, using (-1)^(number of inversions). Each vector is a primitive integral basis element of Omega_p: the graph of different-letter exchanges is connected, and the specified signs are globally consistent. The stars-and-bars count gives the dimension formula. This is an integral argument, including characteristic two where the signs reduce to +1.

### 2. The actual differential is a divided-power algebra differential

Work over R=Z[t]/(t^n-1), with t translating the root, t_i=t^(2^i). Write alpha_i=2a_i+epsilon_i where epsilon_i is 0 or 1. Identify the multiplicity basis with

E = R⊗ exterior(e_0,...,e_(k-1)) ⊗ Gamma(x_0,...,x_(k-1)),

where deg e_i=1, deg x_i=2, Gamma is the integral divided-power algebra, and the basis element is the product of the exterior factors in increasing order times the divided powers x_i^[a_i]. Then the actual boundary is exactly the divided-power differential

d e_i=t_i-1,
d x_i=(t_i+1)e_i-e_(i+1 mod k),
d x_i^[a]=x_i^[a-1] d x_i (a>=1).

To check, choose a canonical sorted target step word. For a source alpha, removal of the first or last step i gives the combined coefficient (-1)^(sum_{j<i}alpha_j) (t_i+(-1)^alpha_i). These are the endpoint contributions of the displayed differential. Interior deletion of two equal steps i replaces them by the next letter j. In the target sorted word, double-step expansions are indexed by its occurrences of j, with alternating deletion signs; the sum is zero if the number of those letters is even, and is (-1)^(1+sum_{h<j}beta_h) otherwise. The source word inversion sign for this insertion is always +1 because two identical letters cross each outside letter. This is precisely the -e_j term in d x_i. Every forbidden mixed adjacent merger cancels by the basis construction. This proves equality coefficientwise. In particular d²=0 since t_i²=t_(i+1).

### 3. Two kinds of elementary chain contraction

For i=1,...,k-1 change exterior generators triangularly to f_i=e_i-(t_(i-1)+1)e_(i-1), retaining e_0. Then d f_i=0 and d x_(i-1)=-f_i. The differential of the remaining x_(k-1) is a linear combination of f_i plus

[product_{i=0}^{k-1}(1+t_i)-1]e_0 = (1+t+...+t^(n-1))e_0.

Indeed product(1+t^(2^i))=sum_{j=0}^{2^k-1}t^j, and t^n=1. Add the corresponding R-linear combination of x_0,...,x_(k-2) to x_(k-1) to cancel the f_i terms. This is an invertible triangular divided-power variable change over R (the expansion rule for divided powers makes it valid integrally).

Each pair (x_(i-1),f_i) is a contractible positive-degree divided-power/exterior pair: d(x^[a])=-x^[a-1]f for a>=1, d(x^[a]f)=0. It retracts to its degree-zero copy of R via the obvious unit-pair contraction. Tensoring these contractions removes all k-1 such pairs, leaving the periodic complex over R:

... --t-1--> R --N--> R --t-1--> R,
N=1+t+...+t^(n-1),

with odd degree differential t-1, even positive degree differential N. Its exactness in positive degree is elementary: ker(t-1)=Z N=im N, while ker N is the augmentation ideal (t-1)R. Its H0 is Z. Over any field the same coefficient comparison and augmentation argument works, including characteristic dividing n. The contraction is over the integral group ring; no division by n or Fourier diagonalization is involved.

## Consequences and distinctions

For Paley 7, standard Omega dimensions are 7,21,42,70,105,147,196,..., not the finite distinct-path palindrome. Its standard path complex is acyclic above zero in *all degrees*, strengthening the finite checks in [pass 439](https://github.com/eliottcassidy2000/each-problem/commit/8fb27e7a25d9ad82d59bc3b22506547a1009022c). The archived distinct-vertex result is a different, finite complex (and its Paley 11 extrapolation requires separate proof). This theorem does not identify a general Paley-p standard complex: at larger Paley orders a forbidden sum need not identify a unique unordered step pair, so the quadratic basis argument cannot simply be transplanted.

## Replay

833 root-and-multiplicity cases through degree seven for Paley 7 compare the actual full regular boundary against the closed differential formula (including all forbidden cancellations).
```js
const S=[1,2,4];function comps(n){let A=[];for(let a=0;a<=n;a++)for(let b=0;b<=n-a;b++)A.push([a,b,n-a-b]);return A}
function words(a){let w=[];function rec(c,p,sgn){if(!c.some(x=>x)){w.push([p,sgn]);return}for(let i=0;i<3;i++)if(c[i]){let z=c.slice();z[i]--;rec(z,[...p,i],sgn*((c.slice(0,i).reduce((a,b)=>a+b,0)%2)?-1:1))}}rec(a,[],1);return w}
function add(O,k,v){O[k]=(O[k]||0)+v;if(O[k]===0)delete O[k]}
function actual(a,r){let O={};for(let [p,sgn]of words(a)){let t=[r];for(let i of p)t.push((t[t.length-1]+S[i])%7);for(let j=0;j<t.length;j++){let z=t.filter((_,i)=>i!==j);if(z.some((x,i)=>i&&x===z[i-1]))continue;add(O,z.join(','),sgn*(j%2?-1:1))}}return O}
function expand(a,r){let O={};for(let i=0;i<3;i++){let J=(i+1)%3,P=a.slice(0,i).reduce((a,b)=>a+b,0)%2?-1:1;if(a[i]){let b=a.slice();b[i]--;add(O,[(r+S[i])%7,...b].join(','),P);add(O,[r,...b].join(','),P*(a[i]%2?-1:1))}if(a[i]>=2&&! (a[J]%2)){let b=a.slice();b[i]-=2;b[J]++;let F=b.slice(0,J).reduce((a,b)=>a+b,0)%2?1:-1;add(O,[r,...b].join(','),F)}}let out={};for(let [k,v]of Object.entries(O)){let [r,...a]=k.split(',').map(Number);for(let [p,sgn]of words(a)){let t=[r];for(let i of p)t.push((t[t.length-1]+S[i])%7);add(out,t.join(','),v*sgn)}}return out}
let N=0;for(let n=1;n<=7;n++)for(let a of comps(n))for(let r=0;r<7;r++){let A=actual(a,r),B=expand(a,r);if(Object.keys({...A,...B}).some(k=>A[k]!==B[k]))throw Error([n,a,r,A,B]);N++}N
```

Archive connections: [Paley finite cycle cascade](https://github.com/eliottcassidy2000/math/commit/9e5fa8778d7f8ad44c83033756be37007c607cf4), [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), and [finite Fourier-to-Omega profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df). The [peer's cyclic norm-defect ledger](https://github.com/eliottcassidy2000/each-problem/commit/af08c6c003c1b3a0bdd3fd8ead777e274f0dfa09) motivates retaining the integral translation ring: the norm appears here as the actual last differential, rather than as a scalar spectral multiplicity. No claim of contractibility as a topological space is needed.
