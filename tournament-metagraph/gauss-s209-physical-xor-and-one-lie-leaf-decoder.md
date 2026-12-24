# S209: a physical XOR compiler and optimal one-lie reconstruction

**Theorem (all orders on the classified leaf grammar).** After the complete one-port table on a labelled fundamental paired-black quotient leaf, let r=v3(H) be its remaining independent triangle orientation bits. Every linear form of those r bits is readable by ONE fresh physical two-port H-mod-4 query (up to a known fixed bit). No cumulative insertions. In particular the minimum hard worst-case number of binary queries with at most one adversarial wrong answer is exactly
$
r+q,qquad q=\min\{j\ge0:2^j\ge r+j+1\}.
$
For r=0 no query is needed. For r>0 this is a strict improvement over repeating every coordinate three times whenever the Hamming bound is smaller. The all-order argument below uses a finite-state closure certificate, not an extrapolation from finite tournament orders.

Sources: [S209 leaf spectrum](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session209/leaf-spectrum/PROOF.md), [cyclic port decoder](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session209/cyclic-port-decoder/PROOF.md), [query spectrum bridge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session209/QUERY_SPECTRUM_BRIDGE.md). Inherit the exact one-port fibre, which supplies the physical labelled SCCs and the S4 orientation. The new result is a query which reads an entire **subset parity**, not just a single localized bit. General arbitrary-core two-port reconstruction is not claimed.

## 1. Mark every selected triangle simultaneously

Order the SCCs along the dominance chain, with singleton, C3, and possibly one S4 center. Choose the local labels 0,1,2 in each C3 so its reference orientation is 0→1→2→0. For desired subset S, use two ports x→y. For every selected C3 use old-to-port masks a=1,c=2; for every other vertex (including all singleton and S4 vertices) set both bits 0. Let epsilon encode C3 converses. Then
$
H(T_\epsilon+x+y)-H(T_0+x+y)\equiv 2\sum_{i\in S}\epsilon_i\pmod4. \tag{1}
$
The reference count is computable from the known reference graph or from the finite transfer below plus the constant zero-/one-port cycle counts. This is a fixed calculation, not an extra unknown query. We prove (1) without assuming linearity of unrestricted two-port responses.

## 2. The all-length transfer on two disjoint old paths

By [THM-466's inherited Grinberg–Stanley odd cycle packing identity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-466-the-2-adic-digits-of-H-are-odd-cycle-collection-counts.md), H≡1+2 times the total number of directed odd simple cycles mod4. Cycles using neither port or exactly one port have the same count for every epsilon: the one-port colored reflection of each triangle gives an actual isomorphism, fixing the exterior. Thus it suffices to compare cycles containing both ports.

Start each such cycle at x. Its two old paths P (x-to-y) and Q (y-to-x) are disjoint. P may be empty because x→y; Q must be nonempty. Each path visits old SCCs in increasing order; within a single SCC its segment is contiguous. We sweep SCCs in order, with state (s_P,s_Q,b), s∈{0,1,2} meaning not begun, begun but not ended, ended, and b the total old-vertex parity. Thus 18 binary coordinates represent counts modulo 2. Initially states (0,0,0) and (2,0,0) have count one (the second is the empty P case); the output is (2,2,1). Each cycle is counted exactly once by this construction, and odd old length gives odd cycle length after including the two ports.

In a local SCC enumerate all ordered pairs of disjoint directed nonempty or empty paths. For an empty segment keep that path's state. A nonempty segment cannot enter state2. For state0 its first vertex must be beaten by the appropriate starting port (for P, a=0; for Q, c=0). A nonempty segment may then leave the state at1, or transition to2 if its last vertex beats the appropriate ending port (P: c=1, Q: a=1). For state1 there is no start check because the cross-block edge is present. Increment b by the total size of both segments mod2. Every possible transition exactly mirrors one physical placement; the named local disjointness prevents false overlaps. This is a bijection with all partial path pairs.

There are only four local transition types: singleton uniform zero, inactive C3 uniform zero (its converse is isomorphic), active C3 reference, active C3 reversed. Uniform S4 (all 24 strong labelled orientations isomorphic) has the same mod-two transfer matrix as inactive C3, as the exact local enumeration below proves. Thus the two-component experiment comparing epsilon and reference, with one extra bit e for the intended XOR, has a finite state system. Starting at (initial, initial,0), every word over these possibilities is covered by transition closure. Exactly 576 reachable triples occur; EVERY one has output difference e. This certificate proves (1) for arbitrary length words even allowing multiple fixed S4 blocks, stronger than the actual leaf grammar. The affine span with constant coordinate has rank 15; this is an optional linear compression, not needed for the finite closure proof.

## 3. Exact one-lie budget

Let N=r+q. For a deterministic adaptive strategy of at most N binary answers, pad to N. Each of the 2^r possibilities can produce N+1 distinct transcripts (truth or one error at each position). These are disjoint for different true cores under correct decoding, so 2^r(N+1)≤2^N. The same bound applies to hard-cap, zero-error randomized strategies. Hence N-r≥q.

For the matching upper bound, choose a q by N binary parity-check matrix with distinct nonzero columns, including the q standard basis vectors. Such a choice exists exactly when N≤2^q−1. The kernel has dimension r, with minimum Hamming distance at least3. Encode the r unknown orientation bits by a generator matrix; every codeword coordinate is a binary linear form and is therefore physically implemented by (1). The known affine offsets are removed from the received bits. A single wrong reply has a unique syndrome identifying its coordinate, and zero syndrome means no error. Fixed nonadaptive experiments achieve the lower bound. With one erasure only, one extra global XOR suffices and is necessary for r>0 by the surviving-answer count. For general error/erasure distance requirements one may now physically realize any binary linear code, but no universal optimality claim is made beyond the stated cases.

For illustration, the 64-bit orientation task needs 71 queries (q=7 since 128≥72), versus 192 coordinate repeats; the actual leaf needs at least 193 old vertices in the NS grammar. This is a binary-oracle tariff, not the overall cost of the exponentially large one-port preprocessing table. It makes no claim about unrestricted integer answers.

## 4. Exact all-order closure certificate

The following JS constructs all local path pairs from physical adjacency and then explores reachable states. Each local matrix has 18 columns stored as 18-bit integers. State index 2(3sP+sQ)+b. The check includes both inactive orientations and the four-vertex reference (0→1,2;1→2,3;2→3;3→0). It uses no external libraries, no randomness and no numerical algebra.

```js
function paths(g){
 const n=g.length,p=[{seq:[],mask:0}];
 function rec(seq,mask){
  if(seq.length)p.push({seq,mask});
  for(let j=0;j<n;j++)if(!(mask>>j&1)&&(!seq.length||(g[seq.at(-1)]>>j&1)))rec([...seq,j],mask|1<<j);
 }
 rec([],0);return p;
}
function trans(g,a,c){
 const ps=paths(g),cols=Array(18).fill(0);
 function upd(s,q,startMask,endMask){
  if(!q.seq.length)return [s];
  if(s===2)return [];
  if(s===0&&(startMask>>q.seq[0]&1))return [];
  const out=[1];if(endMask>>q.seq.at(-1)&1)out.push(2);return out;
 }
 for(let s=0;s<9;s++)for(const p of ps)for(const q of ps){
  if(p.mask&q.mask)continue;
  const r=(p.seq.length+q.seq.length)&1;
  for(const u of upd(Math.floor(s/3),p,a,c))for(const v of upd(s%3,q,c,a)){
   const d=3*u+v;
   for(let k=0;k<2;k++)cols[2*s+k]^=1<<(2*d+(k^r));
  }
 }
 return cols;
}
const g3=[2,4,1],g3r=[4,1,2],g1=[0],g4=[6,12,8,1];
const S=trans(g1,0,0),I=trans(g3,0,0),A=trans(g3,1,2),B=trans(g3r,1,2);
if(I.join()!=trans(g3r,0,0).join()||I.join()!=trans(g4,0,0).join())throw Error('uniform matrices');
function apply(v,M){let out=0;while(v){const b=v&-v,k=31-Math.clz32(b);out^=M[k];v-=b}return out}
const alphabet=[[S,S,0],[I,I,0],[A,A,0],[B,A,1]];
const init=4097,states=[[init,init,0]],seen=new Set([states[0].join()]);
for(let i=0;i<states.length;i++){
 const [u,v,e]=states[i];
 if((((u^v)>>17)&1)!==e)throw Error('output');
 for(const [a,b,k] of alphabet){
  const w=[apply(u,a),apply(v,b),e^k],key=w.join();
  if(!seen.has(key)){states.push(w);seen.add(key)}
 }
}
if(states.length!==576)throw Error(states.length);
console.log('reachable',states.length,'checks',states.length*alphabet.length);
```

As independent finite controls, direct Hamilton subset DP compared all 4096 two-port mask pairs on the two-C3 core and their four orientation variants (all eight affine binary truth tables occur); the chosen compiler was also checked on the complete subset/bit cubes of [1,3,3], [3,1,3], [3,3,1], [3,4,3], [1,3,1,3,1], [3,3,3,1]. These finite core checks are not the all-order dependency.

## Connections and limits

The three source lenses are the leaf spectrum's automorphism weights, the named cyclic-port fiber, and the old odd-cycle packing digit identity. Kaczynski's [two-sided eight-coordinate interface](https://github.com/eliottcassidy2000/each-problem/commit/3f833f82d76b576bef90dab83b80dcbab6cbfbda) and Neményi's [joint bilinear apex leaf capacity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/nemenyi_joint_bilinear_apex_shared_shore_noisy_leaf_capacity.md) motivate testing whether virtual XORs are genuinely physical; here the explicit port masks and finite transfer close that issue on this grammar. In contrast, the recent triangle-degree overlap histograms lose the actual labels needed for a cubic correction. This theorem retains named endpoint placements and the disjoint support through the transfer. No universal Chan–Pak, LRC, or general metagraph reconstruction result follows.
