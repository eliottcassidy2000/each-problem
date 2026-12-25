# Baer disjointness spectrum from a seven-cell rooted quotient

Chronological transfer 596, [Opus S88](https://github.com/eliottcassidy2000/math/commit/5c274c44e8db140570cc42a80e88bd012b0482f7). The source found 360 copies of PG(2,2) in PG(2,4), 960 partitions and a non-SRG disjointness graph. Keep the actual intersection as a marked configuration, not only its cardinality. We give an exhaustive finite certificate for its full spectrum and integral partition incidence.

## Seven cells and exact spectrum

The 360 Baer subplanes form a vertex-transitive graph A under projective coordinate transformations, with adjacency meaning disjoint point sets. Fix a root subplane. Cells are ordered by (graph distance, intersection cardinality):
```
(0,7) (1,0) (2,3) (2,4) (3,1) (3,2) (4,3)
  1     16    56    56    42   168    21
```
The three-point intersection at distance four is exactly a collinear triple, while at distance two it is a noncollinear triple. Thus even the same physical intersection size can conceal a difference of two graph steps. The partition is equitable, with row quotient
```
0 16 0 0 0 0 0
1 1 7 7 0 0 0
0 2 0 2 0 12 0
0 2 2 0 6 6 0
0 0 0 8 0 8 0
0 0 4 2 2 6 2
0 0 0 0 0 16 0
```
In particular the graph is not distance-regular: the two distance-three cells have different previous-shell neighbor counts, 8 and 6. It is diameter four and 16-regular, and each adjacent pair has exactly one common neighbor.

The quotient characteristic polynomial is x(x+8)^2(x+3)(x−4)(x−6)(x−16). The quotient is similar to a symmetric matrix by scaling with square roots of the cell sizes, so its squarefree factor annihilates it. Since the root singleton lies in the equitable subspace, the same factor of A kills the root vector. Transitivity then kills every standard basis vector. This is why the seven-cell compression is enough for the **whole** spectrum, rather than just a submatrix. Applying the spectral projectors, polynomial interpolation on the six distinct eigenvalues, yields multiplicities by taking 360 times the root diagonal:
```
eigenvalue     -8  -3   0   4   6  16
multiplicity   22 128 105  40  64   1
```
These are exact integers from the quotient, no numerical eigenvalue rounding. Their sum is 360 and the sum of squares weighted by multiplicity is 5760.

## Partition-incidence lattice is primitive

Each disjoint pair extends to exactly one triangle and therefore partitions the 21 points. There are 960 triangles/partitions, with eight through each plane. Let N have rows the 360 planes and columns the 960 partitions, with incidence entries 0/1. Then NN^T=8I+A; its eigenvalues are 0,5,8,12,14,24 with the same multiplicities. Hence rank_Q N=338. The nonzero Gram eigenvalues have prime factors only 2,3,5,7. At any other prime the Gram characteristic polynomial still has a nonzero factor of degree 338, so rank N modulo that prime is at least 338 and at most the rational rank (all larger minors vanish integrally). Thus the only possible primes dividing a nonzero Smith factor of N are 2,3,5,7. Exact modular elimination gives rank 338 at each of those primes too. Consequently
```
SNF(N) = 1^338, 0^22.
```
Its image is a primitive rank-338 sublattice, cokernel Z^22, without any torsion. This does not mean the Gram is nondegenerate at all primes. The Gram and the integral incidence are different registers.

## Exact replay

Use F4 encoded by two bits with root of x²+x+1. Three coordinates occupy six bits; XOR is addition. Enumerate normalized projective points P. Every independent ordered projective triple, with the first vector fixed and the last two scaled by all nonzero field elements, yields the plane of seven nonzero F2 sums. Every Baer plane arises from such a frame; each has 168 normalized ordered bases. 60,480 frame witnesses give exactly 360 distinct masks. For one root verify each row of the quotient by direct counting, and for every pair of adjacent plane masks check the unique common neighbor. The following compact replay reproduces the quotient and all Smith-prime ranks; all indexed operations below are exact.

```js
const mul=(a,b)=>{let x=0;while(b){if(b&1)x^=a;b>>=1;a<<=1;if(a&4)a^=7}return x};
const sm=(a,k)=>mul(a&3,k)|(mul(a>>2&3,k)<<2)|(mul(a>>4&3,k)<<4);
const norm=x=>{for(let k=0;k<3;k++)if((x>>(2*k))&3){let a=(x>>(2*k))&3;return sm(x,mul(a,a))}return 0};
let P=[];for(let i=1;i<64;i++)if(norm(i)===i)P.push(i);
const ix=new Map(P.map((x,i)=>[x,i]));let masks=new Set,frames=0;
for(let a of P)for(let bb of P)if(a!==bb)for(let bscale=1;bscale<=3;bscale++){
 let b=sm(bb,bscale),span=new Set;for(let i=0;i<4;i++)for(let j=0;j<4;j++)span.add(sm(a,i)^sm(b,j));
 for(let cc of P)if(!span.has(cc))for(let cs=1;cs<=3;cs++){let c=sm(cc,cs),mask=0;for(let d of [a,b,c,a^b,b^c,c^a,a^b^c])mask|=1<<ix.get(norm(d));masks.add(mask);frames++}
}
let L=[...masks].sort((a,b)=>a-b),G=L.map(a=>L.map((b,i)=>a&b?-1:i).filter(i=>i>=0));
if(L.length!==360||frames!==60480||G.some(x=>x.length!==16))throw Error("frames");
let dist=Array(360).fill(-1),queue=[0];dist[0]=0;for(let x of queue)for(let y of G[x])if(dist[y]<0){dist[y]=dist[x]+1;queue.push(y)}
const pop=a=>{let n=0;while(a){a&=a-1;n++}return n};
let cls=L.map((a,i)=>[dist[i],pop(a&L[0])].join(",")),groups=[...new Set(cls)].sort(),Q=[],sizes=[];
for(let c of groups){let s=cls.map((x,i)=>x===c?i:-1).filter(i=>i>=0),rows=s.map(i=>{let a=Array(groups.length).fill(0);for(let j of G[i])a[groups.indexOf(cls[j])]++;return a.join(",")});if(new Set(rows).size!==1)throw Error("not equitable");Q.push(rows[0].split(",").map(Number));sizes.push(s.length)}
console.log(groups,sizes,Q);
let B=[];for(let i=0;i<360;i++)for(let j of G[i])if(j>i){let X=G[i].filter(k=>G[j].includes(k));if(X.length!==1)throw Error("completion");if(X[0]>j)B.push([i,j,X[0]])}
if(B.length!==960)throw Error("partitions");
for(let p of [2,3,5,7]){let A=Array.from({length:360},()=>new Uint8Array(960));for(let c=0;c<960;c++)for(let i of B[c])A[i][c]=1;let r=0;for(let c=0;c<960&&r<360;c++){let i=r;while(i<360&&!A[i][c])i++;if(i===360)continue;[A[r],A[i]]=[A[i],A[r]];let a=A[r][c],inv=1;while(inv*a%p!==1)inv++;for(let j=c;j<960;j++)A[r][j]=A[r][j]*inv%p;for(let i=r+1;i<360;i++){let z=A[i][c];if(z)for(let j=c;j<960;j++)A[i][j]=(A[i][j]+(p-z)*A[r][j])%p}r++}if(r!==338)throw Error([p,r])}
```
Projector computation: for λ in {-8,-3,0,4,6,16}, multiply the six-cell-eigenvalue factors (Q−μI) over μ≠λ, divide by product(λ−μ), and multiply entry(0,0) by 360; the results are the stated multiplicities (the matrix Q has seven rows).

## Three archive lenses
- [Golay repair-triple incidence Smith](https://github.com/eliottcassidy2000/math/commit/51de4d87d291d0e9f689c53ceedbdc6788c02d99): the source's Baer/Golay bridge becomes an exact same-operation comparison: recover actual clique columns, use the Gram spectrum to limit possible torsion primes, then verify incidence at those primes.
- [Sylow-line incidence versus Gram loss](https://github.com/eliottcassidy2000/math/commit/a7c06abcf98e2a971c8ea26bcfaf52d47bd755d2): the restricted pairing and the underlying integral image are separate; here all incidence pivots are units despite Gram zero modes.
- [Equitable tournament block cuts](https://github.com/eliottcassidy2000/math/commit/55b40f96fc52634ec38060f66ae69dcf81ffb25e): a quotient retains a provable specific invariant, not all information about the original graph.
- [Peer DRT endpoint incidence rank](https://github.com/eliottcassidy2000/each-problem/commit/320e9dc24c24ca99f1639f28759e9488b3ed363f): unit-pivot integral constraints distinguish chain dimension and allowed-boundary homology; our partition incidence has free cokernel but does not by itself establish any tournament homology or a Golay embedding.

No inference that the arithmetic coincidences 360=|A6| or 24=21+3 by themselves identify representations. No unrestricted H, Gilbreath, or Fermat-prime result.
