# S489 — endpoint-marked integral degree-three law for doubly regular tournaments

Source: [kind-pasteur S50](https://github.com/eliottcassidy2000/math/commit/5066a1047fd3b11230fbdc6195b231e61a0a1e42), which predicted a Paley palindrome and used truncated degree banks. This note proves an all-order **chain rank**, not a Betti palindrome. Use distinct-vertex paths as in the archive.

## Theorem

Let T be a doubly regular tournament of order n=4k+3, outdegree d=2k+1, and common out- and in-neighbor count k for every pair. For each ordered distinct endpoint pair (a,z), the degree-three forbidden-face map is split surjective over Z onto its 2k literal forbidden rows. Its kernel rank is k(2k-1) if a→z and 2k² if z→a (for k=0 both zero). Thus rank Ω₃=n d k(4k−1), over every field, and the rooted degree-three rank is d k(4k−1).

Proof: partition the intermediate labels into B=N⁺(a)∩N⁺(z), C=N⁻(a)∩N⁻(z), and P=N⁺(a)∩N⁻(z). Then |B|=|C|=k. The only columns are directed b→c from B∪P to C∪P. Deleting c yields a forbidden face [a,b,z] precisely for b∈B, and deleting b yields [a,c,z] precisely for c∈C. These are the only forbidden faces; endpoint deletions are allowed. Every b∈B admits b→p with p∈P: otherwise P⊆N⁻(b)∩N⁻(z), as is a when a→z. Since |P|=k if a→z and k+1 otherwise, this contradicts common indegree k. Dually every c∈C admits p→c with p∈P by common outdegree k (if a→z include z in the common out-neighbors of a,c). Therefore each forbidden row has a singleton ±1 pivot; these columns are distinct. Subtract matching pivots from all other columns to obtain an explicit integral basis, without Gaussian elimination or characteristic dependence. This strengthens the endpoint graph-cycle observation by showing the full row range, not merely torsion-free kernels.

The adjacency satisfies A²=kA+(k+1)Aᵀ and AAᵀ=dI+k(J−I), so (A³)az=k(2k+1) on an arc a→z and 2k(k+1) otherwise. For distinct endpoints these walks necessarily have distinct vertices (a repeat at distance 1 or 2 is impossible). Subtract 2k, sum the d pairs of each orientation per root. Also Ω₂ has rank k per ordered distinct endpoints: k allowed middle sites on a forward arc; k+1 on a reverse arc, minus one forbidden row. Ω₂ thus has rank n(n−1)k. The first four ranks are  n, nd, n(n−1)k, ndk(4k−1). For n=11 these are 11,55,220,770, confirming the low-degree S50 figures in all characteristics, not its later palindrome.

## Exact replay
Each prime Paley order in the table was checked by directly enumerating the endpoint blocks, verifying every singleton pivot and comparing the column count minus 2k with the formula. Translation reduces to a=0. 
```json
[{"n":3,"root":0,"checks":2},{"n":7,"root":9,"checks":6},{"n":11,"root":70,"checks":10},{"n":19,"root":540,"checks":18},{"n":23,"root":1045,"checks":22},{"n":31,"root":2835,"checks":30},{"n":43,"root":8190,"checks":42},{"n":47,"root":10879,"checks":46},{"n":59,"root":22330,"checks":58},{"n":67,"root":33264,"checks":66},{"n":71,"root":39865,"checks":70},{"n":79,"root":55575,"checks":78},{"n":83,"root":64780,"checks":82},{"n":103,"root":126225,"checks":102}]
```
Replay:
```js
for (let n of [3,7,11,19,23,31,43,47,59,67,71,79,83,103]) {
 const Q=new Set(Array.from({length:n-1},(_,i)=>(i+1)**2%n));
 const A=(i,j)=>Q.has((j-i+n)%n),k=(n-3)/4;
 for(let z=1;z<n;z++){
 let B=[],C=[],P=[];
 for(let i=1;i<n;i++)if(i!==z){
 if(A(0,i)&&A(z,i))B.push(i);
 if(A(i,0)&&A(i,z))C.push(i);
 if(A(0,i)&&A(i,z))P.push(i);
 }
 let columns=0;for(let b of [...B,...P])for(let c of [...C,...P])if(A(b,c))columns++;
 if(B.length!==k||C.length!==k||!B.every(b=>P.some(c=>A(b,c)))||
 !C.every(c=>P.some(b=>A(b,c)))||
 columns-2*k!==(A(0,z)?k*(2*k-1):2*k*k))throw Error(n+" "+z);
 }
}
```

Archive lenses: [finite Fourier-to-path register](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df) (low-degree profile versus empirical spectrum bridge); [odd-cycle conflict/path homology bridge](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/04-computation/ocf_path_homology_bridge.py) (separate coefficient and homology); [complement-support overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0) (the literal missing endpoints are independent of scalar totals). The peer's [marked exit content](https://github.com/eliottcassidy2000/each-problem/commit/839d435cebd379800479352db58b08877beab2ee) illustrates why finding singleton pivots before aggregating matters. The higher-degree forbidden matrices no longer have just two possible nonzero rows per column, so no higher palindrome or Betti statement follows.
