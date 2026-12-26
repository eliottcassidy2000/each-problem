# Sharp stabilization of the bounded odd-pack spectrum

Let H be the Hamilton-path count and fix C≥1. At mark count k, record all H/3^k≤C for tournaments admitting k vertex-disjoint directed odd cycles (not necessarily maximum). Put

    q(J)=(17/9)^floor(J/2) (5/3)^(J mod 2).
    J_C=max{J≥0:q(J)≤C}.

**The least stabilization index is exactly J_C.** In particular it is 2 at C=3. This sharpens the finite stable-core bound by identifying the first stable index, not just a sufficient one.

Split into strong components. Hamilton counts multiply. Singletons and marked triangle components have normalized factor one. Each other marked component with j=1 has H≥5, and with j≥2 the [strong-pack recurrence](https://github.com/eliottcassidy2000/each-problem/commit/b7b8fa0029fe194c345b5a16f49bdc101442ab48) gives H≥17·5^(j−2). Choose a triangle in each marked odd cycle to apply that theorem. Thus the factor of a j-mark component is at least q(j), since 5²>17. Multiplying the factors gives at least q(J), where J counts all marked cycles in nonneutral components: grouping two unpaired factors 5/3 into one 17/9 only lowers the bound. Unmarked nontrivial components have factor ≥3. Consequently all witnesses at any k>J_C can be stripped of neutral triangles down to J_C (and padded back), giving exact stabilization. Conversely the witness q(J_C) is realized by floor(J_C/2) minimal strong two-mark cores plus one four-site H5 core if J_C is odd. The fraction has reduced denominator 3^J_C. No k<J_C can realize that fraction. This denominator is essential: a sharp bound on the marks of one representation alone would not prove minimality of the stabilization index.

## Audit at C=3

Use the positive [Rédei–Berge expansion](https://arxiv.org/html/2307.05569#S6): a disjoint pack of directed odd cycles contributes 2 per cycle multiplicatively. The first six distinct counts for k≥2 are

    3^k, 5·3^(k−1), 17·3^(k−2), 23·3^(k−2), 25·3^(k−2), 27·3^(k−2).

All descriptions below allow singleton padding and the untouched marked triangles in an ordinal sum. At the fourth rung there are exactly the two strong six-site H23 cores (minimum numerical edge masks 81 and 147, bit 0 first). At the fifth there are two H5 four-cores. At the sixth there are precisely: k+1 triangles; one H9 strong five-core (mask 8 or 10); an H27 strong six-core (80 or 176); or the H27 strong seven-core (171).

Here are details of the cutoff. A proper strong subset of a strong tournament either absorbs one mixed-contact vertex, or absorbs a pair u,v with u→subset→v→u. In the latter case every vertex of the subset yields a new crossing triangle. Indeed, when all outside contacts are uniform, an arc from the dominated shore to the dominating shore is necessary for strong connectivity. This also proves strict increase in H from a proper strong subset of size≥3. Every strong board of order≥5 contains a strong five-board: grow from a triangle, and if a strong four-board needs a pair, use just its internal triangle with that pair. Conversely a strong five-board contains a strong four-board: if the first triangle needs a pair, keep the pair and two triangle vertices. The 14 mixed extensions of H5 give minimum 9, with two types. Hence a nonneutral one-mark component costs at least 5/3, and at C=3 its only possible factors are 5/3, 7/3 or 3; H7 actually cannot occur, since a strong four-board has H5 and a larger strong board has H≥9. Two exceptional one-mark factors must both be 5/3. A nontrivial unmarked component fits only on its own with H3.

It remains to classify strong two-mark components with H≤27. Pick the two marked triangles A,B.

* Mixed A–B contact gives a strong six-board. The full 512 charts give H=17,23,27 as the only eligible mixed values. Each mixed next singleton extension of H23 costs at least 41, and of H17 costs at least 27 (unique seven-type at equality). A two-vertex extension adds at least six crossing triangles, so it costs at least 12 beyond the six-core count. Strict increase rules out a further extension after reaching 27.
* Uniform A–B contact: count original mixed singleton–triangle contacts. Two sharing a singleton give a strong uniform-seven chart (minimum 31). Two sharing a triangle give a strong five-board plus the other triangle, hence at least 27, with strict inequality if both are in a common strong component. This last strictness follows by contracting the two strong blocks and any singleton spectators: any nonuniform contact creates a crossing triangle, and otherwise a cyclic quotient creates one. Neither can belong to the baseline product.
* Two disjoint contacts form two H5 four-boards. A mixed edge bank between them costs at least 49 (all 65,534 proper masks checked). A singleton with mixed contact to either board produces its H≥9 extension and leaves the other H5 intact. If all contacts are uniform, strong connectivity forces a quotient triangle, whose extra charge is at least 2·25·(4/5)^2>2. In general a quotient triple on blocks I lifts to ∏_(i∈I)|B_i| triangles, with unused components contributing their full H.
* Exactly one contact gives a four-board plus a triangle. A mixed contact between those two blocks yields a strong uniform-seven chart. A mixed contact from a singleton to the four-board gives H≥9 and leaves the untouched triangle; equality is again incompatible with putting both in one strong component. If all contacts are uniform, a cyclic quotient costs strictly beyond 27 (baseline 15, extra at least 2·15·4/5).
* With zero contacts the quotient on the two triangles and all singletons is strong. Every vertex of a strong tournament lies in a directed triangle: otherwise its out-neighbors cannot reach its in-neighbors. Use a quotient triangle containing a marked block. Its extra charge is at least 18 over baseline 9, and there is also a directed crossing 5-cycle: traverse all three vertices of one marked triangle and one vertex in each other block in quotient order. This costs strictly beyond 27.

The six-core classification is thus not a presumption that a particular marked pair is an SCC. The finite masks are local tests only. Unbounded Chan–Pak is not settled.

## Literal replay

Hamilton count is computed by subset-and-last-vertex recurrence. Canonical masks minimize over all relabelings. The uniform-seven range contains 64 masks, of which 49 are strongly connected; the counts begin 31 (9 charts), 41 (18), and 45 (6). The two-four-core minimum 49 is attained twice among 65,534 nonconstant masks.

```javascript
function replay(){
const arc=(a,u,v)=>a[u]|=1<<v;
function tri(a,u){arc(a,u,u+1);arc(a,u+1,u+2);arc(a,u+2,u);}
function mk(a,n,edges,m){let b=a.slice();while(b.length<n)b.push(0);edges.forEach(([u,v],i)=>m>>i&1?arc(b,u,v):arc(b,v,u));return b;}
function h(a){let n=a.length, N=1<<n, d=new Int32Array(n*N);for(let j=0;j<n;j++)d[n*(1<<j)+j]=1;for(let s=1;s<N;s++)for(let j=0;j<n;j++)if(d[n*s+j])for(let q=a[j]&~s;q;q&=q-1){let bit=q&-q;d[n*(s|bit)+31-Math.clz32(bit)]+=d[n*s+j];}return d.slice(-n).reduce((x,y)=>x+y,0);}
function can(a){let n=a.length,b=Infinity;function go(p,k){if(p.length===n){let m=0,i=0;for(let u=0;u<n;u++)for(let v=u+1;v<n;v++,i++)m+=((a[p[u]]>>p[v])&1)*2**i;b=Math.min(b,m);return;}for(let u=0;u<n;u++)if(!(k>>u&1))go(p.concat(u),k|1<<u);}go([],0);return b;}
const out={};function add(k,a,c=false){let j=h(a),r=out[k]??={};let e=r[j]??={n:0};e.n++;if(c&&j<=45)(e.can??=new Set()).add(can(a));}
let a=Array(6).fill(0);tri(a,0);tri(a,3);let edges=Array.from({length:9},(_,i)=>[i/3|0,3+i%3]);let core={};
for(let m=0;m<512;m++){let b=mk(a,6,edges,m);let H=h(b);if([17,23,27].includes(H))(core[H]??=new Map()).set(can(b),b);add("6",b);}
for(let [H,M] of Object.entries(core))for(let [c,b] of M){let E=Array.from({length:6},(_,i)=>[i,6]);for(let m=1;m<63;m++)add(H+"+"+c,mk(b,7,E,m),H==17);}
let b=mk(a,6,edges,511);for(let m=1;m<7;m++)for(let k=1;k<7;k++)add("two triangles one outsider mixed to both",mk(b,7,Array.from({length:6},(_,i)=>[i,6]),m+8*k));
let t=[2,4,1];let four=mk(t,4,[[0,3],[1,3],[2,3]],1);for(let m=1;m<15;m++)add("4+1",mk(four,5,Array.from({length:4},(_,i)=>[i,4]),m),true);
function strong(a){let R=1;for(let k=0;k<a.length;k++)for(let i=0;i<a.length;i++)if(R>>i&1)R|=a[i];if(R!==(1<<a.length)-1)return false;R=1;for(let k=0;k<a.length;k++)for(let i=0;i<a.length;i++)if(a[i]&R)R|=1<<i;return R===(1<<a.length)-1;}
for(let m=0;m<64;m++){let y=mk(b,7,Array.from({length:6},(_,i)=>[i,6]),m);if(strong(y))add("all strong uniform-seven",y);}let base=four.concat(four.map(x=>x<<4));let E=Array.from({length:16},(_,i)=>[i>>2,4+i%4]);for(let m=1;m<65535;m++)add("4+4",mk(base,8,E,m));
for(let M of Object.values(out))for(let e of Object.values(M))if(e.can)e.can=[...e.can].sort((a,b)=>a-b);return {out,founders:Object.fromEntries(Object.entries(core).map(([k,v])=>[k,[...v.keys()].sort((a,b)=>a-b)]))};
}
console.log(JSON.stringify(replay(),null,2));
```

Three comparison lenses: [quartic edit bands](https://github.com/eliottcassidy2000/math/commit/1020290c773140d35b856b52127bd799516b55da) separate shared-vertex defects from disjoint defects; [rooted Burnside](https://github.com/eliottcassidy2000/math/blob/a1e827f618dd6850052af16d097fe3044eed9bb3/04-computation/P7_burnside.py) distinguishes literal attachment charts from unmarked types; [prime-layer multiclock cuts](https://github.com/eliottcassidy2000/math/commit/9f052ff5326c397f2ad4acab752b682d805f5923) suggest retaining the exact 3-adic denominator rather than just a real budget.
