# Five-root ballot fractional hole survives forgetting the root-order inventory

We extend the all-order local saturation through four roots ([90-cut proof](https://github.com/eliottcassidy2000/each-problem/commit/349d2234f055072c143c8aa273781a1154e6d6cb), [independent fractional-basis replay](https://github.com/eliottcassidy2000/each-problem/commit/4741475242b23dd945f5178912208dee41e5ad20)) to a sharp obstruction at five roots, even after projecting away the common inventory.

## Global counterexample

There are three ballots on seven names A,B,C,D,E,J,K. Champion counts are one each for E,C,A and zero for B,D,J,K. Mark A through E; all root-to-root and root-to-outsider win counts are prescribed, neither comparison J>K nor K>J is prescribed.

In lex order (AB,AC,AD,AE,BC,BD,BE,CD,CE,DE), the win counts for the first root in each pair are (2,2,2,2,2,2,1,2,2,2).

For the two unmarked names, require the root-vs-outsider totals in A,B,C,D,E order:

    J: (2,1,2,1,2)
    K: (1,1,1,2,1).

These data have a rational (indeed half-integral) strict-ballot realization, with integer champion/order inventory, but no integer strict-ballot realization even when the inventory is not observed.

### Fractional realization

Use root orders EBACD, CDAEB, ABDCE with their first roots as champions. For J, in each row choose half weight on each of the following two prefix lengths: (1,4), (1,4), (1,5), respectively. For K use the fixed prefix lengths (1,2,3). Each prefix is the set of roots that beats the outsider. If both outsiders occupy the same slot, put them in a fixed order there. Each row now has two half-weight strict complete ballots, with the same original champion. The stipulated root-pair counts are read literally from the three root orders. The J prefix differences after the mandatory champion bits are BAC, DAE, BDCE, in which each root occurs exactly twice; the half mixture gives the all-ones target. K's prefixes are E, CD, ABD, giving the declared count vector.

### Integral exclusion after forgetting the inventory

There are only 3 possible root-order inventories with the specified champion and pair margins. Since the champions are distinct, label each ballot by its champion and enumerate the 24 permutations of its remaining four roots. Of 24^3=13,824 candidates only the following survive. The last columns give all legal triples of prefix lengths for the named outsider (empty table entry means none).

| E champion | C champion | A champion | J placements | K placements |
|---|---|---|---|---|
| EBACD | CDAEB | ABDCE | none | (1,2,3) |
| EBADC | CDAEB | ABCDE | (1,4,3) | none |
| EBDAC | CADEB | ABCDE | (1,2,5), (1,4,3) | none |

Thus none realizes both outsiders. In particular J alone would not give the projected obstruction: the second outsider is a necessary mark for this particular set of root margins and J target. K pins the sole fractional inventory. The first-row conditional J obstruction also has a short direct proof: if its residual A is supplied by BACD, then B already used forces BDCE empty, and E can only come from DAEB, repeating A. If A is supplied by DAEB, D already used prevents BDCE reaching C, so C must come from BACD, repeating A. No integer choice is possible.

For any larger number of marked roots, append new roots below all old roots in every root order and below both outsiders. Enforce zero wins by these new roots against the outsiders and all older roots. Their champion counts are zero. Restricting any putative solution to the seven original names would give a solution, which is impossible. The same half-weight construction extends, so the projected fractional hole persists at every dimension >=5. This does not assert global crown-inventory saturation for <=4, only local saturation there (conditional integer inventory).

For the local layer, one or two rows never suffice to create an integer hole in any dimension: for two rows with fractional chain coordinates p_i,q_i and integral sum, the sum is 0,1,2. Round the first row by p_i>1/2 and the second by q_i>=1/2. Both preserve the prefix condition and their sums exactly. Thus the three-row local five-root witness attains the minimum number of rows.

## Exact replay

```js

const l="ABCDE",targetOrders=["EBACD","CDAEB","ABDCE"],champions="ECA",wJ=[2,1,2,1,2],wK=[1,1,1,2,1];
function* perms(s){if(!s.length){yield "";return}for(let i=0;i<s.length;i++)for(const x of perms(s.slice(0,i)+s.slice(i+1)))yield s[i]+x}
const pairs=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)pairs.push([l[i],l[j]]);
const report=orders=>pairs.map(([a,b])=>orders.filter(s=>s.indexOf(a)<s.indexOf(b)).length).join(",");
const target=report(targetOrders);let candidates=0,rows=[];
function possible(orders,w){let out=[];for(let a=1;a<=5;a++)for(let b=1;b<=5;b++)for(let c=1;c<=5;c++){let s=orders[0].slice(0,a)+orders[1].slice(0,b)+orders[2].slice(0,c);if([...l].every((x,i)=>s.split(x).length-1===w[i]))out.push([a,b,c])}return out}
for(const a of perms("ABCD"))for(const b of perms("ABDE"))for(const c of perms("BCDE")){candidates++;let os=["E"+a,"C"+b,"A"+c];if(report(os)===target)rows.push({os,J:possible(os,wJ),K:possible(os,wK)})}
console.log({target,pairs,candidates,rows});
```

## Bridges

- [Two-root shared balance](https://github.com/eliottcassidy2000/each-problem/commit/07f6f864ea9d8079523bad362192f14846ca04dc). All two-root integer feasibility reduces to a common interval sum; the five-root example has a hidden fractional direction.
- [Oriented cyclic-deck shuffle lattice](https://github.com/eliottcassidy2000/math/blob/d1060649fc18cde951d480c5a8f62e1e398fdda3/research/tournament_c3_block_fiber_shuffle_and_queries_20261214.md): the interleaving of distinguished and undistinguished names has marked precedence relations.
- [Hidden star marginals](https://github.com/eliottcassidy2000/math/commit/98b2aeffdcafc131fe878711bbdc7446e9895622): additional observations may distinguish otherwise identical marginal fiber elements.
- [Anonymous ballot panels](https://github.com/eliottcassidy2000/math/commit/eda1e0ac3644d5277f6f0381eaf3b6cdd79d01bb): exact marked observations must retain joint compatibility, not just each local count.

This is a concrete fractional-versus-integral boundary in strict rank aggregation, not a proof of Chan–Pak, a tournament extremum, or a global geometric 3-to-5 classification.
