# Exact unequal-letter capacity for the two-stage inverse-gain selector

Use the actual 3-adic legal odd inverse return y -> (2^e y-1)/3. On the residue 2 mod3 choose minimal e=1 (symbol 1), on residue 1 choose e=2 (symbol 0), on residue 0 kill. Conditional on either successful symbol the next target is Haar, by the affine unit map after dividing out the observed ternary digit. So a finite binary head word w of length l has Haar probability 3^-l and gain h_w=(3/2)^#1 (3/4)^#0. Its critical squared mass is
W(w)=(3/4)^#1 (3/16)^#0.

The [independently audited full-tree union law](https://github.com/eliottcassidy2000/proven-conjectures/commit/914141b91b814a87c0c13e1dc1340f74a9f65e4c) gives P(G>t)~C_G/t² with C_G>0. The following is an explicit architecture-specific improvement for prefix-coded threshold selectors.

Let sigma in (0,1) be the unique solution (3/4)^sigma+(3/16)^sigma=1, and gamma*=1/sigma (approximately sigma=.8892041196459064, gamma*=1.1246011775094). The unequal-letter Kraft inequality for any prefix-free set of head words is sum_w W(w)^sigma<=1, because the transformed weights are precisely Bernoulli cylinder probabilities q_1=(3/4)^sigma, q_0=(3/16)^sigma.

For every epsilon>0 choose disjoint intervals I_j in [0,1] of lengths p_j proportional to 1/[j log^(1+epsilon)(j+1)] (j>=2), with total <=1. Split [0,1] recursively into Bernoulli cylinders in proportions q_0,q_1. Inside each I_j choose one cylinder whose length is at least c_sigma p_j: follow its midpoint until cylinder length first falls below p_j/4; that cylinder fits inside and has length >q_min p_j/4. A boundary tie is harmless; the construction can instead search for a strictly interior cylinder with length >q_min p_j/16, giving a finite effective search using strict rational approximations to the q's. By disjointness the selected head words are prefix-free. Their lengths are O(log j), since a cylinder of length at least c_sigma p_j cannot have depth beyond O(log(1/p_j)) for q_max<1. Therefore h_j is polynomially bounded above and below in j, and
W_j >= c p_j^(1/sigma).

The decoder reads actual ternary inverse digits until it recognizes the chosen prefix codeword w_j, then from its fresh Haar endpoint uses the first depth at which an odd-return list has gain >e^j/h_j, selecting a best such list. This is a single fixed selector, not a new test chosen for the query threshold. The first-crossing event is the full-tree union event G>e^j/h_j: any word crossing after a string of even returns has already crossed at its last odd return, since evens reduce gain. For any fixed positive target threshold the test at each odd depth is finite (a crossing bounds the sum of exponents), and all relevant guards are determined by exactly that many ternary digits. Its overshoot at the first odd depth is at most 3/2 of the threshold because a further odd return contributes at most 3/2. Thus actual selected complete gains on code j lie in (e^j,1.5e^j], and their probability is asymptotic to C_G W_j e^-2j as j->infinity. This uses fresh Haar after each head, not any independence among the candidate lists within the tail.

For t large choose j=ceil(log t). This proves the fixed-selector lower bound
P(selected gain>t) >= c_epsilon t^-2 (log t)^-gamma* (log log t)^-((1+epsilon)gamma*).
In particular every pure power gamma>gamma* is achievable, unlike the symmetric-code power 2 log_2(16/3)~4.83. This is an explicit prefix architecture, with a simpler closed-form construction than general overlapping first-hit cylinder allocation.

## Optimality within exactly this two-stage prefix architecture
Consider ANY prefix-free head assignment of one word per integer scale j, followed by the same marked first-crossing rule targeting e^j/h_j (assume these thresholds eventually tend to infinity; equivalently use the regime where the union-tail comparison applies). At t=e^k, only indices j>=k can contribute, by overshoot<e. Hence
e^(2k) P(selected gain>e^k) <= C sum_(j>=k) W_j e^(-2(j-k)).
Even if one allows multiple head words per scale, with thresholds uniformly large at large j, the same formula holds summing their individual weights. For 0<sigma<1 apply subadditivity of x^sigma:
sum_k [e^(2k) P(selected gain>e^k)]^sigma <= C^sigma sum_j W_j^sigma sum_(k<=j) e^(-2sigma(j-k)) < infinity.
For multiple words replace W_j^sigma by upper bound sum of the individual sigma powers. The unequal-letter Kraft bound gives the finite sum.

Thus a uniform t^-2(log t)^-gamma lower bound in this architecture requires gamma>gamma*: the harmonic boundary diverges. At gamma* the additional log-log penalty is necessary in the analogous sense (beta>1/sigma). The displayed construction approaches both sharp boundaries. It neither contradicts nor asserts optimality for more general adaptive schemes that allocate overlapping tail first-hit cylinders directly. The general stopped critical squared-mass obstruction remains separate.

Archive lenses: [Huffman shift KL](https://github.com/eliottcassidy2000/math/commit/5de87a2ccc46624e6033c9945558d6cb1bffe32c), [adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [physical seven-power returns](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60). The exponent is a weighted prefix capacity (binary letters priced by actual odd gains and ternary probability), not a numerical identification or physical descent theorem.
