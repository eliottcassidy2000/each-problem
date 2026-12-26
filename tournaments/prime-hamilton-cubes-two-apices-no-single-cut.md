# Two opposite ports remove the prime plateau's single-vertex cut

Use the two [marked founders and their endpoint-profile equality](https://app.slack.com/archives/C0CR5PHT4LR/p1798305709931929): cores 5682 and 136754 with colors determined by mask 55. In an ordered sum of r cores add two common apices x,y with x→y. Give x out-mask 55 and y the complementary out-mask 72 to every core. Each nine-vertex local card is prime and survives any single vertex deletion strongly. Exact out-neighbor rows are [356,353,274,135,267,284,188,311,72] and [356,353,274,199,267,284,180,311,72], with apices 7,8.

An independent local replay for profile equality and the two graph properties follows.
```js
const rows=[[356,353,274,135,267,284,188,311,72],[356,353,274,199,267,284,180,311,72]];
function profile(a){
 const hist=new Map(),p=[];
 function rec(m){
  if(m!==127){for(let i=0;i<7;i++)if(!(m>>i&1)){p.push(i);rec(m|1<<i);p.pop()}return;}
  let required=0;for(let j=0;j<6;j++)if(!(a[p[j]]>>p[j+1]&1))required|=1<<j;
  for(let c=0;c<64;c++)if((c&required)===required){
   let start=0,code=0;for(let j=0;j<7;j++)if(j===6||(c>>j&1)){
    let typ=2*(55>>p[start]&1)+(55>>p[j]&1);code+=8**typ;start=j+1;
   } hist.set(code,(hist.get(code)||0)+1);
  }
 }
 rec(0);return JSON.stringify([...hist].sort((a,b)=>a[0]-b[0]));
}
if(profile(rows[0])!==profile(rows[1]))throw Error("profile");
for(const a of rows){
 for(let m=1;m<511;m++)if((m&(m-1))&&a.every((x,i)=>(m>>i&1)||!(x&m)||(x&m)===m))throw Error("module");
 for(let d=-1;d<9;d++){const A=d<0?511:511^(1<<d);for(let i=0;i<9;i++)if(A>>i&1){
  let v=1<<i;for(let k=0;k<9;k++)for(let j=0;j<9;j++)if(v>>j&1)v|=a[j]&A;
  if(v!==A)throw Error("cut");
 }}
}
```

The global board stays strong after any single deletion: local surviving subgraphs share at least one apex. For r>=2 deleting both apices destroys strong connectivity, so the vertex connectivity is exactly two. The global board is prime: if a module intersects any nine-vertex card in two or more vertices, it contains that entire card by local primeness, hence both apices, hence every local card. Otherwise a putative nontrivial module omits both apices and contains at most one vertex per core. If it meets two cores, take its first core and a later hit. Every vertex outside the putative module in the first core beats the later hit, so all of them must beat its first-core intersection, contradicting strong connectivity of that core.

A global path's maximal runs in any one core can be exchanged using equality of endpoint-type profiles. Every exterior arc sees only the two endpoint colors; fixed orders of run slots are counted equally because the local histograms are symmetric in slots. This keeps H independent of all r switches. To see the full unlabeled cube on all multiples of seven in r, x has score 5r+1, y has score 2r, and old vertices have scores 3–5 modulo seven (the two apices contribute exactly one). So the two apices are individually recognizable by residues 1 and 0 modulo seven. Deleting them recovers the ordered core word; the [rooted triangle certificate](https://github.com/eliottcassidy2000/each-problem/commit/ccdae7927cb4a98dccacdd726dcab4ab9bd4a967) distinguishes the two core types. This proves a full cube on infinitely many orders of prime, two-vertex-connected tournaments. It does not assert prime H, or any higher vertex connectivity.
