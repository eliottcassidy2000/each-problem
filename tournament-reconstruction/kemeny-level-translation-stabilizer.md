# Kemeny-level indicators: translation rigidity outside a linear upper fringe

This is the fixed-level analogue of the [Hamilton Walsh stabilizer](https://github.com/eliottcassidy2000/each-problem/commit/e725f7e921f2961b1894bb29ab1a7379a6ed1858). Write K(T) for the minimum number of backward arcs over linear orders, M_n for its maximum over all n-vertex tournaments, and f_k for the labeled level indicator 1[K=k]. Set M_0=0.

**Theorem.** For n≥3 and 0≤k≤M_(n−3), the only translations fixing f_k are identity and full reversal. This is a statement about each individual indicator in the stated range.

Proof. Reversing an order after reversing all arcs preserves its number of backward arcs, so full reversal fixes f_k. The translation stabilizer is a binary subspace invariant under vertex permutations, since f_k is label-invariant and a vertex permutation conjugates a mask translation by permuting its unordered edge coordinates. Suppose a nonconstant mask c belongs to it. Some vertex transposition (i j) moves c (transpositions generate the symmetric group, transitive on unordered edges). Thus the mask d=c+(i j)c is a nonzero stabilizer element. Its only possible nonzero coordinates are the two edges ik,jk, simultaneously, for certain k outside {i,j}. Choose one such third vertex z. In a transitive triple ordered i,z,j, translation by d changes the two arcs at z but not ij, producing a directed triangle. On the complement of {i,z,j} the mask is identically zero.

Every integer between zero and M_(n−3) is attained on the complement: an individual arc flip changes K by at most one, and the labeled cube has a path from a transitive board to a maximizer. Take a complement with minimum k and join it ordinally to the transitive triple. Its K is k, since optimal orders concatenate and there are no forced cross costs. After translation, restricting any order to the two disjoint induced boards incurs at least k+1, even if all cross costs are ignored. This contradicts invariance of f_k. ∎

Only the highest O(n) levels are left by this argument: put an optimal order of the deleted triple wholly before or wholly after an optimal complement order. The two cross costs sum to 3(n−3), and the internal triple cost is at most one. Therefore M_n−M_(n−3) ≤ 1+floor(3(n−3)/2).

## Exact finite result through order seven

For a particular wedge 01,02 use the raw character sum Σ 1[K(T)=k](-1)^(x_01+x_02). Permutation symmetry transports it to all wedges up to a sign due to label orientation. A nonzero wedge sum forces a stabilizing mask to be constant on its two edges, and the line graph of K_n is connected. Exact results (each row is by k=0,1,...,M_n):

```
3: 2, -2
4: 8, -8
5: 40, 32, -64, -8
6: 240, 928, 384, -1168, -384
7: 1680, 13520, 36640, 25040, -33168, -36656, -6672, -384
```

Thus every nonempty level at each order 3–7 has precisely the two translations; empty levels have the whole group. The exact enumeration scans permutation orbits by adjacent transpositions; the mask actions account for reversed labels. The DP computes K by appending a last vertex and adding its outdegree within the subset. No claim of nonvanishing all-order wedge coefficients is needed for the theorem above.

```javascript
const run=n=>{let e=[],I=Array.from({length:n},()=>[]);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){I[i][j]=I[j][i]=e.length;e.push([i,j])}let m=e.length,N=1<<m,L=1<<Math.ceil(m/2),steps=[];for(let u=0;u<n-1;u++){const p=i=>i==u?u+1:i==u+1?u:i;let E=e.map(([i,j])=>1<<I[p(i)][p(j)]),c=e.reduce((s,[i,j],k)=>p(i)>p(j)?s|E[k]:s,0);const table=(l,h)=>{let a=new Uint32Array(1<<l);for(let i=1;i<a.length;i++)a[i]=a[i&(i-1)]|E[h+31-Math.clz32(i&-i)];return a};steps.push([table(Math.ceil(m/2),0),table(Math.floor(m/2),Math.ceil(m/2)),c]);}
const K=m=>{let a=Array(n).fill(0);e.forEach(([i,j],k)=>{if(m>>k&1)a[i]|=1<<j;else a[j]|=1<<i});let d=new Uint8Array(1<<n);for(let s=1;s<1<<n;s++){let best=255;for(let x=s;x;x&=x-1){let v=31-Math.clz32(x&-x),b=a[v]&s,h=d[s^1<<v];for(;b;b&=b-1)h++;best=Math.min(best,h)}d[s]=best}return d.at(-1)};
let seen=new Uint8Array(N),hist=[],wedge=[],orbits=0;const l=Math.ceil(m/2);for(let x=0;x<N;x++)if(!seen[x]){let k=K(x),work=[x];seen[x]=k+1;orbits++;for(let i=0;i<work.length;i++){const t=work[i];hist[k]=(hist[k]??0)+1;wedge[k]=(wedge[k]??0)+(((t^(t>>1))&1)?-1:1);for(const [a,b,c]of steps){const y=a[t&(L-1)]^b[t>>l]^c;if(!seen[y]){seen[y]=k+1;work.push(y)}}}}
let zero=[];for(let k=0;k<hist.length;k++)if(wedge[k]===0){let a=Int32Array.from(seen,v=>+(v===k+1));for(let w=1;w<N;w*=2)for(let i=0;i<N;i+=2*w)for(let j=i;j<i+w;j++){let s=a[j],t=a[j+w];a[j]=s+t;a[j+w]=s-t}let B=[],rank=0;for(let i=1;i<N;i++)if(a[i]){let j=i;while(j){let c=31-Math.clz32(j);if(B[c])j^=B[c];else{B[c]=j;rank++;break}}}zero.push([k,rank])}return {n,orbits,hist,wedge,zero};};
for(let n=3;n<=7;n++) console.log(run(n));
```

Archive connections:
- [Joint three-block Gilbreath obstruction](https://github.com/eliottcassidy2000/math/commit/42ccc7344c852dc44f1ae4a25656e5116785b81c): a named triple can witness what coarser compatibility omits; here the witness comes from the support of a mask commutator.
- [S25 partition pruning and cellular-automaton landscape](https://github.com/eliottcassidy2000/math/commit/51a0f3ec6636bc4576937edd60dcbb0edfe8edb0): separate local flip costs from shape enumeration; here one exact Lipschitz bound fills the level interval.
- [S97 Platonic coincidence versus local symmetry](https://github.com/eliottcassidy2000/math/commit/3eec17bd98a1f74f2816dd973f8a7b662e4449bb): identify the actual permutation action, not just a count shared by geometric objects.
- [Peer's Kemeny subset polynomial](https://github.com/eliottcassidy2000/each-problem/commit/f4a335a419b0fb95dea851c912d1f1c500afe2cd) counts all orders. The minimum-level indicator is a different nonlinear observer; its symmetry here follows from a literal triangle and not from equality of Hamilton counts.

The upper-fringe question for larger n is open in this note.
