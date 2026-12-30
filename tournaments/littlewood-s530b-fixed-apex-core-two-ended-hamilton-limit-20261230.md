# A fixed apex core has a two-ended Hamilton product law

Transfer 1817, reconciled index1553, [Oracle S530b](https://github.com/eliottcassidy2000/math/commit/2aba6874eba6d78e369c8147e1f952c4fdf4f615). This extends the preceding one-apex weighted binary inversion result to any fixed number of apices over a transitive base. It formalizes the two-ended observer and gives an explicit limiting variance for random port relations, including the two-apex case.

## 1. Uniform factorization and stability

Let a tournament have k specified apex vertices and transitive base 1,...,m. The k-apex induced tournament may be arbitrary. For each of k! orders of apices, a Hamilton path selects one of k+1 ordered blocks for every base vertex, and each block is then forced increasing. Incompatible assignments are rejected by the boundary arcs (including actual apex-apex arcs if a middle block is empty).

Put q=k+1, L=floor(m/2). Define F_L to be the probability over independent uniform q-label assignments to the first L base vertices that each of k designated labels occurs and the appropriate named apex points to its first occurrence. Define G_L analogously using the last L base vertices read in reverse, conditioning on each designated label occurring, with its last base vertex pointing to the named apex. The names are fixed; the single undesignated label is filler. Exchangeability of the k designated labels makes F_L and G_L independent of the choice of apex order.

Then for every deterministic choice of ports and core arcs,

    H/q^m = k! F_L G_L + E,
    0 <= E <= 2k k! (k/q)^L.

For the proof use actual labels 0,...,k for the blocks. If every label1,...,k appears in the low L and every label0,...,k-1 appears in the high L, every block is nonempty. Its first occurrence for each outgoing apex boundary is determined by the low prefix, and its last occurrence for each incoming apex boundary by the high suffix. These label experiments are independent. The one unused middle region, if any, is free. On this good event the boundary flags decide all arcs; no apex-apex arc is touched. For each of the two sets of k labels the probability of any missing label is at most k(k/q)^L. Sum over k! orders. This proves the finite uniform error. In particular at fixed k all but an exponentially small relative-to-q^m contribution is a two-ended product.

A single reversed core edge can have an even smaller finite influence. It changes paths only when the two named apices are consecutive, hence the intervening block is empty. Each ordered adjacency occurs in (k-1)! apex permutations and at most k^m block assignments. Positive and negative changes are separately bounded, so

    |Delta H| <= (k-1)! k^m.

Similarly a reversed arc between an apex and base rank j can change only paths where the apex is immediately before or after j. The first-block-position count is bounded by k! k^(j-1) q^(m-j); the last-block-position count by k! q^(j-1) k^(m-j). Absolute change is at most the larger of the two. For fixed k, this quantifies exponential endpoint locality for base ranks distant from both ends.

At k=2 the exact core-edge difference has a simple finite formula. Write I^a_i=1[i->a], O^a_i=1[a->i]. Let
P_ab=O^b_1+I^a_m+sum_{i=1}^{m-1} I^a_i O^b_{i+1}
     + sum_{j<i} I^a_i O^b_j 2^(i-j-1).
Then H(a->b)-H(b->a)=P_ab-P_ba. The count is the same before/after subset proof as the one-apex law, with the left and right boundary using different apices. Only those paths passing directly from one apex to the other are counted in the difference.

## 2. Random ports: limiting moments for every fixed k

Assume all base-apex arcs are independent fair bits. At fixed k and m->infinity, F_L and G_L are asymptotically independent identically distributed variables F,G: append infinitely many independent ports at each end, define the first occurrence of each designated label in an independent uniform q-label word, and evaluate the expectation of the corresponding k independent flag reads. L truncates only the event of a missing label, whose probability tends to zero uniformly. The orientations of the core may themselves be deterministic; their effect vanishes at this scale. Thus H/q^m converges in distribution and all moments to k! FG.

The first moment of F is 2^-k, since for any given first-occurrence vector the k named flag reads are independent fair bits. To compute the second, take two independent uniform q-label words. Let J count the designated labels whose first positions coincide in the two words. Only coincident reads for the SAME named apex reuse a flag bit. Conditional on the two word experiments, the product of their reads has mean 2^(-2k+J). Hence E F²=4^-k E 2^J.

For a fixed set of r designated labels, the probability P_r that all their first positions match in the two words is

    P_0=1,
    P_r=P_(r-1)/(2q-r).

While r marks remain, either both words avoid all r marks (probability (q-r)^2/q²), both hit the same remaining mark (probability r/q²), or the desired matching fails. Summing the geometric wait and applying the same argument to the fresh suffix after a match gives the recurrence. Thus put

    A_k = sum_{r=0}^k binom(k,r)/[(2k+1)(2k)...(2k+2-r)],

where the denominator is the falling product of r terms and the empty product is 1. By expanding 2^J=product(1+indicator) we have E 2^J=A_k. Therefore the limit X_k=k! FG obeys

    E X_k = k! 4^-k,
    Var X_k = (k!)² 16^-k (A_k²-1).

The relative variance tends to euler's e minus 1 as k->infinity AFTER the fixed-k, m->infinity limit: each summand of A_k tends to (1/2)^r/r! and is bounded by that value, using (k-j)/(2k+1-j)<=1/2. Thus A_k->exp(1/2). This sequential limit is not a claim uniform in k,m; interestingly e reappears here in the normalized variance rather than as a Hamilton extremal ratio.

For k=1 the first occurrence has geometric(1/2) law, so F,G are ordinary uniform binary numbers; A_1=4/3 gives variance7/144, as in S530.

For k=2 the law of first positions i,j is symmetric; for i<j it is
W_ij=3^(-i-1)*(2/3)^(j-i-1).
The first-position marginals are geometric(1/3). Their squared sums are 1/5 each, total squared joint weight sum W²=1/20. Consequently A_2=1+2/5+1/20=29/20 and E F²=29/320. The random normalized H/3^m limit is 2FG with mean1/8 and variance441/25600. Unlike k=1, the two reads within one endpoint are not independent; the named joint first-occurrence law is essential.

## 3. Replay and connections

240 seeded small random port/core tournaments with k=2,3 and m=2k,...,8 were checked by exact Hamilton DP, versus the factorized finite lower bound, uniform error and core flip influence. The k=2 consecutive-apex edge difference also matched all applicable checks. The asymptotic proof does not rely on these samples.

- [One-apex weighted inversion/product](https://github.com/eliottcassidy2000/proven-conjectures/commit/ad217bbe80ec07bc7137a72dcd2d02965862642b): binary is the q=2 instance; k=2 ternary introduces joint endpoint moments.
- [Rim-bit symmetry](https://github.com/eliottcassidy2000/proven-conjectures/commit/bdcef802d41a7ffebad0e1d6a43993a3f018acf3): naming the boundary matters even when all inside coordinates are present.
- [Named cycle entropy versus spectrum](https://github.com/eliottcassidy2000/each-problem/commit/28f9d3273be1bbcc0cfdc42adbb94f694376bf61): low scalar spectral reads do not replace the no-repeat physical boundary. The present observer has no repeated base vertices because the labels assign each once.
- [Higher correction to Hamilton asymptotics](https://github.com/eliottcassidy2000/each-problem/commit/d774485499f29cda007166bdd08159c74b0cfb0a) keeps a distinct regime: fixed apex cores can be exponentially insensitive to core edges. This does not settle the deterministic regular-board high-Walsh-degree tail.

This is a fixed-apex-core theorem, not a global Hamilton extremum, Chan–Pak proof, or unrestricted LRC claim.
