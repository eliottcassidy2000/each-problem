# CD depth-three finite span certificate

Follow-up to [transfer 943](https://github.com/eliottcassidy2000/each-problem/commit/279e590235520e1318f65de12f368a87a26edf6d).
For standard Cayley–Dickson dimension D, let E_i=L_ei, i=0,…,D−1. Each E_i is a signed XOR permutation. The span of products of at most k factors is the sum over g=0,…,D−1 of disjoint physical matrix supports {(g xor x,x): x=0,…,D−1}. On each support we only need a D-column sign-vector bank. Padding by E0=I accounts for shorter words. For depth 2 the row (i,j) with i xor j=g is T[i,j xor x]T[j,x]. For depth 3 it is T[i,j xor h xor x]T[j,h xor x]T[h,x], where h=g xor i xor j. T is the signed basis product table from the doubling rule.

Exact rank checks modulo 101:

| D | depth 2 mod 101 | depth 3 mod 101 |
|---:|---:|---:|
| 8 | 29 | 64 |
| 16 | 114 | 256 |
| 32 | 415 | 1024 |
| 64 | 1532 | 4096 |

Every individual depth-three bank has full rank D, hence the real span is the full matrix algebra in all four cases. This establishes a depth at most three for these dimensions, even beyond octonions. At D=16 rational elimination additionally verifies the depth-two ranks 1,6,6,6,6,6,6,6,8,9,9,9,9,9,9,9, sum 114. Thus three is strictly necessary in this dimension. The modular numbers at D=32 and 64 are lower bounds on depth-two rational ranks, not claimed exact. For D=8 the Clifford anticommutation proof gives exact depth-two dimension 29.

The grouped rank certificate avoids forming a D²-column dense matrix, and applies in the physical input/output basis. Replay: [Python code](https://github.com/eliottcassidy2000/each-problem/blob/0f46774adc5dd6080ba6466ac01350b846f242c9/abstract-algebra/cauchy-cd-depth-three-rank-replay.py). Independently exact signed-permutation elimination produced the same rank counts. No claim at untested dimensions, and no result about a trained neural network.
