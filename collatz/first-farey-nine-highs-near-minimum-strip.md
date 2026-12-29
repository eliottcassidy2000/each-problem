# Nine highs in the first Collatz candidate's near-minimum strip

The [nine-high minimum certificate](https://github.com/eliottcassidy2000/each-problem/commit/c73cbb61a52a81d404f0e96fb942a1e6af8d7177) extends to every window starting at any x with μ<=x<=1.0115μ, for the same first 012 Farey candidate. The exact first positive cut of the 48-site tape is 1191647651/72057431991, attained at index 41. With eps=10^(-9), the rational bound ln2>0.693147180559 and e^t>=1+t+t²/2 prove 2^(cut−eps)>1.0115 by integer comparison. Therefore every start in this strip stays in the first phase tape for all 48 sites, even allowing the previously bounded cumulative phase drift. The start has no drift at index zero. At positive indices the first and last cuts stay separated from the interval by more than the drift margin.

The global height cap μ<1.245258M, M=2^71, gives x<1.2596M, since 1.245258*1.0115=1.259578467. Replay the linked one-tape code with starter upper bound `1259600n*M/1000000n`, still `scan(48,8)`. Result:
```json
{
  "L": 48,
  "d": 8,
  "nodes": 75934298,
  "pruned": 1584161,
  "tested": 12159266,
  "descended": 8106154,
  "nonunit": 4053112,
  "maxSteps": 20,
  "hit": 0,
  "unresolved": []
}
```
All 8,106,154 unit seed-prefix encounters descend below M in <=20 additional shortcut blocks; the others are multiples of three. This proves the near-minimum assertion, not nine highs at every low start or a cycle exclusion. Raw phase near zero alone does not guarantee a low octave, so no unconditional density of such starts is asserted here.