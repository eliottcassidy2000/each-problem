# A strong Gram-neutral fourteen-cycle counterexample at every order n>=16

Start with the [independent sixteen-site witness](https://github.com/eliottcassidy2000/each-problem/commit/3e86853e3cef24e43555e29ee6dc7f73a8b18b8b). Only the original directed cycle on sites 0,...,13 is reversed. Site 15 has sole outneighbor 14, unflipped. Replace site 15 by any nonempty tournament F of order t, with copied exterior contacts. Both enlarged tournaments are strong, have the same named scores and the same full named skew Gram, and differ on exactly the same fourteen cycle arcs. Their Hamilton-path gap, after minus before, is

    96,908 H(F) + 88,977 sum_{∅≠S⊊ V(F)} H(F[S]) H(F[V(F)\S]).

In particular the gap is strictly positive for every F. For transitive F this is

    88,977·2^t − 81,046,     n=15+t.

This keeps the old reversal length fixed while the gap grows exponentially. It is not a characterization of all neutral flips or a Chan–Pak attainment theorem.

## Structural proof

Let the original skew matrix be S and its change Δ. In the expanded matrix the change remains the same cyclic-core block, with zero entries everywhere else. Gram equality is equivalently equality of the squares, since the matrices are skew. In the block of the old uninflated vertices, replacing the copied column of site 15 by t copies adds the same correction to the old square on either side. In a mixed block of the square difference the only new term is Δ times the old copied column, which is zero: it was already the old mixed entry of the square difference. The fibre block has no change because all arcs incident to it agree. Named scores agree since exactly one incoming and one outgoing edge of the reversed cycle switch at each affected vertex. Strongness follows by lifting directed paths from the base tournament; travel between vertices in the same fibre can go out through a directed base cycle and return, so F itself need not be strong.

Collapse every maximal run inside F in a Hamilton path. Every run except a terminal run must leave via the sole outside outneighbor, site 14. Thus there are at most two runs. Conversely the named one-run skeleton has H(F) completions, and the named two-run skeleton has the displayed sum of completions, by splitting the fibre into the ordered two nonempty parts and choosing the two directed paths independently. There are no other possibilities. With a singleton fibre the one-run differences are precisely the old gap 96,908. With a two-site fibre H(F)=1 and the ordered partition count is 2. The exact enlarged counts below give gap 274,862, so the two-run difference is (274862−96908)/2=88,977. Both coefficients are positive and every finite tournament has a Hamilton path. For an oriented total order each nonempty subset has a unique Hamilton path, giving 2^t−2 ordered splits.

## Exact replay of the seed coefficients

```js
function H(A){let n=A.length,N=1<<n,D=new Float64Array(N*n);for(let i=0;i<n;i++)D[(1<<i)*n+i]=1;for(let s=1;s<N;s++){let b=s;while(b){let w=b&-b;b-=w;let i=31-Math.clz32(w),x=D[s*n+i];if(x){let q=A[i]&~s;while(q){let v=q&-q;q-=v;D[(s|v)*n+31-Math.clz32(v)]+=x;}}}}return D.slice((N-1)*n).reduce((a,b)=>a+b,0)}
function inflate(A,v){let n=A.length,B=A.slice();for(let i=0;i<n;i++)if(A[i]>>v&1)B[i]|=1<<n;B[n]=A[v];B[v]|=1<<n;return B;}
const A=[51110,45236,56984,33491,64097,35660,59783,44336,58910,46274,55418,37643,57833,35885,10922,16384];
const B=[59300,45233,56978,33479,64073,35612,59687,44144,58526,45506,53882,34571,51689,39980,10922,16384];
const a2=inflate(A,15),b2=inflate(B,15);
function gram(A){let S=A.map((x,i)=>A.map((_,j)=>i===j?0:(x>>j&1)?1:-1));return S.map(u=>S.map(v=>u.reduce((s,x,i)=>s+x*v[i],0)));}
if(JSON.stringify(gram(a2))!==JSON.stringify(gram(b2)))throw Error("Gram mismatch");
const h=[H(A),H(B),H(a2),H(b2)];
if(h.join()!=="448974379,449071287,1001976325,1002251187")throw Error(h);
console.log(h,(h[3]-h[2]-h[1]+h[0])/2);
```

## Checked archive lenses

* [Berggren marked collision partitions](https://github.com/eliottcassidy2000/math/commit/e256288fef3731022be6c73b8bc0901087aa7f02) shows why a named port partition is richer than a scalar failure count; here the original outneighbor identifies the only legal intermediate exit.
* [Real-region port cut partition](https://github.com/eliottcassidy2000/math/commit/a0725815265008c6818a8161d048db37edf44dff) preserves a partition identity under a change of carrier; here ordered run partitions survive replacing the transitive fibre by an arbitrary tournament.
* [Zeckendorf carry-gap tail compression](https://github.com/eliottcassidy2000/math/commit/acfec404063127221fa83da88832ab89eae84f15) distinguishes a count-weighted observable from its raw labels. Here the fixed fourteen arc edits and exponentially weighted path gap are quantitatively different registers.
