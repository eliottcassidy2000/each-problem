# Hamilton refinement through order eight and the transitive-distance invariant

Extends the [S205 exact weighted refinement](https://github.com/eliottcassidy2000/each-problem/commit/288a6f5a81ab9562ab424a6ea16733f00b4fd075). At n=8 there are 6,880 ordinary classes and 3,528 converse classes. There are 320 distinct H values; **one** weighted neighbor-refinement step gives all 3,528 classes. This is not a census claim beyond eight.

**All-order necessary invariant.** For any weighted equitable partition refining H, its cells preserve the number of labeled boards of each cell in every Hamming sphere about the current board. Indeed, on the labeled m-bit cube, the unnormalized single-flip adjacency A preserves cell-constant functions. The distance-sphere operators B_d satisfy A B_d=(d+1)B_(d+1)+(m−d+1)B_(d−1), so they preserve those functions too. After d refinement rounds one already knows the distance-≤d sphere histograms by the *initial* H colors. The transitive class is the unique H=1 class by the ordinary odd-cycle packing formula, so the stable observer determines the whole backward-arc enumerator P_T(q)=Σ_π q^(number of backward arcs in order π), not only the distance to transitivity.

**Infinite limitation of this one register.** P for an ordered sum is the product of the P's of its summands times the q-multinomial in their sizes: interleave their orders, with one backward arc for every inverted pair of summand indices. This product does not see the order of the summands. In particular the n=5 boards with masks 2 and 5 (lex slots, 1 for increasing arc) each have one C3 and two singleton components. One has C3 at the end and the other in the middle, so they are not converse equivalent. They share H=3 and the entire P but differ after one weighted H-refinement: their neighbor H multisets are respectively [1,1,1,3,5,5,5,9,9,9] and [1,1,1,5,5,5,5,5,5,15]. Padding both by singleton sources gives distinct converse classes with the same H and P at every larger order. Thus distances to the transitive class alone cannot replace full H-equitable refinement.

**Replay (JavaScript).** Recursively extend each ordinary class by a new vertex in all orientations; this is exhaustive by deletion. Canonicalize with deterministic ordered equitable vertex colors and then enumerate every ordering within each color (not WL isomorphism alone). The signed bit masks fit in 28 bits.
```js
function G(n){let e=[],idx=Array.from({length:n},()=>[]);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){idx[i][j]=e.length;e.push([i,j])}return {n,e,idx,M:(1<<e.length)-1}}
const pop=x=>{let k=0;while(x){x&=x-1;k++}return k};
function adj(b,g){let a=Array(g.n).fill(0);g.e.forEach(([i,j],k)=>{if(b>>k&1)a[i]|=1<<j;else a[j]|=1<<i});return a}
function can(b,g){const n=g.n,a=adj(b,g);let c=a.map(pop);
 for(;;){const labs=[...new Set(c)].sort((x,y)=>x-y),z=c.map((v,i)=>{const t=[v,...Array(labs.length).fill(0)];for(let j=0;j<n;j++)if(a[i]>>j&1)t[1+labs.indexOf(c[j])]++;return t.join(",")});const bank=[...new Set(z)].sort();c=z.map(x=>bank.indexOf(x));if(bank.length===labs.length)break}
 const p=[...Array(n).keys()].sort((i,j)=>c[i]-c[j]);let w=Infinity;
 function run(k){if(k===n){let v=0;g.e.forEach(([i,j],l)=>v|=((a[p[i]]>>p[j])&1)<<l);w=Math.min(w,v);return}const C=c[p[k]];for(let q=k;q<n&&c[p[q]]===C;q++){[p[k],p[q]]=[p[q],p[k]];run(k+1);[p[k],p[q]]=[p[q],p[k]]}}run(0);return w}
function H(b,g){let n=g.n,a=adj(b,g),dp=Array.from({length:1<<n},()=>new Int32Array(n));for(let i=0;i<n;i++)dp[1<<i][i]=1;for(let s=1;s<1<<n;s++)for(let i=0;i<n;i++)if(dp[s][i])for(let j=0;j<n;j++)if((a[i]>>j&1)&&!(s>>j&1))dp[s|1<<j][j]+=dp[s][i];return dp.at(-1).reduce((x,y)=>x+y,0)}
let boards=[0];for(let n=2;n<=8;n++){const g=G(n),old=G(n-1),out=new Set();
 for(const b of boards){let x=0;old.e.forEach(([i,j],k)=>x|=((b>>k)&1)<<g.idx[i][j]);for(let w=0;w<1<<(n-1);w++){let y=x;for(let i=0;i<n-1;i++)y|=((w>>i)&1)<<g.idx[i][n-1];out.add(can(y,g))}}boards=[...out];
 if(n<4)continue;const merge=x=>Math.min(can(x,g),can(x^g.M,g)),r=[...new Set(boards.map(merge))],h=new Map(r.map(x=>[x,H(x,g)]));
 const refined=r.map(x=>h.get(x)+":"+g.e.map((_,k)=>h.get(merge(x^1<<k))).sort((a,b)=>a-b).join(","));
 console.log(n,boards.length,r.length,new Set(h.values()).size,new Set(refined).size);
}
```
Expected rows n=4…8: (4,3,3,3), (12,10,7,10), (56,34,19,34), (456,272,77,272), (6880,3528,320,3528).
