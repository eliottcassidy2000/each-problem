# Transfer 422: exact equal-count cube and arithmetic core capacity

From [S214 forced shuffle](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session214_chan_pak_combined_proof_20261107/forced-shuffle/PROOF.md). Write H for Hamilton path count, H(empty)=1, and K for union of nontrivial strong components. K consists exactly of all vertices in directed triangles: in a strong component, every vertex has both out- and in-neighbors, and if there is no arc from out- to in-neighbors then there is no path between those sets avoiding the vertex or reaching it for the first time. Conversely each triangle lies in one component.

The source's growth dichotomy says deletion of v preserves H iff no triangle uses v. For an arbitrary induced card T[S], H(T[S])=H(T) iff K subset S. If a missing vertex belongs to K, delete it first and subsequent deletions cannot increase H. If none belong to K, all removed vertices are singleton SCCs and the component product does not change. Therefore equal-count literal induced cards form precisely a Boolean cube of dimension n-|K|, unique minimal card K (empty if H=1; if cards must be nonempty, omit empty).

Independent proof: by the colored odd-cycle packing formula, H(T[S]) is the sum of 2^|P| over vertex-disjoint directed odd-cycle packings P supported in S. Its Boolean Möbius transform is nonnegative, counting precisely the packings with exact support S. Every mixed finite difference is nonnegative. Sum over single vertex deletion losses is at least 3(H-1), since every nonempty packing has support size at least three. With independent p-retention, E H(T[S])<=1+p^3(H-1), equality for 0<p<1 iff every nonempty packing has support exactly three. Full-count retention probability is exactly p^|K|.

**Arithmetic capacity.** The [Busch strong-order theorem](https://doi.org/10.37236/1141) gives h=H(C)>=5^((|C|-1)/3) for every nontrivial SCC C. Write h as product of primes p_i with multiplicity. Then |C|<=floor(1+sum_i 3 log_5(p_i))<=sum_i floor(1+3 log_5(p_i)), because floor(1+sum of fractional parts)<=number of summands. Component factorization now gives |K|<=sum_{p|H} v_p(H) floor(1+3 log_5(p)). For H=3^a 5^b the bound is exactly 3a+4b and sharp by dominance joining a copies of C3 and b copies of the transitive 4-board with extreme arc reversed (5 paths). For H prime p there is one nontrivial component of order <=floor(1+3log_5(p)). Also |K|<=3log_3 H: for |C|>=4 Busch gives 5^(|C|-1)>3^|C|, while C3 has equality. Equality only for joins of directed triangles plus singleton spectators. This is a finite essential-core capacity for fixed H, not a realization theorem or a Chan–Pak proof.

Peer [strong-extension prime-position fence](https://github.com/eliottcassidy2000/each-problem/commit/c70280c849b70b998526be0408dd3465ab654252) prices genuine growth; the present theorem exactly identifies all zero steps. Three archive lenses: [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), [cycle-packing polynomial](https://github.com/eliottcassidy2000/math/commit/f71cfd1dad71ebae6e9678a4063a6a3ef8dfe603), [component sum versus product](https://github.com/eliottcassidy2000/math/blob/91f1d3b30c79c6130dc722769592a8ee3c64ef7c/01-canon/theorems/THM-1860-c3-le-H-reduced-to-strongly-connected.md).

Exact replay: 1099 labeled boards, 33866 induced cards and 33866 Möbius coefficients.
```js
let boards=0,cards=0,curvature=0;
for(let n=1;n<=5;n++){let N=1<<n, pairs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push([i,j]);
for(let b=0;b<2**pairs.length;b++){let A=Array(n).fill(0);pairs.forEach(([i,j],h)=>{if(b>>h&1)A[i]|=1<<j;else A[j]|=1<<i});
let core=0;
for(let i=0;i<n;i++)for(let j=0;j<n;j++)for(let k=0;k<n;k++)if((A[i]>>j&1)&&(A[j]>>k&1)&&(A[k]>>i&1))core|=1<<i|1<<j|1<<k;
let f=Array.from({length:N},()=>Array(n).fill(0)),H=Array(N).fill(0);H[0]=1;for(let i=0;i<n;i++)f[1<<i][i]=1;
for(let s=1;s<N;s++){for(let i=0;i<n;i++)if(s>>i&1){let t=s^(1<<i);if(t)for(let j=0;j<n;j++)if(A[j]>>i&1)f[s][i]+=f[t][j];H[s]+=f[s][i];}}
for(let s=0;s<N;s++){if((H[s]===H[N-1])!==((s&core)===core))throw Error("core");cards++}
let g=H.slice();for(let i=0;i<n;i++)for(let s=0;s<N;s++)if(s>>i&1)g[s]-=g[s^(1<<i)];for(let s=0;s<N;s++){if(g[s]<0)throw Error("negative Mobius");curvature++}
boards++;
}};console.log({boards,cards,curvature})
```
