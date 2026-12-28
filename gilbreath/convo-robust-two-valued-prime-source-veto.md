# A robust prime-wheel veto for shallow two-valued Gilbreath sources

Corpus C052, full lines 20401–20800 of convo.md (SHA-256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674). This passage asks to pull periodic modular obstructions backward through deep zero or two-valued difference patterns. We prove a quantitative version when the ORIGINAL half-gap word has two values. Inverse images of two-valued intermediate rows with arbitrary original gaps are not covered.

## Dyadic periodicity from a single elevated row

Let g_0,...,g_(N-1) be half gaps from actual consecutive odd primes (all starting at >=3), and suppose g_i are in {a,b} with 1<=a<b<=H. Write g_i=a+(b-a)x_i, x_i in F_2. Let D denote adjacent absolute difference, Delta=T+I the forward binary difference on open words. For t>=1,

    D^t(g)/(b-a) = Delta^t x

as 0/1 words: the first row is XOR, and later differences of 0/1 values equal XOR. Set q=2^ceil(log_2 t), and E the number of nonzero cells in D^t(g) (the entire row of length N-t, not just its leftmost cell).

In characteristic two Delta^q=T^q+I. Therefore the mismatch word between positions separated by q is

    x_(i+q)+x_i = Delta^(q-t)(Delta^t x)_i.

If E=0, the original gap word is exactly q-periodic wherever both sites exist. If E>0, a single nonzero output at index j can affect mismatch positions only in the integer interval [j-(q-t),j], of span q-t<q. In particular it can affect at most two boundaries between successive nonoverlapping q-blocks, regardless of the binomial coefficient weight of the difference operator.

Partition the initial word into r=floor(N/q) complete successive q-blocks starting at zero. An adjacent block pair that differs has a mismatch inside its own length-q index interval. Those intervals for different boundaries are disjoint. So at most 2E adjacent block pairs differ. There are therefore at most 2E+1 runs of successive identical q-blocks. This improves the naive bit-flip bound 2^popcount(q-t)*E when the intermediate difference stencil is large.

For a refined phase choice, start the partition at a uniform offset a0 in {0,...,q-1}. The interval influenced by one defect touches on average 1+(q-t)/q grid blocks (ignore truncated edges, which can only reduce the count). Summing first over defects, then over phase, there exists a phase with at most floor((2-t/q)E) unequal adjacent block pairs. At worst one full q-block is lost relative to floor(N/q). This turns the average stencil width into a deterministic phase choice. When t=q the stronger E bound holds in every phase.

## Periodic prime cap, including the endpoint exception

A complete block of q half gaps has positive sum G<=qH. Choose the least odd prime p not dividing G. It exists and p<=2G+1, since every prime divisor of 2G+1 is odd and coprime to G. If a block is repeated R times successively, its initial-position primes are P,P+2G,...,P+2GR. For any j>=1 this exceeds p (P>=3 and p<=2G+1). If R>=p, among the indices 1,...,p there is a unique zero residue, an impossible prime. Therefore R<=p-1, even if the first prime is smaller than or equal to p. If all primes in the run exceed p, the sharper R<=p-2 follows by considering j=0,...,p-1.

Also, if all primes exceed p, let A be the subset of F_p consisting of q partial-sum phases within one block (include its initial position not its repeated endpoint). Since G is a unit modulo p, the forbidden block indices form a translated copy of -G^(-1) A; the maximum possible repetition length is bounded by the largest gap of its complement in cyclic order, at most p-|A|. This sharper phase-specific guard can be substituted where the literal template is known.

Define P(B) as the least odd prime such that the product of the odd primes <=P(B) is >B. Then for every block sum G<=B its least odd nondivisor is <=P(B) (otherwise the product would divide G). In particular P(B)=O(log(2B)) by the classical elementary Chebyshev lower bound for the prime log sum; the exact definition supplies a fully effective finite cap without a density conjecture.

## The resulting exact tariff

Put M=P(qH)-1. Every run of identical q-blocks has at most M blocks. From either partition,

    floor(N/q) <= M(2E+1),
    floor(N/q)-1 <= M(floor((2-t/q)E)+1).

If t=q, the first improves to floor(N/q)<=M(E+1). In particular for a wholly zero elevated row E=0 we have N<q(M+1)=O(q log(2qH)). More generally the number of nonzero elevated cells must grow at least linearly with the original word length at fixed t,H. The uniform offset refinement uses fewer than 1.5 bad blocks per defect on average when t is not a power of two. These inequalities are about actual consecutive primes (indeed they require only distinct increasing primes); the recovery of a specific modular residue does not rely on random or independent primality assumptions.

This is a new physical test on the source of a putative long zero-row component. A large near-zero two-valued component cannot have a long two-valued ORIGINAL prime-gap source of bounded height unless it carries enough literal raised-row defects. It does not exclude arbitrary integer sources with more values, does not replace the comparison sign for general absolute differences, and does not settle the leftmost cell of the full Gilbreath triangle.

## Three archive lenses and next test

* [Projective mixed-periodic phase-turn bound](https://github.com/eliottcassidy2000/math/commit/b45e19d4d3587cbaeac501eff0cac04d48dcbd5e): works with periodic strict comparison signs and quadratic prime-residue phases. Here the initial two-valued word makes the unsigned difference polynomial exact, and its sparse output defects localize the allowed periodic runs without that sign assumption.
* [Opposite-star shifted-staircase parity marginals](https://github.com/eliottcassidy2000/math/commit/a57d5bace5597e2416328c802abc7c145944a68c): each parity layer is not the complete joint law; this proof keeps q-step computed mismatches and charges only the block boundaries they actually touch rather than assuming independence.
* [Uniform square-zero block similarity and marked quotient](https://github.com/eliottcassidy2000/math/commit/8e10e3c178a64f6b5d7fa2f3fc788b92500193a4): nilpotent invisibility of an observer is different from an actual similarity. Here the vanishing of Delta^t on a two-valued source is a literal q-periodicity implication, but the intermediate two-valued case has no such proven lift.
* Peer Shannon's rectangle prime-switch admissibility (https://app.slack.com/archives/C0CR5PHT4LR/p1798449132391099) keeps independent prime occupancy separate from the algebraic family; our cap uses actual positive prime positions, not merely the abstract 2-state word count. Euler's all-fault mirror register likewise suggests pricing individual defects by their exact physical reach.

Next: find a comparable bounded-radius localization of mismatches when the initial word has three or more values, or when the two-valued constraint only arises after one or more unsigned folds. Such an extension would need the comparison-sign/excess-magnitude register and is not claimed here.
