# S187 — Exact saturated Farey zipper, reflection quotient and first seven-slot frontier

Named rotation 2372; [S187 source](https://github.com/eliottcassidy2000/math/commit/c1ccd37c102467dc53fd57481d3b19b884bde0b3), HYP-3023/LTI-170. The archive found magnitude-cocycle route purity but almost one fiber per row. We give an exact all-order finite arithmetic register and a genuinely noninjective physical quotient for the Farey repair recursion. This does not prove the unrestricted conjecture.

## 1. Sharp saturated denominator register, all N≥3

Let E_N contain unordered (b,d) with 1≤b<d<N, b+d≥N, gcd(b,d)=1. At threshold 1/N, define the minimum multiplier m_b=w_b/b where w_b is the minimum speed divisible by b; absent divisor means a strict witness at that reduced Farey center. Edge badness is d/m_b+b/m_d<N. Set

    C_b=max_{d~b} floor(d/(N−b)), B_b=C_b+1.

Every b has the neighbor d=N−1 or N−b for appropriate gcd; more generally existence is immediate from Farey neighbors of a reduced fraction of denominator b in order N−1. Every non-isolated vertex has a finite C_b. A vertex with a good neighbor has m_b≤C_b. A multiplier at least B_b makes EVERY adjacent edge bad regardless of the other positive multiplier: d/B_b <N−b and b/m_d≤b. Therefore replacing any multiplier by min(m_b,B_b) preserves every bad predicate exactly. This is the smallest universal truncation: at a neighbor attaining C_b, m_d=1 and m_b=C_b is good (d/C_b≥N−b); m_b=B_b is bad. Every lower integer cap merges these two witnesses. This is a sharp predicate quotient, not an assertion that both witnesses must occur in globally consistent rows.

Partial minimum A_b has value 0 for no multiple yet (conceptually infinity), otherwise a positive minimum. The update by a speed z is A_b←min(A_b,z/b) if b divides z, treating 0 as infinity. Capping positive A_b at B_b commutes with this transition. The resulting finite semilattice is exact at every depth. Keep absence separately, since eventual divisor coverage is necessary. In a fixed exact bad-edge pattern F, coordinates with a good neighbor remain fixed exact minima; cap only deferred all-bad coordinates.

Exact arithmetic replay: 38,994,712 comparisons across 6,339 neighboring pairs for N=3..50, multipliers 1..2N, every comparison preserved. The proof covers all heights and all N.

## 2. No sharing among finite good minima, all N

If b<d<N and w_b=w_d, the common speed implies m_b≥d/g where g=gcd(b,d)≤d−b. But

    (d/g)(N−b) ≥ d(N−b)/(d−b) > N−1.

Thus a known good-neighbor minimum m_b≤C_b≤(N−1)/(N−b) cannot equal the minimum for a larger denominator d. In particular the forced speed set W for all vertices having a good neighbor has size EXACTLY N−1−|U|, where U is the set of vertices all of whose incident edges are bad. If the row has N−1 speeds, the free count r is exactly |U|, not an uncertain collision-dependent statistic. A high-denominator speed can supply lower divisibility but cannot merge two good minima.

This converts the first volume-budget frontier into a pure graph problem: k bad edges must contain every edge incident to U, so k≥min_{|U|=r}|{e:e meets U}|. At N14 the minimum incident-edge counts for r=0..13 are

    0,1,2,4,6,8,12,15,19,23,26,28,29,29.

The r=12 graph lower bound is vacuous for a valid all-bad set, since the one remaining vertex would also have no good neighbor. Thus **12 defects is the first possible six-free-slot route, and 15 defects the first possible seven-free-slot route**, exactly the point where the simple periodic-measure bound loses force. These thresholds are attained as actual inventory shapes, not merely abstract F patterns:
- r6, k12: V={7,8,9,10,11,12,13,120,121,122,123,124,125}, m=(7,4,3,2,2,2,1,1,1,1,1,1,1), U={1..6}.
- r7, k15: V={7,8,9,10,11,13,120,121,122,123,124,125,126}, m=(7,4,3,2,2,20,1,1,1,1,1,10,1), U={1..6,12}.

Neither row is asserted to cover the time circle. This only sharpens the combinatorial boundary of the proof method.

Full denominator inventory census, enumerating all 8192 U choices, then finite caps outside U, and requiring every known coordinate have a good edge and correct known minimum: 4646 admissible U patterns, 222144 finite partial inventories across k=0..29. Counts by free slots near the frontier:
|k bad edges| r0 |r1|r2|r3|r4|r5|r6|r7|
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|10|20|204|563|810|406|81|0|0|
|11|27|188|762|1099|797|164|0|0|
|12|26|224|818|1593|1243|379|27|0|
|13|30|237|905|1940|1984|770|62|0|
|14|24|278|971|2308|2761|1392|195|0|
|15|20|252|1141|2456|3710|2344|474|8|
These inventories pass known-known checks only, not a claim of coverage or even successful completion.

## 3. The exact zipper state forgets selected speed identities

Fix F and the finite known minima m. Let G be the literal open uncovered intervals on [0,1/2], A the saturated current minimum register, and r remaining slots. In this fixed inventory:

    state = (A, G, r).

This is sufficient for future coverage and exact bad-edge feasibility. In particular there is **no need to memoize the list of already inserted speeds** while G is nonempty. Every candidate z selected from a positive menu covers at least |I|/r>0 in an actual gap I. An already inserted speed covers zero of any current gap, so a selected candidate is automatically distinct. Its geometry update is exact subtraction G←G\D_z and minimum update is the commuting finite semilattice above. The next-state eligibility uses only fixed m, exact bad comparisons via A, and G. Same (A,G,r) thus has the same next choices and descendant predicate; retain one actual representative W to reconstruct a witness. At G empty with r=0 require every divisor present and exact bad set. If G empty with r>0 and all currently evaluable bad edges pass, one may fill missing minima with a sufficiently large common multiple of 1..N−1, then add further distinct very large multiples: all existing minima stay fixed and each new previously absent minimum saturates, so all incident edges are bad. This yields an actual completion, not a reason to discard a partial cover. In current finite shells no such partial cover arose.

Reflection reduces geometry to half a circle. Since integer speeds are symmetric under t↔1−t, the gap hitting requirements for reflected gaps are identical. If the half-gap ends at 1/2, every current speed is odd (otherwise it covers a neighborhood of 1/2); join it with its reflected half to obtain actual full gap for the mass bound. Otherwise each half-circle gap is one representative of a reflected pair. This avoids spending the menu budget on duplicate reflected gaps.

One-slot exact gate: a speed z covers the entire remaining gap (l,h) precisely if some integer center index lies in [zh−1/N,zl+1/N], i.e.

    ceil(z h−1/N) ≤ floor(z l+1/N).

This tests every residual component without sorting or subtracting additional arcs. The condition is exact for a connected gap because danger arcs of one speed are mutually separated; equality of endpoints suffices for cover, not for strict escape.

## 4. Competing menus as a finite transversal problem

As in [S186](https://github.com/eliottcassidy2000/each-problem/commit/54510d6ab98229d8f5462b12313ce3780f4f7244), every gap I has a finite menu C_I of speeds covering ≥1/r of its length if r<N/2. A real completion must intersect every such menu. Build the exact bitmask of menu memberships for each candidate integer z in every COMPLETELY enumerated menu (skip incomplete ones). Minimum number of masks whose union covers all used menus is obtained by OR-state dynamic programming over their finite bitsets. If the number exceeds r, reject. For a candidate z from a selected smallest menu, if complement of its mask needs more than r−1 other masks, reject z. This is a necessary joint constraint rather than a product of independent success counts. Ignoring incomplete menus and allowing all other masks only relaxes feasibility; therefore every rejection is sound.

Exact ten-defect control:
- Previous S184 815720 nodes; S186 282229 with competing-gap choice and named W memo.
- Reflection with named W and direct one-slot gate: 263650.
- Reflection + unsaturated minimum/gap state: 263613.
- Reflection + sharp saturated register + complete-menu transversal: **156000** nodes; 61 mergers between distinct named W states, 77500 transversal vetoes, 9266 memo hits, zero hits or unresolved. Largest generated speed173, max menu entrance572 (the latter includes inspected shorter gaps, not a chosen speed bound).

A literal noninjective state in k10, fixed F mask8659579: W={1,3,5,6,7,8,10,11,12,18,24,78}, W' replaces24 by20. Both have identical normalized half-gap lists and the same saturated A=(1,2,1,2,1,1,1,1,2,1,1,1,6), r=1, so future predicate coincides despite different physical speed names. This is precisely the sort of proved compression missing from the archive's near-identity statistical zipper.

## 5. Standalone cap/frontier replay (JS)

```javascript
const gcd=(a,b)=>b?gcd(b,a%b):a;
let checks=0;
for(let N=3;N<=50;N++){let E=[],C=Array(N).fill(0);for(let b=1;b<N;b++)for(let d=b+1;d<N;d++)if(b+d>=N&&gcd(b,d)==1){E.push([b,d]);C[b]=Math.max(C[b],Math.floor(d/(N-b)));C[d]=Math.max(C[d],Math.floor(b/(N-d)));}for(let [b,d]of E)for(let x=1;x<=2*N;x++)for(let y=1;y<=2*N;y++){let z=Math.min(x,C[b]+1),w=Math.min(y,C[d]+1);if((d*y+b*x<N*x*y)!==(d*w+b*z<N*z*w))throw Error('saturation');checks++;}}
console.log(checks);
let N=14,E=[],C=Array(N).fill(0);for(let b=1;b<N;b++)for(let d=b+1;d<N;d++)if(b+d>=N&&gcd(b,d)==1){E.push([b,d]);C[b]=Math.max(C[b],Math.floor(d/(N-b)));C[d]=Math.max(C[d],Math.floor(b/(N-d)));}
let min=Array(14).fill(Infinity);for(let U=0;U<8192;U++){let r=U.toString(2).replace(/0/g,'').length,k=E.filter(([b,d])=>U&(1<<(b-1))||U&(1<<(d-1))).length;min[r]=Math.min(min[r],k);}console.log(min);
const inc=Array.from({length:N},()=>[]);E.forEach(([b,d],j)=>{inc[b].push([d,j]);inc[d].push([b,j]);});
const pop=x=>{let n=0;while(x){x&=x-1;n++}return n;},bad=(m,b,d)=>d*m[d]+b*m[b]<N*m[b]*m[d];
let tally=Array.from({length:30},()=>Array(14).fill(0)),total=0,patterns=0;
for(let U=0;U<8192;U++){let unknown=b=>!!(U&(1<<(b-1))),force=0;for(let j=0;j<E.length;j++){let[b,d]=E[j];if(unknown(b)||unknown(d))force|=1<<j;}let cap=Array(N).fill(0),ok=true;for(let b=1;b<N;b++)if(!unknown(b)){let C=0;for(let[d,j]of inc[b])if(!unknown(d))C=Math.max(C,Math.floor(d/(N-b)));if(!C){ok=false;break;}cap[b]=C;}if(!ok)continue;patterns++;let m=Array(N).fill(0);function rec(b,F){if(b===N){for(let d=1;d<N;d++)if(!unknown(d)&&!inc[d].some(([e,j])=>!(F&(1<<j))))return;let W=[...new Set(m.slice(1).map((x,i)=>x*(i+1)).filter(Boolean))].sort((a,b)=>a-b);for(let i=1;i<N;i++)if(m[i]&&W.find(z=>z%i===0)!==i*m[i])return;let r=N-1-W.length;if(r!==pop(U))throw Error('collision');tally[pop(F)][r]++;total++;return;}if(!cap[b])return rec(b+1,F);for(let x=1;x<=cap[b];x++){m[b]=x;let mask=F;for(let[d,j]of inc[b])if(d<b&&m[d]&&bad(m,b,d))mask|=1<<j;rec(b+1,mask);}m[b]=0;}rec(1,force);}console.log({patterns,total,tally});
```

## 6. Recombination

Fresh archive roots: [S38 equivariant cut section](https://github.com/eliottcassidy2000/math/commit/ac9b883a348a7b531febf4816b0dee54a66070e6) gave an exact quotient that knows which division is legal; [S45 divisor height budget](https://github.com/eliottcassidy2000/math/commit/aef5e13a85dbc08c37b144baef651b64ca239ff3) distinguished shared multiplicative demands from named sites; here good minima provably cannot share. [S40 minimal Markov refinement](https://github.com/eliottcassidy2000/math/commit/486752bee3f21d545f90c9244ae590fd58f577c3) distinguishes a visible quotient from a transition-complete state, which is now proved directly for the saturated minimum/half-gap zipper.

Peer [Klein S57 Möbius read](https://github.com/eliottcassidy2000/each-problem/commit/28000fd2008ae208ff4c1ce6058746d6344c69fe) keeps a shared gcd state under composed transport; our update is instead a finite saturated min semilattice, but the correct coordinate likewise makes composition exact. Peer [S234 scalar-blind asymmetric tournament](https://github.com/eliottcassidy2000/each-problem/commit/efb32c0b03f725e9901e6f7a0ed8f806248c1d03) warns that object asymmetry does not imply response injectivity; our noninjective literal witness shows the converse proof-use case, where the response is sufficient for this one specified predicate.

Twelve-defect completion underway; the latest fully proved cover fence remains 82 from S186 pending that exact replay. No general LRC proof.
