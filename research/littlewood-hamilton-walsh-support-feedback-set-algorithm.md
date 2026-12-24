# Honest Hamilton compression and an exact feedback-set algorithm

Transfer 413/5413, pinned index149 [Opus March S49c](https://github.com/eliottcassidy2000/math/commit/73ef48638286e61cd4771edd1f97a9946befc708). The source is a general-audience writeup claiming 100,000× Fourier compression and a universal trace speedup. Replace those claims by exact labeled-support and parameterized algorithm statements. Credit the rigorous odd-cycle collection identity to [Grinberg–Stanley, Rédei–Berge symmetric function](https://arxiv.org/abs/2307.05569); this established identity is not a new theorem of ours.

## Exact nonzero frequency count

Fix variables x_ij=±1 for each labeled unordered pair i<j (sign indicates the actual direction). Expand H(T) as a sum over n! possible directed traversals, with each required arc contributing (1±x_ij)/2. A Walsh support S contributing to some traversal must be a disjoint union of undirected paths. An odd-edge component reverses its sign under block reversal and cancels, independently of all other blocks. If every component has even edge length, the sign is constant under all block reversals and permutations, so the coefficient is nonzero, of absolute value 2^r(n−d)!/2^(n−1), where d=|S| and r is the number of nonsingleton path components. This is a derivation of the support formula, not an assumption about sparsity.

Let F_n count such labeled supports, including the empty support. For the component containing a fixed label, it is either isolated or a path on 2j+1 labels; there are (2j+1)!/2 undirected paths on that set. Hence

    F_n=F_{n−1}+Σ_{1≤j≤(n−1)/2} binom(n−1,2j)(2j+1)!/2 ·F_{n−2j−1},
    F_0=1.

Equivalently the exponential generating function is
    Σ F_n z^n/n! = exp(z+z³/[2(1−z²)]).

From n=0 to 12 the exact counts are 1, 1, 1, 4, 13, 91, 511, 4516, 36289, 385813, 4041181, 50381596, 648696181. In particular n=5 has **91** actual labeled nonzero frequencies, not 3; n=7 has **4516**, not ~20. Their compression ratios relative to the 2^{binom(n,2)} raw truth-table values are about 11.25 and 464.38 respectively. Abstract shape classes are a different count; even if magnitudes group by shapes, named edge monomials still have to be evaluated.

Unweighted labeled-support growth has a useful sharp logarithmic scale:

    log(F_n/n!) = √n + O(log n).

For the upper bound evaluate the positive EGF on z=1−1/(2√n). Its logarithm is 1/[4(1−z)]+O(1) and −n log z=√n/2+O(1), so coefficient F_n/n!≤exp(√n+O(1)). For the lower bound take exactly r=⌊√n/2⌋ path components, isolated count s∈{0,1} chosen so n−r−s is even, and k=(n−r−s)/2. The number of positive compositions of k into r block half-lengths gives a single EGF contribution
    binom(k−1,r−1)/(2^r r! s!).
Stirling and k=n/2+O(√n) give its logarithm r log(n/4)−2r log r+2r+O(log n)=√n+O(log n). This proves the assertion. Thus the sparse description is vastly smaller than 2^{Θ(n²)}, but enumerating all named frequencies is still superexponential in n and not a polynomial-time Hamilton evaluation.

## A real speedup: exact algorithm parameterized by a feedback vertex set

Let C be a supplied set of k sites whose removal leaves a transitive tournament; order the surviving sites x1,...,xm by their unique directed linear order. Fix one of the k! permutations c1,...,ck of C. Every Hamilton path with that core subsequence has a unique decomposition into k+1 runs in the order
    R0,c1,R1,c2,...,ck,Rk
where each R_j is a subsequence of x1,...,xm in increasing order. Conversely any assignment of each outside site to exactly one run gives a candidate of this form. Each internal run edge is automatically valid because the outside is transitive.

Scan x_i in increasing order. A run has just three states:
  0: empty;
  1: nonempty, current last vertex fails its exit arc to the next core site;
  2: nonempty, current last vertex passes its exit arc (vacuous for the final run).
For each site choose any run j. If empty, enforce the entry arc from previous core site (vacuous for the initial run). Update its state using the new site's exit arc. No old exit test is required until that run is finished. At the end reject any 1 state and any empty internal run for which the consecutive core arc is absent. Empty boundary runs require nothing. Every valid Hamilton path is counted exactly once, since its core order, run assignments and each run's internal order are unique.

The resulting dynamic program costs **O(k! (k+1)3^{k+1} n)** exact integer additions and O(3^{k+1}) integer cells, beyond reading the graph. If C is not supplied, branching on a cyclic triangle and deleting one of its three sites finds a feedback vertex set of size ≤k in O(3^k n³) time (a tournament with no cyclic triangle is transitive). Counts fit in O(n log n) bits. Thus small feedback-set size gives a genuine fixed-parameter algorithm; no speed claim for arbitrary large k.

Independent exact subset-DP comparison: 2,408 planted transitive-complement boards, n=3..10, k=0..4 (complete tiny cases, deterministic pseudorandom larger masks), zero disagreements. The recurrence also yields H=1 for k=0, as it should.

## Other factual corrections to the casual guide
- General subset DP uses O(n²2^n) arithmetic operations; 2^50≈1.13×10^15, not more than atoms in the universe. No lower bound or #P-completeness proof for the tournament restriction is inferred from hardness on general digraphs.
- Matrix traces count closed walks. For tournaments at lengths 3 and 5 all closed walks are simple cycles, but at length 7, triangle-plus-quadrangle overlap terms appear; a trace alone is not a simple-cycle counter in general. Nor is counting all disjoint odd-cycle collections in arbitrary tournaments automatically polynomial. A small benchmark or parameterized family is not a universal speedup.
- A path is a consistent ranking only in the adjacency sense; it need not rank every team above every opponent it beat.
- The stated toggle parity proof is impossible as written: counts with u preceding v and v preceding u cannot have equal parity since their sum is odd. Odd automorphism group order alone is not a pairing proof.
- Higher homology claims must track actual degree and convention. Recent [HYP-282 four-bad exclusion](https://github.com/eliottcassidy2000/each-problem/commit/031400f46d9e95a16a5fbe4d3a8f712baebe8edc) is proven; universal absolute H2 vanishing is still open. H3 can be nonzero ([strong deletion example](https://github.com/eliottcassidy2000/each-problem/commit/488dbe75cc5cb80adf40376f8dd5b69e0612c1fc)), so it is incorrect to describe all tournament path homology as at most one-dimensional.

## Replay
```js
function* perm(a){if(!a.length){yield [];return;}for(let i=0;i<a.length;i++)for(let b of perm(a.slice(0,i).concat(a.slice(i+1))))yield [a[i],...b];}
function fpt(A,core,order){let q=core.length+1,pow=Array.from({length:q},(_,i)=>3**i),size=3**q,ans=0n;
for(let C of perm(core)){let D=Array(size).fill(0n);D[0]=1n;for(let x of order){let E=Array(size).fill(0n);for(let s=0;s<size;s++)if(D[s])for(let j=0;j<q;j++){let old=Math.floor(s/pow[j])%3;if(old===0&&j>0&&!A[C[j-1]][x])continue;let next=j===q-1||A[x][C[j]]?2:1;E[s+(next-old)*pow[j]]+=D[s];}D=E;}
for(let s=0;s<size;s++)if(D[s]){let ok=true;for(let j=0;j<q;j++){let d=Math.floor(s/pow[j])%3;if(d===1||(d===0&&j>0&&j<q-1&&!A[C[j-1]][C[j]])){ok=false;break;}}if(ok)ans+=D[s];}}
return ans;}
function held(A){let n=A.length,N=1<<n,D=Array.from({length:N},()=>Array(n).fill(0n));for(let i=0;i<n;i++)D[1<<i][i]=1n;for(let s=1;s<N;s++)for(let i=0;i<n;i++)if(D[s][i])for(let j=0;j<n;j++)if(!(s>>j&1)&&A[i][j])D[s|1<<j][j]+=D[s][i];return D[N-1].reduce((a,b)=>a+b,0n);}
function forest(n){let f=[1n],fac=[1n];for(let i=1;i<=n;i++)fac[i]=fac[i-1]*BigInt(i);
for(let i=1;i<=n;i++){let a=f[i-1];for(let j=1;2*j+1<=i;j++){let s=2*j+1;a+=fac[i-1]/(fac[s-1]*fac[i-s])*(fac[s]/2n)*f[i-s];}f[i]=a;}return f;}
function board(n,k,mask){let A=Array.from({length:n},()=>Array(n).fill(0));let b=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let t=i<k?((mask>>b++)&1):1;A[i][j]=t;A[j][i]=1-t;}return A;}

console.log(forest(12).map(String));
let ct=0,seed=12345;for(let n=3;n<=10;n++)for(let k=0;k<=Math.min(n,4);k++){
 let m=k*(2*n-k-1)/2;for(let i=0;i<Math.min(2**m,100);i++){
 seed=(Math.imul(seed,1664525)+1013904223)>>>0;
 let A=board(n,k,2**m<=100?i:seed),c=[...Array(k).keys()],o=[...Array(n-k).keys()].map(x=>x+k);
 if(fpt(A,c,o)!==held(A))throw Error("mismatch");ct++;
 }}console.log(ct);
```

## Archive and peer lenses
- [S67g no-revisit versus independent modes](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9) explains why abstract spectral grouping is not physical support grouping. Here the path-block reversal gives exact cancellations.
- [Signed motif elimination](https://github.com/eliottcassidy2000/math/commit/f3a564318d610436caeb233a7724a5347c64bdc4) keeps named injective motifs and distinguishes cancellation of a sum from vanishing of an individual coefficient.
- [S91 one-pass ranking engineering](https://github.com/eliottcassidy2000/math/commit/20d6c0a539f4466b4939ce1c128bae8684885183) illustrates a scalar evidence aggregation algorithm; counting Hamilton paths is distinct, and the transitive-complement run states give an actual exact parameterized speedup.
- [Peer uniform composition extreme law](https://github.com/eliottcassidy2000/each-problem/commit/c4b230b4fad922fc3edad7af0f0bf32576d532f9) concerns energy-weighted paths; the EGF above concerns unweighted labeled Walsh support. They are not interchangeable.
- [Peer occupancy DP for inflated founders](https://github.com/eliottcassidy2000/each-problem/commit/744014f5de4167e51d3a939a9c3d4425c028f627) also retains a minimal actual endpoint register. Here three run states suffice because each outside run is forced into transitive order.

Next: can the k! core permutations be aggregated into a smaller receiver when core adjacency has modular structure, without observing every run permutation? No unrestricted faster-than-subset-DP theorem.
