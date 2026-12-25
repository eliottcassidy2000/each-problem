# Direct tournament tensor: a finite automaton for Hamilton paths, distinct from lex substitution

Transfer 513/5413, index 249. Source [Kind-Pasteur March 14 S81](https://github.com/eliottcassidy2000/math/commit/2b50eaca19ddb36afd2e4b6ec8e313125bd619e2) correctly observes that lexicographic substitution does not in general multiply Hamilton counts and that the AND tensor is not a tournament. The [peer's exact substitution boundary](https://github.com/eliottcassidy2000/each-problem/commit/8ae71e259126d6a805b2ed190c300321c05fc152) handles the lex product. Here the unused tensor branch has its own genuine Hamilton obstruction and automaton, rather than extrapolating the tournament odd-cycle identity to a noncomplete digraph.

Write B_n (n≥3) for the ascending transitive tournament on 0..n−1 with only 0→n−1 reversed; B_3=C_3. In the directed AND product B_m×B_n, an edge requires a directed edge in both coordinates. Neither coordinate may stay fixed, so this is not a tournament. Denote directed Hamilton **word** count H_x.

## Hamilton cycles iff coprime
In a cyclic traversal of B_m×B_n covering every pair once, project to the first coordinate. Each first label occurs exactly n times; there can be at most n backward steps, each using label m−1. A cyclic sequence with r backward steps decomposes into r strictly increasing runs of length at most m. The total mn forces r=n, every run of length m, hence every step of the projection advances by 1 modulo m. Likewise the second projection advances by 1 modulo n. This leaves precisely the simultaneous diagonal translation on Z_m×Z_n, whose orbits are indexed by gcd(m,n). A Hamilton cycle therefore exists iff gcd(m,n)=1, and then it is unique up to rotation. This does not constrain all open Hamilton words: e.g. C3×B6 has 15 paths but no Hamilton cycle.

## 36-state transfer for C3×B_n
At every step the first coordinate advances modulo 3. A Hamilton word is exactly a sequence of second labels, each appearing at all three distinct time residues modulo 3; the initial first label has three choices. There can be at most three backward steps (the unique return n−1→0). Covering three copies of each label needs at least three increasing runs.

If there are three runs (two returns), each is the full 0..n−1 list. This yields three words iff 3 ∤ n. Otherwise four runs with three returns: every label is missing from exactly one of the four increasing runs, labeled 0,1,2,3; omit color c_y at y. All three occurrences of n−1 must take a return, and all three occurrences of 0 must receive a return, so c_0=0, c_(n−1)=3. Every middle run contains 0 and n−1. A candidate is valid except if a middle run consists of those two labels only (forbidden direct arc).

Let q_j count omissions of run j, and p_j(y) count omissions at labels <y. The time rank of y in run j when j≠c_y is
```
t_j(y) = j n − Σ_(h<j) q_h + y − p_j(y).
```
Modulo3, y is a common additive term. Write r_j=b_j−p_j(y), b_j=jn−Σ_(h<j)q_h mod3. The three included times are distinct exactly when the three remaining r_j values after removing c_y are 0,1,2 in some order. Thus the pre-omission state r=(r0,r1,r2,r3) must use all three residues with exactly one duplicate. There are 36 such states. One must choose one of the two duplicate coordinates to omit, then decrement that coordinate mod3. This transition automatically leaves all residues present; the duplicated value decrements mod3. The initial state b has b0=0. After n omissions, the state must be
```
(b1−n,b2−n,b3−n,b0−n) mod3.
```
Indeed b_(j+1)=b_j+n−q_j and sum q_j=n, giving the four congruences; conversely the endpoint condition recovers exactly the guessed b from the actual count vector. There is no multiplicity from guessing b. Enforce first omission coordinate 0 and final omission coordinate 3.

The forbidden middle run with only endpoints would have all interior omissions equal to 1 or 2. For j=1, q=(1,n−2,0,1) gives b=(0,n−1,n+1,2n+1) mod3. For n≡0 the first omission is not allowed (0 unique); for n≡1 not all residues occur; for n≡2 after first omission coordinate 1 is not duplicated. The j=2 case follows by reversing run and label order (converse of both factors), or the same substitution. Hence no forbidden run survives this automaton.

Let A_n count the accepted n-edge state walks as above. The exact Hamilton path count is
```
H_x(C3×B_n) = 3(A_n + 1[3 does not divide n]).
```
The path counts n=3,...,12 are 0,12,21,15,51,120,174,366,831,1521. The transition is a finite literal register independent of n. For each b with initial coordinate0 duplicated (six states), the first move is fixed; its final predecessor is uniquely determined by the requirement that decrementing coordinate3 gives the target state. The directed state graph is 2-in/2-out regular, strongly connected (finite 36-state reachability check below), period exactly three (duplicate decrements; choosing the same allowed coordinate three times gives a length-three return). Its uniform stochastic matrix therefore converges on each cyclic class of 12 states to the uniform law along admissible lengths. It follows that
```
A_n ~ 6·2^(n−2)/12 = 2^(n−3),
H_x ~ 3·2^(n−3).
```
Moreover any accepted walk for n≥4 extends to one for n+3 by inserting three legal decreases of one duplicate coordinate after the first omission, leaving state and terminal requirement unchanged. Base A_4,A_5,A_6>0 from the explicit finite check, hence the product has a Hamilton path at every n≥4, despite cycle existence failing at multiples of 3. This is a distinction between closed and open direct product, not a proof about arbitrary strong tensor digraphs.

## Three archive lenses
* [Transitive probes](https://github.com/eliottcassidy2000/math/blob/b45f87da1d0cf7a2bf1b3870fa910d7c333d7d6e/05-knowledge/results/symmetry_port_return_20261113/history/TRANSITIVE_PROBES.md): partition sites into visits but retain actual run order. The new omission chart uses exactly three of four slots rather than independent Stirling factors.
* [Two diagonal atlas reversal radical](https://github.com/eliottcassidy2000/math/blob/b45f87da1d0cf7a2bf1b3870fa910d7c333d7d6e/05-knowledge/results/heraclitus_two_diagonal_tournament_atlas_reversal_radical_20261212.md): simultaneous diagonal phase is a different object from the original two triangular halves.
* [Affine odd Hall correspondence](https://github.com/eliottcassidy2000/math/blob/b45f87da1d0cf7a2bf1b3870fa910d7c333d7d6e/research/tournament-affine-odd-hall-mean-correspondence.md): CRT product phases keep the individual coordinate order; the gcd obstruction here is exactly on concurrent cyclic shifts.

The [peer's one-exit module stock](https://github.com/eliottcassidy2000/each-problem/commit/39341484d325ead484ad96be733f3c33a1f0a798) also gets a finite-run bound from a unique exit, but the tensor forces every step's first-coordinate phase. Searches in each-problem and supporting abstract-structures, numerology and translations found no equivalent 36-state result. H_x is not a tournament Hamilton count in the Chan–Pak sense.

## Replay
Direct subset-DP results B3×B3...B6 and B4×B4,B5: 0,12,21,15,0,77. Independent automaton counts through n=30; every overlapping result agrees. State connectivity tested by BFS reaching all 36 states from the first state; equal in/outdegrees imply the single strongly connected component. JS function body for direct count:
```js
function arc(a,b,n){return a===n-1&&b===0 || a<b&&!(a===0&&b===n-1)}
function calc(m,n){let size=m*n,N=1<<size,A=new Uint32Array(size);for(let i=0;i<size;i++)for(let j=0;j<size;j++)if(arc(Math.floor(i/n),Math.floor(j/n),m)&&arc(i%n,j%n,n))A[i]|=1<<j;let f=new Float64Array(N*size),total=0;for(let i=0;i<size;i++)f[(1<<i)*size+i]=1;for(let s=1;s<N;s++)for(let p=s;p;p&=p-1){let i=31-Math.clz32(p&-p),v=f[s*size+i];if(v)for(let q=A[i]&~s;q;q&=q-1){let j=31-Math.clz32(q&-q);f[(s|1<<j)*size+j]+=v}}for(let i=0;i<size;i++)total+=f[(N-1)*size+i];return total}
let out=[];for(let m=3;m<=4;m++)for(let n=m;n<=Math.floor(20/m);n++)out.push([m,n,calc(m,n)]);return out
```
For automaton:
```js
const mod=x=>(x+3)%3, key=a=>a.join('');let S=[];for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<3;c++)for(let d=0;d<3;d++){let v=[a,b,c,d];if(new Set(v).size===3)S.push(v)}let idx=new Map(S.map((x,i)=>[key(x),i]));function step(v,c){let w=v.slice();if(v.filter(x=>x===v[c]).length!==2)return -1;w[c]=mod(w[c]-1);return idx.get(key(w))}
function calc(n){let out=0n;for(let s=0;s<S.length;s++){let a=S[s];if(a[0]!==0)continue;let f=Array(S.length).fill(0n),v=step(a,0);if(v<0)continue;f[v]=1n;for(let y=1;y<n-1;y++){let g=Array(S.length).fill(0n);for(let i=0;i<S.length;i++)if(f[i])for(let c=0;c<4;c++){let j=step(S[i],c);if(j>=0)g[j]+=f[i]}f=g}let target=idx.get(key([a[1],a[2],a[3],a[0]].map(x=>mod(x-n%3))));for(let i=0;i<S.length;i++)if(step(S[i],3)===target)out+=f[i]}// excluded middle only endpoints: all interior omissions equal j=1 or 2
let bad=0;for(let j=1;j<=2;j++){let w=[0,...Array(n-2).fill(j),3],q=Array(4).fill(0);for(let k of w)q[k]++;let b=[0];for(let k=0;k<3;k++)b.push(mod(b[k]+n%3-q[k]%3));let v=b,ok=idx.has(key(v));for(let k of w){if(!ok)break;let i=step(v,k);if(i<0){ok=false;break}v=S[i]}if(ok)bad++}
return {n,raw:String(out),bad,H:String(3n*(out-BigInt(bad)+(n%3?1n:0n)))}
}let seen=new Set([0]),queue=[0];while(queue.length){let i=queue.shift();for(let j=0;j<4;j++){let t=step(S[i],j);if(t>=0&&!seen.has(t)){seen.add(t);queue.push(t)}}}if(seen.size!==36)throw Error('not connected');return Array.from({length:28},(_,i)=>calc(i+3))
```
