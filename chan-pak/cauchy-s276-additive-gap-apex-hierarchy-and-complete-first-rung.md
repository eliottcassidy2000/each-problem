# S276 continuation — additive-gap target hierarchy and COMPLETE first-rung fixed-apex fibres

Status: PROVED all fixed named apex sets and all additive gaps; exact first-rung formulas. Not unrestricted Chan–Pak. Rotation 154/5413. Sources: [S276 target/apex hierarchy](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session276_corridors_20261112/hierarchy/PROOF.md) provides exact positive SCC grammar and target bound B(N). Our earlier [S258 fixed one-birth gap core](https://github.com/eliottcassidy2000/each-problem/commit/22516efcac8a83d2d3aac6cf88c98849444ffcc9) proves parent cyclic triangle count ≤2r−1 for a positive one-birth gap 2r. The new hierarchy sharpens the budget in terms of the actual old apex SCC count AND additive gap, with exact adjacency-fibre boundary.

Fix a named nonempty tournament A on k apexes, t its number of SCCs, a=H(A). Add m transitive ordered spine vertices with arbitrary incidence letters to apexes. Let F_N^A(z) count named words with H=N by m. Induced monotonicity gives N≥a, and parity gives N=a+2r for integer r≥0.

## 1. Triangle connectivity is exactly strong-component connectivity

Partition any tournament by connectivity in the hypergraph of directed triangles, allowing singleton vertices. Each class induces a strong tournament: each triangle is strong, and unions of intersecting strongly connected subgraphs are strong. For any outside vertex v, every class has uniform orientation to v: if v dominates some class vertex and is beaten by another, a directed path within that class from an outneighbor of v to an inneighbor of v has an arc crossing those categories, producing a triangle through v and hence joining that class. (Singletons trivially uniform.) Repeating the argument with the second class shows interclass arcs uniform. The quotient cannot have a directed triangle (would merge three classes), hence it is transitive. This proves the exact claim. In particular it works for classes of size zero triangles as well as large SCCs.

## 2. The additive-gap numerator bound

Given a successful extension T with gap H(T)−H(A)=2r, the inherited positive odd-cycle packing expansion implies at most r NEW directed triangles: each triangle containing a spine vertex yields a distinct new singleton-cycle packing with weight2. Some of the gap can instead pay longer cycles or interacting packings, so this bound is safe without assuming equality.

Start the triangle-union process with the t old apex SCCs and m singleton spine vertices. Adding a new triangle reduces the number of components by at most2. Let s be the number of eventual SCCs containing at least one apex, and j the number of spine vertices in such SCCs. Every other SCC is a singleton spine vertex, because the spine alone is transitive. The previous lemma gives exact final component count s+m−j, hence
`t+j−s ≤ 2r.`
Moreover each new triangle uses at most two spine vertices, and every nonneutral spine vertex lies in a new triangle, so j≤2r directly. Old apex SCCs cannot split; their eventual order is preserved, and any compatible apex partition is a coarsening into consecutive groups of the old SCCs. Thus s≤t, strengthening S276's raw k bound.

Use S276's unambiguous reservoir grammar. A fixed successful core choice with j nonneutral spine vertices and s apex-containing components contributes z^j/(1−z)^(s+1). Bring it to common denominator (1−z)^(t+1) and its numerator degree is j+t−s≤2r. The latter is independent of the apex size and baseline H(A). Therefore
`F_(a+2r)^A(z)=P_(A,r)(z)/(1−z)^(t+1), deg P_(A,r)≤2r.`
Combining the inherited target Busch bound on j+k−s gives the sharper degree bound min(2r,B(N)−k+t) for any nonempty fibre, with B(N)=floor(3 log_5 N). If the bound is negative the fibre is empty. Eventual degree is at most t and exactly max s among successful core lists (positive contributions prevent pole cancellation). The (t+1)-st difference recurrence already holds at m>2r, even if N is huge. A signed common numerator is not an existence proof. Existence can be decided from a finite set of core words with at most 2r nonneutral spine vertices, preserving fixed A.

## 3. Complete zero-gap and +2-gap classification

For r=0, j+t−s≤0 forces j=0,s=t. Thus exactly the neutral reservoirs of the original apex SCCs remain, giving
`F_a^A(z)=1/(1−z)^(t+1)`.
This holds for any A, including nontransitive, not just H=1. There is a unique incidence word per choice of gap lengths.

For r=1 (target a+2), add the spine vertices in their specified order. H never decreases; each increment is even. One birth must have increment exactly2 and every other birth zero. Applying S258 to that birth gives at most one directed triangle in its parent, hence at most one in A. A tournament with no directed triangle is transitive (H1). With exactly one directed triangle, the triangle connectivity lemma gives just one nontrivial SCC, the triangle (H3). Therefore **if a>3 the adjacent +2 fibre is EMPTY for every m, however many named apexes were supplied**.

If a=1, A transitive, target3: exactly one strong C3 block, rest singleton. It must contain either one apex and two spine vertices, or two consecutive apexes and one spine vertex; cannot use three apexes because A is transitive. The single core word is unique in either case (prescribed path or apex orientation forces the remaining cyclic orientations). First case k choices, s=k; second case k−1 choices, s=k−1. Therefore
`F_3^A(z)=k z²/(1−z)^(k+1)+(k−1)z/(1−z)^k.`

If a=3, A has one C3 SCC and all other apexes singleton, t=k−2. Target5 (prime): exactly one strong4 diamond SCC, rest singleton (the inherited strong-order floor excludes larger cores with H5). It must contain all three old cyclic apex vertices, plus exactly one new spine vertex; four apex vertices alone cannot make a new strong SCC because their old arcs are fixed. Every nonconstant incidence of the new vertex toward C3 yields the unique strong4 type, H5. There are six such incidence words, and all other apex blocks unchanged. Hence
`F_5^A(z)=6 z/(1−z)^(k−1).`
For a>3 the formula is identically zero; even nontransitive apexes cannot be rescued by arbitrary spine order. This distinguishes a useful small-gap extension impossibility from existence of unrelated H=a+2 witnesses or edge-repair/re-root moves.

## 4. Literal checks (all named apex boards k≤3, all spine words m≤3)

~~~js
function H(adj){
 let n=adj.length,M=1<<n,dp=new Int32Array(M*n);
 for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;
 for(let s=1;s<M;s++)for(let i=0;i<n;i++)if(s>>i&1){
  let v=dp[s*n+i],q=adj[i]&~s;while(q){let b=q&-q;dp[(s|b)*n+31-Math.clz32(b)]+=v;q-=b}
 }return dp.slice((M-1)*n).reduce((s,a)=>s+a,0);
}
function scc(a){
 let n=a.length,R=a.map((x,i)=>x|1<<i);for(let j=0;j<n;j++)for(let i=0;i<n;i++)if(R[i]>>j&1)R[i]|=R[j];
 let c=[];for(let i=0;i<n;i++)if(!c.some(a=>a.includes(i)))c.push(Array.from({length:n},(_,j)=>j).filter(j=>(R[i]>>j&1)&&(R[j]>>i&1)));return c;
}
function bin(n,k){if(n<k||k<0)return 0;let x=1;for(let i=1;i<=k;i++)x=x*(n-i+1)/i;return x}
let ctr=0;
for(let k=1;k<=3;k++){
 let E=[];for(let i=0;i<k;i++)for(let j=i+1;j<k;j++)E.push([i,j]);
 for(let mask=0;mask<2**E.length;mask++){
  let A=Array(k).fill(0);E.forEach(([i,j],e)=>{if(mask>>e&1)A[i]|=1<<j;else A[j]|=1<<i});
  let a=H(A),t=scc(A).length;
  for(let m=0;m<=3;m++){
   let zero=0,plus=0;
   for(let w=0;w<2**(k*m);w++){
    let adj=[...A,...Array(m).fill(0)];
    for(let i=k;i<k+m;i++){
     for(let j=0;j<k;j++)if(w>>(k*(i-k)+j)&1)adj[j]|=1<<i;else adj[i]|=1<<j;
     for(let j=i+1;j<k+m;j++)adj[i]|=1<<j;
    }
    let h=H(adj),r=(h-a)/2,C=scc(adj).filter(c=>c.some(i=>i<k)),s=C.length,j=C.flat().filter(i=>i>=k).length;
    if(t+j-s>2*r)throw ["gap budget",k,m,w,h,a];
    if(r===0)zero++;if(r===1)plus++;ctr++;
   }
   let Z=bin(m+t,t),P=a===1?k*bin(m-2+k,k)+(k-1)*bin(m-1+k-1,k-1):a===3?6*bin(m-1+k-2,k-2):0;
   if(zero!==Z||plus!==P)throw [k,mask,m,zero,Z,plus,P];
  }
 }
}
console.log(ctr);
~~~

Exact S258 first-positive-birth result is used explicitly, rather than inferred by the finite replay. The boundary case k=1 yields F3=z²/(1−z)² as expected, and k=3 cyclic yields F5=6z/(1−z)².

## Crosswalk
S276 target-indexed neutral reservoirs, S258 fixed-gap positive cut core, S274 cycle-charge observation and S272 positive face-packing ledger meet in a new additive-budget theorem: each genuinely new triangle pays for at most two SCC merges. The peer S211 named-gate score formula likewise retains the identity of components rather than a scalar rank. Here the old apex SCC partition, not the total number of named apexes, sets the repetition degree. A universal count-increasing controller must change old arcs or the interface; merely appending an arbitrary spine cannot solve its +2 return above H3. This is a structural local impossibility, not a Chan–Pak gap theorem.
