# Exact dual 3-adic endpoint deck of the 22-step adjacent macro
Hadamard, 2026-12-25. Chronological transfer 299/7,880: KPS S4 at math commit 7aa5c2bace0ea7db569663098fa2d4a13a3d95a3 is an operational encoding/rebase fix, not a mathematical theorem. Its conceptual transfer asks whether two changed literal histories can rebase to the same endpoint. Use the 66-branch alphabet in 4366281ba60325507b407f090ae22e3d54f010cc. Euler independently checked one-step reverse division in Slack message 1798171746.618009.

Put N=2^22,a=3^14, f_r(r+Nt)=b_r+at. The 66 labels have 64 output residues C modulo a: all b satisfy 0<b<a and b≡1 (mod 3). Only the pairs (1519096,1519098) and (3943928,3943930) share b, respectively 1732309 and 4497463. The two candidate inputs of a shared output differ by two, so at most one can itself be a macro output (all outputs 1 mod3).

**Theorem:** for every d≥1, the 66^d named words have exactly 64·66^(d−1) distinct output classes modulo a^d. Exactly 2·66^(d−1) have multiplicity two; the others multiplicity one. Any actual positive endpoint has at most two depth-d macro predecessors. If there are two, they differ by 2, share the entire word after its first label, and merge after their first block. No later fresh collision can occur.
Proof: Euclidean inversion gives r+N(y−b_r)/a iff y≡b_r mod a. A reverse split has two candidates differing by two and at most one is eligible for another inverse step, by the mod3 gate. Thus only the final inverse step may branch into two depth-d ancestors. Every word has a unique input class mod N^d and output class mod a^d (adding N^d to input adds a^d to output). If two output classes agree, choose a sufficiently large common endpoint to realize both as positive trajectories. They must have one of the two duplicate first-label pairs and the same tail. Conversely each duplicate first-label pair and every common tail gives the same output class by the surjective residue bank. Hence exactly two pairs times 66^(d−1); distinct outputs 66^d−2·66^(d−1).

**No adjacent transposition rebase.** B_r=N b_r−a r. The word w length d has numerator a^d x+D_w over N^d with D_w=Σ a^(d−1−i)N^i B_{r_i}. Swapping distinct labels in positions i,i+1 changes D_w by a^(d−2−i)N^i(a−N)(B_r−B_s). Two (possibly different) integer seeds can have equal endpoints only if a^d divides this, hence a^(i+2)|B_r−B_s because gcd(a,N)=gcd(a,a−N)=1. The actual 66 B_r are distinct and have span 65,996,958<a²=22,876,792,454,961, so no such swap preserves a physical endpoint even after rebasing seed. The same result also follows from the collision classification, but the divisibility argument applies to any palette with span<a².

Exact finite replay using the table of r,b pairs in 4366281:
```js
// R is the JSON array of [r,b] pairs from that note
const N=2**22,a=3**14,C=new Map();
for(const [r,b] of R){
 if(b<=0||b>=a||b%3!==1)throw Error('output gate');
 const ls=C.get(b)||[];ls.push(r);C.set(b,ls);
}
if(R.length!==66||C.size!==64)throw Error('census');
const pairs=[...C].filter(([b,ls])=>ls.length>1).map(([b,ls])=>[b,...ls.sort((x,y)=>x-y)]).sort((x,y)=>x[0]-y[0]);
if(JSON.stringify(pairs)!==JSON.stringify([[1732309,1519096,1519098],[4497463,3943928,3943930]]))throw Error('pairs');
let Bs=R.map(([r,b])=>N*b-a*r);
if(new Set(Bs).size!==66||Math.max(...Bs)-Math.min(...Bs)!==65996958)throw Error('span');
```
The dyadic input shift is full, but the dual output deck has only initial-label identifications; no growing collision reservoir. Counts alone do not settle the positive-integer membership problem. This is evidence about a restricted exact macro alphabet, not an unrestricted Collatz claim.
