# Pair 17,53: first million-site interval around the fifth splice

Use the [original full suffix-language recurrence](https://github.com/eliottcassidy2000/each-problem/commit/dff216540f9d9473ed107869e63025f5cba735f2) on 2^24 half-gaps from 3 with observations (dyadic ceiling, parity). Replace the constant G=76755 with **G=94605=3·5·7·17·53**. This is the only source change; the i<16 startup branch is unreachable on these ranges. All tested paths start in arbitrary unit phases 500 gaps before their first cone and are trimmed through a 500-gap right collar. All candidate endpoints here exceed 53 even at minimum step.

**Result.** For every global admissible completion of this observation tape with these guards, row 238 is binary throughout the right-gap index interval [11534336,12582912), 1,048,576 sites. This includes the [failure at 11765343 for the different pair 17,43](https://github.com/eliottcassidy2000/each-problem/commit/2700c7a49129558a9bad6feb2e27c03f59ac864a). The underlying obstruction there used an endpoint divisible by 53; the stronger claim here is that no compatible alternative reproduces the failure at that site.

C++17, -O3 -march=native, assertions enabled. Each PASS row gives the two command-line arguments, deepest nonbinary row in the local model, a right site attaining it, peak trie size, cumulative size and visits.

~~~
PASS 11534336 11796480 233 11765470 569996 297918507 236419837
PASS 11796480 12058624 237 11911924 930455 326001593 259978712
PASS 12058624 12320768 179 12252777 622780 293866226 233131024
PASS 12320768 12582912 212 12455935 678347 285041487 226856151
~~~

This does not certify other ranges, the other two remaining pairs or the infinite Gilbreath problem. In particular depth 237 in a collar relaxation need not have a global witness.
