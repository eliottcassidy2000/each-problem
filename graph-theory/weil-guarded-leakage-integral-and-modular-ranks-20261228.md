# Boundary Smith form and modular leakage Gram ranks

**Proved:** exact integral boundary cokernel for every unit-weight independent-set constraint graph, and complete odd-primary/characteristic-two rank law for matchings. Extension of [Session 91's rational rank theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session91_packing_golden_carriers_20261029/operators/GUARDED_FLIP_LEAKAGE.md). The boundary matrix and its Gram have different arithmetic. No claim about physical packings or a general Smith form for the Gram.

Let H be a finite simple graph, I its independent-set count, c its number of connected components and b its number of bipartite connected components (including isolates). In the bit cube let P project onto independent supports, B sum the single flips, L=PB(1−P) with only feasible rows and infeasible columns, D=LL^t.

## 1. The complete integral cokernel of L

    coker_Z L = Z^(2^b) ⊕ (Z/2)^(2^c−2^b).

The nonzero Smith factors are I−2^c copies of 1 and 2^c−2^b copies of 2. In particular rank L over any odd characteristic is I−2^b, but in characteristic two is I−2^c.

Proof: a relevant forbidden support has either two feasible predecessors (exactly one conflict edge) or one (all its conflict edges share the single deleted vertex), as in the archived theorem. Thus each nonzero column of L is e_S+e_T or e_S. The presentation of the cokernel splits by connected exchange-graph components, with relations e_S=−e_T along their edges and e_S=0 for each pinned vertex. A pinned component is zero, a pin-free bipartite one is Z and a pin-free nonbipartite one is Z/2; a spanning tree eliminates all but one generator and an odd cycle imposes exactly the extra relation 2g=0.

For a connected constraint H the independent sets of size zero and one are the only unpinned exchange components. Indeed, for a set with at least two occupied vertices, take a closest pair in H. If their distance is two, their common neighbor supplies a pin. If larger, move one of them one step along a shortest path; minimality of the pair distance guarantees a legal exchange and reduces that distance. Repeat to reach a pin. This proves the cited connected-component assertion and works inside each original constraint component independently.

For disconnected H the exchange graph is the Cartesian product of the component exchange graphs. A product component is pin-free iff every local factor is pin-free, as a local pin gives a forbidden support with that same unique predecessor globally. Thus a pin-free component chooses either no particle or one particle independently on each of the c original components. There are 2^c choices. The corresponding graph is a Cartesian product of the chosen H_i. This is bipartite iff all chosen H_i are bipartite (a nonbipartite factor embeds a corresponding odd cycle; conversely sum the colors modulo 2). The bipartite choices number 2^b, proving the formula. No reduction of a positive-semidefinite argument modulo p is used.

For the empty graph this gives Z, or Z^(2^n) if by empty graph one means n isolated vertices; these have the claimed zero matrix.

## 2. Complete modular ranks of D for a matching

For H a disjoint union of r edges (no isolates), I=3^r and the exact Gram nullities are

    nullity_Q D = 2^r,
    nullity_F2 D = (3^r+1)/2,
    nullity_Fp D = sum_(0<=j<=r, p divides j) binom(r,j) 2^(r-j),   p odd.

More strongly its odd-p primary Smith factors of positive valuation a are indexed by j>=1 with v_p(j)=a, each with multiplicity binom(r,j) 2^(r-j). The number of nonzero even Smith factors is precisely (3^r+1)/2−2^r; their higher powers of two are not classified here.

Proof: the feasible one-edge carrier has coordinates empty, left, right, and its leakage Gram d has empty block 0 and occupied block [[1,1],[1,1]]. For r disjoint edges D is the Kronecker sum of r copies of d: a first flip leaves feasibility in just one edge component, and a return must repair that same component. Over any ring in which 2 is a unit, the eigenbasis of d consists of the empty vector, left−right and left+right. Its determinant is a unit there. Thus over Z_(p) for every odd p, D is similar by an invertible matrix to the diagonal of sums of eigenvalues 0,0,2. The eigenvalue 2j occurs binom(r,j)2^(r-j) times. This proves the claimed rational and odd-primary formulas, including multiplicities of elementary divisors; the local basis cannot be used over Z_(2).

In characteristic two, d^2=0 and the one-edge space splits into its empty trivial line and an acyclic two-dimensional complex with d(left)=left+right, d(left+right)=0. The Kronecker sum also squares to zero in characteristic two. Every tensor sector with an acyclic factor is contractible: use the contraction of that factor tensor identity; all other terms in dh+hd cancel in pairs. The all-empty line is the only trivial sector, so homology dimension is one. For a square-zero operator on a dimension-3^r space this means 3^r−2 rank(D)=1, giving the stated nullity. Comparing with rational nullity counts nonzero even Smith factors, not their higher valuations.

Consequently L can have unit Smith factors only (for bipartite H) while its Gram gains large modular defects. In a large matching the characteristic-two difference in ranks is exponentially large. For a fixed odd prime p, nullity equals 3^r/p plus an exponentially smaller remainder: expand the displayed sum by roots of unity using (2+z)^r, and each nontrivial pth-root term has modulus strictly below 3^r. This is unrelated to the sign-change Walsh lattice remaining invertible at odd primes.

## 3. Independent finite checks

Constructed L by literal Hamming distance between independent and forbidden subsets, not by the exchange-graph presentation. Gaussian elimination mod 2,3,5 checked every labelled graph through order five: 3,300 rank identities. Matching D was independently formed as LL^t and eliminated over p=2,3,5,7 at r=1..5:

|r|p=2|p=3|p=5|p=7|
|--:|--:|--:|--:|--:|
|1|2|2|2|2|
|2|5|4|4|4|
|3|14|9|8|8|
|4|41|24|16|16|
|5|122|72|33|32|

Replay (plain JavaScript):
```js
function rank(a,p){if(!a.length)return 0;let A=a.map(r=>r.map(v=>((v%p)+p)%p));let r=0;for(let j=0;j<A[0].length&&r<A.length;j++){let k=r;while(k<A.length&&!A[k][j])k++;if(k===A.length)continue;[A[r],A[k]]=[A[k],A[r]];let v=1;while(v*A[r][j]%p!==1)v++;for(let x=j;x<A[0].length;x++)A[r][x]=A[r][x]*v%p;for(let y=r+1;y<A.length;y++){let w=A[y][j];if(w)for(let x=j;x<A[0].length;x++)A[y][x]=(A[y][x]-w*A[r][x]+p*p)%p}r++}return r}
function data(n,edges){let nb=Array(n).fill(0);for(let [i,j] of edges){nb[i]|=1<<j;nb[j]|=1<<i}let iso=[],bad=[];for(let x=0;x<2**n;x++){(edges.every(([i,j])=>!((x>>i&1)&&(x>>j&1)))?iso:bad).push(x)}let A=iso.map(x=>bad.map(y=>{let z=x^y;return z&&!(z&(z-1))?1:0}));let color=Array(n).fill(-1),c=0,b=0;for(let u=0;u<n;u++)if(color[u]<0){c++;let ok=true,Q=[u];color[u]=0;while(Q.length){let v=Q.pop();for(let w=0;w<n;w++)if(nb[v]>>w&1){if(color[w]<0){color[w]=1-color[v];Q.push(w)}else if(color[w]===color[v])ok=false}}if(ok)b++}return {A,iso,c,b}}
let count=0;for(let n=0;n<=5;n++){let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);for(let m=0;m<2**E.length;m++){let {A,iso,c,b}=data(n,E.filter((_,i)=>m>>i&1));for(let p of [2,3,5]){if(rank(A,p)!==iso.length-2**(p===2?c:b))throw Error("bad");count++}}}
let results=[];for(let r=1;r<=5;r++){let {A,iso}=data(2*r,Array.from({length:r},(_,i)=>[2*i,2*i+1]));let D=A.map(x=>A.map(y=>x.reduce((s,v,k)=>s+v*y[k],0)));let z=[];for(let p of [2,3,5,7]){z.push(3**r-rank(D,p))}results.push({r,z})}
console.log({count,results});
```

The named boundary register retains more integral structure than a rational Gram rank. AI-assisted mathematical research; the all-order proofs precede the finite replay.
