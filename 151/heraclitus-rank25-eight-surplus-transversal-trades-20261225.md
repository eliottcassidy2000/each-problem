# Rank25: eight-surplus (2,7,3) mixture excluded by two degree-six transversal trades

2026-12-25 — Heraclitus. After [the six-surplus mixture closure](https://github.com/eliottcassidy2000/each-problem/commit/ba14c002b4bd43ad2a4fe50448a35a23170f722c), this gives a new analytic obstruction for the next specified connected 12-site carrier with twelve disjoint three-edge forest menus. Exactly two menus are matchings (222), seven have components (32), three are trees (4). No exhaustive search of menu configurations is needed. This does not solve other rank25 mixtures or Erdős #151.

## 1. Balanced cut surplus and the two highest-degree terms
Write a balanced cut by signs s_v=±1 on 12 vertices, six each, modulo global reversal. For menu M, its failure indicator (all three edges internal) is
  f_M(s)=2^(−3)∏_{uv∈M}(1+s_u s_v).
If every balanced cut fails some menu, e(s)=Σ_M f_M(s)−1 is a nonnegative integer on the 462 unordered cuts. The three menu-shape failure totals are 46,42,28 respectively (coefficient of x^6 in their component products, divided by two). Thus the total surplus is
  Σ_s e(s)=2·46+7·42+3·28−462=8.
Only the two matching menus have degree-six monomials: each has coefficient 1/8 on the product of the six distinct physical support signs. All other monomials have degree at most four. Denote these two six-sets by A,B, and i=|A∩B|. A support and its complement specify the same balanced cut; the support sets themselves remain named.

For any perfect pairing of the 12 vertices across A and A^c, take the 32 unordered transversal cuts choosing one vertex from each pair. Weight each cut by χ_A=∏_{v∈A}s_v. This is complement-invariant. Every monomial of degree≤4 has zero alternating sum over the full 64 labeled transversals, hence also over unordered cuts. The A degree-six term contributes 4. The B degree-six term vanishes unless B is also a transversal; in that case it contributes 4·(−1)^i. Therefore for every such pairing
  Σ_(transversal cuts s) e(s)χ_A(s) = 4[1+(−1)^i·1_(B transversal)].       (T)

## 2. All surplus is forced onto the named support cuts

**Even i.** Choose a pairing for which both A and B are transversal: pair A∩B with the outside of their union and A\B with B\A, each independently and bijectively. Equation (T) equals 8, the full surplus. Nonnegativity implies every cut with nonzero surplus is a transversal of every such pairing and has positive sign. A transversal of *all* these pairings assigns opposite signs across every possible pair in each of the two complete bipartite blocks. Thus one side of each block must be entirely selected and its opposite entirely excluded. The four labeled choices are precisely A,B and their complements. If i=0 or6 there is only the one unordered support cut. Therefore all surplus is on the distinct support cuts A and B, or the one if coincident.

**Odd i.** The two cuts are distinct. Average (T) uniformly over the 6! cross-pairings from A to A^c. For a cut S with t=|A∩S|, the probability of being transversal is t!(6−t)!/6! and its sign is (−1)^t. Hence
  Σ_S e(S)(−1)^t/binom(6,t) = 4[1−1/binom(6,i)].
The analogous identity with B also holds. Put c=1−1/binom(6,i)≥5/6, E=e(A)+e(B). On the sum of the two identities, the named A and B cuts have coefficient c. Every other unordered cut has at most 2/15 as its coefficient (each individual positive coefficient away from its support cut is at most 1/15). Thus
  8c ≤ cE+(2/15)(8−E).
Since c>2/15, equality forces E=8. The individual identities give e(A)=e(B)=4. In particular again every surplus cut is named.

This is a two-observer transversal trade, not merely a size estimate. In fact the same argument for total surplus below eight already contradicts either parity case.

## 3. Literal edge capacity contradicts the forced cuts
With at most two nonsingleton cuts, any pair of menus can jointly fail at most twice. For any six distinct edges (a pair of menus), the component bank at common failure count F≤2 has only
  nontrivial component sizes (7), F=0, support union7;
  (6), F=1, support union6;
  (6,2), F=1, support union8.
In particular F=2 is impossible. A direct finite partition replay is below. Thus all pairs within a failed cut have joint count F=1; writing each menu's number of edges on one shore as x_i∈{0,1,2,3}, every pair sum belongs to {0,1,5,6}. Consequently all menus concentrate on one common shore, with at least two edges per menu and at most one mixed menu. A cut with six or more failing menus would require at least 17 distinct edges on one shore of size6, beyond its capacity15. No cut can have e≥5.

If A and B are the same cut, all surplus 8 on that cut gives nine failed menus, impossible. Otherwise there are precisely two failed multiplicity-five cuts, since each e≤4 and total e=8. Each of their two sets of five menus contains its own matching menu (pure on its support shore). Hence the common concentrating shores are exactly the literal support sets A and B, respectively. Each has at least 14 distinct menu edges. Their failing-menu sets can intersect in at most one menu, or else a pair would jointly fail twice.

The joint-count bank for the two matching menus also gives |A∪B|∈{6,7,8}; as A and B are distinct, i is 4 or5. At least 14−[15−binom(i,2)] = binom(i,2)−1 edges from each bank are entirely within the common i-site shore. Across both banks these counts can share at most three edges (one menu). Therefore at least
  2 binom(i,2)−5
distinct edges are required in the common shore. At i=4 this is 7>6; at i=5 it is 15>10. Contradiction.

This excludes the entire (2,7,3) eight-surplus mixture, together with any hypothetical smaller-surplus configuration with exactly two matching menus on the same 12-site carrier. Together with the previous six-surplus closure, it is a new independent branch of the conditional rank25 selector programme, not a complete Erdős #151 proof.

## Pair-bank replay
The enumeration deliberately overapproximates component partitions of six distinct simple edges. Necessary conditions are Σ(s−1)≤6 and Σ binom(s,2)≥6. Complete the sizes by singletons to 12 vertices; the number of unordered balanced common failures is half the x^6 coefficient of Π(1+x^s). No assumption of forest component realizability is needed for excluding additional rows.

```js
let rows=[];
function f(n,last,a){
 if(!n){let u=a.reduce((x,y)=>x+y,0),c=a.length;
  if(u-c<=6&&a.reduce((x,y)=>x+y*(y-1)/2,0)>=6){
   let p=[1];for(let s of [...a,...Array(12-u).fill(1)]){let q=Array(p.length+s).fill(0);for(let j=0;j<p.length;j++){q[j]+=p[j];q[j+s]+=p[j]}p=q}
   let F=p[6]/2;if(F<=2)rows.push([a.join(","),F,u]);
  }return
 }
 for(let j=2;j<=Math.min(n,last);j++)f(n-j,j,[...a,j])
}
for(let u=4;u<=12;u++)f(u,12,[]);
rows.sort((a,b)=>a[2]-b[2]);
if(JSON.stringify(rows)!=='[["6",1,6],["7",0,7],["6,2",1,8]]')throw Error(JSON.stringify(rows));
console.log(rows);
```

Archive perspectives: a Walsh top-term register (degree six), the all-context physical pairing test (matching of support to complement), and the named co-partner edge-capacity argument. The proof retains the named supports A,B, not only the two matching menu types.
