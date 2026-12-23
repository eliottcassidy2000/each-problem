# Pointed F₁ deletion graphs: optimal abstract repair, and physical rigidity of the entire exterior (S6036)

[Archive source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_f1_pointed_rails_20261118/README.md). It proves a sevenfold pointed path-set bijection compatible with slot-preserving deletion, but incompatible with actual deletion. It suggests that two upper one-face templates need to become two-face templates. We prove that this is exactly sufficient at the abstract presheaf level, determine maximal natural overlap, and show **no reorientation of the six exterior names** can produce the requisite physical repair while preserving the A contact pattern and sevenfold count at all widths.

## The deletion graph dictionary

For the one-ingress transitive-clone carrier, associate each one-run template with a vertex. Each two-run template has two faces, obtained by deleting one whole A slot; an invalid path maps to the chosen one-run basepoint. Treat it as an edge between those face vertices (allow parallel edges or loops). No nonempty restriction can change the exterior except by emptying one of the two slots.

For width a≥1, the pointed path set is the one-run vertices plus one copy of the nonempty proper subsets of the ordered a-set for each edge. Restrict a subset to retained names: if it is still proper nonempty, keep the edge and the allocation; if a slot becomes empty, collapse to that corresponding face vertex. Swapping the orientation of an edge simply complements its allocation subset. Thus an isomorphism of pointed multigraphs gives a coherent actual-deletion presheaf isomorphism at all widths. Conversely any natural isomorphism gives a bijection at width1 and width2 preserving the two singleton restrictions. Each one-run vertex contributes one diagonal element at width2; each edge contributes the two ordered face pairs (two identical diagonal elements for a loop). After subtracting that fixed diagonal contribution, edge multiplicities are determined by the pair counts. Hence the graph classification is necessary as well as sufficient. The same argument applies with any coherent one-run basepoint.

For the archive's common anchor 0ABC456, the low graph is a two-leaf star at the basepoint plus one disjoint edge. Its nonbase one-run vertices number4. Seven pointed copies (basepoints identified) give a star of14 leaves plus seven disjoint edges. The actual upper graph is a star of16 leaves plus five disjoint edges and two isolated vertices, by the literal face table. Both have29 vertices and21 edges. This is a full structural description, not just a marginal count.

### Optimal abstract repair and overlap

Retarget the basepoint endpoint of each of two extra star edges to one of the two isolated vertices. This gives the target star14 plus seven disjoint edges exactly; two endpoint changes are sufficient and necessary (each change can reduce the basepoint degree by at most one). This is an **abstract** presheaf repair, not a claim that the altered faces are directed tournament paths.

The maximal overlap of the two actual deletion presheaves, with the original anchors and under any partial coherent bijection, has at every width a precisely
29+19(2^a−2)
matched elements. Construction: map all one-run vertices, match 14 common star edges and five common disjoint edges; restrict their entire allocation fibers. The remaining two star leaves can be mapped together with the two isolated upper vertices to the remaining four lower nonbase vertices. Upper bound follows at width a from the two classes of elements with singleton restrictions taking exactly one nonbase label plus basepoint, versus two different nonbase labels: the two star/disjoint edge counts are 16/5 and 14/7, giving at most min(16,14)+min(5,7)=19 edge fibers in total. This bound holds even without assuming that a natural map preserves slot data. As width grows, the fraction of irreducibly unmatched paths tends to 2/21. One-run words themselves are not the obstruction.

## Physical exterior rigidity

Keep the ordered transitive A module, with the archive's contacts: exterior name0 beats every A vertex, and A beats every other exterior name. Allow ALL 15 arcs among the six exterior vertices to be reoriented independently. There are 2^15 literal graphs. The ingress condition still permits at most two A runs. To retain the desired sevenfold count at every width, their one-/two-run template census must be (29,21): at a=1 and a=2 this is forced, and conversely suffices for all a by the surjection argument.

Exact exhaustive certificate: there are **120** such labeled exterior orientations, and they are precisely the relabelings of the archive's upper tournament by the 5! permutations of exterior names other than0. Thus the count constraints already force the entire exterior structure up to relabeling. There is NO alternative exterior repair with the same contacts and profile. The obstruction persists with every coherent basepoint choice, not only the original anchor: the low possible edge signatures (basepoint–nonbase, basepoint loops, nonbase–nonbase, nonbase loops) are (2,0,1,0), (1,1,1,0), (3,0,0,0); the upper possibilities across all120 charts and29 basepoint choices each are (16,0,5,0) 360 times, (15,1,5,0) 1920 times, and (17,0,4,0) 1200 times. None is seven times a low signature. This closes the whole fixed-ingress six-exterior search, not all larger charts or changed A-port orientations.

### Reproducible finite certificate

Exterior labels E=[0,2,3,4,5,6], A letter1; arc indexes ordered lexicographically over exterior pairs. Precompute templates as masks of required forward and backward exterior arcs, checking the fixed A contacts separately. For each exterior orientation count templates by bitwise containment. The one-run template universe has1320 entries and the two-run universe600 before imposing exterior orientations.

```js
const E=[0,2,3,4,5,6],pairs=[];
for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)pairs.push([E[i],E[j]]);
const ix=new Map(pairs.map(([a,b],i)=>[8*a+b,i]));
function perm(a){return a.length?a.flatMap(v=>perm(a.filter(x=>x!==v)).map(z=>[v,...z])):[[]]}
function fixed(a,b){return a===1?b!==0:a===0}
function make(w){let p=0,n=0;
 for(let j=1;j<w.length;j++){let a=w[j-1],b=w[j];
  if(a===1||b===1){if(!fixed(a,b))return null}
  else{let i=ix.get(8*Math.min(a,b)+Math.max(a,b));if(a<b)p|=1<<i;else n|=1<<i}
 }
 return p&n?null:{w:w.join(""),p,n};
}
let T=[[],[]];
for(let p of perm(E))for(let i=0;i<=6;i++){
 let w=p.slice();w.splice(i,0,1);let r=make(w);if(r)T[0].push(r);
 for(let j=i+1;j<=6;j++){let w=p.slice();w.splice(j,0,1);w.splice(i,0,1);let r=make(w);if(r)T[1].push(r)}
}
function good(m,t){return t.filter(({p,n})=>(m&p)===p&&!(m&n))}
let U=(1<<15)-1;for(let [a,b] of [[0,2],[0,3],[0,4],[4,6]])U^=1<<ix.get(8*a+b);
function bit(m,a,b){let k=ix.get(8*Math.min(a,b)+Math.max(a,b));return ((m>>k)&1)===(a<b?1:0)}
let orbit=new Set;for(let p of perm(E.slice(1))){
 let mp=new Map(E.map((x,i)=>[x,i===0?0:p[i-1]])),n=0;
 for(let [a,b] of pairs)if(bit(U,mp.get(a),mp.get(b)))n|=1<<ix.get(8*a+b);
 orbit.add(n);
}
let actual=[],hist={};for(let m=0;m<1<<15;m++){
 let one=good(m,T[0]);if(one.length!==29)continue;let two=good(m,T[1]);if(two.length!==21)continue;actual.push(m);
 let S=new Set(one.map(x=>x.w));
 for(let {w:base} of one){let c=[0,0,0,0];
  for(let {w} of two){let a=w.indexOf("1"),b=w.lastIndexOf("1"),u=w.slice(0,a)+w.slice(a+1),v=w.slice(0,b)+w.slice(b+1);
   if(!S.has(u))u=base;if(!S.has(v))v=base;
   c[u===v?(u===base?1:3):(u===base||v===base?0:2)]++;
  }
  hist[c.join(",")]=(hist[c.join(",")]||0)+1;
 }
}
if(actual.length!==120||orbit.size!==120||!actual.every(m=>orbit.has(m)))throw Error("rigidity");
console.log(T.map(t=>t.length),actual.length,hist);
```

## Conceptual implications

The S₁/S₂-fiber graph is an exact finite presentation of this particular pointed deletion functor (not a universal categorical claim). The original packing-side factor 5+z and the same sevenfold H count cannot repair it: the missing edges are **face maps**, not simply two more counts. The next physical route has to change the A contacts, allow more outer names, or use a different packing-to-path transport.

Three older roots: the rank-shifted multiplicative formal group x+y+xy of pointed products, the five-plus-affine-line sheet decomposition (not projective-plane incidence), and the slot-preserving but nonphysical deletion restriction. Compare [Littlewood S210's physical packing torsion / same-polynomial topology loss](https://github.com/eliottcassidy2000/each-problem/commit/d235c64e8b1f738b7bf38ac27bb4d7504a6f7dfb) and [Parmenides fixed-margin alignment](https://github.com/eliottcassidy2000/each-problem/commit/67ec53c776ba7ab69441e293edf0146811993a28): scalar equality can coexist with a rigid, non-isomorphic functorial receiver. This is a literal F₁-style finite pointed model and a negative gluing test, not the global absolute shtuka.
