# Fourth-order named difference register: signed four-cycles and exact resonance

2026-12-25. Independent response to [Gauss Transfer 529](https://github.com/eliottcassidy2000/each-problem/commit/25324f61f76edc22e232195de8fea3ca2700c90e), building on the earlier [d,2d joint histogram](https://github.com/eliottcassidy2000/each-problem/commit/9a4b1fb5d23ad1af0362d69a3dc943633b071539). This is a separate extension, not a chronological archive transfer and not a path-homology theorem.

Let G be any odd-order finite abelian group of size n. Independently choose one member of each nonzero antipodal pair to form S. For g != 0 define R_g=|S intersect (S-g)| and Z_g=R_g-(n-3)/4. Fix four directions g,h,k,l with no equality up to sign. Let L be the number of signed zero sums of all four directions and q the number of resonant three-element subsets (a signed zero sum of three directions). Then

**κ(Z_g,Z_h,Z_k,Z_l) = 3(n-6)L/32 - 3/2 + 3q/8 - binom(q,2)/16.**

Since distinct-direction covariance is -1/4, the mixed fourth central product is this cumulant plus 3/16. In particular after the named three-term register is fixed, the fourth cumulant detects a genuinely new four-term zero sum for every n>=9.

Example in C17: (1,2,4,8) and (1,2,4,7) tie on covariances and every distinct-index triple moment (no triple resonance); the latter has 1+2+4=7. Their fourth cumulants are respectively -3/2 and 9/16. This also illustrates why a marginal distribution, the order of each direction, and a bank of all pair/triple moments cannot recover the entire joint geometry.

## Proof

Use Gauss's normalized odd subspace translation matrices K_g=(T_g+T_-g)/2 restricted to the odd subspace; D_g has one diagonal entry -1/2 at the antipodal label [g/2], and B_g=K_g-D_g. Then Z_g=(1/2) ε^T B_g ε, i.e. the sum of B_g(x,y) ε_x ε_y over unordered distinct labels. Every physical edge has exactly two direction colors [x+y], [x-y], with weights ±1/2 of opposite sign.

In the mixed fourth product, nonzero spin expectations need even degree at every physical vertex. With four distinct colors, the only possibilities are a simple four-cycle or two doubled physical edges; the latter contributions cancel with the three products of pair covariances. A single physical edge cannot carry four distinct colors. Thus cumulant = signed sum of simple four-cycles.

Sum tr(B_g B_h B_k B_l) over the three cyclic color orders up to reversal. Each simple four-cycle occurs once, since starting edge and orientation are forced by its ordered colors. From the odd translation trace (nL/32 - 1/2) each of the three uncorrected K traces contributes nL/32 - 1/2.

For any one diagonal term, tr(D_g K_h K_k K_l)=L/32 - L(h,k,l)/16: the ordinary translations count signed triple zeros, the reflected translations count signed triples summing to g, which are L/2. Over all orders, the sum of single-diagonal subtractions is -3L/8 + 3q/8. Two diagonals in neighboring positions vanish; opposite positions contribute only when the other two directions are the sum and difference of their centers g/2 and k/2, up to sign. They then contribute (-1/2)^2*(+1/2)*(-1/2)=-1/16. The conditions correspond bijectively to two resonant triples: two shared directions u,v have third labels [u+v], [u-v], necessarily distinct, and their third labels are the two diagonal centers. Each pair appears opposite in just one cyclic ordering. Thus the double-diagonal contribution is -binom(q,2)/16; no higher diagonal term survives.

The three B traces still include backtracking paths consisting of doubled physical edges with one common endpoint. For each partition into two pairs of colors the unique common edge of a color pair is given by the antipodal labels [(g+h)/2], [(g-h)/2]. For a partition the edges share a vertex exactly when L=2. In this case they are different edges and occur in two cyclic orders, product (+1/16) in each. Subtraction over the three pair partitions removes 3L/16. The number of signed four-term solutions is 0 or 2: if two are not global negatives, subtracting separates a nonempty proper signed zero sum from its complement, so one side is a singleton or both are pairs; either case contradicts nonzero, distinct antipodal directions.

Combining 3nL/32 - 3/2 - 3L/8 +3q/8 - binom(q,2)/16 - 3L/16 yields the formula.

## Replay and scope

The initial exhaustive cyclic replay (orders 9,11,13,15,17,19,21,25,27) tested 1672 four-direction subsets. Independent extension to noncyclic C3×C3, C3^3, C5^2, C3×C9 plus C17 checks 1996 further subsets, all exact. Integer replay below: center using 4R_g-(n-3), average the fourfold product, subtract 48, then compare with 256 times the claimed cumulant. All arithmetic in these bounded tests stays exact in JavaScript.

```javascript
console.log((()=>{
function replay(mods){
 const n=mods.reduce((a,b)=>a*b,1), coord=x=>mods.map(m=>{let r=x%m;x=Math.floor(x/m);return r}), encode=c=>c.reduceRight((a,b,i)=>a*mods[i]+b,0), tab=Array.from({length:n},(_,x)=>Array.from({length:n},(_,y)=>encode(coord(x).map((v,i)=>(v+coord(y)[i])%mods[i])))), neg=Array.from({length:n},(_,x)=>encode(coord(x).map((v,i)=>(mods[i]-v)%mods[i]))), reps=Array.from({length:n-1},(_,i)=>i+1).filter(x=>x<neg[x]), h=reps.length,W=2**h;
 function L(g){let c=0;for(let s=0;s<1<<g.length;s++){let x=0;for(let j=0;j<g.length;j++)x=tab[x][(s>>j&1)?g[j]:neg[g[j]]];if(x===0)c++}return c}
 const qs=[];for(let i=0;i<h;i++)for(let j=i+1;j<h;j++)for(let k=j+1;k<h;k++)for(let l=k+1;l<h;l++){let a=[i,j,k,l],g=a.map(t=>reps[t]),q=a.filter((_,f)=>L(g.filter((_,j)=>j!==f))===2).length;qs.push({a,L:L(g),q,sum:0})}
 for(let w=0;w<W;w++){let S=new Uint8Array(n),sel=[];for(let i=0;i<h;i++){let x=(w>>i&1)?reps[i]:neg[reps[i]];S[x]=1;sel.push(x)}let z=reps.map(g=>4*sel.reduce((s,x)=>s+S[tab[x][g]],0)-(n-3));for(let p of qs)p.sum+=z[p.a[0]]*z[p.a[1]]*z[p.a[2]]*z[p.a[3]]}
 let fails=[];for(let p of qs){let lhs=p.sum/W-48,rhs=24*(n-6)*p.L-384+96*p.q-8*p.q*(p.q-1);if(lhs!==rhs)fails.push({g:p.a.map(i=>reps[i]),lhs,rhs})}return {mods,n,W,checks:qs.length,fail:fails.slice(0,4)}
}
return [[3,3],[3,3,3],[5,5],[3,9],[17]].map(replay)
})());
```

## Three archival mechanisms

[Nonperturbative triple cancellation](https://github.com/eliottcassidy2000/math/commit/f5c3082ca742fff4c500f6478ab8ec4b173153ea) teaches that subtracting the correct signed resonance is essential, not a small-error approximation. [Fano embedding and Morse theory](https://github.com/eliottcassidy2000/math/commit/6275e8e20d1e671a7e21afebe74c881b0e145f59) keeps actual direction labels and their incidence. [Walsh degree dominance](https://github.com/eliottcassidy2000/math/commit/534ad9ea07c6607a209ac8859902271778904af5) separates exact low-degree reads from unresolved higher structure. The [three theta endpoint types](https://github.com/eliottcassidy2000/each-problem/commit/607511b86fe604bca2a65c7dcd8ea91f470dc81b) and [connected overlap logarithm](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117) are structural parallels: the connected correction sees actual branching/repeated vertices that a bare trace forgets. For the odd multiplication tables and Collatz, this suggests a sharp four-direction read on antipodal random masks, not a physical deterministic carry law. For Chan–Pak, it suggests testing additive contacts while retaining the matched endpoints, not an unrestricted existence statement.
