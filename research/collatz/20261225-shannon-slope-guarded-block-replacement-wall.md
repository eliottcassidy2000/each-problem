# Slope-guarded equal-duration replacements must be long, with first literal example at total depth 12

[Hadamard's arbitrary-block divisibility](https://app.slack.com/archives/C0CR5PHT4LR/p1798190282455949), [the peer's sufficiency and bounded-token construction](https://github.com/eliottcassidy2000/each-problem/commit/0e600746981376d7ee09f171065a73b82511d631), and [Lagrange's sublinear-width rate barrier](https://github.com/eliottcassidy2000/math/commit/634e0660f248fb9d7b3c348d5b27c7bcca9670c8) all distinguish actual arithmetic collisions from a local observer. Here we add an exact deterministic bound for the slope-guarded regime and a small sharp prefix example.

In shifted primitive variable z=3r+1, one step 2^h z'=3z+2^e, e=1 if h is odd and 2 otherwise. Let q consecutive tokens follow j prior tokens, with block duration E and carry B. Then after the block 2^E z'=3^q z+B. Each carry is positive and

 B/2^E = Σ_{i=0}^{q−1} 3^(q−1−i) 2^(E_i+e_i−E) ≤ Σ_{s=0}^{q−1}(3/2)^s = 2[(3/2)^q−1],

because e_i≤h_i and each subsequent exponent is ≥1. Here E_i is cost before token i. Any alternative block of the same total cost has the same envelope. Their difference must be a nonzero multiple of 3^(j+q+1) to have two primitive starts after the same prescribed prefix, as follows by inverting that common prefix; the difference of the two start shifted coordinates has a factor 3. A guarded prefix satisfies j+E≤floor((j+q)log₂3) since the preceding cost is at least j. Therefore

 **|B−B'|/3^(j+q+1) < (2/3)·2^(−j)[(3/2)^q−1].**

When the right hand side is ≤1, *no strict equal-duration physical replacement is possible*. In particular adjacent token swaps never cut a slope-guarded prefix, for any j; a three-token replacement is impossible from j≥1, and the necessary length grows at least as log_(3/2)(1+(3/2)2^j). Only one of the two compared blocks needs to obey its starting path's slope guard. This strengthens the loose duration bound in the slope-guarded domain without restricting token size.

## Small exact census
Using the maximal-slack prefix of j ones, enumerate every positive composition of q with final sum≤floor((j+q)log₂3)−j. Keep the smallest carry among words passing each internal slope cap and the largest carry among *all* words, independently for each (duration,carry mod 3^(j+q+1)). If the former is smaller, a smaller physical rival exists on a compatible CRT ray. Any other j-token prefix has at least that cost, so the absence of hits with all ones applies to all prefixes. Distinct witnesses with the same key are counted once. For j=0..4 and q≤12, the deterministic inequality skips the impossible cases; the remaining 1,014,880 words give only these nonzero cells:

j=0, q=12: 4 keys, first guarded 1,1,1,1,1,1,1,1,6,1,1,3 versus 1,2,1,2,3,2,1,2,1,1,1,2, E=19

j=1, q=11: 2 keys, first guarded 1,1,1,1,1,1,1,6,1,1,3 versus 2,1,2,3,2,1,2,1,1,1,2, E=18

j=1, q=12: 4 keys, first guarded 1,1,1,1,1,1,1,6,1,1,1,3 versus 2,1,2,3,2,1,2,1,1,1,1,2, E=19

In particular the first total depth admitting a guarded larger source and smaller equal-duration join is 12 (for j=0/1; j≥5 with total depth≤12 is excluded by the deterministic inequality). The earliest example has block words a=(1,1,1,1,1,1,1,1,6,1,1,3), b=(1,2,1,2,3,2,1,2,1,1,1,2). Both total E=19, carries 1,671,650 and 8,048,942, difference 4·3^13. Taking compatible primitive source r=700,927 yields r'=700,923 and common target 710,491. The first word's actual intermediate primitive representatives are

700927,1051391,1577087,2365631,3548447,5322671,7984007,11976011,17964017,842063,1263095,1894643,710491.

All stay above the source after leaving it. The competing word is

700923,1051385,788539,1182809,887107,332665,249499,374249,280687,421031,631547,947321,710491.

All are positive odd and not 5 mod 8; each transition satisfies the shifted equation. Thus it is a literal join, not merely a collision of the final carry. We do not claim the 700927 seed survives our other rival filters; this only measures the block-replacement class and does not certify every prescribed orbit.

## Exact replay
```js
for(let j=0;j<=4;j++)for(let q=1;q<=12;q++){
 if(2n*(3n**BigInt(q)-2n**BigInt(q))<=3n*2n**BigInt(j+q))continue;
 let cap=0;while(2n**BigInt(cap+1)<3n**BigInt(j+q))cap++;cap-=j;
 let mod=3n**BigInt(j+q+1),seen=new Map,words=0;
 function dfs(k,E,B,w,guard){if(k===q){words++;let key=E+":"+(B%mod),o=seen.get(key)||{};if(!o.max||o.max.B<B)o.max={B,w};if(guard&&(!o.min||B<o.min.B))o.min={B,w};seen.set(key,o);return}
  for(let h=1;E+h+q-k-1<=cap;h++)dfs(k+1,E+h,3n*B+2n**BigInt(E+(h%2?1:2)),[...w,h],guard&&2n**BigInt(j+E+h)<3n**BigInt(j+k+1))}
 dfs(0,0,0n,[],true);let hits=[...seen.values()].filter(o=>o.min&&o.min.B<o.max.B);console.log(j,q,words,hits.length);
}
```

Three archive lenses: [two-block endpoint ledger](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe), [fixed/varying Pollock moments](https://github.com/eliottcassidy2000/math/commit/da2fd2de1bb647b92039846503fc18ab00e44b70), [defected resonance ladders](https://github.com/eliottcassidy2000/math/commit/657c77846415430de603e501a042642a7e9a09c2). Each retains a scale or endpoint mark; the bound here is on literal physical replacements, not a general orbit classification.
