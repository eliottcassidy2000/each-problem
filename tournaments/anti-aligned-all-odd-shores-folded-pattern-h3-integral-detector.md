# Universal folded-order integral H3 detector for anti-aligned cyclic shores

This extends the finite [five-/seven-shore deletion calculations](https://github.com/eliottcassidy2000/each-problem/commit/89113f974e19a7912817d98562936ffdfb1d7099) and the [21-term matched-triple cycle](https://github.com/eliottcassidy2000/each-problem/commit/e4a693e58107c1c29eb54009dca404dbbd6bf513). The new result is a **single finite-pattern integral cocycle valid at every odd shore size**. It is not a rank-one classification of parent H3.

**Theorem.** For every m≥1 let N=2m+1 and T_m have vertices A_i,B_i (i mod N), A arcs forward by 1,...,m, B arcs backward by 1,...,m, all cross arcs A_i→B_j except B_i→A_i. There is an integral homomorphism W:H3(T_m;Z)→Z, both in regular and distinct path conventions, taking value +1 on the same local 21-term cycle on **every matched directed triple**. The detector is surjective on the image of each deletion card removing at most m−1 vertices. In particular the strong tournaments T_m of size 4m+2 have H3 nonzero over every field and no H3-killing inclusion under ≤m−1 deletions. The classes may differ by elements of ker W; no assertion that the inclusion maps are isomorphisms or retain a specified common class without quotienting is made.

## Why finitely many patterns suffice for every N

For a label i in Z/N write half bit h_i=floor(2i/N) and folded phase t_i=(2i mod N)/N. Distinct labels have distinct t_i because N is odd. The circular orientation of any two labels is determined by their half bits and their folded-phase order. Indeed, within one half the A direction follows increasing t, and between different halves it follows decreasing t; B reverses this. Cross arcs depend only on equality of labels and the shore bits. Thus every allowed path of at most five vertices, including nonconsecutive repeats, is determined up to these arc tests by the folded ranks of its distinct labels, their half bits, and shore words.

Conversely, every pattern using r≤5 distinct labels can be represented on the N=21 archetype by assigning its folded ranks j=0,...,r−1 the labels 2j+11 h_j. The folded order is preserved (phase offsets are 0 or 1/2 in label units against rank gaps 2), and the same orientation and equality tests hold. The same shape after deleting a vertex is encoded by compressing the remaining distinct label ranks and retaining each half/shore bit. Use digit 4·rank+2·half+shore, and encode four such digits in base 20. This is independent of N.

The following finite replay constructs an integral cochain from precisely the 6584 archetype allowed regular 4-path patterns. It takes the raw alternating boundary, dropping consecutive-equality faces as in regular path complexes, and makes an integer equation for each pattern. A small unit-pivot echelon computation is used only to *find* a cochain: a nonunit row may be ignored in the finder, but **every original equation is then checked directly**, including skipped rows. Assign one free coordinate 116483 the value 1 and all other free coordinates zero, then back-substitute. This gives an integer cochain with 942 nonzero pattern values of magnitude at most 3. The replay additionally verifies all cyclic rotations of the local 21-term raw cycle for each feasible directed triple pattern (there are two half-bit patterns, 010 and 101, and three starting labels). Thus the checks are a finite exhaustive proof for all sizes, not an extrapolation from n≤11.

```js
const B=new Map(),rows=[];const N=21,m=10;
function encode(P,r,f){
 let mask=0;for(let v of P)mask|=1<<(v%r);
 let a=0;for(let v of P){let j=v%r,n=0;for(let i=0;i<j;i++)if(mask>>i&1)n++;
  a=20*a+4*n+2*(f>>j&1)+(v>=r?1:0)}
 return a;
}
function add(x,k,a){let v=(x.get(k)||0)+a;if(!Number.isSafeInteger(v))throw Error("integer");
 if(v)x.set(k,v);else x.delete(k)}
function reduce(x){
 while(x.size){
  let k=Infinity;for(let j of x.keys())if(j<k)k=j;let a=x.get(k),b=B.get(k);
  if(!b){if(a!==1&&a!==-1)return;if(a===-1)for(let [i,v] of x)x.set(i,-v);B.set(k,x);return}
  for(let [j,v] of b)add(x,j,-a*v)
 }
}
function arcs(r,f){
 let at=Array.from({length:r},(_,j)=>2*j+(f>>j&1)*11);
 return (u,v)=>{let a=u%r,b=v%r,A=u<r,C=v<r;
  if(A!==C)return A?a!==b:a===b;if(a===b)return false;
  let d=(at[b]-at[a]+N)%N;return A?d<=m:d>m};
}
for(let r=1;r<=5;r++)for(let f=0;f<(1<<r);f++){
 let E=arcs(r,f),adj=Array.from({length:2*r},(_,u)=>
  Array.from({length:2*r},(_,v)=>v).filter(v=>E(u,v)));
 function rec(P,mask){
  if(P.length===5){
   if(mask!==(1<<r)-1)return;
   let x=new Map();
   for(let i=0;i<5;i++){let q=P.filter((_,j)=>j!==i);
    if(q.some((v,j)=>j&&v===q[j-1]))continue;
    add(x,encode(q,r,f),i%2?-1:1)}
   rows.push(new Map(x));reduce(x);return;
  }
  for(let v of adj[P.at(-1)])rec([...P,v],mask|1<<(v%r));
 }
 for(let v=0;v<2*r;v++)rec([v],1<<(v%r));
}
const W=new Map([[116483,1]]);
if(B.has(116483))throw Error("not free");
for(let k of [...B.keys()].sort((a,b)=>b-a)){
 let s=0;for(let [j,v] of B.get(k))if(j!==k)s+=v*(W.get(j)||0);
 if(!Number.isSafeInteger(s))throw Error("integer");
 if(s)W.set(k,-s);
}
if(rows.length!==6584||W.size!==942)throw Error("counts");
for(let x of rows)
 if([...x].reduce((s,[k,v])=>s+v*(W.get(k)||0),0)!==0)throw Error("not cocycle");
const Z=[["4769",1],["4729",-1],["4617",1],["4197",1],["4172",1],["1976",1],["4129",1],["1946",-1],["1246",1],["2697",1],["2617",-1],["2417",1],["2461",1],["1769",-1],["1269",1],["1729",1],["4697",-1],["2976",-1],["2476",1],["2946",1],["1294",1]];
let tests=0;
for(let f=0;f<8;f++){
 let E=arcs(3,f);
 for(let a=0;a<3;a++)for(let b=0;b<3;b++)if(a!==b){
  let c=3-a-b;if(!(E(a,b)&&E(b,c)&&E(c,a)))continue;
  let perm={1:a,2:b,4:c,6:3+a,7:3+b,9:3+c},d=new Map(),s=0;
  for(let [q,v] of Z){
   let p=[...q].map(x=>perm[x]);
   if(new Set(p).size!==4||p.some((x,i)=>i&&!E(p[i-1],x)))throw Error("not motif");
   s+=v*(W.get(encode(p,3,f))||0);
   for(let i=0;i<4;i++)add(d,p.filter((_,j)=>j!==i).join(","),(i%2?-1:1)*v);
  }
  if(d.size||s!==1)throw Error("not primitive motif");tests++;
 }
}
if(tests!==6)throw Error("triple types");
```

## Deletion resilience and scope

Every deletion of fewer than m vertices destroys at most m−1 matched labels, leaving at least (2m+1)−(m−1)=m+2 intact pairs. A transitive induced subtournament of the A carousel has at most m+1 vertices (its source has only m outneighbors in the full shore). Hence these intact labels contain a directed triple. The local cycle is a literal cycle on that card and W of its parent image is one. In particular the image contains a primitive integral summand of the detected quotient, and the assertion remains nonzero over every field. Both shores are strong and matching returns yield strong connectivity. This gives an all-order strong counterpart to the exact [nonstrong resilience minimum](https://github.com/eliottcassidy2000/each-problem/commit/902036ad0d6a684d069a9f7f76921fe6965b3064). It does not settle whether 4r+6 is globally minimal over strong tournaments, nor whether all T_m have H3 exactly Z. Independent raw-step checks on N=3,5,7,9,11 verified respectively 210,2880,14994,50688,133650 allowed 4-paths and every rotation of every available matched-triple motif. Exhaustive pattern classification above is what makes the assertion uniform.
