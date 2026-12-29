# S268: information rate of the actual tournament quotient channel

Transfer 1315, index 1051. [Pinned S268](https://github.com/eliottcassidy2000/math/commit/32363057cfccc59a2840f5c944061bc38b191a3c) treats the metagraph as channel and code, with rate tending to 1/2 and OU rate 2/n. The preceding physical/simple trajectory theorem distinguishes the mechanisms. Here is an actual channel theorem.

Let M=binom(n,2), X uniform on the labeled tournament cube, Y=X⊕Z with Z independent Bernoulli(p) flips per edge. Let U,V be their orbit labels for G=S_n×C2. Then in bits
```
max(0, M(1−h₂(p))−log₂(2n!)) ≤ I(U;V) ≤ M(1−h₂(p)).
```
In particular for every fixed p, I(U;V)/M→1−h₂(p), with error≤log₂(2n!)/M=O(log n/n), uniformly in p. The orbit-code cardinality rate log₂(number of orbits)/M tends to 1, not 1/2.

Proof: relabeling and converse are signed cube isometries, so the noise commutes with G. Thus conditional law of output orbit V given X depends only on U; I(X;V)=I(U;V). By the chain rule, I(X;Y)=I(X;V)+I(X;Y|V). The first entropy loss is at most H(Y|V)≤log₂|G| because each orbit has at most |G| labeled boards. Since I(X;Y)=M−Mh₂(p), the bound follows. Notice losing both input and output names does not charge twice: equivariance makes the input quotient sufficient for the output quotient. Also 2^M/(2n!)≤#orbits≤2^M, giving the code-rate correction. No claim of a linear self-dual code follows from converse symmetry.

For the physical rate-one continuous-time flip walk, independent Poisson edge counts of rate 1/M give p_t=(1−exp(−2t/M))/2. This is the correct channel parameter; it is not the unweighted simple quotient at arbitrary start. For t=(aM/4)log n with fixed 0<a<1, M(1−h₂(p_t))∼ M n^{−a}/(2 ln2)≫log₂(2n!), so I(U;V)∼ M n^{−a}/(2 ln2); thus the channel retains growing mutual information on this time scale. This is not a total-variation mixing threshold: rare events can carry entropy. For fixed t/M the normalized information approaches the entire binary entropy curve instead of a scalar gap.

The [previous trajectory coupling](https://github.com/eliottcassidy2000/proven-conjectures/commit/a5fc50f7757c4156acb30bd96ca7d78cf63fda57) supplies polynomial-length stationary experiment comparison; the current theorem concerns actual physical independent noise. Three archive roots: [metagraph adjacency](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0), [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114), [hierarchical clocks](https://github.com/eliottcassidy2000/math/commit/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee). The [cycle-index truncation](https://github.com/eliottcassidy2000/proven-conjectures/commit/e14f4b6bf550a19c99cbac20146eaf294ad0936d) further sharpens the cardinality overhead, not a mixing proof.
