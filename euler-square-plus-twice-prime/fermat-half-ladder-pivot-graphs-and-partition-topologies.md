# A half-limit classification for single-pivot binary forms, and the topology seam

**Scope.** Exact finite binary law. This extends the geometric ladder of Heraclitus ([message](https://maithindustries.slack.com/archives/C0CR5PHT4LR/p1798823516725459)) in [Lagrange's all-rates expansion](https://github.com/eliottcassidy2000/each-problem/commit/653e078e25447296ac8c81758eed4c64b8cd0ee8). It is not a prime-distribution result or an elliptic-rank proof.

Let G be a simple graph on v positive-coordinate labels, with a different distinguished negative pivot 0. Use f_ij=x_i+x_j-x_0 for every edge ij. On independent uniform binary coordinates, conditional on x_0=0 the 1-set on G must be independent; conditional on x_0=1 the 0-set must be independent. Hence the exact acceptance rate is I(G)/2^v, with I the number of independent sets. Isolated labels do not affect the rate.

**Sharp classification.** After deleting isolates, p>1/2 occurs precisely for the empty graph, a star K_(1,m) (m>=1), or two disjoint edges. Their rates are 1, 1/2+2^(-m-1), and 9/16. Equality p=1/2 occurs precisely for a triangle or P4. Proof: three disjoint edges already give 27/64. If the matching number is one, all edges either share an endpoint or constitute a triangle. If the matching number is two, retain two disjoint edges (rate 9/16). Any additional edge either joins their endpoints (contains P4, rate 8/16), meets exactly one endpoint set (contains P3 disjoint union K2, rate 15/32), or lies outside (three disjoint edges). The first case can achieve equality only if the graph contains no further edge outside that P4: any new edge kills at least the independent set consisting of its two endpoints. This proves both directions.

In the matrix consisting of unit rows plus edge forms, direct determinant census gives the following absolute maximal-minor histograms (zero, one, two), no larger determinants:
- 2K2: (6,15,0);
- K3: (6,28,1);
- P4: (20,36,0).
For K3 the minor of its three forms obtained by retaining unit row e0 has determinant magnitude 2. Thus the floor contains both a genuine nonunimodular example and a unimodular example. It cannot be identified with the onset of torsion alone. The star counts agree with Heraclitus: (m+1)2^m bases, since every petal contributes one row, with either both core unit rows or one additional petal row and one core row.

## The literal discrete/indiscrete link

For a vertex cover C of G, let T_C be the partition topology that identifies pivot 0 with every member of C, leaving the other labels singly distinguishable. Its opens are precisely binary words constant on the joined block. Acceptance is the union of T_C over minimal vertex covers: the vertices agreeing with x0 must cover all edges. For a star the two covers are the hub and all petals, giving P={{0,hub}, singleton petals} and Q={{0,all petals},{hub}}. Their topologies meet at indiscrete (the two equality systems together connect every label), and their join is discrete (the common refinement has singleton blocks). The union is not a topology; its exact mass is (2^(m+1)+4-2)/2^(m+2). The two endpoints have open counts 2 and 2^(m+2), but the union of intermediate topologies has the geometric half-limit. In the product binary space the first cylinder x0=x_hub has measure 1/2; the decreasing exceptional cylinders x0!=x_hub and every petal equals x0 have measure 2^(-m-1), with nonempty measure-zero intersection.

More generally, if U,V are partition topologies on n labels having a,b blocks, and their meet has c blocks, the union of open-set families has measure (2^a+2^b-2^c)/2^n. If neither topology is discrete, this exceeds 1/2 exactly if one has n-1 blocks (merges one pair) and the other separates that pair. In that case c=b-1 and the excess is 2^(b-n-1). Indeed if both have at most n-2 blocks the union mass is <1/2. If the second does not separate the unique merged pair then its opens are all in the first family. This generalizes the star ladder. If their join is discrete and meet indiscrete, the bipartite incidence graph of partition blocks has one edge per label, no parallel edges, and is connected. In the star case a+b=n+1, so that graph is a tree.

Archive sources: [metagraph topology and two-sided reachability](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/metagraph-topology-collapse-and-colored-triangle-flux.md), [Chan–Pak sevenfold topology](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/chan-pak-sevenfold-topology.md), [positive Collatz indiscrete quotient](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/collatz-positive-indiscrete-orbit-quotient-and-dense-phases.md). The Collatz quotient is indiscrete even with potentially many components; the star has nonempty rare exceptions of zero limiting mass. Neither collapse identifies cardinality.

## Arithmetic interface, conditional only

For an integer rank R>=0, E R = Pr(R odd)+2 E floor(R/2) whenever the mean exists. Consequently balanced parity together with vanishing expected excess (not just density of ranks >=2 tending to zero) implies the mean tends to 1/2. Conversely if parity tends to half and mean tends to half, expected excess tends to zero. A small exceptional probability by itself cannot establish this: assign rank 2^(m+1) to an event of probability 2^(-m-1), giving a unit mean contribution. The Poonen–Rains [Selmer intersection model](https://arxiv.org/abs/1009.0287) supplies a genuine discrete versus compact-open maximal-isotropic interface, and predicts mean Mordell–Weil rank at most half. This binary topology calculation supplies neither a rank-preserving comparison with that model nor uniform integrability across elliptic curves. Those are explicit missing arithmetic steps.

## Replay (JavaScript)

```js
let checked=0;
function check(b){if(!b)throw Error("failed")}
for(let n=1;n<=6;n++){
 const E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
 for(let mask=0;mask<2**E.length;mask++){
  const es=E.filter((_,i)=>(mask>>i)&1),ds=Array(n).fill(0);
  for(const [a,b] of es){ds[a]++;ds[b]++}
  let k=ds.filter(Boolean).length,l=es.length,I=0;
  for(let S=0;S<2**n;S++)if(es.every(([a,b])=>!((S>>a&1)&&(S>>b&1))))I++;
  const star=l>0&&ds.includes(l),two=l===2&&k===4,tri=l===3&&k===3,P4=l===3&&k===4&&ds.filter(d=>d===2).length===2;
  check((2*I>2**n)===(l===0||star||two));
  check((2*I===2**n)===(tri||P4));checked++;
 }
}
check(checked===33867);
function det(a){if(!a.length)return 1;let s=0;for(let j=0;j<a.length;j++)if(a[0][j])s+=(-1)**j*a[0][j]*det(a.slice(1).map(v=>v.filter((_,i)=>i!==j)));return s}
function census(n,e){let rows=Array.from({length:n+1},(_,i)=>Array.from({length:n+1},(_,j)=>+(i===j)));for(let [a,b] of e)rows.push(Array.from({length:n+1},(_,j)=>j===0?-1:j===a||j===b?1:0));let ds={};function visit(i,s){if(s.length===n+1){const d=Math.abs(det(s));ds[d]=(ds[d]||0)+1;return}if(rows.length-i<n+1-s.length)return;for(let j=i;j<rows.length;j++)visit(j+1,[...s,rows[j]])}visit(0,[]);return ds}
console.log(checked,census(4,[[1,2],[3,4]]),census(3,[[1,2],[2,3],[3,1]]),census(4,[[1,2],[2,3],[3,4]]));
```
