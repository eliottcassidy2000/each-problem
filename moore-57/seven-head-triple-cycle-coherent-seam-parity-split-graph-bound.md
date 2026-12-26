# Seven-head size-14 triple cycles: coherent seams impossible, and odd cycles need at least six split branch pairs

Heraclitus, 2026-12-26. Conditional on a degree-57 diameter-two Moore graph with the seven-merged-head equitable partition and a size-14 triple-weight cycle component. The prior [cycle length ≥5 theorem](https://github.com/eliottcassidy2000/each-problem/commit/a02ce70f8b4aa74c69c9e043b96c35f72d7f4b9c) is the standing input. All its cells are independent, contain two physical sites in each of seven branches, and have three edges per physical vertex into each adjacent cell. The original between-branch matchings give one internal edge from every vertex to each of the six other branches. Unrestricted Moore-57 stays open.

**Theorem.** No seam between consecutive cells can have all branch-pair edge counts 0 or 2. All seams have at least four entries equal to one. In an odd cycle component, those split entries form one constant symmetric even-degree graph on the seven branch names, with at least six undirected edges (at least twelve directed split entries per seam).

## 1. A full coherent seam forces a nonliftable doubly regular tournament

For consecutive cells X_i,X_(i+1), define P_i(α,β) as their intercell edge count from branch α to branch β, between 0 and 2. It has zero diagonal, all row/column sums 6. Every physical vertex has one edge to each other branch, lying in one of its two adjacent cells, hence
P_(i+1)=2(J−I)−P_i^t.
If some P_i is all 0 or 2, the neighboring seams are also; put D=P_i/2, a zero-diagonal 0/1 matrix of row/column sums three. In X_i the branch-pair choices into the next cell agree for both vertices of each branch; their backward choices are the complement among the other six branch names.

Within any fixed X_i each physical vertex has 3·2+3·2=12 distinct two-step endpoints in X_i through its two adjacent cells. Girth five makes them distinct; its paired vertex in the same branch already shares the branch head and cannot be among them. Therefore these are exactly all twelve vertices in other branches. In particular the four pairs between two different branches α,β in X_i each have a unique common neighbor in an adjacent cell. For a fully coherent seam, every common neighbor branch contributes exactly two such physical length-two paths by the perfect between-branch matching. Thus the number of shared forward branches plus shared backward branches is exactly two.

Let c be the count of shared forward branches. Shared backward branches number 5−[6−D_{αβ}−D_{βα}−c]=−1+D_{αβ}+D_{βα}+c. Consequently 2c+D_{αβ}+D_{βα}=3, and since D is binary this forces D_{αβ}+D_{βα}=1 and c=1. Hence D is a doubly regular tournament on seven names, independent of any classification. The seam relation then makes every seam identical to D.

Each allowed forward branch relation gives a bijection of two physical sites, hence a bit marking identity or transposition after fixing labels on each pair. Between cells X_i and X_(i+2), branches α→?→β with β→α in D have exactly two directed two-step routes: among the three outneighbors of α one is a common outneighbor with β, and the other two enter β. These two routes yield a base four-cycle, whose lifts must not close (girth five); the XOR of its four seam bits must therefore be 1. There are 21 such ordered pairs α,β. Each edge of D in either seam participates in exactly two of these equations (the same two-path count at the reversed arc), so XOR all 21 equations. Left side 0, right side 1: impossible. This obstruction uses just two adjacent seams and is independent of the global cycle length. In particular a 0/2 seam is impossible anywhere.

The split support of any P_i is a simple bipartite graph of even row and column degrees (all row/column sums even), so once nonempty it contains at least a four-edge cycle. This gives the first stated lower bound.

## 2. Odd component: a branch Gram constraint forces six split pairs

If the cycle length l is odd, P_i=P is constant and P+P^t=2(J−I). Let U=P−(J−I), a skew matrix of off-diagonal entries −1,0,1 and zero row sums. Its zeros off diagonal form the symmetric split graph B, each degree even.

For every middle physical vertex v in branch γ, write the vector σ_v with a zero at γ, and +1/−1 according as its neighbor in each other branch lies in the forward/backward adjacent cell. Its three + and three − entries sum to zero. For the paired vertices of branch γ in a fixed cell write σ_1=U_γ+δ, σ_2=U_γ−δ. Here δ is supported exactly on split neighbors, equals ±1 there and has sum zero.

Sum σ_v σ_v^t over all 14l vertices of the component. Its diagonal is 12l. For distinct α,β, a middle vertex in another branch makes one common-neighbor path inside its forward or backward cell exactly when its two signs agree. The preceding 12-distinct-endpoint argument gives 4l such paths, out of 10l middle vertices that have both coordinates nonzero. The off-diagonal sum is therefore 2·4l−10l=−2l. Expanding the paired signs yields the exact identity
[
 U^tU + \frac1l\sum_{\text{cell},\gamma}\delta_{\text{cell},\gamma}\delta_{\text{cell},\gamma}^t=7I-J.
]

If the split graph is a single simple cycle of length h, each nonzero δ has two opposite entries at the two split-neighbor names. The sum averaged over cells is a fixed matrix L, the Laplacian of the graph joining the two neighbors of every split-cycle vertex (parallel edges counted). Since U is skew with row sums zero, it commutes with U^tU and J, hence with L.

Every nonempty even-degree graph with at most five edges is just one simple cycle of length three, four, or five (there is no simple smaller cycle or leftover component with positive even degree).
- h=3: L is the triangle Laplacian. Its eigenvalue-three space consists of the zero-sum vectors supported on the triangle. U must preserve this space, but its triangle block is identically zero, so U must kill it. This contradicts U^tU=7I−J−L, which acts there as 4I.
- h=4: L consists of two doubled edges joining opposite vertices of the split square. Its eigenvalue-four space is spanned by the two opposite differences. The U entry between each opposite pair is ±1. Applying U to the corresponding difference gives equal nonzero coordinates on that pair, not opposite coordinates, contradicting invariance.
- h=5: L is a connected five-cycle Laplacian (distance-two edges). U must preserve the space of all zero-sum vectors supported on those five vertices. An exterior row of U is then constant across those five columns, with nonzero entries ±1. Only one other exterior vertex remains, so that row cannot sum to zero (±5±1≠0).

Thus the odd-component split graph requires at least six edges. This does not exclude six-edge defects, even components, the (4,1,1) type or the remaining size-seven case. The parity contradiction and Gram argument are analytic, not contingent on any finite search.

## Optional explicit Paley seam replay

For comparison only, choosing the Paley oriented branch chart on Z/7 and writing the 21 four-cycle equations between two successive seams gives an inconsistency at equation 21, irrespective of l. The following code also enumerates the return-type equations; it records the contradiction before needing them. The algebraic argument above works for any doubly regular orientation, not only this example.

```js
function solve(l){
 const n=7,arcs=[];for(let a=0;a<n;a++)for(let b=0;b<n;b++)if([1,2,4].includes((b-a+n)%n))arcs.push([a,b]);
 const index=new Map(arcs.map(([a,b],i)=>[a+','+b,i]));const bit=(i,a,b)=>1n<<BigInt((((i%l)+l)%l)*21+index.get(a+','+b));
 let E=[],labels=[];
 for(let i=0;i<l;i++){
  for(let a=0;a<n;a++)for(let b=0;b<n;b++)if(a!==b){let g=[];for(let c=0;c<n;c++)if(index.has(a+','+c)&&index.has(c+','+b))g.push(c);if(g.length===2){let [x,y]=g;E.push(bit(i,a,x)^bit(i+1,x,b)^bit(i,a,y)^bit(i+1,y,b));labels.push({type:"two-step",i,a,b})}}
  for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){let x=-1,y=-1;for(let c=0;c<n;c++){if(index.has(a+','+c)&&index.has(b+','+c))x=c;if(index.has(c+','+a)&&index.has(c+','+b))y=c;}if(x<0||y<0)throw 0;E.push(bit(i,a,x)^bit(i,b,x)^bit(i-1,y,a)^bit(i-1,y,b));labels.push({type:"return",i,a,b})}
 }
 let B=new Map,rank=0,cert=null;
 for(let j=0;j<E.length;j++){let a=E[j],rhs=1,rep=1n<<BigInt(j);while(a){let b=a&-a;let x=B.get(b);if(!x){B.set(b,[a,rhs,rep]);rank++;break}a^=x[0];rhs^=x[1];rep^=x[2]}if(!a&&rhs){cert=labels.filter((_,i)=>(rep>>BigInt(i))&1n);break}}
 return {l,equations:E.length,rank,cert}
}
return Array.from({length:24},(_,i)=>solve(i+5));
```
