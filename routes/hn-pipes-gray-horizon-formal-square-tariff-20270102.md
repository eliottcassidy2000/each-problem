# Pipes: sharp exponential temporal tariff despite local one-slot changes

AI-assisted source-derived abstract result; personal full EOF read of [Pipes and simultaneous angular interpolation](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/pipes.tex), including simultaneous interpolation, nodes and active edges, tokens and heat, formal square records. This is a theorem about the abstract finite-reading assumptions and a precise formal-square register; not a physical counterexample or verification of the manuscript's entire geometric argument.

## 1. Sharpness of the joint-word horizon

The source uses temporal jumps: one may skip a jump only when the already reached word agrees with the left word of a later jump. It gives at most |W_X|−1 intermediate angles rather than bounding actual discontinuities. Its alphabet dependence cannot in general be replaced by the sum of the individual alphabet sizes, even for binary local readings and single-coordinate changes.

For m marked centers take the reflected binary Gray code
g_i=i XOR floor(i/2), i=0,...,2^m−1.
Choose an ordered interval of angles strictly inside one phase turn, split it into 2^m successive nonempty open intervals, and make the joint reading on interval i equal to g_i. At every boundary the left and right word are forced by synchronization, and they differ in exactly one coordinate. Within intervals every jump is trivial. All joint words are distinct, and the final word differs from the first in only one coordinate. Thus from an interior starting point of the first interval to an interior ending point of the last, every nontrivial transition must be taken, in order: no other boundary has the required left word. Every matching interpolation chain needs at least 2^m−1 intermediate angles, and the displayed boundaries suffice. This attains the abstract joint-alphabet bound.

To retain the source's six-slot convention and adjacent-slot disjointness, use three outside singleton letters E,F,G at each abstract D-type center: word (E,F,E,F,E,F) for bit0, and (G,F,E,F,E,F) for bit1. Every adjacent pair is disjoint including the wrap-around pair; the Gray successor changes one singleton at one slot. Extend outside the chosen phase interval by constant words on each leftover component and rotate slots on increasing angle by one. Global per-center word alphabet has at most twelve values, joint alphabet at most 6·2^m, but the forced chain on the chosen interval is still exponential. This respects the rail-word and rotation constraints and the local same-side disjointness test, not the entire physical palette geometry or unit-edge compatibility between distinct centers. Thus any stronger polynomial horizon for actual crowns needs additional named constraints of that geometry, not merely a bound on letters or simultaneous regularity.

The upper bound and its sharpness are genuinely temporal: the static hypercube graph has distance 1 between the two chosen endpoint words, but the actual time-ordered graph needs 2^m−1 steps. This is a clean analogue of the order-menu and seam predecessor distinction in the rest of the research.

## 2. Interpolation is robust under preassigned samples
The source's transfinite cut selection also proves the following strengthening. Prescribe synchronized left/right samples at any set of phases of cardinality strictly less than the continuum, with no restriction on where they are. There is an extension to all phases satisfying every source cut requirement and hence interpolation simultaneously for every finite list X. To see this, each monotone A-to-B cut is already forced by synchronization, including if it hits a prescribed phase. Each nonmonotone requirement has continuum many distinct candidate phases by the binary nested-interval construction in the source. Well order all requirements as in the source; before any stage fewer than continuum many phases have been assigned, even after adjoining the fixed prescribed set (the union of two strictly smaller cardinalities is still strictly smaller). Choose a new candidate for that requirement, prescribe its two feasible cluster words, and use the same finite-coordinate compactness extension. This works without assuming regularity of the continuum cardinal. Arbitrarily many finitely/countably marked geometry checkpoints are therefore compatible with the abstract existence proof. It does not supply an effective algorithm for a continuum of physical directions.

## 3. Degenerate rhombi: exact formal reachability and token multiplicity
In the source, the four formal corners 0,1,2,3 and edges 01,13,32,20 persist even when two positions coincide. It explicitly disallows extra reachability by coincidence. Here are the precise resulting masks. For nondegenerate directions u != ±v, the four corners are distinct; an arbitrary active-edge bitset has root-component size 1,2,3,4 in respectively 4,4,3,5 of the 16 masks. With u=v, run two actual edges with bits a,b: 01=02=a and 13=23=b. Formal reached counts over (a,b) are 1,1,3,4. With u=−v, 0=3 physically; the two actual edge bits satisfy 01=13=a and 02=23=b. Formal reached counts are 1,3,3,4. In both degeneracies the physical node count can be smaller than the formal one. Counting every formal edge as a distinct token payment could therefore double-charge an actual edge, but collapsing equal vertices before the reachability traversal would silently give forbidden extra steps, particularly at u=−v when the root and opposite corner coincide. The correct operation is first reach on the formal bit graph, then identify repeated physical payment marks. This directly preserves the source token bound (one actual paying node and named pair per physical recipient). No claim that all 16 generic masks occur in the full HN geometry is made.

## Replays
Gray code for m=1..16: each successor differs by one bit, all 2^m words distinct, endpoints differ by one bit. All 24 generic/degenerate formal masks classified by BFS. 
```js
for(let m=1;m<=16;m++){
 let N=1<<m,seen=new Set(),g=i=>i^(i>>1),pop=x=>x.toString(2).replace(/0/g,"").length;
 for(let i=0;i<N;i++){let w=g(i);if(seen.has(w))throw Error("repeat");seen.add(w);if(i&&pop(w^g(i-1))!==1)throw Error("step")}
 if(pop(g(0)^g(N-1))!==1)throw Error("end");
 console.log(m,N-1);
}
let E=[[0,1],[1,3],[3,2],[2,0]];
function reach(bits){let A=new Set([0]);let old=-1;while(old!==A.size){old=A.size;E.forEach(([u,v],i)=>{if(bits[i]){if(A.has(u))A.add(v);if(A.has(v))A.add(u)}})}return A.size}
let h=[0,0,0,0,0];for(let m=0;m<16;m++)h[reach(E.map((_,i)=>m>>i&1))]++;
if(h.join()!=="0,4,4,3,5")throw Error("generic");
let same=[],opp=[];for(let a=0;a<2;a++)for(let b=0;b<2;b++){
 same.push(reach([a,b,b,a]));opp.push(reach([a,a,b,b]));
}
if(same.join()!=="1,1,3,4"||opp.join()!=="1,3,3,4")throw Error("degenerate");
```

Three archive lenses: [named support-degree observer](https://github.com/eliottcassidy2000/each-problem/commit/18cdb16aaf2b2dc9edec61c8e8c5280ad9fb5e63), [physical geodesic chart palindrome law](https://github.com/eliottcassidy2000/each-problem/commit/c9ca9c60f78e59776e73ec0210ab4fc9d3c62d7d), [grounded path covariance](https://github.com/eliottcassidy2000/each-problem/commit/b63ad9b10c81ffb66e5f24294090fa6654ca2468). The peer's exact Sea repair tariff keeps all edge-variable marks before deleting relations, analogous to the formal reachability/physical payment distinction here. This is a source-pass extension, not the full proof of seven colors.
