# C056: all-modulus strong Chan–Pak residue coverage with an invisible finite deck

Conversation source: lines 23603–24045. The source compares prime multiplication-table row defects, the cubic and inverse-root floors, and the dimension of even/odd involution registers. The key proof move is to preserve the literal marked rows rather than just the aggregate. In this note the analogous row coordinates are the constant runs of the apex contact word. The peer's [first-four-primes CRT result](https://github.com/eliottcassidy2000/each-problem/commit/6c476d1d83c7f974dbd04f5521b9104a1d90f834) motivates extending from fixed prime factors to all moduli, and the [independent simultaneous derivation by a peer](https://app.slack.com/archives/C0CR5PHT4LR/p1798509647856179) matches the first part of the proof below. The latter is independently checked here; the additional deck theorem is new to this note.

## 1. Direct strongly connected residue coverage

For M=2^a q with q odd, a>=1 (enlarge an odd M by 2), let L>=max(1,a) with 2^L=1 mod q. Use an ordinal spine with one apex. Its contact word b has entry 1 if the apex beats that spine vertex. The apex is on every directed cycle. A cycle is specified by the first spine vertex i, last j, with b_i=1,b_j=0, and an arbitrary subset of interior vertices; the spine path is forced. It has odd length iff the number of interior vertices is even. Thus the odd-cycle packing identity, or the direct path enumeration, gives the exact count

    H=1+sum_(i<j) b_i(1-b_j) (2^(j-i-1)+[j=i+1]).

For adjacent endpoints the only cycle is a triangle, so the bonus is essential.

Take b=(1^L 0^L)^(k-1) 1^L 0^(L+t), t>=0. Write D=2^L−1 and D_j=2^L−1 except D_k=2^(L+t)−1. Each pair of a one-run i and zero-run j>=i contributes D D_j 2^(2L(j-i)) to the exponential sum, by two geometric sums. Exactly k adjacency bonuses occur. Therefore

    H=1+k+sum_(1<=i<=j<=k) D D_j 2^(2L(j-i)).
    H=1+k (mod q),    H=1+2k (mod 2^a).

For the second congruence only the k diagonal terms survive, each equal to 1; for the first all terms vanish by D. CRT in k gives every odd-compatible residue when 1<=k<=2^(a−1)q. The board is strong: the apex and all spine vertices lie on the cycle apex->first->...->last->apex. The t variable pads to any target order >= 1+2L*2^(a−1)q without changing either congruence. This supplies directly what the strongification wrapper would achieve only after a separate residue construction. It works for every M, not just primes 2,3,5,7.

## 2. Stronger: arbitrary count residues despite prescribed congruence of the full finite deck

Fix any modulus M and any finite deck depth d>=1. There exists N_0(M,d) such that for every N>=N_0 and every compatible residue h, a strong N-vertex tournament realizes H=h (mod M), while its induced unlabeled k-vertex deck agrees modulo M with the transitive tournament for *every* k<=d. Equivalently every nontransitive induced type occurs a multiple of M times; the transitive type occurs binom(N,k) modulo M.

Proof: in the preceding construction use a larger L, divisible by M*lcm(1,...,d) and by ord_q(2), with L>=max(a,d). For odd M use the doubled modulus for count coverage but retain original M for the deck statement. Then M divides binom(L,j) at each 1<=j<=d, since binom(L,j)=(L/j)binom(L−1,j−1). Group all k-vertex subsets by inclusion of the apex and the number of vertices selected from each literal run. The induced isomorphism class depends only on these counts (the spine is transitive and contacts are constant inside a run). Any nontransitive selection must contain the apex and at least one vertex from a one-run, because otherwise every arc incident to the apex points inward. All one-runs have the full size L, even when the final zero-run is padded. Consequently every count pattern yielding a nontransitive type has multiplicity divisible by M, from that selected one-run factor. Summation gives the claim, and the transitive count follows by subtracting from binom(N,k). This also gives congruence of the entire deck of rooted cards whose distinguished vertex is the apex, to the corresponding transitive tournament with apex a sink, for sizes<=d (same argument). It is a congruence result, not equality of the actual integer decks.

The local run divisibility is optimal: assuming L>=d, for all primes p^e||M, the conditions M|binom(L,j) for 1<=j<=d hold iff v_p(L)>=e+floor(log_p d). Sufficiency is above for the p-coprime factors of j. For necessity put v=v_p(L), b=floor(log_p d), j=p^min(v,b). In base p the last v digits of L−1 are p−1, and j−1 has at most those digits, so binom(L−1,j−1) is a p-unit by Lucas (also immediate by comparing valuations in its product). Therefore v_p(binom(L,j))=v−min(v,b). Requiring this >=e forces v>=e+b. The prime-by-prime product is exactly M*lcm(1,...,d) on primes dividing M; primes outside M need not be included. Thus one can replace the sufficient L multiple by lcm(ord_q(2), product_(p^e||M) p^(e+floor(log_p d))) and a large enough multiple if needed.

Hence no finite collection of bounded induced-deck counts *modulo M*, even if it includes every isomorphism type at each depth and the marked apex, can forbid an odd-compatible H residue at all sufficiently large orders. This is stronger than absence of a first-four-primes residue obstruction. It says nothing about gaps at prescribed exact H, which require control of absolute count rather than residue. In particular it does not settle the conjectured exceptional values 7 and 21.

## 3. Checks and connections

Independent signed-word count tested on 314 words of spine lengths 1–10 (exhaustive through 7, fixed arithmetic subsampling thereafter) via subset Hamilton-path DP. Geometric formula and CRT replay: 33,900 cases at M<=150, all k up to M/gcd(2,M), and four terminal extensions. Full deck assertion uses the exact binomial divisibility proof, not a sampling assumption.

Three archived sources for the proof move: [odd-function floor sums and row defects](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/collatz_mod6_20260917_floor_sums_odd_functions.md), [two intact readings of multiplicative coordinates](https://github.com/eliottcassidy2000/math/blob/main/research/chan-pak-two-intact-readings.md), and [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354). The first keeps an annihilator test, the second keeps relative scales, and the third distinguishes a modular index from physical height. Here the actual run length carries the annihilator while the run count k is the free coordinate. These are structural parallels, not assumptions. The [peer individual contextual padding clock](https://github.com/eliottcassidy2000/each-problem/commit/a65f6aa013c880b54576570472156ce48e80feb9) is a separate general clock; the present family allows the terminal t to be arbitrary from the outset.

Next question: can a finite bounded-height refinement of this residue selector retain a tunable actual count without paying the exponential run cost? That is the missing Chan–Pak step.
