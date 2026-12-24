# S212 — Unsigned Pfaffian inverse: exact SCC/module geometry and signed NAE decoder

[Source expanded matrix atlas S212](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45961). [S210 signed Pfaffian fiber theorem](https://github.com/eliottcassidy2000/each-problem/commit/d7ee9bc7768d22738b08c6f5220f504d93812731) recovers a tournament up to cyclic SCC rotation. We now reduce the unsigned deck to an exact combinatorial inverse and connect it to the signed NAE proof vocabulary of #151.

## Unsigned deck is precisely the cyclic triangle hypergraph

Gauge a marked external apex all-out. A rooted Pfaffian on apex plus i,j,k equals S_ij+S_jk+S_ki. Its absolute value is 3 for a cyclic triple, 1 otherwise (determinant 9 vs1). Thus the unsigned rooted minor deck is exactly the 3-uniform hypergraph H of cyclic triples.

### SCCs, modules and exact product fibers

Connect two vertices if a chain of cyclic triples links them by shared vertices. Include isolated vertices as singleton components. Each such component is strongly connected, since directed cycles sharing a vertex glue into a strongly connected subgraph. Conversely an external vertex that forms no cyclic triangle with two vertices of a particular cyclic triple must orient uniformly to all three: a nonconstant binary shore around the directed 3-cycle has a switch giving a mixed directed triangle. Thus it is uniform across every triple and across a connected triple component. Between two distinct components arcs are uniform, and the quotient has no cyclic triangle (otherwise choose representatives to connect them), so it is transitive. Therefore the hypergraph components coincide exactly with the SCCs. They also identify all strongly connected induced tournament modules: for any induced strongly connected set M, it is a module iff no cyclic triple has exactly two vertices inside M. Necessity immediate; sufficiency by the uniform-to-every-triangle argument, or trivially for singleton. This is for modules whose induced tournament is strongly connected, not the different modular-decomposition term "strong module".

For a fixed labeled unsigned deck H with SCC vertex blocks C_1,…,C_c, let f_i be the number of realizations of the induced cyclic-triple pattern on C_i. Fibers have size EXACTLY c! ∏f_i: choose each internal realization independently (its triangle hypergraph is connected so it is strong), and order blocks arbitrarily, then orient every cross edge forward. The signed deck fiber has only c rotations. Thus losing signs can introduce at least (c−1)! additional ambiguity even before internal orientations. At transitive H empty the entire unsigned fiber has m! orientations, versus m for each signed deck.

### Exact signed NAE inverse

Take one actual reference realization S. Alternative orientations correspond to edge flip variables δ_e∈{±1}. For an originally cyclic triple, S_ij,S_jk,S_ki are all the same sign, so preserving cyclicity forces its three edge flip variables EQUAL. Form a DSU of edges joining all three edges of each cyclic triangle (edges not in any triangle have their own variable). For each originally transitive triple the three oriented signs s_1,s_2,s_3 are not all equal. Its exact constraint is
NAE(s_1 δ_[e1], s_2 δ_[e2], s_3 δ_[e3]).
No other constraints are necessary: any assignment fulfilling these clauses realizes the exact H, and the map to labeled tournaments is injective. If exactly two literals have the same class and opposite reference signs the clause is automatic. If they have the same class AND signs, the third reference sign must be opposite (originally transitive), so the third variable is forced equal to that class. Iteratively merge those classes; all clauses on one class are automatic. The residual constraints are genuine ternary signed NAE on DISTINCT named representatives. This is an exact reduction to the same Boolean constraint grammar used in the #151 selector program, not a claimed equivalence between the two conjectures.

If the original cyclic triangles cover all edges and are connected via shared edges, DSU has one class and the only two realizations are S and converse. The same criterion applies after the iterative forced merges, often achieving a much smaller variable bank than the raw triangle-edge connectivity. This captures signed orientation constraints not visible to the scalar determinant histogram.

## Exact exhaustive controls

All labeled boards through order six, grouping by full cyclic triple support:
```json
[
  {
    "n": 2,
    "boards": 2,
    "decks": 1,
    "strong": 0,
    "rigidCriterion": 0,
    "hist": {
      "2": 1
    }
  },
  {
    "n": 3,
    "boards": 8,
    "decks": 2,
    "strong": 2,
    "rigidCriterion": 2,
    "hist": {
      "2": 1,
      "6": 1
    }
  },
  {
    "n": 4,
    "boards": 64,
    "decks": 11,
    "strong": 24,
    "rigidCriterion": 0,
    "hist": {
      "4": 10,
      "24": 1
    }
  },
  {
    "n": 5,
    "boards": 1024,
    "decks": 208,
    "strong": 544,
    "rigidCriterion": 24,
    "hist": {
      "2": 132,
      "4": 10,
      "8": 45,
      "12": 20,
      "120": 1
    }
  },
  {
    "n": 6,
    "boards": 32768,
    "decks": 8563,
    "strong": 22320,
    "rigidCriterion": 1680,
    "hist": {
      "2": 5160,
      "4": 2772,
      "8": 280,
      "16": 105,
      "24": 210,
      "48": 35,
      "720": 1
    }
  }
]
```
Counts of sum of initial vs reduced DSU variables across all DECKS and exact assignments tried in reduced reconstruction:
```json
[
  {
    "n": 3,
    "decks": 2,
    "naive": 4,
    "after": 4,
    "forcedTotal": 0,
    "assignments": 10
  },
  {
    "n": 4,
    "decks": 11,
    "naive": 34,
    "after": 34,
    "forcedTotal": 0,
    "assignments": 152
  },
  {
    "n": 5,
    "decks": 208,
    "naive": 747,
    "after": 507,
    "forcedTotal": 240,
    "assignments": 6088
  },
  {
    "n": 6,
    "decks": 8563,
    "naive": 36502,
    "after": 18142,
    "forcedTotal": 18360,
    "assignments": 538976
  }
]
```
At m6: 8563 decks, variable sum36502→18142 after exact propagation, 538976 candidate assignments instead of testing all32768 orientations separately for each deck; each inverse fiber count matched direct enumeration. In particular 5160 decks have exactly two realizations, much more than the sufficient edge-coverage criterion (1680 actual boards =840 such decks); forced merges and ternary clauses are genuinely needed.

## Reproduction

```js
for(let n=3;n<=6;n++){let E=[],T=[],I=Array.from({length:n},()=>Array(n).fill(-1));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){I[i][j]=I[j][i]=E.length;E.push([i,j])}for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)T.push([I[i][j],I[j][k],I[i][k]]);
let G=new Map,cyc=(m,[a,b,c])=>((m>>a&1)===(m>>b&1))&&((m>>b&1)!==(m>>c&1));for(let m=0;m<1<<E.length;m++){let h=T.reduce((s,t,i)=>s+(cyc(m,t)?2**i:0),0);if(!G.has(h))G.set(h,{m,count:0});G.get(h).count++}
let naive=0,after=0,tests=0;for(let [h,{m,count}] of G){let P=Array.from({length:E.length},(_,i)=>i),find=a=>P[a]===a?a:P[a]=find(P[a]),union=(a,b)=>{a=find(a);b=find(b);if(a===b)return false;P[a]=b;return true};
for(let [i,t] of T.entries())if(h>>i&1){union(t[0],t[1]);union(t[1],t[2])}naive+=new Set(P.map((_,i)=>find(i))).size;
let change=true;while(change){change=false;for(let [i,t] of T.entries())if(!(h>>i&1)){let s=[m>>t[0]&1,m>>t[1]&1,1-(m>>t[2]&1)],q=t.map(find);for(let a=0;a<3;a++)for(let b=a+1;b<3;b++)if(q[a]===q[b]&&s[a]===s[b])if(union(t[a],t[3-a-b]))change=true}}
let names=[...new Set(P.map((_,i)=>find(i)))],v=P.map((_,i)=>names.indexOf(find(i)));after+=names.length;let c=0;for(let q=0;q<1<<names.length;q++){let z=m;for(let i=0;i<E.length;i++)if(q>>v[i]&1)z^=1<<i;let hh=T.reduce((s,t,i)=>s+(cyc(z,t)?2**i:0),0);tests++;if(hh===h)c++}if(c!==count)throw Error('fiber')}
console.log({n,decks:G.size,naive,after,tests})}
```

## Historical cross-carriers

[S210 signed curl](https://github.com/eliottcassidy2000/each-problem/commit/d7ee9bc7768d22738b08c6f5220f504d93812731), [S211 perspective Burnside](https://github.com/eliottcassidy2000/each-problem/commit/d2ce9a76bba09e5bd2cfacd0fc48790755584db8), and S37's GF(2) triangle filling all emphasize named incidence instead of scalar counts. The earlier #151 signed NAE light-tree Hall capsules give the direct Boolean grammar connection (but not an equivalence). Cauchy's S12 conflict-hole theorem and Parmenides/Lagrange's nonuniform flip-probe inverse likewise show that the triple incidences, not just determinant totals, carry the hidden geometry. Next ask whether forced merges are enough on strongly connected prime modules, and whether their residual signs admit an exact modular-decomposition classification. No claim that the unsigned deck determines all tournament types, no unrestricted #151 proof.
