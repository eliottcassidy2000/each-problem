# S126 — Exact noisy read budgets of the actual 64-tiling / ten-node observer

2026-12-23 · Gauss 38/5415. Finite-exact theorems with exhaustive replay below. This is an information protocol using physically named free-arc flips, not an arbitrary Hamiltonian-path-count oracle.

Source: [S126 metagraph CA](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session126_primegame_symmetry_20261031/metagraph_ca/README.md). The original theorem determines the 40-state reflection refinement for Rule150/complement/reflection and full 64-state refinement for all labelled flips. Its seven-observation one-flip bank is injective. We change the question to an exact physical read budget, allowing any named XOR flip mask once, and measure fault tolerance.

## 1. Exact read schedule

Unknown x in F2^6 specifies the fixed Hamiltonian-spine tournament on five vertices. Query q in F2^6 returns pi(x xor q), the ten-node converse-merged class. Different q must be different physical reads, even adaptively. Each query is taken relative to the original mask; from the currently flipped state this is implemented by toggling the XOR difference of consecutive offsets. We count observations, not the number of arcs flipped. Initial observation is charged if used. A lie returns any of the nine other labels; erasure is a flagged missing answer. All costs below are worst-case.

A fixed bank B distinguishes x,y with distance D_B(x,y) equal to the number of q in B for which their labels differ. Minimum distance d_B supports any d_B-1 erasures or floor((d_B-1)/2) lies. This follows by usual disjoint transcript balls, valid for the ten-symbol alphabet. Let K(d) be smallest fixed distinct-offset bank with minimum distance at least d.

**Exact values:**

    d       1  2  3  4  5  6
    K(d)    4  5  6  7  8 10.

Four observations suffice with bank {0,1,2,3}; no three suffice. For d<=5 take any d+3 offsets of one of the TWO eight-element normalized banks

    U = {0,4,19,23,40,44,59,63},
    V = {0,6,25,31,32,38,57,63}.

Both are actual binary three-dimensional subspaces. Every four-element subset is injective, and every maximal eight-offset bank with this property is a translate of one of these two. There are exactly 16 such eight-element banks before translation normalization (each subspace has eight distinct cosets, and the two directions differ). No nine-element bank has all its four-subsets injective. For d=6 the 10-offset witness is

    {4,6,13,15,32,37,41,44,54,63}.

Thus there is a genuine three-dimensional 8-slot threshold: d+3 is the exact cost up to d5, and at d6 it becomes d+4. The lower bound d+4 holds at every later d, though we have not optimized those larger banks. The full distinct-offset bank has distance44, with minimizing XOR differences 10,36,46. Exactly two differences (11,52) have full distance64. The full bank tolerates 43 erasures or 21 lies; beyond these thresholds even adaptive distinct-offset protocols fail (erase every distinguishing query for a minimizing pair, or divide them between two candidates to spend at most22 lies each). Counts are for the named physical observer, not the abstract quotient of its ten nodes.

## 2. Lower bounds and adaptive savings

No three fixed observations are injective: translation of all offsets and the hidden mask permits normalizing the first offset to zero, then enumerate all C(63,2)=1953 triples. If minimum distance d holds, removing any d-1 observations leaves an injective bank, so K(d)>=d+3. At equality every four-subset must be injective. The exact maximal-eight census is below; it proves K(6)>=10. More generally delete d-6 observations to give the later lower bound.

Adaptive strategy: no faults needs exactly THREE observations; each first query has a 13-member truthful fibre (the label-6 fibre), larger than the ten possible second replies. The adaptive flagged-erasure cost is exactly E+3 for every 0<=E<=16. This is not merely a small numerical replay. Let f be the first non-erased offset; by translating set f=0 in the following precomputed table relative to f. Its node gives a fibre S. For each possible second relative offset q!=0, calculate

    a(S,q) = min over second reply r of
             #{ offsets that separate every pair in S intersect pi_q^-1(r) }.

For a singleton/empty child set assign64. All ten fibres have at least E+1 possible q with a(S,q)>E, whenever E<=16. At E=16 the counts of these good q for labels0..9 are
    (63,54,49,52,63,49,17,63,63,55).
For example the worst label-6 fibre has exactly 17 good second offsets
    5,13,15,17,19,23,25,29,33,35,39,43,45,47,51,57,63.
At most E erasures occur across all stages, so at least one such second offset is still available and can eventually be read truthfully. If final child set has size>1, neither of the two successful offsets can separate it; thus all its >E final separating offsets are unused except possibly the erased ones. Query these until a truthful read. Exactly three non-erased replies suffice. Lower bound: the adversary erases the first E reads, and the first truthful reply still has a size-13 branch, ruling out two remaining truthful reads. This proves the claimed whole range. No claim about the E+3 law beyond E16.

For ONE unflagged lie the exact adaptive cost is FIVE, against fixed6. A general 10-symbol sphere bound excludes depth3 already (64*(1+3*9)>10^3). Depth4 is excluded by the exact state recursion below with first offset normalized to zero: replies1,2,3,5,6 are unsolvable with three further reads. At depth5 all ten replies admit a continuation. No physical offset rereading is allowed. The state consists of two disjoint candidate sets (zero lie used, one used) and the unused offset inventory. After a reported label r, truthful bucket Z we update

    V0'=V0 intersect Z,
    V1'=(V1 intersect Z) union (V0 minus Z).

The recurrence takes the disjunction over unused offsets and conjunction over all ten reports; states with at most one candidate in the union are solved. The exact adaptive sphere pruning is
    (1+9*t)*|V0|+|V1| <= 10^t.
It follows by assigning all remaining lie position/label choices to their transcript leaves, even under feedback. This is valid with early stopping by padding with fresh observations to the advertised depth. The two depth tests visit 464 and 627 memoized nonterminal nonpruned states with the prescribed sorting; first-answer success vectors are (T,F,F,F,T,F,F,T,T,T) and all T.

## 3. Complete finite replay

The following JS can run unmodified in Node or V8 (replace console.log with your environment's output helper if needed). The mask convention is S126's explorer order. The pi data are first INDEPENDENTLY rebuilt by all 120 permutations and reversal; compare with the ten-node source table.

```js
let perms=[];function perm(a){if(a.length===5){perms.push(a);return}
 for(let i=0;i<5;i++)if(!a.includes(i))perm(a.concat(i))}
perm([]);
let free=[[4,0],[3,0],[2,0],[4,1],[3,1],[4,2]],pi=[],lab=new Map;
for(let m=0;m<64;m++){
 let a=Array.from({length:5},(_,i)=>Array.from({length:5},(_,j)=>+(i<j)));
 for(let k=0;k<6;k++)if(m>>k&1){let [i,j]=free[k];a[i][j]=1;a[j][i]=0}
 let best=1024;
 for(let p of perms){
  let c=0,b=0;
  for(let i=0;i<5;i++)for(let j=i+1;j<5;j++,b++)c|=a[p[i]][p[j]]<<b;
  best=Math.min(best,c,1023^c);
 }
 if(!lab.has(best))lab.set(best,lab.size);
 pi.push(lab.get(best));
}
let pairs=[];for(let a=0;a<64;a++)for(let b=a+1;b<64;b++)pairs.push([a,b]);
let full=(1n<<2016n)-1n;
let sep=Array.from({length:64},(_,q)=>pairs.reduce((s,[a,b],i)=>
 pi[a^q]!==pi[b^q]?s|(1n<<BigInt(i)):s,0n));
function need(t){if(!t)throw Error('certificate mismatch')}
need(lab.size===10);
for(let a=1;a<64;a++)for(let b=a+1;b<64;b++)need((sep[0]|sep[a]|sep[b])!==full);
function distance(B){return Math.min(...pairs.map(([x,y])=>B.filter(q=>pi[x^q]!==pi[y^q]).length))}
let G=new Map,stats=Array(65).fill(0),big=[];
function ok(a,b,c,d){
 let z=[a,b,c,d],mn=Infinity;
 for(let k of z){let r=z.map(x=>x^k).sort((x,y)=>x-y);mn=Math.min(mn,(r[1]<<12)|(r[2]<<6)|r[3])}
 if(!G.has(mn))G.set(mn,(sep[0]|sep[mn>>12]|sep[(mn>>6)&63]|sep[mn&63])===full);
 return G.get(mn);
}
function rec(B,Q){
 stats[B.length]++; if(B.length===8)big.push(B);
 for(let i=0;i<Q.length;i++){let q=Q[i],qq=[];
  for(let j=i+1;j<Q.length;j++){let r=Q[j],yes=true;
   for(let a=0;a<B.length&&yes;a++)for(let b=a+1;b<B.length;b++)
    if(!ok(B[a],B[b],q,r)){yes=false;break}
   if(yes)qq.push(r);
  }
  rec(B.concat(q),qq);
 }
}
rec([0],Array.from({length:63},(_,i)=>i+1));
need(JSON.stringify(stats.slice(1,10))===JSON.stringify([1,63,1953,13780,17970,2448,14,2,0]));
need(distance([4,6,13,15,32,37,41,44,54,63])===6);
need(big.every(B=>distance(B)===5&&B.every(x=>B.every(y=>B.includes(x^y)))));
let U=(1n<<64n)-1n,part=Array.from({length:64},(_,q)=>
 Array.from({length:10},(_,r)=>{let a=0n;for(let x=0;x<64;x++)if(pi[x^q]===r)a|=1n<<BigInt(x);return a}));
function pc(a){let n=0;while(a){n++;a&=a-1n}return n}
function sepN(S){if(pc(S)<=1)return 64;return part.filter(P=>P.every(v=>pc(v&S)<=1)).length}
let T=part[0].map(S=>Array.from({length:64},(_,q)=>Math.min(...part[q].map(v=>sepN(v&S)))));
need(JSON.stringify(T.map(a=>a.filter((x,q)=>q&&x>16).length))===JSON.stringify([63,54,49,52,63,49,17,63,63,55]));
function lie(a,b,depth,used,memo){
 if(pc(a|b)<=1)return true;
 if(!depth||pc(a)*(1+9*depth)+pc(b)>10**depth||depth===1&&a)return false;
 let key=[a,b,depth,used].join(",");if(memo.has(key))return memo.get(key);
 let qs=[];
 for(let q=0;q<64;q++)if(!(used>>BigInt(q)&1n)){
  let children=part[q].map(p=>[a&p,(b&p)|(a&~p)]);
  let score=Math.max(...children.map(([x,y])=>pc(x)*(1+9*(depth-1))+pc(y)));
  qs.push([q,score,children]);
 }
 qs.sort((x,y)=>x[1]-y[1]);
 for(let[q,score,ch]of qs){
  if(score>10**(depth-1))continue;
  ch.sort((a,b)=>pc(b[0])*10+pc(b[1])-pc(a[0])*10-pc(a[1]));
  if(ch.every(([x,y])=>lie(x,y,depth-1,used|1n<<BigInt(q),memo))){memo.set(key,true);return true}
 }
 memo.set(key,false);return false;
}
for(let d of [3,4]){
 let memo=new Map,r=part[0].map(p=>lie(p,U^p,d,1n,memo));
 need(JSON.stringify(r)===JSON.stringify(d===3?[true,false,false,false,true,false,false,true,true,true]:Array(10).fill(true)));
 console.log({d,states:memo.size,r});
}
console.log({pi,big,counts:stats.slice(1,10),normalized4Classes:G.size});
```

The census recursion holds the invariant that every 4-subset of B is good, and adding any individual q in Q preserves that. Updating Q with r checks exactly the newly created 4-subsets {a,b,q,r}. Translation-normalizing the four-mask set is valid because the same translation relabels hidden source masks; the cache key includes all three remaining offsets. Counts by size containing zero sum to 36,231 nodes and there are 10,416 distinct translation-normalized four-mask tests in the cache; 3,640 of these are good. The eight-slot optimum is completely classified, not just discovered by optimization.

## 4. Structural joins

- [Owned endpoint boundary and recursive 64-state carrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/metagraph_owned_boundary_frontier_20261023.md): exact owner marks, now a finite fault budget for that physical mask size.
- [Punctured Latin carry through three faults](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/moore57-punctured-latin-adaptive-carry-through-three-faults.md): binary cube edge queries and physical mismatch state; here ten symbols, distinct-offset inventory, different exact costs.
- [S39 joint affine triple cells](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session39_signed_phases_and_prime_cylinders_20261023/marked-cells/AFFINE_CONNECTIONS.md): forgetting labels loses phase; here two literal three-dimensional offset banks are the exact joint recovery geometries.
- [Littlewood S176 two-head decoder](https://github.com/eliottcassidy2000/each-problem/commit/ded9c388784d2f34931fb9b6503f90c0aeb0dfee) recovers a hidden triangle tape from one exact count; our ten-symbol observation cannot compress that way but has exact adaptive savings. [Shannon S130 mirror OCF](https://github.com/eliottcassidy2000/each-problem/commit/da1dbad029b0c3f18bf3750d8f5f0dd823e94fc3) retains named forced XOR components; here both 8-banks are literal binary subspaces, not only aggregate count classes.

No general circuit, Chan–Pak, or cellular automaton conjecture is solved by this finite observer result. The question for larger n is whether any such affine-subspace repair bank persists under the actual isomorphism observer.
