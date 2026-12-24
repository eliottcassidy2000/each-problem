# S271 continuation — independent two-ended boundary law and the one-core negative pressure

2026-12-24. Exact fixed-core random-spine limit, and complete negative moment exponents for one core. Not a global Chan–Pak solution or unconditioned theorem for arbitrary random tournaments.

## Source and missing statement

[Session271](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S271.md), [occupied-slot proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session271_predictive_tournaments_20261111/chanpak/PROOF.md) determines the exponential phase r(C,S), bounded log fluctuations and positive moment exponents. [Question 2](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session271_predictive_tournaments_20261111/OPEN_QUESTIONS.md) leaves the limiting boundary distribution and negative pressure open.

Retain exactly its definitions: letter c is a k-bit cross-orientation vector; bit j=1 means core j beats the spine site. For each core permutation p, a Hamilton path assigns every spine vertex to one of its k+1 slots; a nonempty slot requires its first site to be beaten by the preceding core (if any), and its last site to beat the succeeding core (if any). Inside each slot indices increase. An empty internal slot requires the corresponding direct core edge. Denote by (p,A) every feasible nonempty occupied-slot set under letter support S, and by r the maximum |A|. Write I for the finite set of all feasible pairs, I_r for the maximal ones. There are at most k!2^(k+1) pairs.

## Theorem 1: uniform deterministic two-boundary approximation

For each (p,A) with |A|=r, and infinite one-sided letter tape x, allocate slots independently uniformly from A to its successive positions (these auxiliary random slots are independent of the letters). Define L_(p,A)(x) as the probability that every required first-slot bit is legal. Define R_(p,A)(y) for another tape read backward using the last-slot bits. All slots eventually occur almost surely in the auxiliary experiment. The truncated L_l and R_l are the probabilities of these same tests AND seeing every slot within the first l sites. They increase to L,R and their uniform truncation error is at most r(1−1/r)^l by a union bound.

For a finite word w of length m, let x_l be its first l letters and y_l its last l letters in reverse order, with 2l<=m. Put theta=1−1/r. Then

    |H_C(w)/r^m − ∑_{(p,A)∈I_r} L_l(x_l) R_l(y_l)|
       <= 2 |I_r| r theta^l + (|I|−|I_r|) theta^m.

If r=1 take theta=0 and l>=1.

Proof: the contribution of one maximal pair, divided by r^m, equals the probability that uniform iid assignments to A are surjective and satisfy every boundary bit. On the event that every slot occurs in both windows, legality is determined solely by the two windows, which are disjoint; their probabilities multiply. The discarded probability is at most 2r theta^l. All smaller pairs have at most (r−1)^m assignments, including infeasible assignments in that upper bound. This is deterministic in the letter word. No assumption about independent letters is needed for the approximation.

## Theorem 2: the limiting law always exists for iid support S

Let X,Y be independent infinite tapes, each iid with the prescribed letter law with support S. Set

    Z = ∑_{(p,A)∈I_r} L_(p,A)(X) R_(p,A)(Y).

Then H_C(W_m)/r^m → Z in distribution, in fact with a coupling error bounded almost surely by a constant depending only on k times theta^floor(m/2) (exact for r=1). To construct this coupling, take the prefix of X and the reverse prefix of Y of length floor(m/2), filling the possible middle site with an independent letter. The resulting word has the true iid law. Apply Theorem 1 and the uniform truncation bounds. Thus Wasserstein distance and all fixed positive moment errors tend to zero geometrically (for 0<s<1 use the Hölder bound). This is convergence in law, not necessarily almost sure along the original nested prefix process.

Z>0 almost surely. For a maximizing pair with all allowed slots active (as in S271), its first active slot admits arbitrary preceding letters and its last active slot admits arbitrary later letters. Almost surely any fixed finite initialization and acceptance words occur on each infinite tape. There is positive auxiliary probability of assigning earlier letters to the respective extreme slot and forcing the prescribed slot allocations on that finite initializer. Hence at least one L and its corresponding R are positive. The inherited uniform exponential tail of log deficit, by uniform integrability, also supplies convergence of small negative moments and log moments, with all constants allowed to depend on the fixed support probabilities.

If every core bit takes both values somewhere in S, all k+1 slots are allowed for every p, and I_r consists exactly of those full-slot permutations. Thus Z does not depend AT ALL on the core orientation (only k and the letter distribution, including within-letter bit correlations). More strongly, on identical finite cross words and any two orientations of the same k-site core,

    |H_C(w)−H_C'(w)| <= k!(k+1) k^m.

Indeed every full-slot assignment has the same legality on both cores, and at most k!(k+1)k^m assignments leave at least one slot empty by a union bound. Each such assignment contributes a signed difference of size at most one. This is a deterministic coupling, stronger than a leading mean coefficient.

## Theorem 3: one core, explicit product law and almost sure nonconvergence

For k=1 assume bit 1 has probability p∈(0,1). Then r=2. The first condition tests the first occurrence of slot 1 and the final condition the last occurrence of slot 0. Therefore the limit is exactly

    Z = U V,
    U = ∑_{i>=1} 2^(−i) X_i,
    V = ∑_{i>=1} 2^(−i) (1−Y_i),

with independent Bernoulli(p) tapes X,Y. At p=1/2, U,V are independent uniform[0,1] variables, so

    P(Z<=z)=z(1−log z), 0<z<=1,
    E[Z^s]=1/(1+s)^2, s>−1.

In the original growing-prefix process, H(W_m)/2^m differs by O(2^(−floor(m/2))) from the product of the forward truncated binary value U_m and reverse complemented binary value V_m. This follows from Theorem 1 and the truncation error, with finite tapes arbitrarily extended. Almost surely U_m→U and V_m visits arbitrarily close to both 0 and 1 (every finite all-one and all-zero run occurs infinitely often). Thus liminf H/2^m=0 and limsup H/2^m=U almost surely. There is a limiting distribution but no almost-sure convergence; the suffix-driven obstruction is explicit.

## Theorem 4: exact negative moment pressure at one core, any nondegenerate bias

Let q>0, a=max(p,1−p). Then

    lim_{m→∞} (1/m) log E[H(W_m)^(−q)]
       = max(−q log 2, log a).

Proof: write I for the first 1 position and J for the first 0 read from the right, with missing symbols assigned waiting time +infinity. If I+J<=m, their forced distinct endpoint placements fill both slots: assign the preceding sites to slot0, the first1 to slot1, the last0 to slot0, and the following sites to slot1. All m−I−J intervening assignments can be arbitrary. Thus H>=2^(m−I−J). On this event the joint probability of I=i,J=j is exactly p(1−p)(1−p)^(i−1)p^(j−1), by disjointness. The complement event I+J>m is exactly words 0^u1^(m−u) for u=0..m; their tournaments are transitive and H=1. Its probability lies between a^m and (m+1)a^m.

Consequently the negative-moment upper bound is the sum of (m+1)a^m and 2^(−qm) times a weighted finite double geometric sum over i+j<=m. This has exponential rate at most max(−q log2, log a) (polynomial factors at the transition are harmless). The two matching lower bounds are the monotone words and the deterministic upper H<=2^m. This proves the pressure on the entire negative half-line, not only a support-based lower bound.

For q<−log_2 a the normalized random variables (H/2^m)^−q are uniformly integrable: choose q' strictly between q and −log_2 a and use the same finite double geometric sum plus the complement bound for a uniform q' moment. Therefore E[(H/2^m)^−q]→E[Z^−q]. At q>=−log_2 a the limiting negative moment is infinite. Indeed the relevant Bernoulli binary factor has initial-zero run of length l with probability a^l(1−a) before the first one and its value is <=2^−l; the geometric expectation diverges at equality as well. Weak convergence and truncation then imply divergence of normalized negative moments. For p=1/2 this threshold is exactly q=1.

## Evidence and cross-links

99 deterministic controls: for k=1,2, every labeled core and every nonempty support, sampled words at lengths4,6,8; computed exact Hamilton counts via subset DP, explicitly enumerated the auxiliary slot assignments in both windows, and checked the deterministic bound (floating ratios only for the comparison, exact integer path counts). The proof is independent of simulation.

Three archived lenses:
- [S275 complement vs single-flip distinction](https://github.com/eliottcassidy2000/math/commit/b4eb3b6a1f7624dcb180a370ff184b624ecc52c8): a suffix read changes a boundary register while not replacing the whole word; the limiting law does not imply pathwise convergence.
- [S12 power-two chain anchor](https://github.com/eliottcassidy2000/math/commit/c02c211d7131e85c5c69a762289faabab3915130): the exact geometric chain supplies a finite positional read; here the geometric weights come from fair slot-selection probabilities, not a lonely-runner transfer.
- [S48 presentation count and H-descent audit](https://github.com/eliottcassidy2000/math/commit/5ce22d4ecb752c1a38df8bc739aa7751932755fd): a scalar observer cannot identify its physical presentation; here the complete normalized limiting law forgets the core orientation at full rank.
- [Peer's common-lift boundary rounding](https://github.com/eliottcassidy2000/each-problem/commit/1a522bc62fa4e0e5b70164cd97cc061ba5cca07d) similarly distinguishes asymptotic observation from finite decision. The current result is a fixed carrier ensemble law, not native Collatz.

Next: determine the exact negative pressure for the two-core alphabet. The one-core proof reduces all low-growth words to two geometric endpoint waits, but for two cores several maximal slot states may compete. Distributional convergence is now closed for every fixed iid support.
