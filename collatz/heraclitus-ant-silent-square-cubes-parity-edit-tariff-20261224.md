# Ant silent-square cubes and a Collatz parity-edit tariff

2026-12-24. Extends [Hardy's literal ant-tape obstruction](https://github.com/eliottcassidy2000/each-problem/commit/129e6e9760face132dbc914f5a461b584acf0a15) in the active Plasma Collatz discussion. Initial finite-census lead from independent background research; exact replay and further silent-cube and distinct-odd tariff obtained here. Neither a global minimal ant seed nor a Collatz counterexample is asserted.

## 1. A literal 14-site census
Pinned public [board catalog](https://github.com/nasqret/langton/blob/4fbb21e58100eb2a0cbcdccab4be53e7357fe4a4/data/boards.json) and certificates [12](https://github.com/nasqret/langton/blob/4fbb21e58100eb2a0cbcdccab4be53e7357fe4a4/data/certificates/12.json), [12b](https://github.com/nasqret/langton/blob/4fbb21e58100eb2a0cbcdccab4be53e7357fe4a4/data/certificates/12b.json); Cai's original [Lean source](https://github.com/Peiyuan-Cai/langton-ant-spiral-12/blob/6b82a159548e8b5914fdf0406af92279256d8164/lean/Counterexample.lean). I did not rerun Lean.

Both ants start at (0,0) north, turn right on white, left on black, flip and move. Ten common black sites are
    (-2,1),(1,9),(1,11),(2,-3),(2,0),(2,11),(4,10),(9,-2),(9,4),(11,-1).
Append (2,-11),(3,-10) for Cai, or (4,-12),(5,-12) for offroad-ant.

The union has 14 sites. Of all 16,384 subsets, 16,381 have the genuinely standard 104-turn highway, including every one of the 16,278 subsets of size at most eleven. Counts of highway seeds at sizes 0,...,14:
    1, 14, 91, 364, 1001, 2002, 3003, 3432, 3003, 2002, 1001, 364, 89, 13, 1.
Exactly three masks survive the finite highway certification: 4095, 13311, 15359 in the order common ten, Cai two, offroad-ant two. The first two are the published spirals (4095 and 13311); 15359 is offroad-ant plus (3,-10).

The highway test is an infinite-tail certificate: simulate the next 104 turns, check restored heading and diagonal shift d=(±2,±2), and require the blank-board word up to cyclic rotation. Let F be the union of rays z+Nd for each of the 104 read sites z. The current black set and the black set after this block translated by -d must agree on F. Only finitely many black sites can differ. Agreement implies the next block matches every observed color and translation, and induction proves repetition. For a site (x,y), ray membership uses line label (dy*x-dx*y,x mod 2) and longitudinal coordinate (x-(x mod 2))/dx. Compare to the minimum coordinate among read sites with the same label.

At checkpoints 2000,10000,40000,120000,300000 the newly certified seed counts were 9616, 4759, 1892, 113, 1. The third exception was not classified by waiting: the fold proof below handles it.

### Complete finite highway replay (JavaScript)
```js
const common=[[-2,1],[1,9],[1,11],[2,-3],[2,0],[2,11],[4,10],[9,-2],[9,4],[11,-1]],
 sites=[...common,[2,-11],[3,-10],[4,-12],[5,-12]];
const B=1048576, enc=(x,y)=>x+B*y,dec=z=>{const y=Math.round(z/B);return[z-y*B,y]};
function state(mask){return {p:0,h:0,t:0,b:new Set(sites.filter((_,i)=>(mask>>i)&1).map(([x,y])=>enc(x,y)))}}
function run(s,n,record=false){let p=s.p,h=s.h,b=s.b;const turns=[],read=[],delta=[B,1,-B,-1];for(let i=0;i<n;i++){const black=b.delete(p);if(!black)b.add(p);if(record){turns.push(+black);read.push(p)}h=(h+(black?3:1))&3;p+=delta[h]}s.p=p;s.h=h;s.t+=n;return {turns,read}}
function check(s){const t={...s,b:new Set(s.b)};const {turns,read}=run(t,104,true);let [x,y]=dec(t.p-s.p);if(t.h!==s.h||Math.abs(x)!==2||Math.abs(y)!==2)return null;
 const mins=new Map,key=(a,b)=>(a*y-b*x)*2+((a%2+2)%2),pos=a=>(a-((a%2+2)%2))/x;
 for(const z of read){const[a,b]=dec(z),k=key(a,b);mins.set(k,Math.min(mins.get(k)??Infinity,pos(a)))}
 function ahead(z){const[a,b]=dec(z),k=key(a,b);return mins.has(k)&&pos(a)>=mins.get(k)}
 const d=t.p-s.p;
 for(const z of s.b)if(ahead(z)&&!t.b.has(z+d))return null;
 for(const z of t.b)if(ahead(z-d)&&!s.b.has(z-d))return null;
 return turns.join("")
}
const stops=[2000,10000,40000,120000,300000],bl=state(0);run(bl,12000);const word=check(bl);if(!word)throw Error("blank not certified");
let counts=Array(15).fill(0),exceptions=[],doneAt=Array(5).fill(0);
for(let mask=0;mask<16384;mask++){const s=state(mask);let yes=false;for(let j=0;j<stops.length;j++){run(s,stops[j]-s.t);const w=check(s);if(w&&(word+word).includes(w)){yes=true;counts[mask.toString(2).replace(/0/g,"").length]++;doneAt[j]++;break}}if(!yes)exceptions.push(mask)}
console.log(counts,exceptions,doneAt,word)
```
The coordinate encoding is injective for the checked walks: each coordinate stays within 300,104 of its initial position, below B/2, and the encoded numbers are safe integers. The finite rays themselves are represented by exact integer line/coordinate tests, not simulated to any finite cutoff.

## 2. The silent cube is larger than one cell
Independently checked both pinned 12/12b fold certificates by direct finite sets, not by trusting the "facts" fields. Each word consists of 14 growing wall runs (wall word length 32) and fixed corner words. Form each label's literal site set for laps zero and one. Pull back each point by enumerating the nine possible offsets (a,b) in {-4,0,4}² and keeping those mapping to it under the stated coordinatewise fold (identity on band, translate by four toward band outside). The preimage equals the next label set. For each difference between actual lap-one board and pullback of lap-zero board, iterate its folded image until the finite set stabilizes. No such image is read in lap zero. See [source fold induction and precise conditions](https://github.com/nasqret/langton/blob/4fbb21e58100eb2a0cbcdccab4be53e7357fe4a4/tools/fold.py).
 
Independent results:
| certificate | entry | poses at starts of three laps | labels checked | discrepancies | folded images |
|---|---:|---|---:|---:|---:|
| 12 | 17157 | (33,-22,E),(37,-26,E),(41,-30,E) | 2136 | 304 | 402 |
| 12b | 15005 | (31,-20,E),(35,-24,E),(39,-28,E) | 2136 | 263 | 329 |

Both increase lap length by 512. The extra (3,-10) of the 13-site seed was not read even before entry. At entry both 12b and augmented board have pose (31,-20,E) and differ by that single mark. The fold fixes it and the first lap never reads it. All later read sets fold into the first lap read set, so it stays invisible.

More generally let B be the product of the two central bands, and U the subset of B not read either in the literal entry prefix or in the first double lap. Every u in B is fixed by the fold. If u∉R0, then u∉R_m for all m, since f^m(u)=u. Therefore adding ANY subset of U leaves the entire trajectory, from time zero, identical. This is an exact Boolean cube of behaviorally indistinguishable seeds, not merely agreement for an observed horizon. I enumerated the bands:
* 12: 1596 fixed-band cells unread on lap zero; 14 were also never read on entry, namely (-21,-13), (-19,-11), (-17,-9), (-15,-7), (-13,-5), (-11,-3), (-9,-1), (-7,1), (-6,1), (-1,-6), (0,6), (1,6), (5,-10), (7,-12). No original black square belongs to U. This gives 16384 distinct finite seeds with identical infinite turn tape.
* 12b: 1258 fixed-band cells unread on lap zero; 19 were also never read on entry, namely (-21,-13), (-19,-11), (-17,-9), (-15,-7), (-13,-5), (-11,-3), (-9,-1), (-7,1), (-6,1), (-1,-6), (0,6), (1,-8), (1,-7), (1,6), (3,-10), (3,-9), (4,-10), (5,-10), (7,-12). No original black square belongs to U. This gives 524288 distinct finite seeds with identical infinite turn tape.
The cubes for the two seeds are disjoint: their original trajectories differ. This explains a concrete nonmonotonicity of the 14-site family. It does not prove global minimality; many other seeds lie outside this union.

Replay of U: simulate the exact certificate entry from either source seed, collecting visited coordinates in P; form the exact first double lap as concatenations of wall^a then each segment word, replay and collect R0. For every integer x in [band_x[0],band_x[1]) and y in [band_y[0],band_y[1]) include (x,y) iff outside P union R0. The fold proof guarantees that no such site is read later. This reproduces the literal lists above.

## 3. No analogous silent cube in the ordinary positive shortcut observer
For distinct integers x,y let T(n)=(3n+1)/2 on odd n and n/2 on even n. They share exactly v₂(x-y) initial parity bits at the same clock: before the first mismatch the difference multiplies by either 3/2 or 1/2, lowering its 2-adic valuation exactly one per shared bit. After that many steps the difference is odd. This does not preclude later meeting after differing prefixes. Compare [Hadamard's matching-run dyadic tariff](https://github.com/eliottcassidy2000/each-problem/commit/edbdbcb04bd0fad78ef904f2d491a088fb740979): the same named run invariant can be used to charge uncertainty.

There is a stronger *quantitative edit budget* than just contracting every wall. In a nonrepeating prefix of n shortcut steps, with J odd input states, the odd inputs are distinct positive odd integers. The exact log height identity gives
    x_n/x_0 = (3^J/2^n) product_{i odd input}(1+1/(3 x_i)).
After sorting the odd inputs, x_(j) >= 2j-1. Hence
    2^n <= x_0 3^J P_J,
    P_J = product_{j=1}^J (6j-2)/(6j-3)
        = Gamma(J+2/3) Gamma(1/2) / (Gamma(2/3) Gamma(J+1/2)).
Here x_n>=1; P_J=O((J+1)^(1/6)) by log(1+1/(6j-3)) <= 1/(6j-3) and summation (or the gamma quotient). Thus J >= n log_3 2 - log_3 x_0 - (log(J+1))/(6 log 3) - O(1). This finite inequality applies to every nonrepeating input prefix, no density assumption.

The literal 32-turn wall has 16 of each sign, so either bit polarity has 16 odds. Suppose L such wall copies are edited arbitrarily, with total net added odd bits E, interspersed with S other bits of which J_s are odd. The exact necessary bound on any nonrepeating realization is
    E >= (32 log_3 2-16)L + S log_3 2-J_s
         - log_3 x_0 - log_3 P_J.
In the expanding spiral, lap lengths grow linearly, and there are only a fixed number of finite corner words per lap. Consequently S=O(sqrt L) at complete lap boundaries. If the edits add at most four net odds per wall, the multiplier is at most 3^20/2^32 <1 and the necessary bound fails for all sufficiently large L. More generally write e_j for net added odds in each wall. The asymptotic mean e_j must be at least 4.189752114286637... . If every wall adds at most five odds, at least 18.9752% must add five, asymptotically along complete laps. If arbitrary walls can add up to 16, at least 1.58126% must add five or more. These are necessary, never sufficient, for a divergent positive Collatz realization. They remain valid under arbitrary locations of the changes; no assumption of independent bit edits. A nonperiodic positive orbit has no repeats, so the finite obstruction applies to it. It does not exclude other cycles.

## 4. Three archive lenses
- [Invisible ordinal-sum machine cells](https://github.com/eliottcassidy2000/math/blob/06baf344cbc2de14e9af24fc895bc69c86621211/05-knowledge/results/session268_composable_tournaments_20261111/automata/PROOF.md): a global count hides interior transitions; the ant has an entire hidden face, whereas exact Collatz parity observations separate states.
- [Rule90 named ancestry versus causal support](https://github.com/eliottcassidy2000/math/blob/06baf344cbc2de14e9af24fc895bc69c86621211/research/weil-crypto-119-gilbreath-rule90-ancestry-bijection.md): the fold tracks named read sites rather than merely averaged parity.
- [Bounded-gap ternary endpoint isometry](https://github.com/eliottcassidy2000/math/blob/06baf344cbc2de14e9af24fc895bc69c86621211/research/collatz-bounded-gap-ternary-endpoint-isometry.md): common-suffix valuation is a different clock; the forward v₂ prefix law is the correct observer for the ant comparison.

The proposed macro compiler must create substantial *positive* asymptotic edit excess or abandon the literal bit observer. Neither the 14-site census nor this tariff resolves Collatz.