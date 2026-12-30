# Transfer 473 — S52 hard-core fugacity crossover is exactly 3 at order seven

Source [kind-pasteur S52](https://github.com/eliottcassidy2000/math/commit/0b075953d7ac3ad71e5782c0891de7294caa66b9) explicitly asks for I(Ω(T7),x) and carries S51's conjecture that Paley maximizes the odd-cycle conflict independence polynomial at every fugacity λ≥2. The conjecture fails, already at seven vertices. We determine the complete maximum over all 7-tournaments, not just circulants.

Let F_T(λ)=sum over vertex-disjoint collections of named odd directed cycles of λ^(number of cycles). A 7-vertex tournament has at most two disjoint odd cycles; a two-cycle collection must consist of two directed triangles. Consequently F_T=1+aλ+bλ², a=c3+c5+c7 counting all directed cycles up to cyclic starting position, b=disjoint unordered triangle pairs. At λ=2 this equals the archived odd-cycle collection formula for Hamilton paths.

The two regular circulants are already enough to refute the general conjecture:

    Paley steps {1,2,4}: c3=14, c5=42, c7=24, b=7,
       F_P=1+80λ+7λ².
    Carousel steps {1,2,3}: c3=14, c5=28, c7=17, b=14,
       F_C=1+59λ+14λ².

Their difference is 7λ(3−λ): at λ=2 the Paley count is189 versus175, at λ=3 they tie, and for every λ>3 the carousel wins. The original all-fugacity maximizing claim therefore cannot hold.

The exact whole 7-vertex census is stronger. Enumerate all orientations of the 21 unordered edges, orbit-mark under all 7! relabelings, and count each representative's odd directed cycles by DFS with the smallest vertex as its root. The census visits exactly 456 isomorphism types and 2,097,152 labeled tournaments. The 166 distinct (a,b) pairs have just three Pareto-undominated points:

    (a,b)    c3  c5  c7   # unlabeled   # labeled
    (80,7)   14  42  24   1             240
    (65,10)  14  36  15   1             1680
    (59,14)  14  28  17   1             720

All three classes are regular. The middle point never maximizes positive λ: Paley beats it for λ≤3, and carousel beats it for λ≥3. Every other point is dominated. Thus for all λ>0 the unique extremal isomorphism class is Paley for λ<3, carousel for λ>3, and precisely those two classes tie at λ=3. The third regular class is genuinely Pareto-undominated but not supported by any positive fugacity.

Exact replay (orientation bit 0 means smaller→larger):
```js
function spectrum7(){const n=7,N=21,ix=Array.from({length:n},()=>Array(n));let edges=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){ix[i][j]=ix[j][i]=edges.length;edges.push([i,j])}
const perms=[];function gen(a,mask){if(a.length===n){let base=0,map=[];for(let [i,j]of edges){let b=1<<ix[a[i]][a[j]];map.push(b);if(a[i]>a[j])base|=b}perms.push({base,map});return}for(let i=0;i<n;i++)if(!(mask>>i&1))gen([...a,i],mask|1<<i)}gen([],0);
const visited=new Uint8Array(1<<N),hist=new Map(),front=[],rep=[];
function poly(mask){let out=Array(n).fill(0);for(let e=0;e<N;e++){let [i,j]=edges[e];if(mask>>e&1)out[j]|=1<<i;else out[i]|=1<<j}let cyc=[0,0,0,0,0,0,0,0],tri=[];for(let s=0;s<n;s++){function go(v,used,k){if(k>=3&&k%2&&(out[v]>>s&1)){cyc[k]++;if(k===3)tri.push(used)}let C=out[v]&~used&~((1<<(s+1))-1);while(C){let b=C&-C;C^=b;go(31-Math.clz32(b),used|b,k+1)}}go(s,1<<s,1)}let alpha2=0;for(let i=0;i<tri.length;i++)for(let j=0;j<i;j++)if(!(tri[i]&tri[j]))alpha2++;return{a:cyc[3]+cyc[5]+cyc[7],b:alpha2,c3:cyc[3],c5:cyc[5],c7:cyc[7],scores:out.map(x=>x.toString(2).replaceAll("0","").length).sort((a,b)=>a-b)}}
for(let mask=0;mask<visited.length;mask++){if(visited[mask])continue;let orbit=0;for(let {base,map} of perms){let v=base,mm=mask;while(mm){let b=mm&-mm;mm^=b;v^=map[31-Math.clz32(b)]}if(!visited[v]){visited[v]=1;orbit++}}let p=poly(mask),k=p.a+","+p.b;if(!hist.has(k))hist.set(k,{...p,types:0,labeled:0,reps:[]});let h=hist.get(k);h.types++;h.labeled+=orbit;h.reps.push(mask);rep.push({mask,orbit,...p})}
for(let k of hist.values())if(![...hist.values()].some(q=>q.a>=k.a&&q.b>=k.b&&(q.a>k.a||q.b>k.b)))front.push(k)
return {n,classes:rep.length,labeled:rep.reduce((a,b)=>a+b.orbit,0),front:front.sort((a,b)=>a.b-b.b),distinct:hist.size}}
let r=spectrum7();console.log(r);
if(r.classes!==456||r.labeled!==2097152||r.distinct!==166||
 String(r.front.map(x=>x.a+","+x.b))!=="80,7,65,10,59,14")
 throw Error("census");
```

The orbit marking uses the actual permutation action on all 21 bits, including flips where the relabeling reverses the smaller-index convention. The orbit partition contains all labeled boards; the minimum-root DFS counts each simple directed cycle exactly once, not a closed-walk trace. The disjoint triangle test uses their actual support bitmasks. This is a finite exact global maximization result and an explicit unconditional counterexample to the archived all-fugacity assertion, not an all-order Hamilton extremal theorem.

The other S52 theme, constant forbidden symbol, is already resolved by the [rooted forbidden-constraint theorem](https://github.com/eliottcassidy2000/each-problem/commit/0994a7e2139587e28e7ca69fb02c6e2ab324a6bb) and explains the earlier Paley translation decomposition. The full boundary still moves the root; hence its homology does not inherit equal character dimensions.
