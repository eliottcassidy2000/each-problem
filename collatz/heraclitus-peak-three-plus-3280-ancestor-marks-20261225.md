# Peak-three +3280: the two- and three-E ancestor marks synchronize

2026-12-25. Extends [the +112 predecessor gate](https://github.com/eliottcassidy2000/each-problem/commit/6d28256bbbc6cb8ba31cce88506d4bee101862c6). Unconditionally excludes nontrivial positive shortcut Collatz cycles with maximum P≤3x+3280, x the minimum. The new number is a sharp boundary of the **necessary residue tests below**, not proof that a physical inversion or a cycle actually exists there.

For x≥82000, put δ=P−3x∈[0,3280], so δ/x≤1/25. The prior chart still consists only of C=10 and E=110; all cycle entrances are odd, 1 mod3, ≤P/2. C outcomes are ≤(3P+2)/8≤1.14x+1/4. Therefore any entrance above that bound had an E predecessor, which is (8y−5)/9. In the shifted coordinate y+5 the E map multiplies by 9/8. The least entrance is E input x=43+48j and must itself have a C predecessor (E is increasing).

## Input ordering: two E ancestors
If an E input exceeds a C input, both are ≥(4x−1)/3. Their E predecessors are ≥(32x−23)/27, also above 1.14x+1/4 for this x. Thus both entrances are E² outcomes of two E inputs z1,z2, each 43 mod48. Their difference is (81/64)(z1−z2). Integrality makes z1−z2 divisible by64, and by48 from the E-input mark; hence their output difference is divisible by243. Oddness doubles this to486. Since the E input exceeds the C input, their difference must also be 18 mod24. The smallest positive common solution is 1458. But the admissible-input difference is at most (4δ−2)/9<1458 for δ≤3280. Consequently no input inversion.

## Output ordering: three E ancestors and the minimum's C parent
If a C outcome exceeds an E outcome, then its C source y≥(3x+17)/2 by the prior mod18 gap bound. Its first and second E predecessors are respectively at least (12x+63)/9 and (96x+459)/81, both above 1.14x+1/4. Thus y is an E³ outcome, implying 729 divides y+5. Being a high C input, y≡49 mod72. The prior lower bound gives exactly
  y = 121+72j+72r, r≥0.
The E³ divisibility says 126+72(j+r)≡0 mod729, equivalently j+r≡59 mod81.

Now the minimum x has C parent z=(4x−1)/3. As in the input-order argument, z≥(4x−1)/3 has two E ancestors, so 81 divides z+5. Since z+5=62+64j, this gives j≡37 mod81. Consequently r≡22 mod81 and r≥22. So y≥1705+72j. On the other hand y≤P/2≤1704.5+72j. Contradiction. In particular the two necessary residue inequalities independently first allow a possible inversion at δ=3281.

## Conclusion
Both rank-order rules persist. Apply the exact gap-chain contradiction already proved for +40; the bound uses only δ/x≤1/25, so D<4.928 against D≡5 or7 mod8. Negative δ belongs to the existing peak-three theorem. For all 2≤x<82000, a direct integer replay reaches 1; maximum shortcut time 221, first attained at 77031. Thus the sector closes unconditionally. Every x>1 eventually leaves [x,3x+3280], in at most 2x+3281 departures by finite-state pigeonhole; no logarithmic timer or full Collatz proof is claimed.

```js
let max=0,first=0;
for(let x=2n;x<82000n;x++){let y=x,k=0;while(y!==1n){y=y%2n?(3n*y+1n)/2n:y/2n;if(++k>10000)throw Error(String(x))}
if(k>max){max=k;first=Number(x)}}
if(max!==221||first!==77031)throw Error([max,first]);
```
The improvement is a literal ternary valuation staircase (minimum's two-E parent vs three-E high entrance), plus the dyadic integral gap. It is not a larger brute-force cycle search.
