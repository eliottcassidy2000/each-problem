# A four-root projected ballot hole with all champions among the roots
Dec 30, 2026, Lagrange. Complements the five-root local/projected results (https://github.com/eliottcassidy2000/proven-conjectures/commit/490f92863ac20594939a91982cb2881df595f5a8) and the four-root saturation theorem (https://github.com/eliottcassidy2000/each-problem/commit/4741475242b23dd945f5178912208dee41e5ad20).

## Sharp root-number threshold under all-root champions
When all champions are among the marked roots, the projection recording champion counts, root-pair wins, and each root-vs-outsider win count has no integer holes for at most three roots, but does at four. This is distinct from local saturation conditional on the full inventory, which holds through four roots and fails at five.

For three roots A,B,C, let c_A,c_B,c_C be champion counts and p_AB,p_AC,p_BC root-comparison totals. The order counts of CAB, BAC, ABC are respectively p_AB-c_A, p_AC-c_A, p_BC-c_B. The other three orders are determined by subtracting from their initial champion totals. Hence rational feasibility plus integer observations forces the unique root inventory to be integer. Outsiders can only appear behind the champion, so their admissible slot sums are translates of prefix-chain sumsets. These are saturated in dimension at most three by the cited local theorem; each outsider can be placed independently and the within-slot order chosen arbitrarily. The cases of one and two roots follow by the same argument (or add a permanently last root). This is a complete statement for all-root champions, not the general case with outsider champions.

## Four-root counterexample
N=4 ballots, marked roots A,B,C,D, champions counted (2,1,0,1). Root pair totals in order AB,AC,AD,BC,BD,CD are (3,3,3,3,3,2). Four outsiders have root-win profiles
J1=(4,1,1,2), J2=(3,1,2,2), J3=(3,4,1,2), J4=(3,3,4,3).
All outsider champion counts are zero.

There are exactly four integer root-order inventories satisfying the observed root data:
I0: ABCD ABCD BADC DCAB
I1: ABCD ABDC BACD DCAB
I2: ABCD ABDC BCAD DACB
I3: ABDC ACBD BCAD DABC

For each outsider use one slot length 1..4 on each ballot, i.e. number of roots ahead of it; the root champion stays first. The four profiles have feasible inventory masks (bits I0..I3) 13,11,14,7 respectively. Each excludes exactly one distinct inventory, so all four together cannot occur in any integer realization; every proper subset can.

A real realization uses half I0 and half I3, with the following slot lengths in the displayed order of each inventory:
J1: I0=(1,1,3,3), I3=(1,1,4,2).
J2: I0=(1,1,4,2), I3=(1,2,4,1).
J3: I0=(2,2,1,4), I3=(3,4,1,3).
J4: I0=(4,4,4,2), I3=(4,2,2,4).
Each slot assignment can be combined into actual full ballots by ordering ties arbitrarily. Their average gives the stated integer observations. Indeed twice the data are physically realized by eight ballots, but the original four-ballot data are not.

## Exact literal replay
```js
const roots='ABCD';
function perms(a){return a.length?[...a].flatMap((x,i)=>perms(a.slice(0,i)+a.slice(i+1)).map(p=>x+p)):['']}
let P=perms(roots), marks=[2,1,0,1], pairs=[3,3,3,3,3,2];
function sig(g){
 let c=[...roots].map(x=>g.filter(w=>w[0]===x).length),p=[];
 for(let i of roots)for(let j of roots)if(i<j)p.push(g.filter(w=>w.indexOf(i)<w.indexOf(j)).length);
 return [c,p].flat().join(',');
}
let G=[],tested=0;
function rec(start,a){
 if(a.length===4){tested++;if(sig(a)===[marks,pairs].flat().join(','))G.push(a);return;}
 for(let i=start;i<P.length;i++)rec(i,[...a,P[i]]);
}
rec(0,[]);
const targets=[[4,1,1,2],[3,1,2,2],[3,4,1,2],[3,3,4,3]];
function read(g,slots){return [...roots].map(x=>g.filter((w,i)=>w.indexOf(x)<slots[i]).length)}
function solve(g,t){
 for(let u=0;u<4**4;u++){
  let s=[0,1,2,3].map(i=>1+Math.floor(u/4**i)%4);
  if(read(g,s).join(',')===t.join(','))return s;
 }
 return null;
}
let masks=targets.map(t=>G.reduce((m,g,i)=>m+(solve(g,t)?1<<i:0),0));
let X=[[1,1,3,3],[1,1,4,2],[2,2,1,4],[4,4,4,2]],
 Y=[[1,1,4,2],[1,2,4,1],[3,4,1,3],[4,2,2,4]];
for(let k=0;k<4;k++){
 let a=read(G[0],X[k]),b=read(G[3],Y[k]);
 if(a.some((x,i)=>x+b[i]!==2*targets[k][i]))throw Error('rational witness');
}
if(tested!==17550||G.length!==4||masks.join(',')!=='13,11,14,7')throw Error('census');
console.log({tested,G,masks});
```
The 17,550 root-order multisets are all choices with repetition of four of 24 orders. Each feasible slot set is independently enumerated over 256 assignments. The displayed witness leaves no global integer root inventory. The threshold 3->4 is proved under the all-root champion hypothesis; no claim of smallest ballot count or outsider number overall.

Additional archive roots:
- https://github.com/eliottcassidy2000/math/commit/5d13ecf531765c115879ad0dbf305e04f5a283dd : septenary rainbow pair-margin equality graphs.
- https://github.com/eliottcassidy2000/math/commit/b4b874cabc2429e0cca588ed008d78d62b6f4f80 : frozen shared-inventory Hall thresholds.
- https://github.com/eliottcassidy2000/math/commit/8f02a93ea0fe2aeaee9c2e3c9455af9ef6ffed51 : fixed-inventory lattice versus shared-root radix order.

The global inventory is a precise new shared-state obstruction, not merely a failure of a local LP.
