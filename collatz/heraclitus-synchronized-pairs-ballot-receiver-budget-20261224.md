# Synchronized pairs §§7–8: the all-prefix ballot price sharpens the receiver-height budget

Read *Synchronized pairs in the Collatz map*, Le–Nguyen–Nguyen–Duong, 23 December 2026, printed pp.23–26, §§7–8, from the supplied source (SHA256 7a622fd478760c2c65de277f0149c943540361cffbfdf4dfafc92a6282d58c12). Independent new deduction from its stopping-set and incoming-path proofs, not a proof of Collatz. In §7 distinct first-meeting times are represented by separate incoming paths; repeated-height multiplicity L_b is retained. The stopping set bounds every positive start, rather than a single injective orbit. In §8 the first-crossing cost includes the arrival term E_n, which cannot be replaced by a one-step list. We do not reduce that term.

The new transfer is to apply the existing [Weil fixed-barrier ballot estimate](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/research/weil-collatz-first-crossing-ballot-improves-occupancy-logarithm.md) and [two-ended critical moment](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/research/collatz-two-ended-ballot-critical-moment.md) to the paper's *multiple incoming paths* and actual all-start stopping list. We credit the inherited ballot argument; the new bounds are on the stopping-set cardinality and the receiver sum, not a novel survival estimate.

## 1. Sharply smaller marked survivor bank

Use the paper's p=log_3 2, σ=H₂(p), κ=log_3(p/(1−p)), Q_i=2^i/3^(J_i). For n≥1, Q>1 define retained length-n words by Q_i<Q for all i≤n. Their number satisfies
    R_n(Q) ≪ 2^(σn) Q^κ (1+log Q)/(1+n)^(3/2).
For fixed Q>1 the order 2^(σn)n^(−3/2) is sharp.

For proof tilt the binary word to Bernoulli-p and write S_i=J_i−pi. The survival condition is S_i>−a with a=p log₂ Q. Partition the endpoint S_n+a into bins [u,u+1), u=0,1,... . The first third of the centered tilted walk must survive above −a; the negatively reversed last third must survive above −(u+1). The independent outer block probabilities are respectively O((1+a)/sqrt n) and O((u+2)/sqrt n), uniformly by the flat-barrier estimate. Conditional on both outside blocks, the middle block's binomial mass in an interval of length one is O(n^(−1/2)). For clarity the flat-barrier estimate follows by exiting [0,R] with R=sqrt n from x≥0: optional stopping gives upper-exit probability O((x+1)/R), the square martingale and bounded overshoots give mean exit time O((x+1)R), and Markov handles nonexit by n. For x≥R the assertion is trivial. This bounded-step proof is also contained in the cited archive.

Each tilted word has probability 2^(−σn)(p/(1−p))^(S_n). Unweight the bins and sum the convergent geometric moment Σ(u+2)(p/(1−p))^(−u); the factor (p/(1−p))^a is Q^κ. No probabilistic claim about a fixed trajectory is involved. For the matching lower bound take J_n=ceil(pn). Among the n cyclic rotations of every word with these counts, at least one has all centered prefix sums nonnegative (start at a minimum of cyclic partial sums before the positive total). At least binom(n,ceil(pn))/n distinct words therefore survive even Q>1. Stirling gives the stated lower order. This lower bound is about words, not the minimum possible stopping set.

## 2. Section 7: smaller stopping list and a critical truncated bound

In the supplied source's §7.1, at scale U let n=floor(log₂ U). If Q_i≥4 first occurs at i≤n, the paper's height bound gives T^i v≤U/4+i/3≤U/2 for U≥4. Otherwise the input is itself an exceptional stopping value, but by the preceding bound there are now O(U^σ/(1+log U)^(3/2)) such exceptions (each word has at most two representatives). Repeat on the half scale. Summing the geometric scales (split at sqrt U to bound the small scales separately) constructs a stopping set of size
    O(U^σ/(1+log U)^(3/2))
with the **same exact** deadline D(U)=n(n+1)/2. Include the bounded initial values as in the paper.

Apply the actual proof of Theorem 7.2 with this stopping set. It still charges no more than (1+D(U))² initial positions per stop, and the time-labeled L_b factor is unchanged. The j-th dyadic shell now contributes at most C L_b 2^(j(σ−s))(j+1)^(5/2). Consequently one may replace K_s in (7.1), (7.2), (7.3), and (8.2) by a constant
    K'_s ≪ (s−σ)^(−7/2), σ<s≤1,
rather than the paper's (s−σ)^(−5) bound. At s=σ, **if only heights through U are summed**, the corresponding bound is C L_b (1+log U)^(7/2). This is not a finite uniform infinite K'_σ. These estimates leave the physical receiving-path congestion and periodic multiplicity as explicit factors.

## 3. Section 8: tighter cumulative gap constraints

For the retained smaller starts in [b−3D,b), the paper uses r=ceil(log₂(3D)). At most one starting integer realizes each parity word. Using §1 above instead of just the endpoint count gives
    #retained smaller partners with gap ≤D
       ≪ Q^κ(1+log Q) D^σ/(1+log D)^(3/2).
This bound is uniform even for varying Q (one can also take the trivial minimum with 3D). In the notation of Theorem 8.2 let B=C Q^κ(1+log Q), δ=s/σ. The cumulative weight v_h for gaps up to d_h satisfies v_h≤B d_h^σ/(1+log d_h)^(3/2). Inverting gives
    d_h^s ≫ (v_h/B)^δ (1+log_+(v_h/B))^(3δ/2).
Indeed log_+(v_h/B)≤σ log d_h. Integrating the increasing function v^δ(1+log_+(v/B))^(3δ/2) over each incoming interval, and restricting to v≥F_b/2 for the lower bound, then applying the same inequality (7.2), yields
    F_b^(1+δ) (1+log_+(F_b/B))^(3δ/2)
       ≪ B^δ u_b K'_s L_b (b/9)^s.
This is a new logarithmic strengthening for actual retained weighted incoming lists when F_b/B is large, not a new exponent in (8.4), because Q can grow and the retained weight and arrivals must still be controlled. The original pair-coverage convergence question and large-deadline upper bound remain open.

## 4. Exact finite word replay

Track c_i(j) for exact odd count j after i steps, starting c_0(0)=1. Update by both bits and discard when 3^j≤2^(i−2) for i≥2. This is the literal Q=4 guard; no floating decision. The following exact counts are independently computed:
| n | surviving words | count·n^(3/2)/2^(σn), display only |
|---:|---:|---:|
|8|112|13.06568361|
|16|13682|23.27490025|
|32|280083444|35.82027718|
|64|178407178461570737|45.59480462|
|128|117-bit integer|59.80629858|
|256|238-bit integer|66.33898020|
|512|480-bit integer|73.35496094|
|1000|942-bit integer|75.07972129|
The DP enumerates weighted parity addresses, not actual trajectory samples. The constants in the new estimates are not numerically optimized; the displayed finite ratios do not assert existence of a limit.

## Archive and peer lenses

- [Fixed first-crossing ballot occupancy](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/research/weil-collatz-first-crossing-ballot-improves-occupancy-logarithm.md) proves the precise inherited word bound and distinguishes fixed-time injection from variable stopping times.
- [Two-sided logarithmic barrier](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/research/collatz-recursive-occupancy-ballot-barrier.md) removes the two log-log losses for one injective set; this paper's multi-partner setting instead transfers the flat barrier to a stopping set.
- [Critical moment from both ends](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/research/collatz-two-ended-ballot-critical-moment.md) has a finite critical reciprocal sum on a *single injective orbit*. Here precisely the paper's (1+D)^2 convergence cost prevents identifying that result with the critical multi-partner infinite sum.
- [Euclid's verified residue transport](https://github.com/eliottcassidy2000/each-problem/commit/5feab541beaeea7758771464493a167766d8aa42) narrows the t72 quota through an actual 19-column shared register. This is complementary: no label allocation is assumed inferred from the word list above.
