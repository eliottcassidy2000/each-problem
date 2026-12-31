# Entropy-optimal explicit wide Euler guard reads, even with one arbitrary fault

In the [wide-bank model](https://github.com/eliottcassidy2000/each-problem/commit/b04aca5010be118ec15d4386ce9fd21ee0780d16) take k named odd primes p in (X,2X], k comparable to X/log X. A fixed subset J reports

    log ∏_{p in J} (1−χ_p/(p−1)),   χ_p in {−1,0,1},

with absolute error at most 1/(32X) per report, except for one arbitrarily corrupted report. Recover the ternary vector for every input and every such noise. This is an observation model, **not** a proof of Euler prime existence.

**Theorem.** A deterministic nonadaptive design with polynomial construction and decoding time attains (2 log 3+o(1)) k/log k reports, optimal to first order (natural logs). The main idea is to let some Walsh coefficients fail, repair those symbols **before** descending to the next layer, and never round a whole wide-bin sum to an integer.

We build on detecting matrices ([Lindström](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/6E7EE9DAABF64BF4DF713B20C87F7C8F/S0008439500054813a.pdf/on_a_combinatorial_problem_in_number_theory.pdf)), [short-bin product rounding](https://github.com/eliottcassidy2000/each-problem/commit/441d9c55e76f5dd7cc50a3ffa235af82cc25708b), and the polynomial-evaluation expander of [Guruswami–Umans–Vadhan](https://users.cms.caltech.edu/~umans/papers/GUV-final.pdf). We include the particular lossless-expansion argument needed here.

## 1. Weighted observations and blocks

Scale reports by −X. For w_p=X/(p−1) each honest scaled read differs from Σ w_p χ_p by at most 1/16 for all sufficiently large k: measurement error ≤1/32 and uniform Taylor remainder O(k/X)=o(1). We may discretize first to an additional error ≤1/128, included in the 1/16. Values far beyond the honest range may be clipped. Thus one may use rational readings with polynomial bit cost. All weights are ≥1/2 and ≤2.

Let r=floor(log₂ k−4 log₂ log₂ k), M=2^r, t=ceil(3 r^(3/4)). Use rows x∈{0,1}^r and subsets A of coordinates with a=|A| and |a−r/2|≤r^(2/3). For each A take a symbol for every integer j≥0 with 2^t 3^j≤2^(a−1). Its column is one exactly when x restricted to A is among the first 2^t 3^j even-parity patterns in lexicographic order. The central band contains (1−o(1))M sets by Chebyshev, so a block has

    L = (1+o(1)) M log M / (2 log 3)

columns. Pack B=ceil(k/L) disjoint blocks, padding with known zeros at the end. Assign the primes in each A-group in **nondecreasing w** with increasing j. Each row in each block is a subset read. Here B grows polynomially in r, tends to infinity, and BM=(2 log 3+o(1))k/log k.

For each row add O(log B) reads of disjoint-block unions using distinct binary labels on the blocks, each label of weight at least two, one check per bit. Form check minus sum of received data. With all honest readings its magnitude is ≤(B+1)/16. Flag magnitudes >B+1. A bad check alone causes at most one flag. If at least two flags occur, the faulty datum has error magnitude >15(B+1)/16, so all the syndromes for its label have large magnitude (not necessarily above the original threshold). Identify its label using magnitude >(B+1)/2 **after** that trigger; add any one of its signed syndromes to that datum. If at most one flag occurs, any faulty datum already has magnitude of error ≤2(B+1), since otherwise every bit of its label flags. This leaves all primary data with error ≤2(B+1), costing o(BM) checks. A sole fault in a later auxiliary read causes no primary difficulty.

## 2. Descend through Walsh layers

Take a in decreasing order inside a block. Subtract all previously **corrected** larger layers using their exact rational weights. For each A of size a take the normalized Walsh coefficient of the residual data (average over x with the parity sign on A). Every remaining column not based on A misses at least one bit of A and cancels. The coefficient is

    2^(t−a) Σ_j 3^j w_{A,j} χ_{A,j} + noise.

In the sum, two distinct words whose highest differing digit is j are separated by at least

    3^j w_j − 2 Σ_{i<j} 3^i w_i ≥ w_j ≥ 1/2.

Hence nearest-word decoding (ties arbitrary) is correct if the coefficient error is < 2^(t−a)/4. Even plain enumeration takes polynomial time since each group has O(log k) symbols. By normalized Parseval the sum of squared coefficient errors is at most 4(B+1)², even for adversarial correlated reading errors. Thus at most 64(B+1)² 2^(2a−2t) groups fail this layer. Even counting all their digits as wrong gives at most

    s = 2^(r−ceil(r^(3/4)))

symbol errors for all sufficiently large r, since 2a≤r+2r^(2/3), t≥3r^(3/4) and B is polynomial in r. Keep padding fixed. The next step corrects this sparse vector before any further Walsh subtraction.

## 3. Explicit sparse checks for each block and layer

Use K=4s. Construct a bipartite graph of degree q on the left, with one left vertex per symbol in this layer, in which every set of ≤K symbols sees at least 0.95 q times its size in distinct neighbors. Each right vertex gives one more subset read, of those symbols alone. These checks are all fixed before reading anything.

Here is the construction and size proof. Set q=2^ceil(√r), n=ceil(log_q(max(2,L))), h=floor(q/(1000 r²)), l=ceil(log_h K), for sufficiently large r. Label the left vertices by distinct polynomials f over F_q of degree <n. Choose a monic irreducible E of degree n. Write f_i for the degree <n representative of f^(h^i) mod E for i=0,…,l−1. The q neighbors are

    (y, f_0(y), …, f_{l−1}(y)),  y∈F_q.

There are at most q^(l+1) ≤ K·2^O(√r log r) right vertices, using log₂ h=√r−O(log r). Even over all O(r) layers this is o(M) per block. Construction is polynomial: fields and irreducibles can even be obtained by exhaustive enumeration and trial division, since q^n ≤ q·max(2,L). Powers are computed by modular multiplication.

For a set of u≤K left vertices with fewer than 0.95qu neighbors, interpolate a nonzero polynomial Q(Y,Z_0,…,Z_{l−1}) vanishing there, using Y-degree <floor(0.97q) and the u monomials in Z with exponents the l base-h digits of 0,…,u−1. There are more coefficients than constraints. On each chosen f the substitution Z_i=f_i(Y) has degree <q since lhn<0.02q for large r. It vanishes at all q points, hence identically. Divide all coefficients of Q by their maximal common power of E(Y); substitution still vanishes identically in the polynomial domain. Reduce modulo E, then substitute Z_i=Z^(h^i). The distinct digit codes leave a **nonzero** polynomial in Z of degree <u over F_q[Y]/E. It has the u distinct chosen residues as roots, a contradiction.

## 4. Decode the sparse errors without an oracle

At the current guess count auxiliary checks in this layer with absolute residual >1/4. While possible, change one guessed ternary symbol to decrease that count by at least q/2. Test all single changes if necessary.

Initially at most qs+1 checks fail. Thus there are at most 2s+2/q changes; throughout, at most 4s symbols disagree with truth. If u>0 still disagree, at least 0.9qu incidences go to neighbors with a unique error (each nonsingleton neighbor costs at least half its incidences in expansion loss). Some bad symbol has at least 0.9q such neighbors. In every honest singleton check, the error size is ≥1/2 before correction, up to the reading noise, and zero afterwards up to that noise. Fixing that symbol reduces the fail count by ≥0.8q−2 even allowing the one arbitrary report. This beats q/2 for large q. At truth at most one check fails. Thus the greedy algorithm stops exactly at truth. Induction completes all layers with polynomial work. No exact comparison of an unknown real logarithm to a grid boundary is required.

## 5. Converse

With independent uniform ternary inputs, round each exact scaled log sum to a grid of mesh 1/32. This is allowed noise with no fault. Its grid index has variance O(k), since before rounding it is a sum of independent bounded contributions and the rounding changes it by O(1). Its entropy is at most (log k)/2+O(1): add independent uniform noise on a unit cell and use the Gaussian entropy bound. All the rounded reports together must carry k log 3 nats. Subadditivity proves the matching lower constant. This lower bound concerns the full ternary input model, not inference from an already given integer N.
