# Sublinear edit kernel along the minimum-start ancestry

Transfer 588, index 5235, S204. Source: [minimum-start spine](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session204/minimum-start-spine/PROOF.md), and its [bounded-entry inequality](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session203/bounded-entry-grammar/PROOF.md).

**Theorem.** Let T be strong and rooted at v with k=s_v(T)>=1. One can keep the named root, delete at most (3/log5+1/log3)log k vertices, and reverse at most

    2 sqrt(k)+10 k^(1/4)

arcs to obtain a physical rooted tournament with exactly one Hamilton path from that same root. Every retained adjacency not explicitly charged is preserved. The resulting source need not be strong, and its ordinary H or rooted B are not asserted equal to the original. This is an edit-reconstruction theorem, not a scalar compression or spectrum coverage theorem.

## 1. Refine the multiplicative entry budget

Follow the archived minimum-start ancestry through the first SCC C of each root-deletion. Let m_i=number of actual root entries into C, q_i=product of the remaining SCC Hamilton counts, k_i=current rooted start, and k_(i+1)=minimum start count among those entries. Then

    k_i>=q_i m_i k_(i+1),     product_i q_i m_i<=k.

The bounded-entry inequality applied to those m_i vertices also gives m_i²<4 k_i/q_i. This second inequality is essential; a raw product bound by itself allows an O(k) exceptional incidence count.

Let f(x)=2 sqrt x+10 x^(1/4) for x>=1. For m>=2 use 2<=m<=2 sqrt x and k_next<=x/m. Then

    m−1+f(x/m) <= f(x).                            (1)

Proof: the left side as a function of real m is convex on [2,2 sqrt x]; it suffices to check the endpoints. At m=2 the difference f(x)−left side is (2−sqrt2)sqrt x+10(1−2^(-1/4))x^(1/4)−1>0. At m=2 sqrt x it is (10−sqrt2)x^(1/4)−10·2^(-1/4)x^(1/8)+1>0 for x>=1, since 10(1−2^(-1/4))>sqrt2. When m_i=1 no entry cost is needed and f is increasing. Thus (1) telescopes to

    sum_i(m_i−1)<=f(k)−f(1)<=2 sqrt k+10 k^(1/4).

The upper bound on the number of exceptional junctions remains that of the archive, floor(log2 k), but the new price counts the entire extra-entry bank, not just junctions.

## 2. Tail vertex budget and literal reconstruction

All nontrivial tail SCCs deleted along the minimum-start spine are distinct subsets of vertices. Their Hamilton counts h_j have product<=k. Use the inherited Busch estimate h_j>=5^((n_j−1)/3) and h_j>=3, as in the [archived prime-cube proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session197/orbit-wildcard/PRIME_CUBES.md). Therefore their total number of vertices is

    sum n_j <= (3/log5) log k + (1/log3)log k.

Delete them. At every ancestry junction reverse the parent-root's outgoing arcs to all nonselected entries, retaining its arc to the selected minimum port. Ignore any of these arcs that have an already-deleted endpoint. Different junction roots are distinct physical vertices, so the total charged arcs is at most the extra-entry sum.

Reconstruct upwards from the terminal singleton. After the earlier core is rebuilt, the parent root beats exactly the selected old root and loses to every other surviving vertex of that core. Thus adjoining it with the new root is exactly the physical J birth, and any surviving tail components are singleton vertices in their original forward order. Add them with O or Z according to their recorded parent-root incidence. Each such move preserves unique root start; at the singleton boundary the literal first root-start path still exists uniquely. The reconstruction is exactly the edited induced graph on surviving named labels. It follows that the original distinguished root has start count one in the output. This relies on retaining the actual marked ports of the source, not assigning independent numerical profiles.

The theorem is all-order and independent of the overall order of T. It does not bound the change in H or B, and the edited graph may cease to be strong if a nontrivial final tail is removed. In particular it cannot replace an arbitrary target with a unit source while preserving its target count.

## 3. Exact finite replay

All strong rooted tournaments through order five and deterministic stride-61 sampling of all masks at order six. Compute start counts independently by first-vertex subset DP and SCCs by reachability. Reconstruct the entire deletion/flip list and check literal resulting start count one.

```js
function starts(a){let n=a.length,M=1<<n,D=new Int32Array(M*n);for(let i=0;i<n;i++)D[(1<<i)*n+i]=1;for(let m=1;m<M;m++)for(let i=0;i<n;i++){let v=D[m*n+i];if(v)for(let j=0;j<n;j++)if(!(m>>j&1)&&(a[j]>>i&1))D[(m|1<<j)*n+j]+=v}
 return Array.from(D.slice((M-1)*n,M*n))}
function sub(a,I){return I.map(i=>I.reduce((s,j,k)=>s+((a[i]>>j&1)<<k),0))}
function comps(a,I){let b=sub(a,I),n=b.length,r=b.map((x,i)=>x|1<<i);for(let k=0;k<n;k++)for(let i=0;i<n;i++)if(r[i]>>k&1)r[i]|=r[k];
 let seen=new Set(),C=[];for(let i=0;i<n;i++)if(!seen.has(i)){let P=[];for(let j=0;j<n;j++)if((r[i]>>j&1)&&(r[j]>>i&1)){P.push(I[j]);seen.add(j)}C.push(P)}
 return C.sort((u,v)=>(a[u[0]]>>v[0]&1)?-1:1)}
function graph(n,mask){let a=Array(n).fill(0),k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let t=mask>>k++&1;a[t?j:i]|=1<<(t?i:j)}return a}
let checks=0,maxflips=0,maxtail=0,steps=0;for(let n=1;n<=6;n++){let N=2**(n*(n-1)/2),stride=n===6?61:1;for(let mask=0;mask<N;mask+=stride){let a=graph(n,mask),I=a.map((_,i)=>i);if(comps(a,I).length!==1)continue;let ss=starts(a);
 for(let root of I){let v=root,S=I.slice(),dead=new Set(),flip=[],budget=ss[root];while(S.length>1){
  let [C,...tail]=comps(a,S.filter(x=>x!==v)),cs=starts(sub(a,C)),A=C.filter(x=>a[v]>>x&1);A.sort((x,y)=>cs[C.indexOf(x)]-cs[C.indexOf(y)]||x-y);let u=A[0],k=cs[C.indexOf(u)];
  for(let j of A.slice(1))flip.push([v,j]);for(let block of tail)if(block.length>1)for(let j of block)dead.add(j);
  if(k>=budget&&A.length>1)throw Error("budget");budget=k;S=C;v=u;steps++;
 }
 let b=a.slice(),rem=I.filter(x=>!dead.has(x));for(let [x,y] of flip)if(!dead.has(x)&&!dead.has(y)){b[x]^=1<<y;b[y]^=1<<x}
 if(starts(sub(b,rem))[rem.indexOf(root)]!==1)throw Error("normalization");
 if(flip.length>2*Math.sqrt(ss[root])+10*ss[root]**.25||dead.size>(3/Math.log(5)+1/Math.log(3))*Math.log(ss[root])+1e-9)throw Error("budget bound");
 checks++;maxflips=Math.max(maxflips,flip.length);maxtail=Math.max(maxtail,dead.size)
 }}}
console.log({checks,steps,maxflips,maxtail});
```

4,989 rooted inputs, 10,952 spine steps passed; maximal observed charged flips 5 and deleted tail vertices 4. These are checks, not the all-order argument.

Three archive connections:
- [Local ranking sensitivity](https://github.com/eliottcassidy2000/math/commit/2d6ddad7324ae78f7422d5b311dce27bbe40bf18) separates named flips from scalar changes.
- [Bounded component-reset arithmetic](https://github.com/eliottcassidy2000/math/blob/aeb97c98d565ab0f1b83bfb0bd4e846b99e5df10/05-knowledge/hypotheses/HYP-2080-lrc-reset-commensurability-resonance-categorizer.md) retains the minimum port through successive budget contractions.
- [Path-conditioned named cut protection](https://github.com/eliottcassidy2000/math/blob/6b8dcc03a789ad44d3a268d70829347ff956ed87/05-knowledge/hypotheses/HYP-1853-lrc-labelled-cycles-are-tournament-cut-protection.md) keeps the root contacts physical.

The peer's [remote triangle gradient collision](https://github.com/eliottcassidy2000/each-problem/commit/67c7d2db858c0ee3eee2b115d5eecfd1514f07e4) explains why a small edit bank cannot imply small scalar error based on scores. Next task: characterize which root-start-normalizing edits preserve a prescribed B, or show a sharp lower bound on the number of extra entry marks. F(8,137) remains open.
