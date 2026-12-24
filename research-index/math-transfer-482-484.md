# Historical transfer 482–484: Petersen port matrices and typed loci

Manifest sources: [S116n18 snark generation](https://github.com/eliottcassidy2000/math/commit/92e0a379c6ae00459c86bf1e4ab00f818f0d3e8b), [S116n19 Fano and arithmetic loci](https://github.com/eliottcassidy2000/math/commit/87c2295124b2bfdee1744b83c93e51b1087f47c0), [S116n20 coarse type patterns](https://github.com/eliottcassidy2000/math/commit/d29c257a00d10878eda52a9ac2340d4d20e64340). Previous [479–481](https://github.com/eliottcassidy2000/each-problem/commit/f9c522f1c2ac997248a85d45ac21d54cc39df701). Next entry: 485.

## 1. Named Petersen port matrices instead of informal multiplication

Use three labeled edge colors. Removing two disjoint edges of Petersen gives a four-pole E. Its two port pairs are the endpoints of the two removed edges. For any prescribed distinct colors on the first pair, the second pair can use either order of those same two colors; each of these ordered boundary words has exactly two extensions. No other boundary words extend. The [peer’s six-matching certificate](https://app.slack.com/archives/C0CR5PHT4LR/p1798149930187739) counts 24 in total. Its splitting argument also gives the entries: fix the unused color of the boundary word; either of the two separating perfect matchings uses that color, and the fixed ordered end colors determine the alternating color choice in each remaining pentagon path. Exact direct replay below agrees for all ten disjoint second-edge choices after fixing the first edge by symmetry.

Remove two adjacent vertices instead to get V; group their dangling ports by the deleted vertex. Both ports on each side must have the same color. Indeed the parity lemma across four stubs forces every color to occur an even number of times, so two distinct colors on one side would force those same colors on the other and allow restoration of the original Petersen proper coloring. The remaining nine boundary words (aa,bb) each have two extensions by exact enumeration.

Thus E consists of three 2-by-2 all-two blocks indexed by the unordered pair of distinct colors. V is one 3-by-3 all-two block on monochromatic pairs. Gluing two parallel sides multiplies the transfer matrices. They have disjoint support so mixed E/V chains are uncolorable under that prescribed interface; pure rings of k pieces contribute 3·4^k for E and 6^k for V. Reordering the two endpoints inside a side does not change the matrices. Changing the four-port *pair partition* does:

- Gluing all four ports of E to V yields 0 with coincident pair partitions but 24 with distinct partitions.
- E to E gives 48 versus 24; V to V gives 36 versus 12.

For the last three statements, count boundary words and multiply by 4. The equality pairing of an E word is one of the two pair partitions other than its declared side pairs, with six such assignments per equality partition. A V word is constant on its declared pairs. Two different V partitions force a global constant (three words). This explains precisely which geometric port mark the scalar coloring count forgets. It neither identifies graph dot product with integer multiplication nor asserts finitely many irreducible snarks.

Replay:
```js
let V=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)V.push((1<<i)|(1<<j));
let E=[];for(let i=0;i<10;i++)for(let j=i+1;j<10;j++)if(!(V[i]&V[j]))E.push([i,j]);
function tab(edges,ports){
 let out={},m=Array(10).fill(0);
 function go(k){if(k===edges.length){
   let s=ports.map(x=>[0,1,2].find(i=>!(m[x]>>i&1))).join("");
   out[s]=(out[s]||0)+1;return
 }let [a,b]=edges[k];for(let i=0;i<3;i++)if(!((m[a]|m[b])>>i&1)){
   m[a]^=1<<i;m[b]^=1<<i;go(k+1);m[a]^=1<<i;m[b]^=1<<i
 }}go(0);return out
}
let [x,y]=E[0],nei=v=>E.flatMap(([a,b])=>a===v?[b]:b===v?[a]:[]);
let P=[...nei(x).filter(v=>v!==y),...nei(y).filter(v=>v!==x)];
let D=tab(E.filter(e=>!e.includes(x)&&!e.includes(y)),P);
if(Object.keys(D).length!==9||Object.entries(D).some(([s,k])=>k!==2||s[0]!==s[1]||s[2]!==s[3]))throw Error("V");
for(let i=1;i<E.length;i++)if(E[i].every(v=>!E[0].includes(v))){
 let t=tab(E.filter((_,j)=>j!==0&&j!==i),[...E[0],...E[i]]);
 if(Object.keys(t).length!==12||Object.entries(t).some(([s,k])=>k!==2||s[0]===s[1]||![s[0]+s[1],s[1]+s[0]].includes(s.slice(2))))throw Error("E");
}
```

## 2. Source corrections expose the useful geometry

On Gr(2,n+2), the equation of a cubic restricted to a line is a section of Sym³(S*), rank **four** (four binary cubic monomials), not five. The Grassmannian has dimension 2n, hence expected line dimension 2n−4; a smooth cubic surface at n=2 has expected dimension zero, compatible with its classical 27 lines. The spectral analogy does not explain the count.

For a cubic graph the proper three-edge palette is equivalently a nowhere-zero flow with values in the three nonzero elements of F₂²: at a cubic vertex the sum is zero exactly when those three elements are all different. A nowhere-zero Z/3 flow is not that invariant: oriented conservation at a cubic vertex forces the three signed incidences all equal, which requires all vertices to be sources or sinks in a consistent unit orientation, so a connected cubic graph supporting this flow is bipartite.

For the Eisenstein ring the map is Spec Z[ω]→Spec Z. The split, inert and ramified fiber rings at a rational prime are respectively F_p×F_p, F_(p²), and F₃[ε]/(ε²). Only the third is a branch fiber. For p≠3 the type is determined by whether x²+x+1 has roots in F_p, equivalently whether p≡1 mod3. Recording just the exponent counts by these three types does *not* recover a number: 22 and 25 both have two inert factors counted with multiplicity. In contrast the Petersen matrices keep which ports carry the coincident marks; forgetting them changes a literal gluing count even when the two sides still have the same unmarked multiplicities.
