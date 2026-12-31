# Seven-prime Sierpiński cover and a structural quotient obstruction

The [actual normalized strong tournament founder](https://github.com/eliottcassidy2000/each-problem/commit/9bcb4302b254ef15fb1759cf9a7a02f10dd43d51) gives H_a=K(78557·2^(a+33)+1), K=531470743829690608125. It does not construct a free action on the paths or a quotient witness set.

The usual finite covering congruences can be independently checked by successive modular doubling of 78557. For exponent n:
p=3, order2, n=0 mod2;
p=5, order4, n=1 mod4;
p=7, order3, n=1 mod3;
p=13, order12, n=11 mod12;
p=19, order18, n=15 mod18;
p=37, order36, n=27 mod36;
p=73, order9, n=3 mod9.
Their lcm is 36, and every residue 0…35 is covered (private residues 0,5,7,11,15,27,3 certify each listed prime is necessary for this bank). For n>=1 each divisor is smaller than 78557·2^n+1, so these are composite; this is not minimality.

There is an exact obstruction to recovering this covering by merely asking whether p divides the raw witness count. Six of the seven covering primes already divide the fixed K: 3,5,7,13,19,37. Meanwhile K≡51 mod73. Thus six raw primes are unable to distinguish the marked exponent class even when the normalized term is not divisible. Only the 73 sector can be read directly by divisibility of raw H_a. For each covering prime the correct necessary and sufficient exact scalar condition is p^(v_p(K)+1)|H_a, not p|H_a. The residue-specific extra valuation is what a free-action or orbit certificate would need to capture beyond the fixed founder's multiplicity. This separates denominator cancellation in the two-color ratio from the later prime-cover test.

No actual free action producing normalized path witnesses is asserted. The obstruction does not rule out constructing such an action; it specifies what its prime-power orbit size must achieve on the raw set. Neither the five outstanding smaller multipliers nor the bare normalized Hamilton counts are resolved here.
