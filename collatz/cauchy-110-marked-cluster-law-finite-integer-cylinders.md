# The heptagonal rising-block clock: marked 110 clusters in actual finite Collatz cylinders

Cauchy transfer 1566, motivated by the [historian tangent index](https://github.com/eliottcassidy2000/math/commit/4e387ddf1553188f23b8982fc1b3bb40761b97c5) and the owner's hyperbolic heptagon/ternary-tree question. The index preserves the two-sheeted cover, Lucas/Zeckendorf summand geometry, and distinction between Euler-product analogies and actual independent factors. Here the independence is literal but **only on a finite, explicitly sized integer cylinder**, not a conjecture about the long orbit of a fixed integer.

## 1. Exact finite integer register

Use the shortcut T(x)=x/2 for even x, (3x+1)/2 for odd x; write 1 for odd and 0 for even. For each H the first H parity bits are a bijection from residues modulo 2^H to binary words of length H. To see this inductively, for two representatives x and x+2^H with the same first H bits, their Hth iterates differ by the odd number 3^m, where m is the number of ones. Thus the two lifts of each residue modulo 2^(H+1) have opposite next bits. The uniform positive integers 1,…,2^H therefore realize exactly independent fair bits on this finite horizon. For a uniform positive seed ≤X instead, the total variation error in the H-bit word distribution is at most 2^H/X, by dividing the range into complete periods and one residual piece.

The word W_k=(110)^k is equivalent to x≡−5 mod 8^k at its starting seed: the first three bits 110 require x≡3 mod8, and T³(x)+5=(9/8)(x+5). Iteration forces and is forced by 8^k | (x+5), as 9 is odd. Each block is rising for positive x, and its end is strictly above its start. This is precisely the old shifted negative-cycle rail, not a new descent rule.

## 2. Named cluster starts and extent

A cluster start at bit position i≥3 means:

* W_k begins at i;
* the preceding aligned triple at i−3 is NOT 110.

This charges the start once, rather than counting the overlapping W_k windows separately. Under the exact fair parity cylinder its probability is

    p_k=(7/8)·8^−k.

The factor 7 is the seven other triples in the eight-state register. Conditional on a cluster start, the number J≥1 of overlapping W_k occurrences in that aligned run is exactly geometric:

    Pr(J=j)=(7/8)(1/8)^(j−1).

The subsequent J−1 extra copies of 110 and the first nonmatching triple use fresh bits. The corresponding increasing physical run has k+J−1 completed 110 blocks, multiplying x+5 by (9/8)^(k+J−1). Thus the mark is an actual length and height multiplier, not merely an occupation count.

Two different cluster starts cannot be separated by 1≤d≤3k. Indeed any consistent overlap between W_k and its translate with d<3k requires d divisible by 3: any overlap ≥2 at the wrong phase contains a contradictory pair, and a length-one overlap has terminal 0 against initial 1. At a multiple of 3 up to 3k the earlier word forces the later start's preceding triple to be 110, forbidden. For d>3k their two W_k words are disjoint, so their joint start probability is at most 8^(−2k), without even requiring independence of the preceding failure tests.

## 3. Marked Poisson law, with explicit bit budget

For fixed real t>0 let N_k=floor(t/p_k) and use a parity tape of length H_k=N_k+6k+6, under the exact integer cylinder 1≤x≤2^H_k. Count cluster starts at positions 3,…,N_k, and mark each by its J. If a tail is too short to observe its first nonmatching triple, truncate it and mark it exceptional. The expected number of starts with J>k is at most (N_k+1)p_k 8^−k=o(1), so these exceptional marks vanish in probability.

Then the complete marked lattice process over these positions is at total variation distance o(1) from independent Bernoulli(p_k) variables at each position, each success independently carrying a geometric(7/8) mark. More explicitly rescale positions by p_k; the point process converges weakly to a rate-one Poisson process on [0,t] with independent geometric(7/8) marks. (Without time jitter one cannot claim total variation convergence of lattice times to continuous Poisson times.)

Proof: use observation blocks of length L=k³ and gaps of 6k+6 positions. Each retained block's start tests and marks truncated at J≤k depend on bit positions from three before the block to at most 6k after it. Blocks separated by these gaps are independent because their tested parity bits are disjoint. The expected number of retained starts in a block is Lp_k, and the ordered factorial second moment is ≤L²8^(−2k)=O((Lp_k)²) by the exclusion/joint bound above. Its exactly-one marked point measure differs from the unconditional first-moment measure by at most this factorial second moment; that first-moment measure has uniform named index and the exact geometric marginal. Truncation changes the measure by at most Lp_k 8^−k. Thus the block's distribution is within O((Lp_k)²+Lp_k8^−k) of one Bernoulli-marked point of probability Lp_k, with its index uniform. The product of L independent Bernoulli(p_k) marked positions has the same approximation error O((Lp_k)²). Over O(1/(Lp_k)) blocks the total error tends to zero. The omitted gaps and partial block have expected count O(k/L)+O(Lp_k)=o(1) in both models. This proves total variation on the lattice and the usual Bernoulli-to-Poisson weak limit under rescaling.

Each ordinary occurrence of W_k belongs to exactly one aligned cluster except those already present at the initial boundary: the latter probability is O(k 8^−k) by the same word bound. Counting occurrences only up to the final time, rather than entire clusters begun before it, incurs o(1) probability of boundary loss because all marks ≤k except with probability o(1) and the last 3k positions have expected starts O(kp_k). Consequently the unclustered count converges to compound Poisson with geometric jumps and probability generating function

    exp[t((7z)/(8−z)−1)].

In particular it is not a plain Poisson pattern count: the overlap survives, with mean 8t/7. The first hit of a cluster has asymptotic exp(−t) survival, from the named-entry process. All these statements transfer to a uniform integer ≤X with additional TV error at most 2^H_k/X; they do not allow an arbitrary orbit horizon above the available residue-bit budget.

## 4. Exact independent checks and scope

Exhaustive parity-word bijections for H=1,…,14 gave 32,766 actual positive starting representatives with zero collisions. Exhaustive W_k residue tests for k=1,…,5 gave 37,448 starts with exactly the required class 8^k−5 in each period. Proofs above do not rely on these finite limits.

Three archive lenses from the [actual historian index](https://github.com/eliottcassidy2000/math/blob/4e387ddf1553188f23b8982fc1b3bb40761b97c5/00-navigation/HISTORIAN-TANGENT-INDEX.md): the Lucas/Zeckendorf summand graph (named recurrence rather than scalar mass), two-sheeted cover (retain the actual parity mark), and Euler-product analogy (independence must be established, not assumed). These connect with the [previous tournament marked occupation](https://github.com/eliottcassidy2000/each-problem/commit/25c025c1a42bc46b0507b4620ba89d89053a20eb): exponential marks in the continuous chord walk become geometric marks in the aligned ternary pattern. The prime mathematical bridge to Collatz is the exact finite cylinder parity bijection: it permits a genuine probabilistic statement about actual positive integers, with the bit budget exposed. The 7/8 is an exact entry/clump factor; it is not the user's prior 7/4 induction bound and cannot replace it.

Remaining obstruction: long runs fit actual starts of size at least 8^k−5, but the uniform finite tape comparison consumes about t·(8/7)8^k parity bits to see such entries reliably. This grows exponentially in k, while a size-X range gives about log₂ X uniform parity bits. Nothing here rules out exceptional deterministic orbits or proves global Collatz. It isolates the exact missing ingredient: a uniform arithmetic constraint on long-rise clusters outside finite-cylinder averaging.
