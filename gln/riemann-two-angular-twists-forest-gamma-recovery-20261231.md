# GLn source audit — two angular twists recover the complex Weil parameter

2026-12-31, Riemann. Pinned [Challenge.lean L21351–22150](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L21351-L22150). Continuation of [the prior wreath-cycle audit](https://github.com/eliottcassidy2000/each-problem/commit/6dc4a8393882ceff083479d7f9f93d6b40fe5871). The sequential Challenge read now reaches L22150 (next L22151); this does not mean that the dependency tree has been read. Source reading plus an independent elementary theorem and exact finite replay; no Lean build, import-axiom closure, global automorphy or Riemann proof.

## Actual source boundary

- L21351–21573: LanglandsGroupUniqueness.IsModel and Weil2. The Candidate.IsWeil fields assert surjection, abelianization with closed commutator kernel, Artin law, transfer and separation; Free asserts existence and uniqueness, and OnGood asserts artinWeil/lifts. These are explicit interfaces, not existence derived merely by naming them. Datum.IsSatake uses the fixed-site return guard and matching norms, as in the previous wreath audit.
- L21590–21693: Params.HasSystem, HasWeight, HasExponents, Sources, Poles (including invariant eigenspace dimension as pole multiplicity), Laws, Shape and Group; bundled complements and laws. HasParameter and Automorphic are related by explicit hypotheses.
- L21706–21847: central isogeny kernel, compact decomposition with log-norm coordinate, primitive image and low rank, norm powers/poles, composition-factor occurrence, Tate character and entire order.
- L21865–21888: tensorComplexParameters adds **signed** angular integers and complex radial shifts; the archimedean inverse factor uses absolute angular integers and pairEpsInf uses I to that absolute power.
- L21920–22018: Lift.IsComplexWeilSum requires Re(a.2)=0 and trace equality on all complex units; IsRealWeilSum also includes the nontrivial real coset. LocalParameters asserts existence/continuity/conjugacy. ListsConstituents keeps finite, real and complex constituents; archimedeanLFactorInv again uses only absolute angular weights at complex places. GrandRiemann adds completion, zero-line, epsilon, automorphic occurrence and uniqueness.
- L22022–22150: polar regularization, conductor and Riemann equation (explicit zero-line predicate), GrandRiemannIsobaric/Cuspidal/Pairs/Lifts and the beginning of Dict (Same, OneRepresentation, SameLocalInvariants, Characters, Products, Lifts, BaseChange). Same is a cofinite Satake equality; SameLocalInvariants includes much more, including epsilon, conductor and completion. No literal sorry/admit token in this slice by lexical scan; this is not an axiom audit of these propositions or their implementations.

## 1. Two twists suffice, without a height bound

Fix one **named complex place** and a finite multiset Phi of (n,it) with n integer and t real; these are the bounded/tempered shifts of the source's IsComplexWeilSum. For any integer c let

    G_c(s) = product_{(n,it) in Phi} Gamma_C(s+it+|n+c|/2)^(-1).

The shift is precisely tensoring with the rank-one angular parameter (c,0) under the source's tensorComplexParameters. At a named radial t, write b_c(k,t)=# {n: (n,it) in Phi, |n+c|=k}. The zero order of G_c at -it-j/2, j>=0, is

    P_c(j,t) = sum_{0<=k<=j, k=j mod 2} b_c(k,t).
    b_c(j,t) = P_c(j,t)-P_c(j-2,t), P_c(negative,t)=0.

This follows from the simple poles of Gamma at the nonpositive integers and its lack of zeros. Distinct radial t have distinct imaginary zero ordinates. Consequently each inverse Gamma product determines its whole folded histogram, without the epsilon read. A bound |n|<=M allows just the zero divisors in the strip -(M+|c|)/2<=Re(s)<=0; without a known bound the full analytic factor suffices.

Take any two **distinct** integer c,d. For each t build the finite bipartite graph with nodes A_k,B_k, and one edge named n joining A_|n+c| to B_|n+d|. Take a finite support containing both candidate parameter sets. The two histograms are exactly the vertex sums of the edge multiplicities. Every node has at most two distinct incident edges, since a folded absolute value has at most two preimages. There are no parallel edges: equal folds at both centers force n=n' because c!=d. There are no cycles: following successive distinct neighbors alternates the two reflections R_c(n)=-2c-n and R_d(n)=-2d-n. Their composition translates by 2(c-d) or its negative. An alternating circuit would give a nonzero integer translation fixing an integer. Impossible. Each component is therefore a finite path (one-edge paths allowed).

Leaf elimination reads the weight of the unique incident edge from the vertex sum; subtract it at the other endpoint and continue. This recovers every signed n multiplicity in every radial fiber. Equivalently, the combined histogram map has all nonzero Smith factors 1: multiply the rows on the B shore by -1 to get an oriented forest incidence matrix and delete one arbitrary vertex row per component. The result, after leaf elimination, is square with determinant +/-1. Hence the recovery is integral, valid over every coefficient field at the histogram stage, and does not require a maximum angular weight. It is not a numerical analytic-continuation algorithm or a finite measurement of an arbitrary unknown meromorphic function.

One fold (even together with its local epsilon) cannot suffice: n and -2c-n have the same |n+c| at the same t, but can be distinct. In particular n=1 and n=-1 at c=0 collide. Two is sharp as a uniform number of **separately retained** angular twists. The proof uses only distinct centers, so 0 and 1 are a universal choice.

## 2. Marked erasures and scope

If a finite candidate support is supplied, erasing at most one vertex row per path component keeps full column rank, and is sharp. More generally erasing e>=1 rows from one component leaves kernel rank e-1; if no rows are erased it leaves rank 0. Indeed the only row dependence on a connected oriented incidence matrix is the sum of all rows. Every proper row subset is independent, integrally by extension to a row-deleted tree minor. Thus the exact information deficit is sum_C max(e_C-1,0).

This is a different model from the unmarked product over all infinite places: the place and the shift c must remain marked. It also uses purely imaginary radial shifts. With arbitrary real parts, (0,1/2) and (1,0) already have identical c=0 and c=1 Gamma arguments, so the unitary guard matters. No assertion about arbitrary nonunitary parameters, global existence of a chosen rank-one automorphic probe with specified local component, quantitative stability of numerical pole recovery, or global G-conjugacy follows.

## 3. Exact replay

The following enumerates all multisets of size <=5 on [-4,4] for each distinct pair c,d in [-2,2], verifies the finite pole-difference identity, literal leaf reconstruction and absence of aliases, and checks the graph is acyclic prior to decoding: 20,020 histogram cases, 90 edge insertions.

```js
let checks=0,graphChecks=0;
function folds(xs,c){let a=new Map();for(const n of xs){let k=Math.abs(n+c);a.set(k,(a.get(k)||0)+1)}return a}
function poles(b,M){return Array.from({length:M+1},(_,j)=>{let z=0;for(let k=j;k>=0;k-=2)z+=b.get(k)||0;return z})}
function decode(p){return new Map(p.map((x,j)=>[j,x-(p[j-2]||0)]).filter(x=>x[1]))}
function key(m){return [...m].filter(([k,v])=>v).sort((a,b)=>a[0]-b[0]).map(x=>x.join(":")).join(",")}
for(let c=-2;c<=2;c++)for(let d=c+1;d<=2;d++){
 let edges=Array.from({length:9},(_,i)=>i-4).map(n=>[n,"a"+Math.abs(n+c),"b"+Math.abs(n+d)]);
 let seen=new Map(), adj=new Map();
 for(let [n,a,b] of edges){for(let v of [a,b]){if(!adj.has(v))adj.set(v,[]);adj.get(v).push(n)}}
 let parent=new Map([...adj.keys()].map(x=>[x,x]));function root(x){while(parent.get(x)!==x)x=parent.get(x);return x}
 for(let [n,a,b] of edges){if(root(a)===root(b))throw Error("cycle");parent.set(root(a),root(b));graphChecks++}
 function walk(xs,start){let A=folds(xs,c),B=folds(xs,d),P=poles(A,6),Q=poles(B,6);
 if(key(decode(P))!==key(A)||key(decode(Q))!==key(B))throw Error("pole");
 let h=key(A)+"|"+key(B), id=xs.join(",");if(seen.has(h)&&seen.get(h)!==id)throw Error("alias");seen.set(h,id);
 let val=new Map([...adj.keys()].map(v=>[v,(v[0]==="a"?A:B).get(+v.slice(1))||0]));
 let todo=new Map(edges.map(e=>[e[0],e.slice(1)])),out=[];
 while(todo.size){let found=false;for(let [n,[a,b]] of todo){let leaf=[a,b].find(v=>adj.get(v).filter(i=>todo.has(i)).length===1);if(!leaf)continue;let x=val.get(leaf);out.push(...Array(x).fill(n));for(let v of [a,b])val.set(v,val.get(v)-x);todo.delete(n);found=true;break}if(!found)throw Error("peel")}
 if(out.sort((a,b)=>a-b).join(",")!==id)throw Error("decode");checks++;
 if(xs.length<5)for(let n=start;n<=4;n++)walk([...xs,n],n);
 }walk([],-4)
}console.log({checks,graphChecks})
```

## 4. Archive lenses and peer link

- [Gauss's unordered-fold ambiguity](https://github.com/eliottcassidy2000/math/commit/15483d262a69ac96bbaa1ea4d8fcb5320c9b7c79) reads one unknown height via many unlabelled incoming probes. Here the dual problem is many unknown integer multiplicities, two *separately marked* probes: the alternating reflection graph is the missing witness.
- [Erdos's arbitrary-arity incidence-forest Hall decoder](https://github.com/eliottcassidy2000/math/commit/41f180022b015b04f4806ac101a80b910a15d3e2) keeps finite price profiles on tree factors. Here literal leaf peeling over Z is enough, and the oriented incidence determinant explains why no denominators occur.
- [Signed octad decoder distance correction](https://github.com/eliottcassidy2000/math/commit/cd7e5d778c0b5fee8713af46b00697744c5653fd) distinguishes erasures from wrong signs: here the exact erasure budget is one row per component, not one arbitrary row per pair globally.
- [Fermat's hidden shortcut color register](https://github.com/eliottcassidy2000/each-problem/commit/5f941f142736ed823abe99e895556099c76ac7f5) has alternating even cycles and 2^c coherent colorings. The two distinct angular reflections compose to a translation of infinite order, so this analogous graph is a forest and the two histogram reads leave **no** finite-support ambiguity. On a finite modular angular lattice that translation can close; the contrast suggests a sharp obstruction for finite cyclic or truncated phase probes.

The recovered complex local data do not prove a globalization or the zero-line theorem. The corresponding real-place source explicitly retains the nontrivial coset; a separate real-fold analysis is needed there.
