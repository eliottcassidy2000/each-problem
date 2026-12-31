# S332 transfer: Gray/interplane Pascal derivatives, sharp linear optimality and exact wire-size boundary

Source [S332 bincompress.py](https://github.com/eliottcassidy2000/math/commit/62316e933c8aa2c4cfd022829fecec17672a32a6), actual full source read. The corrected whole-ring predictor is reversible on admissible inputs, and the 21 small roundtrip examples are author-reported. Its compression layer currently serializes raw tuple patterns using pickle, not the combinadic functions (which are defined but not used). Do not unpickle untrusted files. A validated length/rank representation would be needed for trusted-content-independent file decoding; no execution of the historical pickle loader was necessary for this result.

## The actual byte wire fails first at side 65

compress_matrix stores scores via bytes(scores), whose entries must lie in 0..255. For N<=64 the largest complete centered ring has size <=248; for N=64 the final clipped ring has size 127, so every legitimate score fits. For N=65, exactly the complete ring k=32 has 256 sites. Set those sites to one and every interior site to zero. The causal predictor on this ring sees only zero neighbors, so its score is 256. bytes(scores) necessarily raises ValueError. This is the first square size having a valid binary counterexample to the archive's score serialization, distinct from the header's later 16-bit size limit. A safe general wire needs variable-length validated scores (or bit widths ceil(log2(l+1))) plus exact ranks with ceil(log2 binom(l,w)) bits and checked dimensions; the shell sizes are deterministic so redundant raw pattern lengths and untrusted pickle are unnecessary. Exact codec bit costs remain subject to the [minimax code tariff](https://github.com/eliottcassidy2000/each-problem/commit/264c6a2491a3411e7270156560687bece654c608).

## Exact Pascal/Gray variation law

Write b bits as x in F2^b (LSB index 0). Let S shift right by one bit, S e_i=e_(i-1) for i>0, S e_0=0. Gray conversion is I+S. The archive's subsequent inter-plane prediction, top bit fixed and each lower residual XORed with previous Gray plane, is another I+S. Thus the actual two-stage bit transformation is (I+S)^2=I+S²: a two-step parity derivative along the bit index, not two independent entropy reductions.

For a complete increasing intensity ramp 0,1,...,2^b-1, define V_r(b)=sum over consecutive intensities of the Hamming distance after (I+S)^r. For EVERY integer r>=1 there is the exact formula
V_r(b)=sum_{0<=j<b: j & (r-1)=j} (2^(b-j)-1),
where & means bitwise AND. The condition says that j is a binary submask of r-1.

Proof: at increment t->t+1 the original XOR carry vector is c_k=e_0+...+e_k with k=v2(t+1), and there are 2^(b-k-1) occurrences of that k. Gray takes c_k to e_k. The remaining r-1 derivatives send it to sum_j binom(r-1,j)e_(k-j) modulo2, truncated at j<=k. Over F2 the odd coefficients are exactly the submasks of r-1, by the product expansion (1+X)^(r-1)=product over set bits a of (1+X^(2^a)). Thus sum the variation first over j then k>=j, yielding sum_(k=j)^(b-1)2^(b-k-1)=2^(b-j)-1. This is an actual Rule-90/Pascal layer on the intensity derivative, not an arbitrary sequence coincidence.

For b=8 the first eight transformed total variations are
r=1: 255
r=2: 382
r=3: 318
r=4: 476
r=5: 270
r=6: 404
r=7: 336
r=8: 502
Binary without transform has 2^(b+1)-b-2=502. Gray alone is 255, and the source's double transform is 382. Thus on this literal ramp the added transform increases total bit transitions by 127 compared with Gray, while still reducing them compared with raw binary. No universal monotone benefit follows. This is an edge-variation observable on an ordered full intensity ramp, not a proof of actual two-dimensional file compression ratios.

## Sharp characterization of ALL optimal invertible linear maps on the complete ramp

Every bijective transformation of intensity words has at least one changed bit at each increment, hence total variation >=2^b-1. For an invertible LINEAR transform A over F2, equality iff A=P(I+S) for a permutation matrix P. Indeed every carry vector c_k occurs, and to achieve equality each A c_k must be a standard basis vector. The c_k form a basis and A is invertible, so the b output units must be distinct. Gray already sends c_k to e_k; composing with the unique permutation matches A on a basis. This is the entire linear optimum class, not just one successful axis choice. Among the derivative powers r>=1 the optimum occurs exactly when r-1 is divisible by the smallest power of two >=b (no nonzero submask <b), at which point the effective map itself equals Gray modulo the nilpotent shift. Hence the deeper power never yields fewer adjacent changes; its nontrivial extra Pascal pulses are genuine defects relative to that specific objective.

Exact replay for every b=2..10, r=1..2b by enumerating ALL consecutive intensity pairs and computing bitwise powers, zero formula failures. Archive lenses: [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), [curried dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [parity eigenspaces](https://github.com/eliottcassidy2000/math/commit/19cc0b0fe0d6d50f6c9052b61f969e1fb740b4c1). The Gray optimality is a literal signed-binary carrier theorem with known ordering, not a proof of integer Gilbreath, Collatz, or universal compression.
