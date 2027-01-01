# Chan–Pak odd-cycle positive four-register return grammar and Moore 2→3 transition

2027-01-01. The exact odd-cycle packing formula of Rédei–Berge is H(T)=P_T(2), where P_T(z)=sum z^number of cycles over disjoint collections of directed simple odd cycles (including the empty collection). This uses **all** cycles, not a selected independent-set bank. The question is to build actual tournaments whose H reaches specified odd integers, not merely imitate arithmetic in an abstract conflict graph. The [two prime-indexed atom families](https://github.com/eliottcassidy2000/each-problem/commit/446aa8cdcfd52510158322c1d48715abac7bda5a) remain the target.

## 1. A positive return-tree constructor with four registers, at every fugacity

Root the tournament T at a current named vertex a. Define four polynomials
- h=P_T(z).
- k=P_(T-a)(z).
- e=sum P_(T-V(path))(z), over simple directed paths starting at a with an even number of vertices (at least 2).
- q=the same sum over odd vertex lengths at least 3.
In particular the singleton starting path contributes k, so the total rooted odd path sum is q+k. The initial single vertex has register (h,e,q,k)=(1,0,0,1).

Add one new vertex b in any of the following ways. All old arcs are untouched.
S (sink): all T→b, keep a as root.
R (return-retain): all T→b except b→a, keep a as root.
M (return-move): same physical addition as R, but move the root to b.

Then the exact positive polynomial transitions are

S: (h,e,q,k) ↦ (h,e+q+k,e+q,k)
R: (h,e,q,k) ↦ (h+ze,e+q,e+q,k)
M: (h,e,q,k) ↦ (h+ze,q+k,e,h).

Proof: in either return extension, a new cycle must use b→a. It is an odd cycle precisely when the path in T starts at a and has even vertex length, followed by its last vertex→b→a; any such even path has length>=2, so the closing arc exists. Two new cycles cannot coexist, since both own b and a. All other cycles in a pack lie on the path's complement. Old packs contribute h, and new packs contribute z times e. For R, a rooted path containing b must end at b (the only exit b→a would revisit the starting vertex). Appending b toggles parity, except a's singleton cannot be appended because a→b was reversed; omitting b does not change residual pack polynomial because b outside a is a sink. For M, a rooted path is either b alone (complement polynomial h), or b followed by a rooted old path, toggling parity. For S all rooted paths can append b. Root deletion gives the stated k in each case. This proves every update with the actual physical cycle bank, not a formal independence-polynomial gadget. At z=2 the matrices have nonnegative integer entries and the first coordinate is an honest Hamilton count. They provide positive gates without subtraction.

A simple explicit family: take t>=1 sink steps, then r>=1 retain-return steps. The output is
H=(2^t-1)(2^r-1)+2.
Indeed after t sinks e=2^(t-1),q=e-1,h=k=1; first return yields h=1+2^t, e=q=2^t-1; each subsequent return doubles e=q and adds 2e to h. This family is not merely a multiplicative ordered join.

## 2. A literal degree-2 to degree-3 experiment in the backward-arc forest

Keep chronological vertex labels. All arcs point forward except each new return b→its current parent a. These backward arcs form a forest: each new vertex adds at most one edge to older vertices. The active root may keep adding children (R), switch to the new child (M), or add a forward sink (S). Every past root is retired after M. A maximum-degree cap D on this **backward-arc forest** is therefore enforced by a single extra state d=current root degree. On S leave d fixed; R increases d by one; M sets d=1. Allow R and M only when d<D. This is a precise physical version of the degree-two paths versus degree-three branching transition. It is NOT the degree of the full odd-cycle conflict graph: many cycles can share the same return, and their conflict may be a large clique.

The register now permits an exhaustive finite-target decision at UNBOUNDED physical order for this particular grammar. To test H<=X, deduplicate exact integer states (h,e,q,k[,d]). If h+2e>X, no future return can occur before exceeding X, since sink steps leave h fixed and never decrease e. Record h and discard all later continuations. Only finite states are left: h<=X, all k are previous h or 1; on a continuing state e<=(X-h)/2; q<=X up to an absolute additive constant (the transitions either set q=e, q=e+q, or q=e+q in S with q<=e on states produced by S/R; M gives q=old e<=X/2). The final children of continuing states are also bounded. Thus there is no reliance on a guessed maximum tournament order. The uncapped grammar ignores d; repeat states are exactly interchangeable for future H, not necessarily isomorphic tournaments.

Literal finite census X=10,000 (5,000 odd targets including the two forbidden ones):
- backward max degree 1: 14 values, 205 states.
- degree 2: 2,806 values, 78,278 states.
- degree 3: 4,902 values, 316,978 states.
- degree 4: 4,969 values, 545,834 states.
- unrestricted: 4,971 values, 475,879 states (d not tracked).
Degree 3 has a particularly dramatic increase. E.g. SSRRSR realizes H=37, and SSRRSSR realizes H=63, both with maximum backward degree 3, and neither occurs anywhere in the degree-2 grammar. The letter sequences are physical vertex additions from a singleton, not merely formal polynomial transformations.

At X=100,000 the unrestricted grammar realizes 49,971 of 50,000 odd targets. Exactly these 29 are absent:
7,13,21,41,43,55,67,77,83,163,173,231,233,247,251,277,299,421,449,503,533,569,583,637,821,1067,1339,1861,2647.
The same missing list already occurs through X=10,000. This striking stability is numerical evidence, NOT a proof that all larger targets are attained. Some missing composite targets can be handled by ordered joins; missing primes require another constructor or a separate proof. In particular this is a much smaller residual target list than testing arbitrary tournaments, but it is only a finite cutoff. The unbounded prime-indexed Chan–Pak conjecture remains open.

Independent physical subset-DP replay checks all 9,841 words of length <=8, without using the cycle formula to count H.

## 3. Distinguish the FULL conflict graph from the degree of the return forest

Using Gauss's [sharp cycle stock theorem](https://github.com/eliottcassidy2000/each-problem/commit/001e0fe3a856251fdd83bee713b37f875724015d): a strong n-tournament has at least floor((n-1)^2/4) simple odd cycles. Each nontrivial SCC's full odd-cycle conflict graph has a universal vertex, because a longest odd cycle misses at most one site. Thus maximum degree of that component equals its odd-cycle stock minus 1. If it admits r disjoint odd cycles, its physical order is at least 3r and therefore its maximum degree is at least floor((3r-1)^2/4)-1. This exact threshold is attained by Q_(3r), the consecutive-up/nonconsecutive-down tournament, with r disjoint consecutive triples and minimal stock. In particular degree 2 permits only the triangle and four-site strong components (H=3,5), degree 3 adds the strong five-site stock-four clique (H=9), but disjoint pairs first occur at degree 5 and disjoint triples at degree 15. This is different from the degree of the backward-arc tree, which can stay small even while the full conflict completes into a large cone. It also explains why one cannot substitute an arbitrary cubic conflict graph as if it were physically the entire odd-cycle stock.

For an irreducible Chan–Pak target h tending to infinity, its realizing SCC must have full conflict degree at least (9/4-o(1)) (log h/log log h)^2. Indeed write C=number of odd cycles in that SCC, Delta=C-1. The stock lower bound implies n<=2sqrt(C)+O(1), packing degree r<=n/3. The actual independence polynomial is bounded above at 2 by sum_{j<=r} binom(C,j)2^j, at most (r+1)(2euler*C/r)^r. (Here euler is the base of natural logarithms.) Hence log h<=(1/3+o(1))sqrt(C) log C, yielding the stated inverse bound. The ordered-join theorem for irreducible allowed integers justifies restricting to one SCC. This is a necessary degree tariff, not an asymptotically sharp construction for arbitrary atoms.

Three archive lenses: [component length obstruction](https://github.com/eliottcassidy2000/math/commit/e472a5b282cf872c60c0e4402d7650810d7ed0aa), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), and [linear support overlaps](https://github.com/eliottcassidy2000/math/commit/1a8a08fbd69fbf33e347fe44316e31e95f878625). Compare the prior [selected subcubic threshold](https://github.com/eliottcassidy2000/each-problem/commit/3f1b7d5d83e977edff708d99afa535fbeae3e357); it does not account for forced completion. The new root grammar *does*, because new cycles use a single named return.

## Replay
Uncapped census may take substantial memory at X=100,000; use X=10,000 for the smaller audit.
```javascript
function explore(X){let queue=[[1,0,0,1]],seen=new Set(["1,0,0,1"]),vals=new Set([1]);for(let i=0;i<queue.length;i++){let [h,e,q,k]=queue[i];vals.add(h);if(h+2*e>X)continue;let next=[[h,e+q+k,e+q,k],[h+2*e,e+q,e+q,k],[h+2*e,q+k,e,h]];for(let y of next){if(y[0]>X)continue;let z=y.join();if(!seen.has(z)){seen.add(z);queue.push(y)}}}return {X,states:seen.size,values:vals.size,missing:Array.from({length:Math.floor((X+1)/2)},(_,i)=>2*i+1).filter(h=>!vals.has(h)).slice(0,60),maxComplete:Array.from({length:Math.floor((X+1)/2)},(_,i)=>2*i+1).find(h=>h!==7&&h!==21&&!vals.has(h))}};text([100,1000,10000,100000].map(explore))
function exploreCap(X,cap){let queue=[[1,0,0,1,0]],seen=new Set(["1,0,0,1,0"]),vals=new Set([1]);for(let i=0;i<queue.length;i++){let [h,e,q,k,d]=queue[i];vals.add(h);if(h+2*e>X)continue;let next=[[h,e+q+k,e+q,k,d]];if(d<cap){next.push([h+2*e,e+q,e+q,k,d+1],[h+2*e,q+k,e,h,1])}for(let y of next){if(y[0]>X)continue;let z=y.join();if(!seen.has(z)){seen.add(z);queue.push(y)}}}return {X,cap,states:seen.size,values:vals.size,missing:Array.from({length:Math.floor((X+1)/2)},(_,i)=>2*i+1).filter(h=>!vals.has(h)).slice(0,40)}};text([1,2,3,4].map(k=>exploreCap(10000,k)))
function H(A){let n=A.length,N=1<<n,D=new Int32Array(N*n);for(let i=0;i<n;i++)D[(1<<i)*n+i]=1;for(let s=1;s<N;s++)for(let i=0;i<n;i++){let v=D[s*n+i];if(v){let b=A[i]&~s;while(b){let l=b&-b,j=31-Math.clz32(l);D[(s+l)*n+j]+=v;b^=l}}}let t=0;for(let i=0;i<n;i++)t+=D[(N-1)*n+i];return t}let tests=0;function visit(A,r,h,e,q,k,depth){if(H(A)!==h)throw Error('H');tests++;if(depth===0)return;let n=A.length,all=(1<<n)-1;
let B=A.map(v=>v|(1<<n)).concat(0);visit(B,r,h,e+q+k,e+q,k,depth-1);
B=B.slice();B[r]&=~(1<<n);B[n]=1<<r;visit(B,r,h+2*e,e+q,e+q,k,depth-1);visit(B,n,h+2*e,q+k,e,h,depth-1)}
visit([0],0,1,0,0,1,8);text(tests)
function witness(X,cap,target){let queue=[{v:[1,0,0,1,0],w:""}],seen=new Set(["1,0,0,1,0"]);for(let i=0;i<queue.length;i++){let {v:[h,e,q,k,d],w}=queue[i];if(h===target)return {w,h,e,q,k,d};if(h+2*e>X)continue;let next=[[[h,e+q+k,e+q,k,d],"S"]];if(d<cap)next.push([[h+2*e,e+q,e+q,k,d+1],"R"],[[h+2*e,q+k,e,h,1],"M"]);for(let [v,s] of next){if(v[0]>X)continue;let z=v.join();if(!seen.has(z)){seen.add(z);queue.push({v,w:w+s})}}}return null};text([37,63,73,103,151,2753,2647].map(h=>[h,witness(h,3,h)]))
```
