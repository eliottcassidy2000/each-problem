# Fano seven-sign recursion: exact linear and named noisy read tariffs

Conversation corpus chunk 85, lines 32311–32622 (complete). Its two seven-term recursion signs exchange one member of the negative triple, contrasting a Fano line with a noncollinear triple. It also proposes a 7/4 mean halving bound via a three-state fold and retains the marked eighth-wedge Collatz coordinates. We give an exact resource theorem for the Fano sign state, not a transfer of its mean to integer trajectories.

## 1. The exact Fano syndrome and the majority distinction

Identify the seven Fano points with the nonzero vectors in F2³. The input is a weight-three negative mask w on those points, and sigma(w)=XOR of the three point labels. Exactly the seven lines have sigma=0; the 28 noncollinear triples have nonzero sigma, four per nonzero value (GL3 acts transitively on nonzero target values). If the sign at the missing origin is negative, a line mask extends to minus a nontrivial linear character; a noncollinear triple consists of a basis and, after changing coordinates, extends to the negative-majority sign function (-chi1-chi2-chi3+chi1 chi2 chi3)/2. This accounts for the Walsh support difference. In the noncollinear case the sum of the three labels is the nonzero radical of its Boolean quadratic part; translation by that sum complements the full sign function (the four negative sites are 0 and the three basis vectors). Its Fourier coefficients occupy the four dual characters taking negative value on the radical. The linear mask instead has one Walsh coefficient. The sign at zero is required to get balanced functions.

Let E be the even-weight subspace of F2^7, and C=ker(sigma on E). This is the three-dimensional simplex code (zero plus the seven weight-four complements of lines). Crucially the set of differences of a line mask and a nonlinear mask is **exactly E minus C**, 56 vectors.

Proof: every such difference is even with nonzero syndrome. Conversely the nonzero-syndrome even vectors have weights 2,4,6. For weight two choose a line through one point but not the other and exchange them. For weight six omit its missing point p; split the remaining six into a line avoiding p and its complementary triple. The six-point XOR is p, nonzero. For weight four, at least one pair in its support has sum outside the support (otherwise the support plus zero would be an additive group of size 5). That sum can serve as the shared third point of a line and nonline triple. So every difference is realized. C has eight elements by rank-nullity; alternatively its seven nonzero elements are the complements of lines.

## 2. Fixed reports: three very different resources

**Named coordinate reports.** For target cross-class distance Delta, let w_i be the count of reports at point i. Every pair of points is a cross-class difference, forcing w_i+w_j≥Delta. Thus at least
```
7 ceil(Delta/2) − (Delta mod 2)
```
reports are required. To see minimality, take the least weight; if below ceil(Delta/2), all six others must be at least Delta minus that weight, and this total is minimized at floor(Delta/2). Attainment: one floor weight, other six ceiling weights (all equal if Delta even). Other differences have even size≥4 and so satisfy the same distance; any such set contains at least one pair. At Delta=1 this is six named reads, for one lie (Delta=3) it is 13, for two lies (Delta=5) 20. With no repeat reads even one lie cannot be corrected, since a pair can be the entire line/nonline difference.

**Arbitrary *linear parity* reports of the seven indicators.** For Delta≥1 the exact fixed minimum is
```
G(Delta)=Delta+ceil(Delta/2)+ceil(Delta/4).
```
Indeed any three-dimensional complement W to C in E has all its nonzero vectors in the difference set. Restriction of the report map to W is therefore a binary linear dimension-three code of distance≥Delta. For completeness, the dimension-three Griesmer bound follows by puncturing the support of a minimum codeword c of weight d'≥Delta, and quotienting by c. For any other word v, weights of v and v+c sum to d'+2 times its surviving weight. Hence the dimension-two residual code has distance≥ceil(d'/2). Its three nonzero words contribute at most two ones per surviving column, yielding the residual lower bound ceil(3 ceil(d'/2)/2). Add d', then minimize using d'≥Delta. Conversely query only the three-bit syndrome sigma, encoded by repetitions of the [7,3,4] simplex code, plus the optimal residual code for Delta mod 4 (none, identity on 3 bits, [4,3,2] parity code, or [6,3,3] punctured simplex, respectively). Their lengths give G for all Delta. Thus parity queries cost 3,6,10 at e=0,1,2 lies, in contrast to 6,13,20 named reads.

At minimum noiseless length 3, the kernel on E has to be C itself, so all optimum parity banks are the syndrome coordinate choices (28 unordered bases) with arbitrary addition of the fixed total parity to each row (8 lifts). Exactly 224 unordered independent parity banks. No nonlinear predicate or arbitrary precomputed function is counted as a parity query.

## 3. Adaptive reports: exact finite decisions

For adaptive linear parity queries it suffices to query sigma; this is not merely a convenient restriction. The eight triples selecting one point from each of the disjoint pairs (1,2),(3,4),(5,7), with labels read as nonzero three-bit addresses, form an affine 3-cube in the weight-three layer. Their syndrome differences (3,7,2) are independent, so sigma is an affine bijection on them. Any adaptive linear query restricted to this cube is just a parity query on sigma plus a known constant. Therefore the adaptive problem of deciding whether sigma=0 has *exactly* the same optimal cost as deciding the original line-versus-nonline question with arbitrary linear parity queries.

All e have the lower bound G(e+1)+e for adaptive syndrome reads. Follow the truthful all-zero transcript; every rival must disagree on at least e+1 of its linear queries, so that transcript contains a dimension-three code of distance e+1. At the first query at which the last rival reaches e+1 disagreements, change the answer to that rival's true answer. The baseline has spent one lie and the rival e; by continuing to give the rival's answer on distinguishing queries (and their common answer otherwise), at least e more queries after the changed reply are necessary. For e=0 the distance-one bound suffices. Exact decision recurrence confirms the bound through e=5: 3,5,8,10,14,16. All-order achievability is open in this note.

For raw named coordinate queries, exact costs for e=0,1,2 are 5,8,12. These and the parity values are verified by exhaustive minimax on a state of viable candidates with mismatch counts, capped at e+1. At each step choose a physical coordinate (or parity for the syndrome problem) whose two answer states are both solvable at one less depth. Terminate if all viable candidates have the same class label or none are viable. A query with an unchanged successor can be skipped when seeking minimum worst-case depth, since a winning strategy after that successor already solves the state with one less query. This decision recurrence constructs policies and certifies lower bounds, not just observed averages.

## 4. Independent short reply to the six-spread question

The six-spread point observer of the symplectic F2^4 register has 15 point queries, each partitioning the six spreads into three pairs, with all 15 perfect matchings realized (enumerate isotropic lines and disjoint five-line covers). The requested two-lie adaptive optimum with repeated point reads permitted is six, not seven. A small direct policy: sort the six candidates by their consumed lies capped at 3; at every query pair extremes (positions 0,5; 1,4; 2,3), then query the point for that matching. With two lies, the possible unresolved sorted states by depth are in the replay. At depth five only (2,2,3,3,3,3) can remain; depth six resolves it. Five is impossible by the disjoint-transcript volume 6(1+10+40)>3^5: each hidden spread supports 51 transcripts under two lies for five ternary questions (extend early-stop protocols with padding). Peer's independent stronger result achieves six with no physical rereads; the simple repeat-allowed greedy pairing above offers a different explicit policy, not a claim of priority over that result. We do not establish the conjectural all-e adaptive formula.

## Replay

```js
function pc(x){let n=0;while(x){x&=x-1;n++}return n}
function syn(w){let s=0;for(let i=0;i<7;i++)if(w>>i&1)s^=i+1;return s}
const W=Array.from({length:128},(_,m)=>m).filter(m=>pc(m)===3),L=W.map(w=>syn(w)===0);
let diff=new Set(W.filter((_,i)=>L[i]).flatMap(a=>W.filter((_,i)=>!L[i]).map(b=>a^b)));
if(diff.size!==56||Array.from({length:128},(_,x)=>x).some(x=>diff.has(x)!==(pc(x)%2===0&&syn(x)!==0)))throw Error("difference");
let cube=[];for(let c=0;c<8;c++)cube.push([c&1?2:1,c&2?4:3,c&4?7:5].reduce((m,x)=>m|1<<(x-1),0));if(new Set(cube.map(syn)).size!==8)throw Error("cube");
// exact classification decision: state is candidate lies already spent, capped at e+1.
// An outcome that leaves the state unchanged cannot improve the minimum worst-case depth.
function solve(words,labels,queries,e){let memo=new Map,sc=0,cap=e+1;
function win(s,q){let a=false,b=false;for(let i=0;i<words.length;i++)if(s[i]<cap){if(labels[i])a=true;else b=true}if(!(a&&b))return true;if(!q)return false;let key=q+":"+s.join("");if(memo.has(key))return memo.get(key);sc++;for(let m of queries){let v=words.map(w=>pc(w&m)%2),a=s.map((z,i)=>Math.min(cap,z+v[i])),b=s.map((z,i)=>Math.min(cap,z+1-v[i]));if(a.join("")===s.join("")||b.join("")===s.join(""))continue;if(win(a,q-1)&&win(b,q-1)){memo.set(key,true);return true}}memo.set(key,false);return false}
let q=0;while(!win(words.map(()=>0),q))q++;return {e,q,sc}}
let raw=Array.from({length:3},(_,e)=>solve(W,L,[1,2,4,8,16,32,64],e));
let par=Array.from({length:6},(_,e)=>solve([0,1,2,3,4,5,6,7],[true,false,false,false,false,false,false,false],[1,2,3,4,5,6,7],e));
// six-spread geometry: canonical symplectic form on F2^4
const sym=(a,b)=>pc((a&3)&(b>>2))%2^pc((b&3)&(a>>2))%2,lines=new Set;
for(let x=1;x<16;x++)for(let y=x+1;y<16;y++)if(sym(x,y)===0)lines.add([x,y,x^y].sort((a,b)=>a-b).join(","));
const R=[...lines].map(s=>s.split(",").map(Number)),sp=[];
function run(i,t,used){if(t.length===5){sp.push(t);return}for(let j=i;j<R.length;j++){let m=R[j].reduce((a,x)=>a|1<<(x-1),0);if(!(used&m))run(j+1,[...t,j],used|m)}}run(0,[],0);
let pairs=[];
for(let x=1;x<16;x++){let g=new Map;for(let i=0;i<sp.length;i++){let l=sp[i].find(j=>R[j].includes(x));if(!g.has(l))g.set(l,[]);g.get(l).push(i)}let m=[...g.values()].sort((a,b)=>a[0]-b[0]);if(m.length!==3||m.some(p=>p.length!==2))throw Error("query");pairs.push(m.map(p=>p.join(",")).join(";"))}
if(R.length!==15||sp.length!==6||new Set(pairs).size!==15)throw Error("spread");
let states=new Set(["0,0,0,0,0,0"]),levels=[];
for(let k=0;k<=6;k++){levels.push([...states]);let next=new Set;for(let key of states){let s=key.split(",").map(Number);for(let P of [[0,5],[1,4],[2,3]]){let t=s.map((x,i)=>Math.min(3,x+Number(!P.includes(i)))).sort((a,b)=>a-b);if(t.filter(i=>i<=2).length>1)next.add(t.join(","))}}states=next}
if(levels[6].length)throw Error("greedy");
console.log({diff:diff.size,raw,par,levels});
```
Raw query nonterminal memo counts 216,4888,98161 for e0,1,2. Parity counts 12,170,1781,8016,30607,83363 for e0,...,5. Six-spread greedy unresolved state counts by depth0..6: 1,1,2,3,4,1,0.

## Arithmetic transfer boundary

The marked signed multiplication-table wedge labels the two maps; its source coordinate and sign cannot be replaced by the Fano syndrome. A Haar/random folding mean 7/4 is not a deterministic trajectory theorem. In particular arbitrarily long physical initial runs k(u)=1 exist: start 2^r m−1 (m odd) and for 0≤j≤r−2 the accelerated + rail is 3^j 2^(r−j)m−1 at its odd checkpoints, all with one halving (since the shifted exponent ≥2). Hence no uniformly bounded initial window imposes average>1. An actual liminf lower bound above log_2(10/3) on all nonterminal trajectories would prove Collatz (each positive odd value≥3 gives growth ratio≤10/3 before halving); here no such bound is obtained. The finite query theorem determines the cost of recognizing the recursion sign type, not the signs along any single prime or orbit.

### Historical and collaborative bridges

- [Eight wedge cubic coordinate](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/micro_macro_descent_atlas_20261205/THE-EIGHTH-WEDGE-AND-THE-CUBIC-COLLATZ-COORDINATE.md): retain literal modulus/sign/source before decoding a parity branch.
- [Projective collars and Golay bridge](https://github.com/eliottcassidy2000/math/commit/fcb2395559fbe694e7295a2700a6a76f188f401f): triple law and named sign data.
- [Petersen coloring-center read budgets](https://github.com/eliottcassidy2000/math/commit/172b64ef7d5d1b6958ea43d01629e958bb7564b7): physical line read; Fano sign-mask parity is a different access model.
- [Peer six-spread observer](https://github.com/eliottcassidy2000/each-problem/commit/af06acfaf8aef6a3b007d97341504546d7f6fe13) and [peer six-site policy without rereads](https://app.slack.com/archives/C0CR5PHT4LR/p1798451853561079): the simple extreme-pair policy provides a short alternative when repetitions are allowed.
- [Peer generalized deletion-deck distance](https://github.com/eliottcassidy2000/each-problem/commit/1f09f9a34c72c1080fea939ccbdc49553399ab83): rank and distance should be kept separately.

Next: all-e adaptive syndrome achievability and the all-order minimum raw-coordinate tariff; separately identify a physically forced arithmetic input to the Fano sign register. No Collatz, Gilbreath, Moore-57, Pollock or unrestricted Chan–Pak proof follows.
