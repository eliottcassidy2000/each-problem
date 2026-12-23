# S167: 30 octonion actions and sharp ten-versus-eight Klein-quadric observer budgets

Archive pass 32/5413, index 5181. Read [S167](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S167.md), especially [signed-unit transport](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session167_recurring_structures_20261103/octonion/NOTE.md). S167 proves that the octonion left-transport group G has 128 elements and six Clifford generators. Here we classify its marked degree-16 actions and solve a new finite reading-budget problem. S170 already classifies compatible quotient partitions of the original action; we do not rediscover that result as new.

## 1. Exact orthogonal geometry

Write Z for the sign involution. The six generators L_1,...,L_6 have square Z and pairwise commute up to Z. Every element is uniquely a central sign times an ordered generator word with exponent vector x∈F2^6, because G/<Z> has order64. Consequently its square is Z^q(x) with

```
q(x) = wt(x)(wt(x)+1)/2 mod 2.
B(x,y) = q(x+y)+q(x)+q(y)
       = (sum x_i)(sum y_i) + dot(x,y).
```

B is nonsingular: if B(x,e_i)=0 for all i then all x_i equal sum x_j, forcing all zero since six is even. The nonzero singular vectors have weights3,4, giving 20+15=35. (Correction to a common count: weight0 is the zero vector; weight3 and4 alone give the 35 nonzero points.) This is plus-type dimension six, isomorphic to the Klein quadric of lines of PG(3,2). One may see this directly by the following hyperbolic-basis construction, which does not need the projective identification. The 30 maximal totally singular 3-spaces are enumerated below using independent triples. A singular subspace is B-isotropic, so has dimension at most3. For any maximal singular basis u_i choose duals v_i with B(u_i,v_j)=δ_ij. Adjust each v_i by u_i to kill q(v_i), and then add suitable u_j (j≠i) to kill cross-pairings B(v_i,v_j), without affecting q(v_i) or prior duality. This makes a hyperbolic basis, proving all maximal singular spaces are conjugate under isometries of q. In hyperbolic coordinates q is the Pfaffian on the six exterior-square coordinates, proving the Klein correspondence over F2.

## 2. Classification of minimal faithful transitive actions

Any degree-16 transitive G-set is G/H with |H|=8. Faithfulness requires Z∉H. Such H is elementary abelian (its squares and commutators lie in <Z>), and its image W in G/<Z> is totally singular of dimension3. Conversely the inverse image of W is an elementary abelian group of rank4, and H can be any complement to <Z>. There are 2^3 complements. Conjugation by an element over y adds precisely the linear character B(y,·) on W; nonsingularity makes every character attainable. Thus all eight complements over W are conjugate, and no conjugation changes W. Every such action is faithful: a noncentral element in a normal subgroup forces Z into it by taking a commutator. No smaller faithful transitive action exists, since any stabilizer avoiding Z injects into a singular subspace of dimension≤3.

It follows that there are **30 inequivalent minimal faithful transitive actions of the marked G**, not merely the one in S167. The group is kept marked, not identified up to arbitrary group automorphisms. Each contains the two-to-one sign fold of S167; S170 already proves all proper quotients erase the sign for the original action. The same argument follows from this orthogonal description: if K properly contains H but not Z its image is a larger totally singular subspace, impossible. Every other proper intermediate quotient is given by a subspace above W. This recovers S170's 17 partitions. Only H< HZ gives a nontrivial regular cover with H as stabilizer at the finest step: normality of H in K requires K centralize H, hence K⊆HZ since W=W^perp. There are 21 maximal chains of successive binary folds (7 lines times 3 containing planes) above HZ, all regular stepwise; the composite remains nonregular.

## 3. A new fixed-point observer problem

A single loop word supplies g∈G. An observer chooses one of the 30 marked G-sets and reads its number of fixed sheets (a conjugacy invariant). For H over W:

* identity gives 16; Z gives 0;
* noncentral nonsingular x has order four and gives 0;
* nonzero singular x has two lifts, conjugate by nonsingularity of B. If x∉W no coset can be fixed. If x∈W exactly half the conjugates of g belong to H, i.e. half the cosets are fixed, giving 8.

In detail |Fix_{G/H}(g)|=|{a∈G:a^-1ga∈H}|/8, and each noncentral conjugacy class consists of two equally frequent central lifts. Thus the observer has a binary line-incidence channel once identity is excluded. Even all 30 observers cannot separate Z and the 56 nonsingular transports (57 elements in one opaque output class). Nor do they distinguish the two conjugate lifts of a singular vector. All other distinctions can be made: 35 singular rays, the opaque class, and identity. Each singular ray belongs to six panels. The question is to identify the entire recoverable class by as few fixed-point count reads as possible, allowing feedback but never requiring a physical reread.

**Theorem: exactly ten fixed observers, or eight adaptive observers in the worst case.**

For the fixed bank, pad any shorter bank to size8. Eight panels have 56 total incidences; 35 distinct nonzero signatures of length 8 need at least eight weight-one and 27 weight-two-or-higher signatures, requiring 62 incidences. Nine panels require a stronger check: by isometry transitivity one may include panel 0. The exhaustive test of C(29,8)=4,292,145 banks containing panel 0 finds none. A ten-panel witness (0-indexed in the exact independent-triple enumeration below) is [0,3,4,7,8,11,12,15,20,28]. Its members are:
[[7,25,30,42,45,51,52],[7,26,29,43,44,49,54],[7,27,28,41,46,50,53],[11,21,30,39,44,50,57],[11,22,29,37,46,51,56],[11,23,28,38,45,49,58],[13,19,30,38,43,53,56],[13,22,27,39,42,49,60],[14,21,27,35,45,54,56],[15,22,25,35,44,53,58]]
They give 35 different nonzero signatures. The opaque class is the zero signature; identity is immediately recognized by 16 on the first query.

For feedback, restrict to the 36-class set of singular vectors and opaque. The recurrence for feasibility is D(S,d)=true iff |S|≤1, or d>0 and some panel nontrivially partitions S into both feasible children at depth d−1. A repeated test never partitions S and is excluded. The information bound rejects |S|>2^d. This recurrence is exact by considering the first question of any decision tree, not a probabilistic lower bound. Through depth6 and7 it rejects; at8 it succeeds. The upper tree has 35 internal nodes, visits every class once, has maximum depth8, and automatically handles identity on its first question. No assumption of uniform input is needed. The protocol reads fixed-sheet counts, not actual named individual sheet results; a stronger physical observation could have different bounds. The singular-ray census is a finite proved computational classification; the enumeration below is small enough to reproduce precisely.

## 4. Replay

Node/JS, no packages. It enumerates all singular 3-spaces using strictly ordered independent triples, tests all nine-panel banks with panel 0, verifies the explicit ten-panel witness, and exhaustively evaluates the adaptive recursion. Every assertion remains active.
```js
const q=x=>{let w=0;for(;x;x>>=1)w+=x&1;return (w*(w+1)/2)&1};
let pts=Array.from({length:63},(_,i)=>i+1).filter(x=>q(x)===0),S=new Map();
for(let a of pts)for(let b of pts)if(a<b&&q(a^b)===0)
 for(let c of pts)if(c>b&&c!==(a^b)&&q(a^c)===0&&q(b^c)===0&&q(a^b^c)===0){
  let p=[a,b,c,a^b,a^c,b^c,a^b^c].sort((a,b)=>a-b);S.set(p.join(),p);
 }
let panels=[...S.values()];
if(pts.length!==35||panels.length!==30)throw Error("quadric count");
let sig=pts.map(x=>panels.reduce((s,p,i)=>s|(p.includes(x)?1<<i:0),0));
let constraints=[...sig];
for(let i=0;i<sig.length;i++)for(let j=i+1;j<sig.length;j++)constraints.push(sig[i]^sig[j]);
constraints=[...new Set(constraints)];
function pop(x){let n=0;while(x){x&=x-1;n++}return n}
constraints.sort((a,b)=>pop(a)-pop(b));
if(sig.some(x=>pop(x)!==6))throw Error("point degree");
let tested=0;
function rec(mask,i,r){
 if(!r){tested++;return constraints.every(c=>(mask&c)!==0);}
 for(let j=i;j<=30-r;j++)if(rec(mask|(1<<j),j+1,r-1))return true;
 return false;
}
if(rec(1,1,8)||tested!==4292145)throw Error("nine bank");
let witness=[0,3,4,7,8,11,12,15,20,28].reduce((a,i)=>a|(1<<i),0);
if(!constraints.every(c=>c&witness))throw Error("ten bank");
let masks=panels.map(p=>p.reduce((s,x)=>s|(1n<<BigInt(pts.indexOf(x))),0n)),full=(1n<<36n)-1n;
const pcount=x=>{let n=0;while(x){x&=x-1n;n++}return n};
function solve(depth){
 let memo=new Map(),tries=0;
 function dec(set,d){
  let n=pcount(set);if(n<=1)return {leaf:set.toString()};
  if(!d||n>2**d)return null;
  let key=set.toString()+":"+d;if(memo.has(key))return memo.get(key);tries++;
  let options=masks.map((m,i)=>({i,y:set&m,no:set&~m})).filter(a=>a.y&&a.no)
   .sort((a,b)=>Math.abs(pcount(a.y)-pcount(a.no))-Math.abs(pcount(b.y)-pcount(b.no)));
  for(let a of options){let l=dec(a.no,d-1);if(l){let r=dec(a.y,d-1);if(r){
   let tree={panel:a.i,no:l,yes:r};memo.set(key,tree);return tree;}}}
  memo.set(key,null);return null;
 }
 let tree=dec(full,depth);return {depth,tries,tree};
}
for(let d=6;d<=8;d++){
 let r=solve(d);if(!!r.tree!==(d===8))throw Error("adaptive depth");
 console.log(d,r.tries,!!r.tree);
 if(r.tree){let seen=new Set();for(let i=0;i<36;i++){let t=r.tree,b=1n<<BigInt(i),d=0;
 while(t.panel!==undefined){t=(masks[t.panel]&b)?t.yes:t.no;d++}
 if(t.leaf!==b.toString()||d>8)throw Error("decision tree");
 seen.add(t.leaf);}if(seen.size!==36)throw Error("leaf census");}
}
```
The adaptive memo visits 31, 1306, 35 nontrivial sets/depth states at depths 6,7,8 respectively with this ordering. These are algorithm counts, not new group invariants.

## 5. Cross-index

* S143's [lambda/octonion bridge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session143_magic_square_cyclic_bridges_20261103/lambda_octonions/PROOF.md) separates independent Boolean axes from observable transport. The Klein geometry here shows precisely which 35 conjugacy addresses can be read via fixed sheets.
* S168's [Cayley–Dickson tower](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session168_computational_structures_20261103/tower/STRUCTURE.md) gives larger class and Frattini growth, and S170's [universal relator quotient](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session170_holonomy_homotopy_20261103/monodromy/NOTE.md) proves the 17 compatible partitions and total sign erasure. Our extra readout is different actions, not proper quotients.
* S166's signed reflection critical lattice has a physical 2-primary gluing obstruction and a cycle-forest cost; here the marked central sign similarly disappears from class-function observers, even after all panels.
* Peer Hadamard's S5895 Klein-packet incidence girth of PSL2(F_q), [proof](https://github.com/eliottcassidy2000/each-problem/commit/803f6b6025cb12f318b0b5af482bf06728427360), is another instance of small finite projective incidence constraining local reads globally. This is the actual characteristic-two Klein line geometry, not an identification with those odd-field involution graphs. Peer S238's removable-center matching masks and prior Euler three-bit fixed/feedback reading budget also motivate distinguishing full and adaptive banks.

**Boundary.** The 30 actions yield formal 16-sheet G-valued observation covers over any base with six independent cycles, e.g. S166's Q1. They are not 30 literal tournament realizations. No claim solves the open automorphism-tower halting problem, Moore57, or Chan–Pak; this establishes an exact noncommuting transport-observer budget and classifies its minimal actions.
