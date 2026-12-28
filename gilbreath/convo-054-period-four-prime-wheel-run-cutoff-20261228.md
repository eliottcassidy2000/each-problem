# Period-four prime half-gaps: exact modular run cutoff and fully colliding difference observers

Conversation corpus chunk 54, lines 19225–19697, read completely. The passage contrasts ternary equivariant tournament XOR, the one-unit shift of half-gap word (3,2,7,5) to (3,2,7,4), cyclic absolute differences, the rational quadratic three-cycle, and mod-nine carries. This pass extends the specific prime constraint for repeated period-four words, not a theorem about all prime difference arrays.

## 1. Exact cutoff on each modular wheel

Let positive integer word w=(a,b,c,d) of exact period four be repeated r whole times as half-gaps; T=a+b+c+d, prefix set P={0,a,a+b,a+b+c}. Desired prime positions are start+2 times the offsets
```
{jT+u : 0≤j<r, u∈P} ∪ {rT}.
```
For starts larger than the number of positions, every odd prime p≤4r+1 must fail to be covered by these offsets modulo p; p=2 is automatically safe with odd start, and p>4r+1 cannot be covered. This is ordinary prime-tuple admissibility, not actual primality or consecutive-prime realization.

If p|T the condition is independent of r≥1, simply |P mod p|<p. If p does not divide T, normalize by its inverse and write sorted distinct residues S=T^(-1)P mod p. It includes zero. Let G be the largest circular gap between consecutive points of S (singleton has one gap p). Then the exact maximum number of admissible full periods for this p is
```
r_p = G−1 − 1[the unique largest gap starts at 0].
```
Proof: the repeated offsets excluding the final endpoint are S+{0,...,r−1} on the additive circle. In a gap of length g this leaves max(0,g−r) uncovered residues. If r≥G, coverage complete. If r=G−1, only one missed residue per maximal gap survives. The final endpoint r fills one such residue precisely when that maximal gap starts at zero. It kills all remaining residues iff the maximal gap is unique and starts there; if r≤G−2, a gap contains at least two missed residues and cannot be filled by one added endpoint. This is the exact boundary-mark correction; deleting the final endpoint gives incorrect answers in ties and unique extreme cases.

One immediate global fence: if r≥p−1 and p does not divide T, period origins 0,T,...,rT already cover p. Therefore
```
prod_{odd prime p≤r+1} p | T ≤ 4B
```
for all half-gaps≤B. A fixed physical height B cannot carry arbitrarily long admissible periodic runs. For the recorded source core (2,7,5,1), T=15, the wheel 11 has normalized prefixes {0,5,6,9}; largest gap 5 starts uniquely at zero, so r_11=3. Three repetitions are admissible at every prime, four impossible. The fact that this core appeared twice in a real prime window does not certify three repetitions in real primes.

## 2. Exact finite height fence for r=1,...,9

Search for the smallest positive integer maximum half-gap B permitting r whole repetitions of an exact period-four admissible word. The primorial divisibility above restricts sums; only primes≤4r+1 must be checked. Enumeration at each B up to the first hit gives:

| r | minimum B | number of labeled words at that B | one witness |
|---:|---:|---:|---|
| 1 | 3 | 24 | 1,2,3,1 |
| 2 | 3 | 2 | 1,3,2,3 |
| 3 | 5 | 2 | 3,4,3,5 |
| 4 | 6 | 4 | 1,6,2,6 |
| 5 | 9 | 2 | 7,9,5,9 |
| 6 | 27 | 4 | 24,27,27,27 |
| 7 | 28 | 10 | 23,27,27,28 |
| 8 | 38 | 8 | 11,28,38,28 |
| 9 | 38 | 2 | 11,28,38,28 |

This is exact modular feasibility (139,692 finite cardinality checks, with independent largest-gap rule compared at each visited prime). In particular cap seven allows at most four complete repetitions by modular admissibility; at B=9 five periods first become feasible; at r=6 B jumps to 27. A separate exact prime scan through 20,000,000 confirms no triple repetition at cap≤12 starting above 5, while two repetitions occur (58 starting windows at B=12). This is a finite occurrence census, **not** the prime-specific optimum. The exceptional start 3 is outside the modular model. An actual tuple in an admissible fiber would follow from Dickson's prime-tuple conjecture: assign each unwanted intermediate odd position a distinct auxiliary prime larger than the span (avoiding all target offsets), solve those composite guards by CRT with odd start, then the desired linear forms on that progression remain admissible. The conclusion is conditional, not a proof of any unobserved prime run.

## 3. Stronger failure of difference-only observers

For equal lengths, reflection w_i→C−w_i leaves the entire first absolute-difference row exactly equal, open or cyclic; all subsequent rows agree. If C=T/2 and the reflected word has the same multiset, then even every symmetric polynomial observer (sum, product, all power sums) agrees. The following exact period-four pairs have this extra property; one admits all p≤4r+1 and the other fails the specified prime:

| repetitions | admissible word | inadmissible word | first/only failing prime |
|---:|---|---|---:|
| 1 | 3,2,1,2 | 1,2,3,2 | 3 |
| 2 | 3,4,6,5 | 6,5,3,4 | 5 |
| 3 | 9,8,6,7 | 6,7,9,8 | 7 |
| 4 | 12,11,3,4 | 3,4,12,11 | 7 |

In row 1 the admissible word actually occurs on consecutive primes 31,37,41,43,47 (check omitted odd candidates directly), while its reflected twin cannot occur above 3. These are stronger collisions than the transcript's unit modification: the full difference history *and* any unmarked additive/multiplicative moments agree, but the top row's phase-specific prime wheel does not. A separate actual window (47,53,59,61,67) has half-gaps (3,3,1,3), open apex 2; thus admissibility and actual prime adjacency do not force the apex at every shifted window to be ≤1. Gilbreath concerns the leading prime boundary, not this stronger false arbitrary-window formulation.

There is also an unbounded collision family for difference-only observers. For any r≥2 choose Q the product of odd primes≤4r+1 and w=Q(1,2,3,4). All designated offsets are zero mod each such prime, hence admissible. The word w+1 (add 1 to every entry) preserves every difference row after the top exactly, yet its period total is 4 mod3 and r≥2 gives all three residues already at period origins. This obstruction holds for the complete automaton history, not just zero-time coalescence, despite arbitrarily many repeats. This last family does not preserve unmarked moments; the four small reflection witnesses above do.

Terminology: the cyclic absolute-difference operation is a nonlinear integer operator, reducing modulo two to Rule 90 on the appropriate centered parity indexing; it is not identical to Wolfram Rule 30. The source's ternary affine XOR operation on tournament orientations descends without a reference while binary XOR does not. The rational quadratic signed lift and mod-nine carry are separate arithmetic mechanisms. No claim of prime-adjacency equivalence follows.

## Exact replay

```js
const primes=[3,5,7,11,13,17,19,23,29,31,37];
function cutoff(w,p){let t=w.reduce((a,b)=>a+b,0),S=[0,w[0],w[0]+w[1],t-w[3]];
 if(t%p===0)return new Set(S.map(x=>x%p)).size===p?0:Infinity;
 let inv=1;while(inv*t%p!==1)inv++;let z=[...new Set(S.map(x=>x*inv%p))].sort((a,b)=>a-b),g=z.map((x,i)=>(i+1<z.length?z[i+1]:p+z[0])-x),G=Math.max(...g);
 return G-1-Number(g[0]===G&&g.filter(x=>x===G).length===1);
}
function admissible(w,r){let T=w.reduce((x,y)=>x+y,0),S=[0,w[0],w[0]+w[1],T-w[3]];
 for(let p of primes){if(p>4*r+1)break;let seen=new Set([r*T%p]);for(let j=0;j<Math.min(r,p);j++)for(let x of S)seen.add((j*T+x)%p);let ok=seen.size<p;if(ok!==(r<=cutoff(w,p)))throw Error("cutoff");if(!ok)return false}return true}
let out=[],checks=0;
for(let r=1;r<=9;r++){let M=primes.filter(p=>p<=r+1).reduce((a,b)=>a*b,1);let found=null;for(let B=Math.max(2,Math.ceil(M/4));B<=38&&!found;B++){let ws=[];for(let T=M;T<=4*B;T+=M){for(let a=Math.max(1,T-3*B);a<=Math.min(B,T-3);a++)for(let b=Math.max(1,T-a-2*B);b<=Math.min(B,T-a-2);b++)for(let c=Math.max(1,T-a-b-B);c<=Math.min(B,T-a-b-1);c++){let d=T-a-b-c;if(a===c&&b===d)continue;checks++;if(admissible([a,b,c,d],r))ws.push([a,b,c,d])}}if(ws.length)found=[B,ws.length,ws[0]]}out.push(found)}
const cases=[[1,[1,2,3,2],[3,2,1,2]],[2,[3,4,6,5],[6,5,3,4]],[3,[6,7,9,8],[9,8,6,7]],[4,[3,4,12,11],[12,11,3,4]]];
for(let [r,w,v] of cases){if(admissible(w,r)===admissible(v,r)||w.slice().sort().join()!==v.slice().sort().join()||w.some((x,i)=>x+v[i]!==w[0]+v[0]))throw Error("collision")}
console.log({checks,out});
```

Independent prime scan:
```js
const N=2e7,F=new Uint8Array(N+1),P=[];
for(let p=3;p<=N;p+=2)if(!F[p]){P.push(p);if(p*p<=N)for(let j=p*p;j<=N;j+=p+p)F[j]=1}
const g=Uint16Array.from(P.slice(1),(p,i)=>(p-P[i])/2);
let double=0,triple=0;
for(let i=0;i+3<g.length;i++){if(P[i]<=5)continue;let a=g[i],b=g[i+1],c=g[i+2],d=g[i+3];if(Math.max(a,b,c,d)>12||a===c&&b===d)continue;let j=i+4;while(j<g.length&&g[j]===g[i+(j-i)%4])j++;let r=Math.floor((j-i)/4);if(r>=2)double++;if(r>=3)triple++}
console.log(P.length,double,triple); // 1270606,58,0
```

Three archive links: [period-four dyadic receipts](https://github.com/eliottcassidy2000/math/blob/main/research/euler-gilbreath-period-four-dyadic-receipts.md) proves finite cooling and frozen receipts; this note prices the prime occupancy before cooling. [Gilbreath quartet parities](https://github.com/eliottcassidy2000/math/blob/a862c2f74b48330821e5af68c3219edd912d5bab/research/gilbreath-cap83-all-order-collision-parity-and-quartet-census.md) provides a different finite collision bank; here even all symmetric moments cannot replace the named phase. [Named gap union floor and two-ended three-phase seam](https://github.com/eliottcassidy2000/math/blob/4a2c9b7609f21a1c5f2d6bce42aabf5cee233f23/research/gilbreath-two-ended-three-phase-euclidean-seam.md) retains both ends. Peer [prime-quartet Dickson guard](https://github.com/eliottcassidy2000/each-problem/commit/df52986a1919c5fcf0f660e740c2d97a6abfe0af) and [periodic chamber clearance](https://github.com/eliottcassidy2000/each-problem/commit/633ff61d9e25b857279e10ae09989591ef77ea2f) likewise separate a feasible shape from occupancy by the actual arithmetic orbit. Next: seek a bounded-height *prime adjacency* guard stronger than admissibility for r=3,4 at cap seven and extend the marked boundary to the leading prime cone. No Gilbreath proof or counterexample is claimed.
