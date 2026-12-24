# The order-five selective phase reader has an optimal one-lie fixed bank

Source [conditional phase and prime-pair reader](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/tournament_selective_phase_and_prime_pair_reader_20261209/README.md), specifically its original [literal clock replay](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/tournament_selective_phase_and_prime_pair_reader_20261209/replay.js). Other roots: [aliquot-20 phase decoder](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/aliquot20_base9_tournament_phase_decoder_20261209/README.md), [two-ended packet rank](https://github.com/eliottcassidy2000/each-problem/commit/a5e5830d49ae332a4d2b9c8d85088b9d3a48b570), [optimal Gram erasure bank](https://github.com/eliottcassidy2000/each-problem/commit/605b902984f2787ded374e8de32617dd7563a1b9). The starting canonical tournament node is assumed known correctly. Each later query is one Boolean membership in a selected set of actual edge reports at a single named offset; allow at most one adversarial wrong answer.

## The exact minimal worst-case

For the inherited 10 node fibers of sizes 1,2,10,1,9,9,11,5,13,3 the respective optimal worst-case lengths are
```
0,3,7,0,7,7,7,6,7,5.
```
The very same lengths are achieved by a nonadaptive bank in both the ordinal and aliquot chart, with **all offsets distinct within each fiber** (even if two probes deliberately test the same logical subset). Thus no physical delay is reread. The fixed-bank mean is 415/64=6.484375 bits; the theorem is worst-case optimal per fiber, not optimal average adaptive depth with lies.

The lower bound applies even to unrestricted adaptive queries. A b-question strategy distinguishing m candidates with one possible lie needs m(b+1)<=2^b: use all truth and single-lie transcripts padded to b questions. More sharply, after the first question with yes-set of size u, the two branches have remaining weight m+(b-1)u and m+(b-1)(m-u). A branch weight cannot exceed 2^(b-1). This rules out the sphere-equality optimistic budgets for (m,b)=(3,4),(5,5),(9,6), whose larger branch weights are 9,17,34 versus capacities 8,16,32. All other listed minima follow from the first sphere bound.

For upper bounds use a binary Hamming code with parity columns 1,2,...,L in F2³. For lengths L=3,5,6,7, keep the words whose xor of 1-indexed positions of ones is zero (equivalent to shortening the length-seven code). Any two distinct words differ in >=3 positions because no nonempty xor-zero set has size one or two. Assign the m smallest such words to the phases in increasing numeric order. We use the following explicit chosen words:
| size | length | decimal codewords |
|---:|---:|---|
|1|0|0|
|2|3|0,7|
|3|5|0,7,25|
|5|6|0,7,25,30,42|
|9|7|0,7,25,30,42,45,51,52,75|
|10|7|0,7,25,30,42,45,51,52,75,76|
|11|7|0,7,25,30,42,45,51,52,75,76,82|
|13|7|0,7,25,30,42,45,51,52,75,76,82,85,97|

## Physical realizability, not virtual XORs

At each delay the available query masks on a fiber are exactly unions of the buckets of equal delayed edge labels. Enumerate those unions over all 64 delays. The smaller eight nonsingleton/singleton types have every subset available (as verified for all nodes except the one listed next). At the largest node 41, the aliquot chart has every one of 8192 subsets available; the ordinal chart has 8184. Its eight missing masks, relative to the increasing phases (2,8,14,16,19,25,26,28,35,42,45,49,50), are
```
223,3376,3504,3888,4303,4687,4815,7968
```
The seven needed code-coordinate masks avoid this obstruction. Moreover each row can be assigned a distinct physical delay. Here are the actual offset banks, in least significant code-bit order:
| node | size | ordinal offsets | aliquot offsets |
|---:|---:|---|---|
|0|1|none|none|
|2|2|1,2,3|1,2,3|
|4|10|5,1,6,3,0,11,2|1,3,6,7,5,8,4|
|5|1|none|none|
|8|9|7,2,1,3,0,9,4|6,9,2,3,7,5,0|
|10|9|2,5,3,4,1,9,6|2,4,5,1,6,3,7|
|12|11|1,2,9,6,7,11,4|10,2,6,11,13,4,14|
|40|5|1,0,2,3,5,4|0,1,2,3,5,4|
|41|13|3,10,2,14,17,5,18|3,1,7,15,10,16,9|
|76|3|0,3,4,1,6|0,1,2,4,5|

The yes-set for each offset is the set of edge labels taken by phases whose assigned codeword has that bit one. The exact check verifies it is disjoint from the labels of every corresponding zero-bit phase. This permits replay directly from the original q,bq,canon,bn arrays with no virtual XOR oracle. All computed answer words equal their assigned Hamming words; decoding to the unique word at Hamming distance at most one corrects every admissible response.

The physical yes-sets below give independent literal receipts:
```json
[{"name":"ordinal","id":0,"m":1,"L":0,"queries":[]},{"name":"ordinal","id":2,"m":2,"L":3,"queries":[{"k":1,"yes":[0]},{"k":2,"yes":[0]},{"k":3,"yes":[1]}]},{"name":"ordinal","id":4,"m":10,"L":7,"queries":[{"k":5,"yes":[6,14,5,1]},{"k":1,"yes":[2,9,3]},{"k":6,"yes":[21,18,5,3]},{"k":3,"yes":[26,21,13,8,0]},{"k":0,"yes":[9,10]},{"k":11,"yes":[5,0,1]},{"k":2,"yes":[1,0]}]},{"name":"ordinal","id":5,"m":1,"L":0,"queries":[]},{"name":"ordinal","id":8,"m":9,"L":7,"queries":[{"k":7,"yes":[12,18,6,2]},{"k":2,"yes":[7,9,17,2]},{"k":1,"yes":[6,22,26]},{"k":3,"yes":[14,10,1]},{"k":0,"yes":[7,21]},{"k":9,"yes":[22,18,2,1]},{"k":4,"yes":[0]}]},{"name":"ordinal","id":10,"m":9,"L":7,"queries":[{"k":2,"yes":[5,17,10,3]},{"k":5,"yes":[8,17,14,12,0]},{"k":3,"yes":[6,1,9,12]},{"k":4,"yes":[1,30,17,22]},{"k":1,"yes":[14,30,2]},{"k":9,"yes":[10,17,8,6]},{"k":6,"yes":[0]}]},{"name":"ordinal","id":12,"m":11,"L":7,"queries":[{"k":1,"yes":[7,10,9,17,13]},{"k":2,"yes":[8,3,22,14,18,4]},{"k":9,"yes":[3,22,1,14,10]},{"k":6,"yes":[3,13,26,14]},{"k":7,"yes":[2,6,9,0]},{"k":11,"yes":[1,30,13,12]},{"k":4,"yes":[2,3]}]},{"name":"ordinal","id":40,"m":5,"L":6,"queries":[{"k":1,"yes":[18,21]},{"k":0,"yes":[17,12]},{"k":2,"yes":[13,5]},{"k":3,"yes":[5,26,9]},{"k":5,"yes":[17,10]},{"k":4,"yes":[8]}]},{"name":"ordinal","id":41,"m":13,"L":7,"queries":[{"k":3,"yes":[7,17,14,21,10]},{"k":10,"yes":[18,26,17,5,8]},{"k":2,"yes":[10,18,5,30,13,12]},{"k":14,"yes":[14,30,10,7]},{"k":17,"yes":[1,30,6,18,2]},{"k":5,"yes":[10,30,1,8]},{"k":18,"yes":[10,3,0,4]}]},{"name":"ordinal","id":76,"m":3,"L":5,"queries":[{"k":0,"yes":[18,22]},{"k":3,"yes":[21]},{"k":4,"yes":[22]},{"k":1,"yes":[21]},{"k":6,"yes":[2]}]},{"name":"aliquot","id":0,"m":1,"L":0,"queries":[]},{"name":"aliquot","id":2,"m":2,"L":3,"queries":[{"k":1,"yes":[21]},{"k":2,"yes":[12]},{"k":3,"yes":[9]}]},{"name":"aliquot","id":4,"m":10,"L":7,"queries":[{"k":1,"yes":[7,21,10,2,8]},{"k":3,"yes":[26,17,1,9]},{"k":6,"yes":[21,30,17,0]},{"k":7,"yes":[7,6,14,13]},{"k":5,"yes":[21,5,12,9]},{"k":8,"yes":[10,1,3]},{"k":4,"yes":[17,13]}]},{"name":"aliquot","id":5,"m":1,"L":0,"queries":[]},{"name":"aliquot","id":8,"m":9,"L":7,"queries":[{"k":6,"yes":[3,5,10]},{"k":9,"yes":[6,1,10,9]},{"k":2,"yes":[7,13,14,3]},{"k":3,"yes":[17,22,13,12]},{"k":7,"yes":[30,18,10,2]},{"k":5,"yes":[7,10,6]},{"k":0,"yes":[4]}]},{"name":"aliquot","id":10,"m":9,"L":7,"queries":[{"k":2,"yes":[3,14,6,13,8]},{"k":4,"yes":[21,6,13,26,9]},{"k":5,"yes":[26,13,2]},{"k":1,"yes":[7,3,5,30,10]},{"k":6,"yes":[0,8,9,2]},{"k":3,"yes":[6,13,8]},{"k":7,"yes":[3]}]},{"name":"aliquot","id":12,"m":11,"L":7,"queries":[{"k":10,"yes":[1,0,14,12]},{"k":2,"yes":[9,8,26,5,6,2]},{"k":6,"yes":[26,13,18,10,4]},{"k":11,"yes":[17,18,13,22,9,5]},{"k":13,"yes":[3,1,5,6,12]},{"k":4,"yes":[9,5,18,22]},{"k":14,"yes":[8,12,9]}]},{"name":"aliquot","id":40,"m":5,"L":6,"queries":[{"k":0,"yes":[10]},{"k":1,"yes":[5,9,4]},{"k":2,"yes":[10,17]},{"k":3,"yes":[30,4,13]},{"k":5,"yes":[1,13]},{"k":4,"yes":[18]}]},{"name":"aliquot","id":41,"m":13,"L":7,"queries":[{"k":3,"yes":[17,14,5,18]},{"k":1,"yes":[0,21,5,10,4]},{"k":7,"yes":[21,3,1,9]},{"k":15,"yes":[8,9,10,21,3]},{"k":10,"yes":[3,6,10,9]},{"k":16,"yes":[10,3,30,1,7]},{"k":9,"yes":[1,10,12,4,6]}]},{"name":"aliquot","id":76,"m":3,"L":5,"queries":[{"k":0,"yes":[22,12]},{"k":1,"yes":[14]},{"k":2,"yes":[10]},{"k":4,"yes":[8]},{"k":5,"yes":[12]}]}]
```

The result separates the usual bit-volume bound from an actual view-selection constraint. It parallels the new two-erasures [Gram extension](https://github.com/eliottcassidy2000/each-problem/commit/d1d42c27b1a9e8cad81aa3489867b0f9a63a4cfe): the literal carrier must implement the desired code, not just have enough abstract states. It does not claim that every higher-order phase fibre supports a full Hamming query bank, or that the cubic prime-pair return count is distributed independently.
