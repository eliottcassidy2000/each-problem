# S77 transfer: blue-line weights and the first beyond-base maximizer obstruction

Source [S77 complete tiling enumeration](https://github.com/eliottcassidy2000/math/commit/7f21ee5c05af82b8953c0f3276e1f6231dd6afbf), [session close and unresolved conjectures](https://github.com/eliottcassidy2000/math/commit/976e9b49bccb65c3df91a34bcf78d134fe1c5266). The [S76 parity proof](https://github.com/eliottcassidy2000/each-problem/commit/6d9831193cb52fba824b5a21f5919d724ec8f4bb) treats the odd-order flip graph. Here both the even-line-weight and even-order Hamilton-maximizer claims need precise interpretation.

## 1. Even unordered weight is automatic, not a directed condition

Set F to complement every nonbackbone arc, keeping a forward Hamilton backbone fixed. On the reflection-symmetric (GS) tilings F is a fixed-point-free involution for n>=3 (the pin grid is nonempty). For two distinct isomorphism classes A,B the ordered incidence count w(A,B)=#{t in A:F(t) in B} equals w(B,A) exactly by F. The archived code increments the sorted unordered pair for EACH t; its value is 2w(A,B), always even without any additional GS pairing. The directed evenness statement is false at every n>=3: the transitive board has the unique all-forward tiling (since the fixed backbone determines its total order). Its flip is the consecutive-forward/long-backward path tournament, which is nontransitive since three consecutive sites form a triangle. Thus precisely one directed GS tiling leaves the transitive class for that class, so w=1. The reflection on a GS tiling is already identity, not a second distinct paired witness.

## 2. Exact GS blue-self census extended through eight

A blue-self tiling requires actual isomorphism of t and F(t), NOT equal H or score/triangle invariants. The table below uses exact canonicalization by permuting within score groups, and Hamilton counts by subset endpoint recurrence. D is the number of distinct GS isomorphism classes, S the number of GS words whose flip is in the same class, E the number of nonloop unordered class edges. The last two columns are the maxima over all GS tilings and all blue-self GS tilings.

| n | GS words | D | S | E | max H | max blue-self H |
|--:|--:|--:|--:|--:|--:|--:|
|3|2|2|0|1|3|none|
|4|4|2|2|1|5|5|
|5|16|8|0|8|15|none|
|6|64|12|4|26|45|45|
|7|512|88|0|246|189|none|
|8|4096|176|8|1790|661|657|

Thus the archived even-order conjecture that a Hamilton-maximizer is in a blueself class is false, already n=8. A GS tournament with H=661 exists, while the complete 4096-word GS census shows no blueself GS board with H above657. Therefore no unrestricted global maximizing tournament at order8 can be in any class admitting a blueself GS tiling (whether or not the global maximum equals 661). This refutes the original existence-in-blueself interpretation without needing the full 2^28 labeled tournament census. There are 70 GS tilings at H=661, none blue-self by exact comparison.

Directed nonloop weight histogram at n8: weight1 occurs1558 times, weight2 occurs212 times, weight3 occurs18 times, weight4 occurs2 times. Odd directed weights are abundant.

## 3. Exact replay
Enumerate edge sites i<j with j-i>=2 in increasing i then j, zero-based labels. Mask 156956 in that order is one explicit GS H=661 board, with forward arcs on a zero bit. To reproduce the finite maximum:
```js
const n=8,e=[],idx=new Map(),orbits=[],seen=new Set();
for(let i=0;i<n;i++)for(let j=i+2;j<n;j++){idx.set(i+","+j,e.length);e.push([i,j])}
for(let i=0;i<e.length;i++)if(!seen.has(i)){let [a,b]=e[i],j=idx.get((n-1-b)+","+(n-1-a));orbits.push((1<<i)|(1<<j));seen.add(i);seen.add(j)}
function canonical(A){
 let sc=A.map(row=>row.reduce((x,y)=>x+y,0)),G=[];
 for(let s=0;s<n;s++){let g=[];for(let i=0;i<n;i++)if(sc[i]===s)g.push(i);if(g.length)G.push(g)}
 let best=Infinity,p=[];
 function step(gidx){if(gidx===G.length){let v=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)v=2*v+A[p[i]][p[j]];best=Math.min(best,v);return}
 let g=G[gidx];function perm(k){if(k===g.length){p.push(...g);step(gidx+1);p.length-=g.length;return}
 for(let j=k;j<g.length;j++){[g[k],g[j]]=[g[j],g[k]];perm(k+1);[g[k],g[j]]=[g[j],g[k]]}}perm(0)}step(0);return best
}
function H(A){let D=Array.from({length:1<<n},()=>new Uint32Array(n));for(let i=0;i<n;i++)D[1<<i][i]=1;
 for(let s=1;s<1<<n;s++)for(let i=0;i<n;i++)if(D[s][i])for(let j=0;j<n;j++)if(!(s&(1<<j))&&A[i][j])D[s|(1<<j)][j]+=D[s][i];
 return D.at(-1).reduce((a,b)=>a+b,0)}
let R=[];for(let p=0;p<1<<orbits.length;p++){let mask=0;for(let i=0;i<orbits.length;i++)if(p&(1<<i))mask|=orbits[i];let A=Array.from({length:n},()=>Array(n).fill(0));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let b=j===i+1?0:(mask>>idx.get(i+","+j))&1;A[i][j]=1-b;A[j][i]=b}R.push([canonical(A),H(A),mask])}
let B=R.filter((a,i)=>a[0]===R[R.length-1-i][0]);if(B.length!==8||Math.max(...B.map(a=>a[1]))!==657||Math.max(...R.map(a=>a[1]))!==661)throw Error("census");
```
The score sorting is isomorphism-invariant; enumeration inside equal score blocks yields an exact complete canonical word. Distinct classes have distinct words because full upper orientation determines all arcs. The finite bound is not a claim about maximizers at orders above8.

Connection to [the trivial common quotient of changing backbone and star switching](https://github.com/eliottcassidy2000/each-problem/commit/cca20f69942a7774f720488043190c13acea2072): the GS mark and flip require literal backbone, not a backbone-independent invariant. [S76 parity syndrome](https://github.com/eliottcassidy2000/each-problem/commit/6d9831193cb52fba824b5a21f5919d724ec8f4bb) excludes odd blue-self without census; this even-order negative needs actual class equality. Neither is unrestricted Chan–Pak coverage.
