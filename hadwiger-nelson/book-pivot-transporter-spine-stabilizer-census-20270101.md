# HN §16 Book: exact transported-pivot stabilizer census (90 actual spines)

Full personal read of [Book source, §16](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/book.tex); actual [parts.py](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/verification/parts.py), [score.py](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/verification/score.py), and relevant [scoredata.rs](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/verification/scoredata.rs) rep, pc, bar and rays. The actual supplied [spines file](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/verification/spines), git blob b974c5ea5ea47ef80be6e22fa65eec12823030f8, 2,363 characters, 90 records, was independently parsed. This exactly reproduces the pipe orbit bank; no regeneration of the SAT-certified squares or full Book payload.

## Source dependency ledger
1. Export: signed color coordinates G=S6×C2, reflection swaps left/right, heat side bits, and reverses crown sector order. Elements ordered by positive singleton images with reflection bit last. Pipe index names full tuple including linked opposite half; spine index is separate. Frames are positive and transport a standard type into actual signature. Active pipe record stores opposite side type/frame/back index, spine id and spent-token mask, read from received tokens in opposite half. Quiet tag4 explicit.
2. Spines: one representative oriented half-pair up to coordinates and exchange ends. A view chooses side and common frame; matching one pivot tuple matches its linked half. Squares have four distinct formal corner indices even if geometrically degenerate; root/axis switches and code signs update precisely.
3. Coverage: Queen reduction excludes a complementary-live pair unless opposite crown reached and all relevant edges active. Canonical rep chooses reached root, axis order, root stabilizer element, then minimizes each corner transporter on its right stabilizer coset while carrying both pipes. Equal keys reconstruct actual marked square in shared coordinates; connectivity of reached corners permits rerooting. Preserving only per-corner signatures would lose shared color identities.
4. Pair projection: project every reached corner in both orders and every type stabilizer frame. Trim only by valid pairs; paths removes pairs when a third-angle joint intersection fails for some of 12 codes, choosing equal fractional phase when d,e odd. The proof uses an actual third-angle witness, not full composition of arbitrary code tables. Repeat until selected-square count unchanged.
5. Rays: for active edge X→Y and side r, choose root map g realizing target pivot; derive F=A_r g C_X^{-1} and h=A_(1-r)^{-1} A_r g C_X^{-1}C_Y. Thus opposite map is forced, not an independent choice. Reflected g,h have same sign. Root gap d transforms by signed axis order and adding 6r. Every actual view recovered; bars visits each active formal edge once, trying both side assignments. Sorting/dedup of equal Ray tuples preserves coverage, but loses multiplicities of lifts intentionally.
6. Implementation: low bit/word first, 12×64 Mask words assert <=768 pipe indices, 256-position batch Set, retained-index order and parallel jobs tied to output slots. Votes are OR reductions only after synchronization. This is finite coverage preservation, not independent numeric simulation of arbitrary geometry.

## Exact pivot transporter compression
Let H_t be the type stabilizer. For pivot p and target pivot q of that type, if g0(p)=q then the entire transporter set is g0 K_p, with K_p={k∈H_t:k(p)=p}. The opposite-end transporter is completely determined by the source's formula above. For a fixed side and square this enumerates exactly the same callbacks as the source's full H_t scan. Precomputing these stabilizer/coset lists loses no lift. Two possible side assignments occur iff full spine is exchange-symmetric (some h sends p to spin(p)); any such set is a torsor of the same size. A Ray for the second direction may still have a nontrivial stabilizer, so distinct callback count is not necessarily distinct Ray count. The subgroup fixing a complete Ray is a further intersection of the two transported secondary-pipe stabilizers with the gap-sign stabilizer. In a nondegenerate gap d≠0,6 no negative-sign element can fix the gap (d and −d are distinct mod12), while a positive-sign element still needs to fix both secondary pipes. This gives exact orbit-size division, not a multiplication of independent frame counts.

The group sizes from the actual standard signatures are D16 (D4 on four crown colors and S2 outside), P10 (D5), T72 (S3×S3×C2), S16 (three independent pairs and C2). The source crown normalization rotates the cyclic sequence to its least color, not a sorted unordered palette. Reconstruct all active pipe tuples by normalizing BOTH orientations of each spine to the appropriate standard signature, and closing under its full stabilizer (equivalently all transformations taking source signature to the base). Parse the heat and pay tokens exactly as parts.py (at crowns add pair-valued left/right reads to token set). Add the source quiet-pipe bank. The exact results:

|type|type stabilizer|all pipe indices|active indices|active oriented orbits|K positive + negative indexed histogram|
|---|---:|---:|---:|---:|---|
|D|16|564|556|39|1+0:496; 1+1:56; 2+2:4|
|P|10|666|655|72|1+0:590; 1+1:65|
|T|72|513|504|9|1+0:360; 1+1:144|
|S|16|705|696|47|1+0:640; 1+1:56|

Summing 556+655+504+696 gives **2411** active indices and 2448 total indices (37 quiet). All active orbits except one have at most two pivot stabilizers; in particular the apparent 72-way local T frame collapses to at most two marked choices. There are 167 active *oriented* orbits and 90 spine classes, so precisely 13 spines identify their two oriented classes. Independent explicit end-swap action enumeration gives 4 DD and 9 PP; no other types. Across the 90 spines the exact number of callback views (sum over both side assignments that can match a given oriented pivot) is 1 for 63 spines, 2 for 23, 4 for 3, and 8 for 1. These counts include tied maps, not the number of surviving distinct Rays; the source may sort/dedup later.

The exceptional zero-based spine12 is
DABCD:AC>BD-AB-DACDB:BC>AD
Its order-four stabilizer is generated by the positive swap (EF) of the two absent colors and the reflected swap (AB)(CD), with both negation options; abstractly C2×C2. It is also end-exchange symmetric, hence eight callbacks. The three order-four callback spines are zero-based indices81,83,84 in the supplied file, all P-P. In each of these a single reflected involution fixes the pivot and exchange is possible. No d=0,6 collapse assumption was made in obtaining these cosets. At nondegenerate gap the reflection always separates d from -d, so no Ray orbit shrink due solely to reflecting a direction; the exceptional extra positive swap can still be a genuine hidden color port.

This is a concrete 3/5/6 symmetry dictionary rather than a numerical correspondence: the P crown uses actual D5 (=10), the D crown has an extra S2, and the only larger active ambiguity is exactly that absent-color swap crossed with reflection. The comparatively large T stabilizer S3×S3 does not survive fixing a linked active pivot. It is a bounded compression of the current source's exact coordinate choices, not a proposal to discard them, nor a geometric realization of any algebraic tournament frame. A smaller implementation may store the cosets once and compute h on demand, but no performance claim without actual Ray replay.

## Reproducible independent parser and stabilizer enumeration
Use the actual pinned spines file above as UTF-8 INPUT (do not change line format); OUTPUT is console.log. This counts pipe tuples, stabilizers and end swaps directly, without running the SAT or Rust checker. It asserts spine-orbit uniqueness on reconstruction as parts.py does.
~~~js

const sp=INPUT.trim().split(/\s+/),bases=[[0,1,2,4,8],[1,1,2,4,8,16],[2,7],[3,3,12]],C=[1,2,4,8,16,32],types="DPTS",pop=n=>n.toString(2).replace(/0/g,"").length;
function perms(a){if(!a.length)return [[]];return a.flatMap((x,i)=>perms(a.filter((_,j)=>j!==i)).map(r=>[x,...r]))}
let group=perms(C).flatMap(p=>[1,-1].map(s=>({p,s})));
const mv=(h,x)=>C.reduce((a,c,i)=>a+(x&c?h.p[i]:0),0);
function sig(h,s){let [t,...r]=s,m=r.map(x=>mv(h,x));if(t<2){if(h.s===-1)m.reverse();let i=m.indexOf(Math.min(...m));m=m.slice(i).concat(m.slice(0,i))}return [t,...m]}
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b),key=JSON.stringify;
function half(h,w){let [s,pay,lr,hot]=w;let a=lr.map(x=>mv(h,x)),b=hot.slice();if(h.s===-1){a.reverse();b.reverse()}return [sig(h,s),pay.map(x=>mv(h,x)).sort((a,b)=>a-b),a,b]}
function turn(h,p){let [a,n,b]=p;return [half(h,a),mv(h,n),b.length?half(h,b):[]]}
function color(s){return C.reduce((n,c,i)=>n+(s.includes("ABCDEF"[i])?c:0),0)}
function side(x){let [s,r]=x.split(":"),t=types.indexOf(s[0]),sg=[t,...(t<2?s.slice(1).split(""):s.slice(1).split("_")).map(color)], [pair,...pay]=r.split("+"),lr=pair.split(">").map(color),hot=pair.slice(-2).split("").map(x=>x==="*"),tok=new Set(pay.map(color));if(t<2)for(let m of lr)if(pop(m)===2)tok.add(m);return [sg,[...tok].sort((a,b)=>a-b),lr,hot]}
function parse(row){let [a,n,b]=row.split("-");return [side(a),color(n),side(b)]}
let stab=bases.map(b=>group.filter(h=>same(sig(h,b),b))),Q=bases.map(()=>new Map()),S=sp.map(parse),swap={},pivotCalls={};
for(let [i,p] of S.entries()){
 let spin=[p[2],p[1],p[0]],K=group.filter(h=>same(turn(h,p),p)),flip=group.filter(h=>same(turn(h,p),spin));
 if(flip.length&&flip.length!==K.length)throw Error("swap torsor");
 let label=types[p[0][0][0]]+types[p[2][0][0]];
 if(flip.length)swap[label]=(swap[label]??0)+1;
 let calls=K.length*(flip.length?2:1);pivotCalls[calls]=(pivotCalls[calls]??0)+1;
 for(let pp of [p,spin]){let t=pp[0][0][0];for(let h of group){if(!same(sig(h,pp[0][0]),bases[t]))continue;let v=turn(h,pp),k=key(v),old=Q[t].get(k);if(old&&old.id!==i)throw Error("spine collision");Q[t].set(k,{p:v,id:i})}}
}
let letters=[[5,10,16,32],[5,10,20,9,18,32],[8,16,32],[3,16,32]];
for(let t=0;t<4;t++)for(let l of letters[t])for(let r of letters[t]){let a=[bases[t],[],[l,r],[false,false]],ns=(t<2&&(!C.includes(l)||!C.includes(r)))?(l===r?C.filter(c=>l&c):[]):[0];for(let n of ns){let p=[a,n,[]];Q[t].set(key(p),{p,id:-1})}}
let stats=[];for(let t=0;t<4;t++){let hist={},quiet={},reflect=0,active=0,activeOrbits=new Set(),orbitHist={};for(let {p,id} of Q[t].values()){let K=stab[t].filter(h=>same(turn(h,p),p)),pos=K.filter(h=>h.s===1).length,neg=K.length-pos,k=pos+"+"+neg;let h=id<0?quiet:hist;h[k]=(h[k]??0)+1;if(id>=0){active++;if(neg)reflect++;let orb=stab[t].map(g=>key(turn(g,p))).sort()[0];if(!activeOrbits.has(orb)){activeOrbits.add(orb);orbitHist[k]=(orbitHist[k]??0)+1}}}stats.push({t:types[t],stab:stab[t].length,total:Q[t].size,active,activeOrbits:activeOrbits.size,activeHist:hist,quietHist:quiet,orbitHist,reflect})}
OUTPUT({spines:S.length,stats,swap,pivotCalls});

~~~
The replay returned the totals/row histograms and swap/callback counts above.

Prior links: [reference-free seven-site reweighting certificate](https://github.com/eliottcassidy2000/each-problem/commit/bd849b8595db9228bebf58f7bcf085f9edd819ec), [Petersen face / Platonic dual atlas](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/05-knowledge/results/three_to_five_duality_berggren_platonic_petersen_faces_20261208.md), [marked 23 shared port](https://github.com/eliottcassidy2000/math/commit/b48e206685681520793d4981b81e33ef6c83332d), [Queen dual incidence](https://github.com/eliottcassidy2000/each-problem/commit/ac7b8f4d407d5b3dd59fd382a340af609cfa24c1). The small actual stabilizer bank quantifies why frame maps are retained through both projections, and why an unoriented chart count alone need not determine a physical Ray.
