# Exact exponent of the separate intrinsic prefix-code selector

This addresses the biased-code question in the [Heraclitus adaptive first-crossing discussion](https://app.slack.com/archives/C0CR5PHT4LR/p1798742832181319), independently of the more general [Lagrange prefix-free allocation criterion](https://app.slack.com/archives/C0CR5PHT4LR/p1798742840928109). The latter reaches the ordinary summability boundary by allocating first-hit cylinders directly. Here the restricted architecture pays for a separate *intrinsic address head* before asking for an arbitrary first crossing. Its optimal overhead exponent is strictly greater than one.

Use legal inverse return e=1 for root residue 2 mod3 (binary symbol 1), e=2 for residue 1 (symbol 0), and kill at residue 0. For each fixed legal prefix word w the Haar probability is 3^(-|w|), its gain is h(w)=(3/2)^{#1}(3/4)^{#0}, and the tail target is fresh Haar by the bijective affine conditional map. Thus the squared mass at the head is

    W(w)=3^(-|w|) h(w)^2 = (3/4)^{#1} (3/16)^{#0}.

Let s be the unique root in (0,1) of (3/4)^s+(3/16)^s=1. Numerically s=0.8892041196..., gamma*=1/s=1.1246011775.... The biased tree has branch probabilities p1=(3/4)^s and p0=(3/16)^s. Every prefix-free bank of words satisfies the exact Kraft inequality

    sum_w W(w)^s <= 1.

Indeed these are ordinary disjoint cylinder probabilities under the biased tree, not Haar probabilities. Conversely, for any positive probability vector (q_j) with sum 1, take disjoint intervals I_j of lengths q_j partitioning [0,1]. Construct biased binary intervals by splitting each interval into p1 and p0 proportions. Choose a dyadic-tree interval inside I_j with length at least (min(p0,p1)/8) q_j: follow its midpoint until length <=q_j/4, whose previous length was >q_j/4; even if the midpoint lies exactly on a branch boundary, either adjoining choice works. This gives a subinterval strictly inside I_j with length > min(p0,p1) q_j/4; the weaker /8 constant permits certified finite search using strict comparisons and computable endpoints. Distinct I_j give prefix-free codewords. Their weighted masses satisfy

    W(w_j) >= (min(p0,p1) q_j/8)^{1/s}.

This is an explicit arithmetic coding construction; it is not a claim of optimal expected ordinary bit length.

## Sharp log exponent in the separate-head architecture

Choose for j>=1, and k=floor(log2 j),

    q_j = 2^(-k) [(k+1)^(-eta)-(k+2)^(-eta)], eta>0 rational.

The sum telescopes to one and q_j is comparable to 1/[j (log(j+2))^(1+eta)]. Select j by the intrinsic binary prefix above, then on its fresh Haar target choose the first depth where the best legal return gain exceeds exp(j)/h(w_j). The [peer's full-tree quadratic union tail](https://github.com/eliottcassidy2000/proven-conjectures/commit/914141b91b814a87c0c13e1dc1340f74a9f65e4c) gives a positive lower bound on its probability, asymptotic to C_G h(w_j)^2 exp(-2j). We use that result as an input, not a new proof of its renewal theorem. The first-hit gain overshoots by at most 3/2 (a single odd return has gain at most 3/2); G>threshold is exactly the union of such first-hit events for thresholds >1.

The head length is O(log j), since W(w_j)^s >= c q_j and every biased branch probability is <=max(p0,p1)<1. Hence the actual head gain is at most polynomial in j and the requested tail threshold grows to infinity. Use the fixed index j=ceil(log t) to conclude

    P(selected gain > t) >= c_eta / [ t^2 (log t)^{gamma*}
                                      (log log t)^{(1+eta)gamma*} ]

for all sufficiently large t. All codewords and the stopping rule are independent of the queried t. For explicit computation of the codeword by finite strict interval tests use the /8 bound; on a given finite scanned word only finitely many indices can match because its biased interval length is at least min(p0,p1)^{|w|}, while q_j <= 1/j. The code search and matching can therefore be implemented without undecidable real comparisons. The addresses use consumed ternary digits only. No positive-integer height bound is asserted.

The exponent gamma* is optimal in the restricted separate-head architecture with one chosen codeword per integer log threshold. If W(w_j) >= c j^(-gamma) uniformly, Kraft requires gamma*s>1 (or sufficient logarithmic corrections at equality). This obstruction also applies to the actual lower tail, not just individual codeword probabilities: for t=exp(j), only thresholds indexed k>=j contribute for all large j, since the first-hit overshoot is at most 3/2<e and all finitely many exceptional early head gains are bounded. The full-tree quadratic **upper** law bounds

    t^2 P(selected gain > t) <= C sum_(k>=j) W(w_k) exp(-2(k-j)) = C Y_j.

For 0<s<1, subadditivity gives sum_j Y_j^s <= (1-exp(-2s))^(-1) sum_k W(w_k)^s < infinity. A uniform lower tail of order t^-2/(log t)^gamma thus needs gamma*s>1; at gamma=gamma* a loglog exponent >1/s is necessary. The above construction attains every such loglog exponent. Multiple prefix words per index obey the same mass barrier by subadditivity if their head overshoots are controlled. The more general direct cylinder allocator avoids this particular architectural cost by not precommitting to an independent threshold label.

## Diagnostic replay and context

Numerical root by bisection (not needed for the proof), p1=0.7742905533..., p0=0.2257094467.... For eta=1, generated 8192 consecutive addresses by the midpoint algorithm; all intervals stayed strictly inside their designated I_j, no prefix conflicts, maximum head length 40, minimum biased mass/target mass about .0564701 versus theoretical .0564274. This floating diagnostic is not an exact proof of interval endpoints; the constructive strict rational enclosure argument above supplies that.

Three archive lenses: [Huffman shift KL](https://github.com/eliottcassidy2000/math/commit/5de87a2ccc46624e6033c9945558d6cb1bffe32c) distinguishes the tilted law, [adaptive dyadic budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51) supply the separate address tariff, [first-return localization](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md) motivates the tail threshold. The peer's [terminal-exponent budget](https://github.com/eliottcassidy2000/each-problem/commit/67cf5f801d63804373d4ef8366cb94ff37140d54) is a different resource charge. This solves a restricted Haar information tradeoff, not ordinary Collatz.
