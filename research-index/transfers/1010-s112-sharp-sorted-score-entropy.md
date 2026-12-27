# Pass 1010 — exact Periodic Table correction and sharp entropy of the sorted score shadow

Source [Opus March 21 S112](https://github.com/eliottcassidy2000/math/commit/dbc49c96f096c539e04aa2fdb614cd873c4ed683), index746/raw747. Read the [archived catalogue code](https://github.com/eliottcassidy2000/math/blob/a91ab01aaf30aa1bc472d7a9cb862f3c83d3c4ff/04-computation/tournament_catalogue_s112.py). It counts one cyclic support, rather than all directed cycles on that support, as c5 (its explicit break after the first permutation). The source also equates the dimension of a class-space quotient with the variance explained of H; that is not an identity. We correct the finite data and close a genuine sharp entropy question left by [pass999](https://github.com/eliottcassidy2000/each-problem/commit/71a31ff41c5ff3493c280eb63835174480ca2eef): the sorted outdegree histogram has Shannon entropy of order sqrt(n)(log n)^(3/2) bits, not merely an upper bound of that order. This gives the mathematically precise information loss, distinct from OCR.

## 1. Exact all-order entropy rate of the sorted score multiset

Theorem. In a uniform labeled n-tournament, let S_n be the sorted integer score vector (equivalently its multiplicity histogram). There are absolute positive constants c,C for which, for n sufficiently large,
    c sqrt(n)(log_2 n)^(3/2) ≤ Ent(S_n) ≤ C sqrt(n)(log_2 n)^(3/2).
The same order holds in the uniform ordinary isotype model. The proof of the lower bound is an exact independent matching-contact construction and does not assume the full labeled degrees are independent.

Upper bound: pass999 proved this; for completeness, marginal degrees are Bin(n−1,1/2). Hoeffding followed by a union bound puts all degrees in an interval of width O(sqrt(n log n)) except probability O(n^-3), choosing a sufficiently large absolute coefficient. On that event the number of possible histograms is at most the stars-and-bars count binom(n+w,w) for w=O(sqrt(n log n)), log of order w log n. On the complementary event the histogram still takes at most binom(2n−1,n−1)<4^n values. Include one bit for the event indicator. This proves the upper bound without ignoring the rare tails.

Lower bound, retain a literal matching. Fix a matching covering b=2 floor(n/2) vertices. Expose and hold fixed every arc except the matching arcs. Let a_i denote the exposed outdegree of matched vertex i; each is marginally Bin(n−2,1/2). If n is odd the unmatched vertex's score is fully exposed and adds a fixed term to the histogram. For each pair {i,j} leave its edge as one independent fair bit. In the final score CDF F_k=#{vertices of outdegree ≤k}, this bit chooses whether to remove one unit at threshold a_i or one at a_j, since exactly one of the two scores increases by one. The exposed baseline CDF is known. Hence the random remaining CDF, conditional on the exposed board, is exactly the endpoint-load vector of a multigraph on threshold integers 0,...,n−2: place one edge joining a_i to a_j for every matched pair, and choose one endpoint by a fair coin. A loop is deterministic. This is a literal projection of the existing random orientations, not an auxiliary independent-score model.

We prove that the graph has sufficiently many high-incidence threshold vertices on average. Let N_k=#{matched i:a_i=k}, p_k=Pr(Bin(n−2,1/2)=k), μ_k=b p_k. For two matched vertices in the same pair the exposed scores are independent (their mutual edge is unexposed). For two vertices of different pairs their exposed degrees share exactly the one mutual edge. Conditional on that bit the remaining incident-edge sets are disjoint, hence independent. Writing p'_j=Pr(Bin(n−3,1/2)=j), the two conditional probabilities of a particular equality to k are p'_k and p'_(k−1), in opposite orders. Therefore
   Cov(1[a_i=k],1[a_j=k])=−(p'_k−p'_(k−1))²/4≤0
in the latter case, and zero in the former. It follows exactly that Var(N_k)≤μ_k.

At the same time the expected number of loop incidences at k is b p_k² because a_i,a_j in each free pair are independent. Let d_k be the number of nonloop incidences, so d_k=N_k−2·(#loops at k). Chebyshev and Markov imply
   Pr(d_k < μ_k/4) ≤ 4/μ_k + 4 p_k
by first retaining N_k≥μ_k/2 and then bounding the probability of losing ≥μ_k/4 to loops. This bound is valid for every k.

Now restrict k to the central interval |k−(n−2)/2|≤c0 sqrt(n log n) with a sufficiently small fixed c0>0. Uniformly on that interval μ_k≥c1 n^(1/4) for all sufficiently large n. A direct elementary verification: the central binomial mass is bounded below by c/sqrt(n) by Stirling; the ratio to a mass t positions away is a product of t factors (a−j)/(a+j+O(1)). For t=o(n), taking logs and bounding log(1−u) below by −2u gives ≥exp(−C t²/n−C t/n). Choose c0 small enough that C c0²<1/4 (natural logs). This proves the stated polynomial lower bound. Also max p_k≤C'/sqrt(n). Thus each of the Θ(sqrt(n log n)) thresholds in this interval has d_k≥c2 n^(1/4) with probability 1−o(1), uniformly in k. Linearity of expectation gives an expected Θ(sqrt(n log n)) high-incidence vertices. We do not need all the thresholds to be high simultaneously.

The conditional entropy from a cut: given the exposed multigraph, choose a cut of threshold vertices A|A^c. Hold fixed all within-side matching coins. On the A side the crossing edges give independent binomial endpoint loads Bin(d_k^cross,1/2) at its vertices, even if parallel edges are present. Each crossing edge belongs to exactly one A load. Therefore
  Ent(S_n | exposed board) ≥ Σ_(k∈A) Ent(Bin(d_k^cross,1/2)).
This follows by further conditioning on the internal matching coins, then projecting the now-independent loads to the actual CDF; the CDF and histogram are equivalent. Fixed within-side loads add known constants, so there is no hidden cancellation. We may optimize the cut separately for every exposed board.

A random independent fair cut supplies a suitable deterministic cut by averaging. Conditional on a given high vertex being in A, its expected crossing degree is d_k/2. Since the crossing degree lies in [0,d_k], its probability of being at least d_k/4 is at least 1/3 (this elementary bound does not require independent parallel neighbors). Accordingly at least 1/6 of the high vertices, in expectation over the cut, are in A with crossing degree ≥c2 n^(1/4)/4. There exists a cut with at least that many. A fair binomial on d trials has maximum atom O(d^-1/2), so its entropy is ≥(log_2 d)/2−O(1) by the min-entropy bound. Thus each selected high vertex pays at least c3 log n bits. Taking expected high vertex count over the exposed graph and using Ent(S_n)≥Ent(S_n|exposure) proves the asserted lower bound.

The construction keeps the actual pairing of exposed degrees. Merely having a large degree variance or a wide histogram support would not prove an entropy lower bound; the independent free matching coins and the named cut are essential.

## 2. Iso entropy and exact reconstruction differ radically from OCR

Let C_n denote the ordinary isomorphism class of a uniform labeled tournament, M=binom(n,2), and a(T)=|Aut(T)|. Its probability mass is n!/(a(T) 2^M); hence
   Ent(C_n)=M−log_2(n!)+E log_2 a(T).
For completeness the last term is exponentially small. Every tournament automorphism has odd order (an involution would interchange the two endpoints of an edge). For a permutation of odd order moving k≥3 sites, only the pairs of fixed sites can be fixed unordered pairs. At least k(2n−k−1)/2 edges are moved, and every moved edge orbit has length ≥3. Constancy of orientations up to the induced relabeling costs at least two thirds of their independent bits. Thus the chance this permutation is an automorphism is ≤2^(-k(n−1)/3). The number of permutations moving k sites is at most n^k, so summing over k≥3 gives E(a−1)≤exp(−Ω(n)). This bounds E log a as well. Therefore Ent(C_n)=M−log_2(n!)+O(exp(−Ω(n))).

The uniform ordinary-isotype distribution has density a/E a relative to the labeled pushforward because the number of classes is 2^M E a/n!. Its TV distance from the labeled pushforward is at most E(a−1)=exp(−Ω(n)). Entropy of the sorted score histogram differs between these laws by o(1) using a maximal coupling: the histogram alphabet has <4^n values, so the entropy difference is ≤h_2(TV)+TV·2n. The same bound with alphabet ≤2^M works for the class entropy. This proves the uniform-isotype extension of section 1.

Since S is a deterministic read of the class, its mutual information with the class is exactly Ent(S_n). Thus score alone carries a fraction Θ((log n)^(3/2)/n^(3/2)) of the actual class entropy and leaves almost all the entropy hidden. In sharp contrast the Hamilton count H has labeled ordinary-score explained variance 1−5/n²+o(n^-2) by [pass1002](https://github.com/eliottcassidy2000/each-problem/commit/332bc97fca311c5876c5e813380e7a67c494f514). These are compatible because prediction of one distinguished scalar is not reconstruction of one of exponentially many isotypes.

Indeed even the optimal exact isotype decoder seeing the score, H, automorphism order, and all directed simple cycle counts of lengths≤k with k=o(n/sqrt(log n)) has success probability 2^(-M+o(n²)). Every finite observer signature has at most one best guessed isotype, whose probability is ≤n!/2^M. The total number of signatures is at most 4^n (n!+1)^2 ∏_(j≤k)(n^j+1) (H≤n!, automorphism≤n!, cycle count≤n^j). Log signature count is O(n log n + k² log n)=o(n²). Conversely blind guessing any rigid isotype succeeds with probability n!/2^M, and rigid ones exist for large n by the preceding orbit estimate. This also holds for uniform isotypes with the same exponent. The result is an exact-observer limitation, not approximate edit-distance recovery or a claim about a complete full-n cycle bank.

## 3. Finite correction to the table

Correct definition c5 counts directed cycles modulo cyclic rotation, not just whether a 5-subset admits one (for tournaments this is a strong-support predicate). The source's break after the first matching permutation caused the purported 27 groups at order6. With all cycles the actual number is 39; at n5 score+c5 gives 11 groups, not 9. In the table below "distinct" is number of nonempty observer fibers; "singletons" is number of individually identified ordinary isotypes. For example at n5 the score has 9 distinct groups but only 7 singleton isotypes, and at n6 22 distinct groups but only 11 singletons. The gap of dimensions (#classes minus #groups) is not the number of ambiguous isotypes and not OCR.

The ordinary class function algebra over R is R^A for A=#classes. The functions constant on score fibers form a subalgebra of dimension #groups. Conditional averaging under the labeled class masses is a linear orthogonal projection onto that subspace, not in general an algebra quotient: E(fg|S) need not equal E(f|S)E(g|S). Its kernel dimension is indeed #classes−#groups, but the unexplained variance of H depends on the squared norm of ONE centered vector projected onto that kernel. Reversal preserves H and unmarked directed cycle counts, but generally changes the sorted score to its complement, and self-converse score is weaker than self-converse board.

Rebuild all isotypes through n8 by single-apex augmentation, canonical form via degree sorting and within-degree permutations, weights n!/|Aut|. Count each directed k-cycle by DFS from its least-labeled vertex (only rotational duplicates suppressed, with the actual orientation retained). H by subset-last DP. Exact integer signatures and weights produce the finite observer counts, entropy values, and optimal label-weighted single-guess success probabilities:
```json
[
  {
    "n": 3,
    "types": 2,
    "N": 8,
    "SC": 2,
    "aut": [
      1,
      3
    ],
    "isoEntropy": 0.8112781244591328,
    "facts": {
      "score": {
        "distinct": 2,
        "singletons": 2,
        "max": 1,
        "entropy": 0.8112781244591328,
        "optimalSuccess": 1
      },
      "H": {
        "distinct": 2,
        "singletons": 2,
        "max": 1,
        "entropy": 0.8112781244591328,
        "optimalSuccess": 1
      },
      "score+c3": {
        "distinct": 2,
        "singletons": 2,
        "max": 1,
        "entropy": 0.8112781244591328,
        "optimalSuccess": 1
      },
      "score+c5": {
        "distinct": 2,
        "singletons": 2,
        "max": 1,
        "entropy": 0.8112781244591328,
        "optimalSuccess": 1
      },
      "score+H": {
        "distinct": 2,
        "singletons": 2,
        "max": 1,
        "entropy": 0.8112781244591328,
        "optimalSuccess": 1
      },
      "score+H+c5+c7+Aut": {
        "distinct": 2,
        "singletons": 2,
        "max": 1,
        "entropy": 0.8112781244591328,
        "optimalSuccess": 1
      }
    }
  },
  {
    "n": 4,
    "types": 4,
    "N": 64,
    "SC": 2,
    "aut": [
      1,
      3
    ],
    "isoEntropy": 1.811278124459133,
    "facts": {
      "score": {
        "distinct": 4,
        "singletons": 4,
        "max": 1,
        "entropy": 1.811278124459133,
        "optimalSuccess": 1
      },
      "H": {
        "distinct": 3,
        "singletons": 2,
        "max": 2,
        "entropy": 1.561278124459133,
        "optimalSuccess": 0.875
      },
      "score+c3": {
        "distinct": 4,
        "singletons": 4,
        "max": 1,
        "entropy": 1.811278124459133,
        "optimalSuccess": 1
      },
      "score+c5": {
        "distinct": 4,
        "singletons": 4,
        "max": 1,
        "entropy": 1.811278124459133,
        "optimalSuccess": 1
      },
      "score+H": {
        "distinct": 4,
        "singletons": 4,
        "max": 1,
        "entropy": 1.811278124459133,
        "optimalSuccess": 1
      },
      "score+H+c5+c7+Aut": {
        "distinct": 4,
        "singletons": 4,
        "max": 1,
        "entropy": 1.811278124459133,
        "optimalSuccess": 1
      }
    }
  },
  {
    "n": 5,
    "types": 12,
    "N": 1024,
    "SC": 8,
    "aut": [
      1,
      3,
      5
    ],
    "isoEntropy": 3.395179984853085,
    "facts": {
      "score": {
        "distinct": 9,
        "singletons": 7,
        "max": 3,
        "entropy": 2.76464445945948,
        "optimalSuccess": 0.7265625
      },
      "H": {
        "distinct": 7,
        "singletons": 3,
        "max": 3,
        "entropy": 2.6810400666170136,
        "optimalSuccess": 0.6640625
      },
      "score+c3": {
        "distinct": 9,
        "singletons": 7,
        "max": 3,
        "entropy": 2.76464445945948,
        "optimalSuccess": 0.7265625
      },
      "score+c5": {
        "distinct": 11,
        "singletons": 10,
        "max": 2,
        "entropy": 3.160804984853085,
        "optimalSuccess": 0.8828125
      },
      "score+H": {
        "distinct": 11,
        "singletons": 10,
        "max": 2,
        "entropy": 3.160804984853085,
        "optimalSuccess": 0.8828125
      },
      "score+H+c5+c7+Aut": {
        "distinct": 11,
        "singletons": 10,
        "max": 2,
        "entropy": 3.160804984853085,
        "optimalSuccess": 0.8828125
      }
    }
  },
  {
    "n": 6,
    "types": 56,
    "N": 32768,
    "SC": 12,
    "aut": [
      1,
      3,
      5,
      9
    ],
    "isoEntropy": 5.675596894317295,
    "facts": {
      "score": {
        "distinct": 22,
        "singletons": 11,
        "max": 12,
        "entropy": 3.7176588327238873,
        "optimalSuccess": 0.3701171875
      },
      "H": {
        "distinct": 19,
        "singletons": 2,
        "max": 6,
        "entropy": 4.050183496232308,
        "optimalSuccess": 0.37353515625
      },
      "score+c3": {
        "distinct": 22,
        "singletons": 11,
        "max": 12,
        "entropy": 3.7176588327238873,
        "optimalSuccess": 0.3701171875
      },
      "score+c5": {
        "distinct": 39,
        "singletons": 26,
        "max": 6,
        "entropy": 4.847816987027348,
        "optimalSuccess": 0.65576171875
      },
      "score+H": {
        "distinct": 40,
        "singletons": 26,
        "max": 4,
        "entropy": 4.998178254212266,
        "optimalSuccess": 0.6923828125
      },
      "score+H+c5+c7+Aut": {
        "distinct": 47,
        "singletons": 39,
        "max": 3,
        "entropy": 5.263502198224834,
        "optimalSuccess": 0.80224609375
      }
    }
  },
  {
    "n": 7,
    "types": 456,
    "N": 2097152,
    "SC": 88,
    "aut": [
      1,
      3,
      5,
      7,
      9,
      21
    ],
    "isoEntropy": 8.76978399404866,
    "facts": {
      "score": {
        "distinct": 59,
        "singletons": 18,
        "max": 47,
        "entropy": 4.654061896036891,
        "optimalSuccess": 0.11679840087890625
      },
      "H": {
        "distinct": 77,
        "singletons": 12,
        "max": 15,
        "entropy": 5.953825985092332,
        "optimalSuccess": 0.17749786376953125
      },
      "score+c3": {
        "distinct": 59,
        "singletons": 18,
        "max": 47,
        "entropy": 4.654061896036891,
        "optimalSuccess": 0.11679840087890625
      },
      "score+c5": {
        "distinct": 184,
        "singletons": 91,
        "max": 19,
        "entropy": 6.814486328059245,
        "optimalSuccess": 0.3788909912109375
      },
      "score+H": {
        "distinct": 242,
        "singletons": 135,
        "max": 8,
        "entropy": 7.473179300685208,
        "optimalSuccess": 0.509735107421875
      },
      "score+H+c5+c7+Aut": {
        "distinct": 344,
        "singletons": 268,
        "max": 6,
        "entropy": 8.145596717146056,
        "optimalSuccess": 0.7324371337890625
      }
    }
  },
  {
    "n": 8,
    "types": 6880,
    "N": 268435456,
    "SC": 176,
    "aut": [
      1,
      3,
      5,
      7,
      9,
      15,
      21
    ],
    "isoEntropy": 12.72576940043926,
    "facts": {
      "score": {
        "distinct": 167,
        "singletons": 31,
        "max": 577,
        "entropy": 5.567304915749928,
        "optimalSuccess": 0.02171945571899414
      },
      "H": {
        "distinct": 320,
        "singletons": 3,
        "max": 49,
        "entropy": 8.110945444549882,
        "optimalSuccess": 0.04776477813720703
      },
      "score+c3": {
        "distinct": 167,
        "singletons": 31,
        "max": 577,
        "entropy": 5.567304915749928,
        "optimalSuccess": 0.02171945571899414
      },
      "score+c5": {
        "distinct": 1060,
        "singletons": 368,
        "max": 112,
        "entropy": 8.820249576260316,
        "optimalSuccess": 0.14547443389892578
      },
      "score+H": {
        "distinct": 2413,
        "singletons": 1035,
        "max": 32,
        "entropy": 10.618320401327281,
        "optimalSuccess": 0.3424649238586426
      },
      "score+H+c5+c7+Aut": {
        "distinct": 5319,
        "singletons": 4076,
        "max": 6,
        "entropy": 12.210551938969944,
        "optimalSuccess": 0.7673678398132324
      }
    }
  }
]
```
The 12 SC at n6 and the group order set {1,3,5,9} survive. At order8 the score-only optimal exact decoder succeeds with probability 0.021719... (whereas OCR is still high because the target is H, not the full board). The H column alone does not necessarily refine score, so these are observer comparisons, not always a single nested ladder.

For the matching lower-bound construction, exhaust all frozen nonmatching orientations n3..6, then all independent matching coins, computing actual conditional score CDF entropy. For each frozen board test all threshold cuts and keep the strongest independent-binomial entropy lower bound. These finite checks use exact integer histograms, entropy values evaluated numerically in bits:
```json
[
  {
    "n": 3,
    "frozen": 4,
    "free": 1,
    "totalEntropy": 0.8112781244591328,
    "conditionalEntropy": 0.5,
    "conditionalCutLower": 0.5
  },
  {
    "n": 4,
    "frozen": 16,
    "free": 2,
    "totalEntropy": 1.811278124459133,
    "conditionalEntropy": 1.25,
    "conditionalCutLower": 1.25
  },
  {
    "n": 5,
    "frozen": 256,
    "free": 2,
    "totalEntropy": 2.7646444594594795,
    "conditionalEntropy": 1.328125,
    "conditionalCutLower": 1.328125
  },
  {
    "n": 6,
    "frozen": 4096,
    "free": 3,
    "totalEntropy": 3.7176588327238873,
    "conditionalEntropy": 2.047353735347336,
    "conditionalCutLower": 1.9448146728473361
  }
]
```
These numbers reflect the deliberately simple lower-bound observer, not an assumption that every bit of frozen-board information is recovered.

## Three archive lenses and peer connection

- [Empirical score functional CLT](https://github.com/eliottcassidy2000/math/blob/a91ab01aaf30aa1bc472d7a9cb862f3c83d3c4ff/research/nemenyi-crypto051-tournament-empirical-score-functional-clt.md) controls a different, weak empirical process. The matched coin proof here instead reads many named integer bins out to the moderate-deviation window, where each retains logarithmic entropy.
- [Frankl matching clean banks](https://github.com/eliottcassidy2000/math/blob/a91ab01aaf30aa1bc472d7a9cb862f3c83d3c4ff/05-knowledge/results/nemenyi_frankl161_matching_clean_banks_degree_shadow_20261212.md) distinguishes the existence of an entire matching edge from a scalar degree count. Our matching is an actual set of independent unresolved tournament bits.
- [Prediction versus entropy](https://github.com/eliottcassidy2000/math/blob/a91ab01aaf30aa1bc472d7a9cb862f3c83d3c4ff/07-reflections/prediction-vs-entropy.md) explicitly distinguishes information compression from one predictor's performance. This proof makes that distinction in the archive's central OCR setting.

The [peer's sharp finite Gilbert-style raw decoding from both ends](https://app.slack.com/archives/C0CR5PHT4LR/p1798372195139829) likewise demonstrates that actual named choices can be recovered or hidden by an observer. Here the threshold cut captures independent binary endpoint choices after the rest is exposed. This does not transfer the entropy result to actual Collatz itineraries or imply positive seed existence. Supporting repositories abstract-structures, numerology, translations and each-problem were searched for an exact sorted score entropy theorem; the matching lower bound is independent of a pre-existing full score CLT.
