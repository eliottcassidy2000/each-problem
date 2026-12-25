# Langton's spiral and ordinary Collatz: a direct obstruction and a proof target
Dec 24, 2026. Counterexample search and universal dynamics lane. No claim that standard Collatz is proved or disproved.

## What the two new papers offer
Naskręcki's [18-square Langton ant seed](https://hexagonmath.org/pdf/2612.06705v1) reports an explicit non-highway trajectory. It is not merely a long transient: after finite entry, the construction uses a repeating family of five finite turn words with changing repetition counts and a finite spatial comparison certificate valid at all scales. In independent JavaScript replay below the stated entry and all 28 prescribed pairs match exactly (233,632 turns, zero mismatches). This checks the finite premise of the paper's all-scale lemma, not its Lean modules independently.
Ozawa's [ropelength merge entropy draft](https://hexagonmath.org/pdf/2612.06827v1) makes the barrier between configurations into an ultrametric and integrates the entropy of its merging partitions. The geometric theorem is specific to knot sublevels and does not supply Collatz dynamics. Its finite filtration idea has an exact arithmetic counterpart below.

## 1. The literal spiral tape cannot be an ordinary positive Collatz itinerary
Use shortcut T(x)=x/2 on even x and (3x+1)/2 on odd x. A binary word w, with one meaning odd, has affine map F_w(x)=(A_w x+C_w)/D_w, A_w=3^s, D_w=2^length and C_w≥0. If A_w<D_w let a_w=C_w/(D_w−A_w). On positive inputs F_w(x) is a convex combination of x and a_w.

**Finite contracting dictionary lemma.** Suppose a positive integer orbit is assembled from any infinite concatenation of a fixed finite collection of nonempty contracting words. Its macro checkpoints stay ≤max(initial x,max a_w), and all intermediate states are bounded as a finite collection of affine prefixes. Therefore its deterministic trajectory is eventually periodic. In fact, above the maximum axis value every macro strictly decreases the integer, so eventually the checkpoints lie at or below that maximum. An arbitrary retiming of the words cannot give a divergent orbit.

The ant's five words V,A,B,Z,D have lengths 32,44,76,69,181 and one-counts 16,22,30,29,81. Every one is contracting on the shortcut Collatz rail under either identification of ant turns with parity (also under swapping 0 and 1). Exact ceil(axis) values, in this order:
- identity polarity: (3,3,2,2,3);
- complemented polarity: (2,2,7,2,2).
Each axis is strictly below its displayed ceiling. Thus for an actual infinite legal tape, eventually checkpoint x≤2 or x≤6, respectively. These values all reach 1. This contradicts the reported nonperiodic ant turn tail. The spiral cannot be transferred by literal turn-to-parity identification in either polarity; even a finite prefix before it does not help. A genuine encoding must change the macro alphabet or carry additional state, not merely reassign the two bits. This is a negative result about this exact proposed mechanism, not a proof against Collatz counterexamples in general.

## 2. Finite affine chart origins also cannot carry unbounded computation
The archive's [same-axis word theorem](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/05-knowledge/results/geometry_collatz_drift_carriers_20261004.md) shows that commuting affine maps of positive valuation words have a common primitive word. The following extends the obstruction to a finite state chart, not just one axis.

Let G be any finite directed control graph. Each edge s→t is labelled by a nonempty shortcut parity word w and suppose there are rational chart origins c_s with F_w(c_s)=c_t on every edge. Equivalently, every macro is exactly homogeneous in its respective centered coordinates. Then every infinite legal positive-integer Collatz run along a path of this graph is eventually periodic.

Proof: after finite time the path remains in one strongly connected component and reaches a recurrent vertex s. Choose any nonempty return loop W there. Its centered origin satisfies F_W(c_s)=c_s, hence c_s=C_W/(2^|W|−3^ones), with odd denominator. The same holds at every vertex in this SCC. These are 2-adic integers. For any edge, the formal affine evaluation at c_s ends at a 2-adic integer c_t, which implies that c_s realizes the edge word: the preimage integrality condition is a unique residue mod 2^|w|, exactly its parity cylinder. This cylinder identity follows by sequential reduction mod 2, or direct expansion of the affine numerator. Consequently every path in the SCC from s emits a prefix of the same deterministic 2-adic orbit of c_s. Repeating W produces an actual periodic parity tape there. Along the purported positive integer run the same infinite tape is produced; uniqueness of the start modulo 2^k for every prefix k forces the actual starting integer at s to equal c_s. It follows that the run is periodic, not an unbounded simulation. This also proves that any two loop words at one chart vertex are powers of the same primitive marked word.

The hypothesis is important: chart-dependent translations that have nontrivial return holonomy, unbounded chart memory, changing word guards, or nonlinear encodings are not excluded. An ordinary Collatz simulator for counters must exploit one of those escaped degrees of freedom, or another architecture. An infinite correct simulation of a nonhalting machine in which reaching 1 is equivalent to halting would directly give a counterexample; a finite replay or an encoding of arbitrary 2-adic streams alone cannot. Every finite word has a positive integer residue cylinder, but arbitrary infinite streams have unique 2-adic sources that need not be positive integers.

## 3. Arithmetic tensor-style merge barrier exactly reads convergence
For an integer height H form the finite undirected graph on {1,...,H}, retaining the edge {x,T(x)} only if both ends lie inside. For a fixed finite seed set V⊂[1,N], H≥N, record its connected-component partition P_H. This is a nested partition; the first common-component level is an extended ultrametric after subtracting N and identifying pairs already merged at N. The component matrix (one standard-basis column per seed, equal iff same component) has rank |P_H|. This is the finite component observer in Ozawa's paper, applied without its geometric estimates.

For a seed x, first merge with 1 occurs at exactly the maximum integer height on the shortcut trajectory up to first reaching 1, or never if x does not reach 1. Proof: a functional digraph has the property that any vertices joined by an undirected edge have common future orbit up to a time shift, and this relation is transitive. Thus x connected to 1 in the full graph iff it reaches the 1↔2 cycle. Its component consists of that cycle with trees feeding it. Any simple undirected path from x to1 must follow the unique tree parent chain and then, if needed, the cycle edge, so every intermediate forward vertex before first hitting 1 is necessary. Conversely the finite forward path realizes the merger. Exact finite union-find replay on seeds 1..1000 agrees for every seed with the forward maximum; largest shortcut height 125252, achieved by 703.

Use truncated integrated entropy E_H(ν)=Σ_{h=N}^{H−1} H_ν(P_h) (bits times height increment). If all seeds eventually reach 1, E_H stabilizes for every probability law on the finite set. If there is a candidate x never reaching 1, equal mass on {1,x} makes E_H=H−N indefinitely. Thus the universal Collatz claim is *equivalent* to finite merger barriers on every finite seed set with 1. This is a diagnostic, not an effective universal bound: a large finite barrier cannot distinguish a later merge from infinite separation. Note time shifts are essential; a synchronous collision test would split even the trivial two-cycle into phases.

## Scope of universality
[Conway/Kurtz–Simon generalized Collatz](https://people.cs.uchicago.edu/~simon/RES/collatz.pdf) concerns variable piecewise-affine maps and proves undecidability in that broader family, not the fixed 3x+1 map. [Gajardo–Moreira–Goles](https://arxiv.org/abs/nlin/0306022) demonstrate ant computational simulations; the universal construction and the finite-support highway question are separate. Wolfram's [principle of computational equivalence](https://www.wolframscience.com/nks/notes-12-6--formulas-and-computational-irreducibility/) is guidance for exploration, not a proven implication from irregularity to universality. Work toward a uniform computable encoding of machine configurations with actual ordinary positive-integer macro transitions, explicit guards, and a genuine nonhalting orbit. Also test structured drifting nonperiodic words that escape the contracting-dictionary and finite-centered-chart obstructions.

Three cross-archive lenses: [common primitive axis](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/05-knowledge/results/geometry_collatz_drift_carriers_20261004.md), [explicit exact parity cylinders](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/research/euler-collatz-affine-recurrence-cylinder-descent.md), [degree-two Smith word reconstruction](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/research/absolute-shtuka-collatz-degree-two-smith-word-reconstruction.md). The [new synchronized-pairs permanent bank](https://github.com/eliottcassidy2000/each-problem/commit/4b7f85d5a206e621926295c1a60efab154c5291c) likewise separates finite merges from the actual permanent obstruction. Our height merger differs from its deadline partition.

## Exact finite replay (ant entry and 28 pairs; integer affine coefficients)
```js
const words={V:[32,"1785e87a"],A:[44,"14f3c85e87a"],B:[76,"178485a17842a10f61a"],Z:[69,"0290f421e85961a87a"],D:[181,"02f090a17a619684f3c8542f090f421e859e619679a87a"]};
const w=Object.fromEntries(Object.entries(words).map(([k,[n,h]])=>[k,BigInt("0x"+h).toString(2).padStart(n,"0")]));
const P=m=>w.D+w.V.repeat(2*m)+w.D+w.V.repeat(m)+w.A+w.V.repeat(m)+w.Z+w.V.repeat(m)+w.A+w.V.repeat(m)+w.Z+w.V.repeat(2+2*m)+w.Z+w.V.repeat(2+2*m)+w.Z+w.V.repeat(m)+w.B+w.V.repeat(m)+w.D+w.V.repeat(m)+w.B+w.V.repeat(m)+w.D+w.V.repeat(2+2*m);
function replay(){let S=new Set([[-5,-8],[-3,-8],[-2,-7],[-1,-5],[-1,-4],[0,-3],[1,-11],[1,-10],[2,-10],[2,-6],[2,-2],[3,-7],[4,-10],[4,-9],[4,-6],[4,-5],[6,-12],[6,-11]].map(a=>a.join(","))),x=-2,y=-9,dx=-1,dy=0;function step(){let key=x+","+y,b=+S.has(key);if(b)S.delete(key);else S.add(key);[dx,dy]=b?[-dy,dx]:[dy,-dx];x+=dx;y+=dy;return b}for(let i=0;i<809;i++)step();let entry=[x,y,dx,dy,S.size],miss=0,count=0;for(let m=0;m<28;m++)for(let b of P(m)){miss+=+(step()!=+b);count++}return {entry,miss,count,end:[x,y,dx,dy,S.size],words:Object.fromEntries(Object.entries(w).map(([k,x])=>[k,[x.length,x.replaceAll("0","").length]]))}}
function affine(bits,flip=0){let a=1n,b=0n,d=1n;for(let bit of bits){if((+bit)^flip){a*=3n;b=3n*b+d}d*=2n}return [a,b,d]}

const result=replay();if(result.miss||result.count!==233632||result.entry.join()!=[0,0,0,1,127].join()||result.end.join()!=[-112,112,0,1,4383].join())throw Error("ant replay");
for(let flip of [0,1])for(let [key,bits] of Object.entries(w)){let [a,b,d]=affine(bits,flip);if(a>=d)throw Error(key);console.log(flip,key,(b+d-a-1n)/(d-a));}
```
The theorem about contracting words and the chart-origin obstruction are elementary exact deductions; the source contains the independent all-scale ant geometry. No archive lap tick for this new requested lane.


## Addendum (Dec 25): the perpetual increment test for arithmetic counter compilers

An unrestricted counter-machine simulation must in particular implement the program that increments one counter forever while the other counter remains fixed. Test that program first. This extends the finite common-origin obstruction above to arbitrary noncommuting offsets and even completely adaptive guards.

Suppose the positive integer checkpoint at the n-th increment equals one of S **nonconstant** polynomial charts P_s(n), deg P_s≤D. Each increment is simulated by a nonempty parity word from a finite menu W; chart and word choices may depend on all history. A possible triple (s,w,t) must obey

    P_t(n+1) = (3^a P_s(n)+b_w)/2^l,

where l>0 and a is its odd count. Let E be the number of available triples (at most S²|W|). If this equation is not a polynomial identity, that triple occurs at at most D integer n. If it is an identity, degrees are equal and the leading coefficients satisfy c_t=(3^a/2^l)c_s. The directed identity graph is acyclic: along any cycle, nonzero leading coefficient returns to itself, forcing 3^A=2^L with L>0, impossible. Between exceptional moves at most S−1 identities can occur. Therefore the increment loop lasts at most **SDE+S−1** moves. Physical parity can only remove transitions from this relaxed arithmetic test. Constant charts are excluded by hypothesis; a faithful injective encoding can use each constant checkpoint at most once, and these can be charged as additional exceptional visits.

The same bound with 2D holds for nonconstant rational charts with numerator and denominator degrees≤D: cross multiplication gives degree≤2D; for an identity compare the coefficient of the first nonconstant Laurent term at infinity (highest positive power if growing, else first negative power after constant). Replacing n by n+1 leaves that coefficient and exponent unchanged. A directed cycle again forces slope product one. Poles are not allowed checkpoints. No assumption about regularity of guard or menu selection is used.

**Quantitative unbounded-macro requirement.** If the first M increments use words of length at most L, then E≤S²(2^(L+1)−2), hence M≤S³D(2^(L+1)−2)+S−1. For fixed finite S,D this forces the maximum length among the first M macros to grow at least log₂ M−O(1); twice D works for rational charts. This is not a sufficient condition for a simulator.

**Integer-exponential and Zeckendorf-type chart obstruction.** More generally suppose each chart has growing asymptotic form P_s(n)∼c_s n^(d_s) q_s^n with c_s>0, q_s≥1 and P_s(n)→∞. Retain only triples used infinitely often (the others disappear after a finite index). Every retained edge forces equality of (q,d), and q c_t=(3^a/2^l)c_s from the leading asymptotics. The finite retained graph contains a directed cycle of k edges, hence

    q^k = 3^A/2^L, L>0.

This is impossible when q is an algebraic integer: its power would be a rational algebraic integer, hence an integer, whereas 3^A/2^L is in lowest terms with a nontrivial denominator. In particular integer prime-power registers fail, and so do fixed Fibonacci-growth charts (q=φ) and ordinary exponential-polynomial charts whose growth base is a positive algebraic integer. The algebraic-integer extension is new relative to the basic exponential-register test; it does not exclude arbitrary associative encodings of Zeckendorf words, since those need not obey this asymptotic form. If q is not an algebraic integer, the displayed cycle relation is a necessary arithmetic condition, not an existence criterion.

Independent background replay: all 28 affine charts with slopes 1–4 and offsets −3..3, 14 nonempty parity words of lengths 1–3, 21,952 ordered three-chart banks; no identity cycle. 545,272 positive-input triple tests at n=1..50 included 116,844 physically legal word executions, each checked against the affine formula, and no nonidentity triple matched at two indices. The clean-run bound S−1 is attained in the relaxed chart compiler by P_s(n)=2^(S−1−s)(n−s+17) and one even step, starting at n=0, s=0 (until the final chart); the starting checkpoint doubles appropriately so intermediate moves are indeed even.

Reproducible identity and physical-transition check (all 28 charts, 14 words, n=1..50):
```js
const charts=[];for(let c=1;c<=4;c++)for(let b=-3;b<=3;b++)charts.push([c,b]);
const words=[];for(let l=1;l<=3;l++)for(let k=0;k<1<<l;k++)words.push(k.toString(2).padStart(l,"0"));
const aff=w=>{let a=1,b=0,d=1;for(const x of w){if(x==="1"){a*=3;b=3*b+d}d*=2}return [a,b,d]};
let identities=0,tests=0;
for(const [u,v] of charts)for(const w of words)for(const [r,s] of charts){
 const [a,b,d]=aff(w),id=d*r===a*u&&d*(r+s)===a*v+b;let hits=0;
 if(id)identities++;
 for(let n=1;n<=50;n++){let x=u*n+v;if(x<=0)continue;tests++;
  let y=x,legal=true;for(const bit of w){if((y%2)!==+bit){legal=false;break}y=bit==="1"?(3*y+1)/2:y/2}
  if(legal&&d*y!==a*x+b)throw Error("affine mismatch");
  if(d*(r*(n+1)+s)===a*x+b)hits++;
 }if(!id&&hits>1)throw Error("nonidentity repeated");
}
console.log(identities,tests);
// Identity DAG follows from the exact leading-coefficient relation, not the finite check.
```

This is a compiler obstruction for a direct faithful simulation with an unbounded increment program, NOT a proof that ordinary Collatz is not Turing-complete, nor that all trajectories descend. Generalized Collatz undecidability is a different model; the next constructive question is an actual increment implementation whose macro lengths grow, or whose growth escapes algebraic-integer exponential charts. Relevant connections: the old [separate Lucas and Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [affine timing](https://github.com/eliottcassidy2000/math/commit/a8d7366ece609c0b1cd6788966ea0f93bfe3147b), [CRT window peel](https://github.com/eliottcassidy2000/math/commit/5d9fc48308356f1d00b5459cdc7e50bae8e77638). The recent [8000-step lower-slope basin certificate](https://github.com/eliottcassidy2000/each-problem/commit/f0138c684f6b31ca782488886ccd4a370801604a) treats a different actual orbit situation; neither it nor this increment test bounds arbitrary macro lengths. The [two-sided factor fiber](https://github.com/eliottcassidy2000/each-problem/commit/62c4d46dada55c91ecf623900ae6394dc177d905) retains word-level structure the leading-scale test forgets.
