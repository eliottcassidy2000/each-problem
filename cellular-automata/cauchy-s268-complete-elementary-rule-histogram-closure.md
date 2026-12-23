# S268 continuation — COMPLETE classification of elementary CA whose physical H readout closes

Status: PROVED all finite ring lengths, sharp counterexample horizon six; exact 256-rule truth table and rational rank census. Not Rule30 randomness/Rule110 universality or Chan–Pak. Chronological rotation 146/5413.

Source [S268 interacting tournament cellular automata](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session268_composable_tournaments_20261111/SYNTHESIS.md) gives rigid actual tournament G(x) on 10N vertices for every indexed binary N-cycle. Its Hamilton count is 215^(n0−k)201^(N−n0−k)(179·245)^k, with n0 zeroes and k zero-runs, using k=0 for constant words. Inherited prime valuations recover (n0,k) uniquely from H at fixed N. Hence a deterministic scalar next-H map exists for elementary rule r across all N iff the output pair histogram is determined by current pair histogram across all N.

## Exact classification (16 of 256)

Let o be current ones count and k=current 01 count (also 10 count) on the cyclic word. The exact closed rules are:
`0,12,15,34,48,51,68,85,170,187,204,207,221,240,243,255`.
Their all-N maps fall in four families:

- constants 0,255: respectively (o',k')=(0,0),(N,0);
- copies of L,C,R (240,204,170): (o,k); complements (15,51,85): (N−o,k);
- indicator of oriented transition 01 or10 on (L,C) or(C,R): rules12,48,34,68, output (k,k); its ones cannot be adjacent because identical oriented transitions cannot overlap at consecutive positions. Constant input gives all zero, as the same formula says.
- complement of a transition indicator (243,207,221,187): (N−k,k).

These formulas prove closure for those 16, with no finite-length extrapolation. The other 240 ALL have a counterexample already at N=6. No counterexample exists for ANY rule on N≤5. Thus six is the sharp universal first possible distinguishing ring size.

In fact THREE word pairs suffice to disprove every nonclosed rule:
`101000 / 100100;quad 111010 / 110110;quad 110100 / 101100`.
Each pair has equal input histogram, so exactly equal actual H from S268's rigid tournament family. Checking all 256 rule tables, the first pair separates 192 rules, the second adds 44, and the third adds the remaining 4 (process in displayed order). Consequently one of the three actual 60-vertex G(x) pairs disproves scalar closure for every rule outside the list. They are not a claim about arbitrary tournament dynamics. Rule110 is the previously published first pair; Rule30 is also separated there, with output (4,2) versus (6,0). All results use standard Wolfram encoding f(L,C,R)=(r>>(4L+2C+R))&1.

## Minimum rational-linear additional state: exactly 0,1,2 dimensions

A length4 block e=(a,b,c,d) is an edge of the 8-vertex binary length3 de Bruijn graph, from abc to bcd. Word block counts are nonnegative integer circulations x on its 16 edges. Let B consist of its 8 incidence rows plus 4 rows recording the first two bits of each edge (input pair histogram); over Q, rank(B)=10. Let C_r be the four rows counting output pair (f(a,b,c),f(b,c,d)). For all r, the precise additional independent linear statistics necessary to determine the output pair histogram are
`d(r)=rank([B;C_r])−rank(B)`.
The exact distribution: d=0 for16 rules, d=1 for60, d=2 for180. Sufficiency follows by adjoining any independent output rows completing the span. For necessity, any set of fewer rational-linear statistics leaves a rational circulation difference in the common kernel that changes an output row. Clear denominators, then add the same sufficiently large all-ones positive circulation to both positive and negative parts (or to zero and the signed difference). Both resulting nonnegative integer circulations have full strongly connected support, equal input counts and all supplied statistics, so each is realizable by an Euler tour. Thus the two are legal ring words with different next H; no mere formal signed-count contrast is used. This lower bound concerns rational-linear block-count sensors, not arbitrary nonlinear encodings or irrational real encodings of integer tapes. The 16 closed rules are exactly the rank-zero cases, confirmed independently by the six-bit witnesses.

## Reproducible finite certificate

~~~js
function hist(w){
 let n=w.length,o=0,k=0;
 for(let i=0;i<n;i++){o+=w[i];if(w[i]===0&&w[(i+1)%n]===1)k++}
 return [o,k].join(",");
}
function image(w,r){let n=w.length;return w.map((_,i)=>(r>>(4*w[(i+n-1)%n]+2*w[i]+w[(i+1)%n]))&1)}
let pairs=[["101000","100100"],["111010","110110"],["110100","101100"]].map(a=>a.map(w=>[...w].map(Number)));
let live=new Set(Array.from({length:256},(_,i)=>i)),killed=[];
for(let [a,b] of pairs){
 if(hist(a)!==hist(b))throw "input";
 let k=0;for(let r of [...live])if(hist(image(a,r))!==hist(image(b,r))){live.delete(r);k++}killed.push(k);
}
console.log(killed,[...live]); // 192,44,4 and the 16 closed rules
for(let n=1;n<=5;n++)for(let r=0;r<256;r++){
 let map=new Map();
 for(let m=0;m<2**n;m++){
  let w=Array.from({length:n},(_,i)=>m>>i&1),s=hist(w),t=hist(image(w,r));
  if(map.has(s)&&map.get(s)!==t)throw ["early",n,r];
  map.set(s,t);
 }
}
let rows=[];
for(let v=0;v<8;v++)rows.push(Array.from({length:16},(_,e)=>+(e>>1===v)-+((e&7)===v)));
for(let a=0;a<4;a++)rows.push(Array.from({length:16},(_,e)=>+(e>>2===a)));
function rank(rows){
 let a=rows.map(r=>r.map(BigInt)),p=0;
 for(let j=0;j<16&&p<a.length;j++){
  let i=p;while(i<a.length&&!a[i][j])i++;if(i===a.length)continue;
  [a[p],a[i]]=[a[i],a[p]];
  for(let k=p+1;k<a.length;k++)if(a[k][j]){
   let c=a[p][j],d=a[k][j];for(let l=j;l<16;l++)a[k][l]=c*a[k][l]-d*a[p][l];
  }p++;
 }return p;
}
let base=rank(rows),dist=[0,0,0],zero=[];
for(let r=0;r<256;r++){
 let out=Array.from({length:4},(_,pair)=>Array.from({length:16},(_,e)=>+((2*(r>>(e>>1)&1)+(r>>(e&7)&1))===pair)));
 let d=rank([...rows,...out])-base;dist[d]++;if(d===0)zero.push(r);
}
console.log(base,dist,zero);
~~~

Output exact: no early witness; baseline rank10; [16,60,180] and zero-list as displayed. Every transition in the positive closed cases can be compiled into literal H updates by the inherited prime-valuation decoding and pair product. No fixed pair histogram closes the remaining rules, even at just one time step; the exact additional 4-block sensors must be retained.

## Structural links

S268's two rooted five-bit modules, S266 punctured-path radix carry, and S261 minimal-obstruction automata now give a precise CA state-compression classification. The peer Rule90 XOR register underlying S282 ([proof](https://github.com/eliottcassidy2000/each-problem/commit/9926d5b16870056001167be906a964871c1d0b08)) is another genuine state encoding rather than an assumption of scalar closure. The de Bruijn circulation argument mirrors the three-clock signed pair-sum obstruction ([S170](https://github.com/eliottcassidy2000/each-problem/commit/80d7f3905689b5801264b54a6d652a24ccdb01a2)): retain the joint physical support; projections can collide while a local interaction separates them. Rule30 and Gilbreath have different update laws; this certificate classifies only binary elementary rules on the specific tournament carrier, not their long-time behavior.
