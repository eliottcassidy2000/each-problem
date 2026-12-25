# Transfer 405 — the genuine dual of the harmonic Smith staircase, Stirling trees, and exact Smith groups
Source final-index4116 Kind-pasteur S128c7 [Smith diagrams square the staircase](https://github.com/eliottcassidy2000/math/commit/624de75a76cd058a0b422ca8679ea5c4d143ddde), read together with its network code. The archive correctly finds N_m as a chain of parallel bundles 1,...,m, tree count m!, terminal resistance H_m. However, its vertical-segment network is taken from the *unit-cell staircase*, not the adjusted harmonic rectangle. Reflection of the staircase is not generally graph-theoretic plane duality. Here is the actual dual diagram and its integral structure.

## Geometric dual, not just another isomorphic staircase
Resize each row of k unit cells to k squares of side 1/k, so the packed 1×H_m rectangle is genuinely a harmonic dissection. The maximal horizontal segments are its row separators and its horizontal Smith network is N_m. Vertical segments at an interior fraction j/k never continue into the consecutive row of k±1 because consecutive denominators are coprime. Hence the vertical Smith network is P_m: m internally disjoint parallel terminal-to-terminal paths of lengths 1,2,...,m. The two terminal networks are genuine two-terminal planar duals (equivalently add an outer terminal edge to N_m, take the plane dual, and delete the corresponding edge to split the exterior). In general N_m and P_m are not isomorphic. N_m has m+1 vertices; P_m has 2+m(m−1)/2. Their unit-resistor terminal resistances are H_m and 1/H_m. Their tree counts are
τ(N_m)=m!, τ(P_m)=m! H_m.
Indeed in P_m a tree leaves one whole path and deletes one edge from every other path. Thus τ(P_m)=Σ_i ∏_{j≠i}j. This is exactly the unsigned Stirling number of the first kind c(m+1,2), by taking the x² coefficient in x(x+1)...(x+m). The actual dual count is not generally m!, in contrast to the reflected unit stair. Adding a terminal edge on both sides gives the standard planar dual equality τ=m!(1+H_m) by deletion/contraction, since τ(N_m/st)=m! H_m from the two-terminal forest identity.

## Exact all-order integral critical group of P_m
The integral cycle basis chooses the unit-length path as reference, each other path plus reference reversed giving a fundamental cycle. Its Gram matrix is B=diag(2,3,...,m)+11ᵀ, size t=m−1. The critical group of a connected graph is equivalently the cokernel of the cycle Gram matrix in a fundamental integral cycle basis. For completeness this follows from the unimodular oriented incidence/cycle lattice decomposition: the integral cut and cycle lattices are primitive orthogonal complements in Z^E, and their discriminant groups are isomorphic; a reduced incidence Gram presents the critical group. The determinant lemma confirms det B=m!H_m.
Let Δ_j be the gcd of the j×j minors, Δ_0=1. For 1≤j<t,
Δ_j=gcd{∏_{i∈S}i : S⊂{2,...,m}, |S|=j−1}.
Proof: if the row and column index sets differ in more than one place, the unmatched rows/columns lie in a rank-one all-ones block, hence the minor vanishes. If they differ in one place, subtract the unmatched row from common rows to get ±the product of their j−1 shared diagonal entries. Every j−1 set can occur because j<t. A principal minor expands as product of the j diagonals plus the sum of all j−1 products, so it is divisible by the displayed gcd. Therefore all invariant factors are Δ_j/Δ_(j−1), with Δ_t=m!H_m. The empty m=1 graph cycle lattice has trivial group. Equivalently p-adic valuations of these gcds are the sums of the j−1 smallest valuations of integers 2,...,m. This sharp invariant-factor formula works for arbitrary positive path lengths with a unit path, not only harmonic rectangles.

For primes p≤m the mod-p nullity of B is floor(m/p)−1: at any zero diagonal coordinate the common sum of the unknowns must vanish, forcing all nonzero-diagonal coordinates to vanish, and the zero-diagonal coordinates have one sum relation. For p>m, D is invertible and the nullity is one iff 1+Σ_(k=2)^m 1/k ≡0 mod p. Hence the critical group first becomes noncyclic at m=6 (three even paths); at m≤5 all small prime ranks ≤1 and every large prime rank ≤1. This is a natural finite cutoff, not a numerical fit.

m | τ(P_m) | nontrivial Smith factors
---|---|---
2 | 3 | 3
3 | 11 | 11
4 | 50 | 50
5 | 274 | 274
6 | 1764 | 2,882
7 | 13068 | 2,6534
8 | 109584 | 2,2,27396
9 | 1026576 | 2,6,85548
10 | 10628640 | 2,2,6,442860
11 | 120543840 | 2,2,6,5022660
12 | 1486442880 | 2,2,6,12,5161260
13 | 19802759040 | 2,2,6,12,68759580
14 | 283465647360 | 2,2,2,6,12,492127860

## The 60, −1/12, 7!, 42 ladder
The row m=5 has H_5=137/60, with 120 primal trees and 274 true dual trees. Row m=7 has 5040=7! primal trees, H_7=363/140, 13,068 dual trees. The same resistance has classical Euler–Maclaurin expansion H_m=log m+γ+1/(2m)−1/(12m²)+O(m⁻⁴). Thus −1/12 is the actual second finite-size resistance correction, not inferred from a number match. 42 appears separately as the factor 1764=42² in the dual count at m=6, exactly where the group first splits nontrivially. Its factorization does not explain noncyclicity; that is the mod-2 rank argument above. The earlier 512 parity count and 5040 embeddings remain different carriers.

## Exact replay
```js
function gcd(a,b){return b?gcd(b,a%b):a<0n?-a:a}
function det(A){let n=A.length,a=A.map(r=>r.slice()),p=1n;for(let k=0;k<n-1;k++){let v=a[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++)a[i][j]=(a[i][j]*v-a[i][k]*a[k][j])/p;p=v}return n?a[n-1][n-1]:1n}
function comb(a,k,i=0,prod=1n,cb){if(!k){cb(prod);return}for(let j=i;j<=a.length-k;j++)comb(a,k-1,j+1,prod*a[j],cb)}
for(let m=1;m<=14;m++){let a=Array.from({length:m-1},(_,i)=>BigInt(i+2)),t=a.length,A=a.map((v,i)=>a.map((w,j)=>(i===j?v:0n)+1n)),D=[1n];for(let k=1;k<t;k++){let g=0n;comb(a,k-1,0,1n,x=>g=gcd(g,x));D.push(g)}if(t)D.push(det(A));console.log(m,String(D.at(-1)),D.slice(1).map((d,i)=>d/D[i]).filter(x=>x!==1n).map(String))}
```

## Connections and limits
[Source S128c7](https://github.com/eliottcassidy2000/math/commit/624de75a76cd058a0b422ca8679ea5c4d143ddde) gives a physical harmonic carrier, [integral norm defect](https://github.com/eliottcassidy2000/each-problem/commit/af08c6c003c1b3a0bdd3fd8ead777e274f0dfa09) distinguishes integral structure from scalar spectrum, while [Mersenne physical fault budget](https://github.com/eliottcassidy2000/each-problem/commit/942162c716725c1b306c8ba53022b783ddbb9a82) prices named rank. Peer [all-thickness augmentation torsor](https://github.com/eliottcassidy2000/math/commit/26f68aa9494b8cda1fae3bcd6a758fbcdffe47af) similarly keeps gcd information at every rung; here the diagonal-plus-one Gram yields exact Smith arithmetic. This does not show that the tournament metagraph itself is planar dual to an even-graph model, nor solve a perfect dissection problem: equal squares repeat within each row. Next: insert horizontal/vertical ports at named interior fractions and determine the resulting dual seam critical group.
