# Anchored wall: a fixed situated chart does not replace consecutivity

**Status: partial obstruction.** Gilbreath asks that the first entry of every positive absolute-difference row of the consecutive primes starting at 2 be 1.

[Proof and finite replay](https://github.com/eliottcassidy2000/math/blob/e1116f49c31b5a30be536f30b16d27aa621f703f/research/gilbreath_actual_wall_last_prime_mod4_chart_countermodel_20261214.md) · [Method card](https://github.com/eliottcassidy2000/abstract-structures/blob/e2616a194b5cfc0342eb46bc8fc2ee5fc1469342/cards/marked-ray-escape/gilbreath-last-prime-situated-chart-fiber.md).

* Keeping every preceding prime, replacing terminal 23 by prime 31 preserves all input residues mod 8, all situated mod-4 cell values, and the earlier exact wall, yet the depth-seven apex changes from 1 to 5. The replacement skips intervening primes. On the genuine reference wall, infinitely many depths allow unbounded last-gap replacements preserving the whole mod-4 chart.
* With only the original mod-4 top residues required, every mod-8 wall profile is possible on a positive integer tape with the exact first gap 1 and the entire situated mod-4 chart fixed. This does not assert prime realizability.
* At larger binary precision, the first negative fold on the last-input path whose height is not divisible by half the modulus gives an explicit upper limit on replacements.

**Next test.** Keep the top inputs modulo 8 as well as the situated mod-4 chart. Invert the right-edge scalar folds and determine when a bounded alternative next label changes the lift. Distinguish an arbitrary larger prime in a congruence class from the immediate next prime. The general prime-gap cap and scale-sensitive parity and odd-prime run estimates are still open.
