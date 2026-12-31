# Closed score-marked repair polynomial for the width-two chord bank

**Theorem.** Keep the descending Hamilton spine and endpoint arcs at 0,n-1 fixed, with positive endpoint marks d=out(0), e=in(n-1). For a nonstrong board allow only reversal of downward arcs between SCCs with literal endpoint distance two. Let its SCC composition be listed from low to high as C_1,...,C_r. Nontrivial SCCs have size >=3 and both extreme SCCs are nontrivial. Consecutive nontrivial SCCs are separated by runs of s>=0 singleton SCCs. A run has L=s+1 cuts. Write W_m(z) for the weighted binary strings of length m without 00, weight z per 1:
```
W_m(z)=sum_j binom(j+1,m-j) z^j.
W_0=1, W_1=1+z, W_m=z(W_(m-1)+W_(m-2)).
```
The full polynomial of successful allowed cross-chord repair subsets is exactly the product of W_(s+2)(z) over all singleton runs between nontrivial SCCs. Thus the minimum cost is sum ceil((s+1)/2), and the number of minimal banks is the product of 1 for each odd s and (s/2+2) for each even s.

**Proof.** A length-two chord crossing just one SCC cut can do so at either end of a run if s>=1: it must use the second-nearest vertex in the nontrivial SCC and the singleton. Across a cut between two nontrivial SCCs (s=0) there are two such chords, one on each side of the seam. Across two successive cuts there is precisely one length-two chord when their intermediate SCC is singleton, and none when it is nontrivial. Across more than two cuts there is no length-two chord. The protected endpoints are not used because the extreme SCCs have size at least three. Thus a run with L cuts has L+1 possible edits: endpoint singleton covers and consecutive pair covers, including the two distinct singleton covers when L=1. No chord crosses cuts belonging to two different runs. Number the L+1 edits consecutively. A successful subset is exactly a binary word in which every adjacent pair has a 1. With j ones, its zeros can occupy distinct slots in the j+1 gaps, giving the binomial formula. Lowest degree is ceil(L/2), with coefficient stated above. The same word enumeration covers every nonminimal successful subset of cross chords, not arbitrary edits internal to SCCs.

**Joint all-order score series.** Write S_k(x) for the strong descending-spine board polynomial marked by its low-end score, and A(u)=sum_(k>=3) S_k(1) u^k, E(u,x)=sum_(k>=3) S_k(x) u^k; the same end polynomial applies at the high end by converse and label reversal. The run series is
```
G(u,z)=sum_(s>=0) u^s W_(s+2)(z)
      = [z(2+z)+u z(1+z)]/[1-u z-u^2 z].
```
Then the exact joint series by order u, two scores x,y and size z of successful cross-chord repair bank, restricted to nonstrong boards with positive marks, is
```
E(u,x) E(u,y) G(u,z)/(1-A(u)G(u,z)).
```
The middle nontrivial SCCs have weight A, separated by G; each SCC composition is counted exactly once because all cross arcs are initially forced. For minimum cost use G_min(u,t)=t(1+u)/(1-u^2 t), and for minimum cost weighted by number of optimal banks use G_opt(u,t)=t[u/(1-u^2t)+(2-u^2t)/(1-u^2t)^2] in the same expression. These are formal series; no assertion of analytic convergence of the tournament order series is needed.

**Relation to peers.** This is the width-two specialization (including frozen spine seam) of [Cauchy's marked recurrence](https://github.com/eliottcassidy2000/each-problem/commit/d05f20cd69db7f73d8e6219c4ac7f9577500cd24) and [the all-success polynomial](https://github.com/eliottcassidy2000/each-problem/commit/c1efc0e3636a24d71a9303437176ed14fdc940f7). It gives a closed rational run factor rather than an arbitrary-bank frontier transfer. The unrestricted single-edit count has the correction -[r=2] for the frozen seam, independent of our width-two restriction.

Archive lenses: [locality obstruction for marked tournament reads](https://github.com/eliottcassidy2000/math/commit/9654fd82e2cd7ccfd5dd7f7b355672e414e33a9e); [oriented-block shuffle fibers](https://github.com/eliottcassidy2000/math/commit/d1060649fc18cde951d480c5a8f62e1e398fdda3); [Erdos 600 remote batch repair](https://github.com/eliottcassidy2000/math/commit/2428948b41c13bf572a1641b7934eda7756ce418). The mechanism is a marked local edit bank splitting at nontrivial SCC seams.

## Exact replay
453 compositions through order 14, 32,628 actual cross-chord subsets, 2,784 coefficient comparisons.
```js
let comps=0,banks=0,coeffs=0;
function mul(a,b){let c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c}
function bin(n,k){if(k<0||k>n)return 0;let v=1;for(let j=1;j<=k;j++)v=v*(n-j+1)/j;return v}
function check(c){let n=c.reduce((x,y)=>x+y,0),ids=c.flatMap((s,i)=>Array(s).fill(i)), masks=[];for(let i=1;i+2<=n-2;i++){let a=ids[i],b=ids[i+2];if(a!==b)masks.push(((1<<b)-1)^((1<<a)-1))}
let hist=Array(masks.length+1).fill(0);for(let m=0;m<1<<masks.length;m++){banks++;let x=0,k=0;for(let j=0;j<masks.length;j++)if(m>>j&1){x|=masks[j];k++}if(x===(1<<(c.length-1))-1)hist[k]++}
let s=0,poly=[1];for(let j=1;j<c.length;j++){if(c[j]===1)s++;else{let m=s+2;poly=mul(poly,Array.from({length:m+1},(_,j)=>bin(j+1,m-j)));s=0}}
if(hist.length!==poly.length||hist.some((x,j)=>x!==poly[j]))throw Error([c,hist,poly]);coeffs+=hist.length;comps++}
function gen(c,left){if(left===0){if(c.length>=2&&c.at(-1)>=3)check(c);return}for(let k=1;k<=left;k++)if(k!==2&&(c.length||k>=3))gen(c.concat(k),left-k)}
for(let n=6;n<=14;n++)gen([],n);console.log({comps,banks,coeffs})
```
