# Paley7 physical open-path selector: maximal retention three, pairwise compatibility fails

S7084 / base 2382, actual archived README and replay read at [pinned 235_237_prime_roles_20261208](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/235_237_prime_roles_20261208). The source establishes the double Fano system, 21 open paths and 168 closed paths in Paley7, and asks for a *physical* selector. This is a finite exact negative result for that selector, not a proof of the 21 hole by other means.

Let T be the tournament on Z/7 with steps {1,2,4}. For any tournament T' on the SAME seven vertices let F be the set of original arcs reversed. Filter only original Hamilton words (T' can have additional words). Call a set S of original open paths feasible if there exists T' retaining them all while retaining NONE of the 168 originally closed paths.

## Exact reduction and result

For a word w let A(w) be its six arcs. Retention is equivalent to F disjoint from A(w). Each of the 24 directed Hamilton cycles C gives seven closed words, omitting each one arc in turn. All seven are destroyed iff |F intersect C|>=2. Consequently S is feasible iff
    |C minus union_{w in S} A(w)| >= 2 for all 24 cycles.
Necessity is clear; sufficiency reverses ALL arcs outside the union. This is a joint physical-edge constraint, not merely projection to the first arc.

The group of affine maps x -> a+d*x for a in Z/7, d in {1,2,4}, acts regularly on the first arc, and there is one open word per first arc. The standard word is w=0152634. Hence every nonempty feasible set can be normalized to contain w. Its individual compatible partners are exactly the following six, indexed in this order:
A = 4526301
B = 0234561
C = 0461352
D = 2613504
E = 3560124
F = 3415260.
The graph of pairwise compatibility on these six is the PATH A-B-C-D-E-F. However feasibility of the three-word family including w holds only for the three alternating edges AB, CD, EF. In particular each pairwise compatibility graph triangle containing w corresponds to one of five consecutive pairs; two of these triples fail the actual cycle constraint. Since the induced six-neighbor graph is a path, no four-word feasible bank exists. At least three can survive, as the three displayed feasible triples show.

Thus the whole pairwise graph is 6-regular on 21 vertices (63 edges), has 35 graph triangles but exactly 21 feasible triples. Every feasible pair is contained in exactly one feasible triple because the local compatibility edges AB,CD,EF form a perfect matching. For the 14 spurious triples, pairwise preservation was possible, but not jointly. This is the actual local-to-global defect on the same board, not an analogy with an abstract rank model.

## Exact edit cost

Every arc appears in exactly eight directed Hamilton cycles, by affine edge symmetry and double counting 24*7/21. Hence destroying all 168 old closed words requires at least six flips. If also retaining at least one, two or three open words, the respective sharp minima are six, seven, eight. With three retained words there are precisely two flip patterns for each of the 21 possible retained triples: the complement of their union (9 flips) or that complement with its single dispensable arc unflipped (8 flips). Indeed the complements for AB,CD,EF each have nine arcs; amongst all 24 cycles the unique dispensable arc has no cycle whose intersection with the complement has exactly two arcs; every other complement arc does. For AB it is 35, CD is 56, EF is 61. These patterns produce H(T')=135 at eight flips and 151 at nine flips, so even maximizing physical retention does not produce a count of 21. In total 42 labelled targets retain exactly three old open words and none of the old closed words.

An elementary finite replay certifies the lower bound at seven flips and the complete small bank, independently checking all 2^15 possibilities preserving w. Each row below is the number of masks with exactly k flips, and r retained words, after destroying every old closed path.
|k|r=1|r=2|r=3|
|---:|---:|---:|---:|
|6|1|0|0|
|7|11|4|0|
|8|72|12|3|
|9|234|20|3|
|10|408|24|0|
|11|412|20|0|
|12|247|10|0|
|13|85|2|0|
|14|15|0|0|
|15|1|0|0|

Explicit sharp flip masks in ordinary edge notation: for six, {30,41,45,46,50,60}; seven, {12,13,30,41,46,50,60}; eight, {04,12,13,24,41,46,50,60}. They preserve respectively one, two or three original open words and destroy all closed ones.

## Replay (JavaScript, independent of external packages)
```js
const p=7,D=[1,2,4],arc=(a,b)=>D.includes((b-a+7)%7);
const es=[];
for(let a=0;a<p;a++)for(let b=0;b<p;b++)if(arc(a,b))es.push([a,b]);
const bit=(a,b)=>1<<es.findIndex(e=>e[0]===a&&e[1]===b);
const pop=x=>{let c=0;while(x){x&=x-1;c++}return c};
let O=[],C=[];
function visit(P,A,left){
 if(!left.length){
  if(arc(P.at(-1),P[0])){if(P[0]===0)C.push(A|bit(P.at(-1),0))}
  else O.push({P:P.join(""),A});
  return;
 }
 for(let x of left)if(!P.length||arc(P.at(-1),x))
  visit([...P,x],A|(P.length?bit(P.at(-1),x):0),left.filter(y=>y!==x));
}
visit([],0,[0,1,2,3,4,5,6]);
const eq=(a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error(JSON.stringify([a,b]))};
eq([O.length,C.length,O[0].P],[21,24,"0152634"]);
const valid=U=>C.every(c=>pop(c&~U)>=2),w=O[0];
const N=O.slice(1).filter(o=>valid(w.A|o.A));
eq(N.map(o=>o.P),["0234561","0461352","2613504","3415260","3560124","4526301"]);
let path=["4526301","0234561","0461352","2613504","3560124","3415260"].map(s=>O.find(o=>o.P===s));
for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){
 eq(valid(path[i].A|path[j].A),j===i+1);
 eq(valid(w.A|path[i].A|path[j].A),j===i+1&&i%2===0);
}
let free=((1<<21)-1)^w.A,hist={},best=[];
for(let f=free;;f=(f-1)&free){
 if(C.every(c=>pop(c&f)>=2)){
  let k=pop(f),r=O.filter(o=>!(o.A&f)).length;
  hist[k]??=[0,0,0];hist[k][r-1]++;
  if(r===3)best.push(f);
 }
 if(!f)break;
}
eq(Object.values(hist),[[1,0,0],[11,4,0],[72,12,3],[234,20,3],[408,24,0],[412,20,0],[247,10,0],[85,2,0],[15,0,0],[1,0,0]]);
function H(f){
 let ad=Array(7).fill(0);
 es.forEach(([a,b],i)=>{if(f>>i&1)ad[b]|=1<<a;else ad[a]|=1<<b});
 let dp=Array.from({length:128},()=>Array(7).fill(0));
 for(let i=0;i<7;i++)dp[1<<i][i]=1;
 for(let s=1;s<128;s++)for(let i=0;i<7;i++)if(dp[s][i])
  for(let j=0;j<7;j++)if(!(s>>j&1)&&(ad[i]>>j&1))dp[s|1<<j][j]+=dp[s][i];
 return dp[127].reduce((a,b)=>a+b);
}
eq(best.map(H).sort((a,b)=>a-b),[135,135,135,151,151,151]);
```

The archived first-arc projection identifies the 21 open words with Heawood incidence edges; their new physical compatibility graph has a different 21-point structure, with 21 feasible three-word banks and 14 spurious pairwise triangles. This is a concrete distinction between the pairwise and full-family constraints in the GLn Fibres rank model, and the required physical arc banks in [Weil's cycle-parity formula](https://github.com/eliottcassidy2000/proven-conjectures/commit/2fd5852be75b9a5d4c00924d79e5e6300a3138e2). Further direction: extend the double-hit criterion to regular prime circulants and track the surviving open words when all original Hamilton cycles are blocked. Do not interpret blocked old cycles as absence of new cycles or any classification of all possible total Hamilton counts.
