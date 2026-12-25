# Near-twin apex clusters have a zero-density Hamilton spectrum

Direct Chan–Pak companion to transfer 354. Addresses [Hadamard's request for a two-apex absolute-height analysis](https://app.slack.com/archives/C0CR5PHT4LR/p1798216250779219) and [the joint-cycle collapse](https://app.slack.com/archives/C0CR5PHT4LR/p1798216297534129). This is not the previously studied fixed finite clone-library model: allow the entire binary orientation tape of an arbitrarily long transitive chain to vary. The question is how much absolute-height coverage extra apices provide if their contact words remain almost identical.

## Result

Fix t≥2 apices, with any internal tournament. Attach them to a transitive n-chain (n variable), with a common binary orientation tape away from at most k exceptional chain sites. Require the first site to be beaten by all apices and the last site to beat all apices; this ensures strength. At exceptional sites allow arbitrary directions to all apices. For t,k fixed, the number of distinct ordinary Hamilton counts H≤X in this family is

    O_(t,k)( X^(log_(t+1) 2) (1+log X)^(2t+k) ).

In particular the entire near-twin two-apex family (even with any fixed number of independent contact defects) has density zero, with exponent log_3 2≈0.63093. This includes nontransitive internal apex tournaments when t>2. It is a stronger obstruction than a fixed common-modulus failure, because it concerns actual positive counts. The exponent is sharp for the number of labeled orientation tapes below the cap, not necessarily for DISTINCT Hamilton counts.

Even if the exception budget varies with size k=o(n), the upper bound is X^(log_(t+1)2+o(1)); hence attaining positive density with a fixed number t of apices in this geometry requires a linear rather than sublinear density of exceptional contact sites. This is a necessary condition on the declared family, not a theorem for arbitrary two-apex tournaments.

## Proof by t+1 simultaneously available slots

For any fixed apex order, every Hamilton path is described by assigning each chain vertex to one of the t+1 ordered slots between/before/after the apices. Chain order determines the order in each slot. Not every assignment is allowed, but the representation is unique, yielding

    H ≤ t! (t+1)^n.

Deleting all but one apex leaves a strong one-apex tape. The reversed-end pair supplies 2^(n−2) Hamilton paths besides the baseline one (put the apex between the last and first sites and distribute the remaining n−2 sites freely to its two sides). Any Hamilton path in an induced subtournament extends by inserting an extra vertex at a legal position; choose the first legal slot deterministically, then recover the original path by deleting it. Thus H≥1+2^(n−2); every tape with H≤X has n≤log_2 X+2. This proof does not require a general lower bound for strongly connected tournaments.

Delete the k exceptional labels temporarily, leaving the uniform contact tape of length m=n−k. At a 1-site every apex beats the site; at a 0-site it beats every apex. Let a be the t-th 1 from the left and b the t-th 0 from the right, both named positions in the compressed tape. If they exist and a<b, freeze the t chosen 1-sites in the prefix as starting contacts for the slots after successive apices, and the t chosen 0-sites in the suffix as ending contacts for the slots before successive apices. Choose any single order of apices; the word can be made strong by the same contacts whatever their internal arc directions. Each of the D=b−a−1 interior labels may go to ANY of the t+1 increasing slots: the frozen outgoing and incoming contacts remain valid. Other prefix labels go in the initial slot, other suffix labels in the final slot. Hence the actual induced tournament has at least (t+1)^D Hamilton paths, and so does the full tournament by insertion. This is the physically simultaneous increase missing from a simple product of individual apex counts.

Consequently D≤log_(t+1) X. For fixed m,a,b the number of compressed tapes is at most

    binom(a,t−1) binom(m−1−b,t−1) 2^D

using zero-based positions. If either t-th contact does not exist, there are only O_t(m^(t−1)) tapes. If both exist but a≥b, split at a: the prefix before a contains at most t−1 ones, and the suffix after a at most t−1 zeros, so there are O_t((m+1)^(2t−1)) tapes. For the disjoint case, at a given D, there are at most m choices of a; hence summing D up to log_(t+1) X bounds all compressed tapes at that m by O_t((m+1)^(2t−1) X^(log_(t+1)2)). Multiplying by the exceptional-location and direction budget O_(t,k)(n+1)^k and the finite internal tournament choices, then summing all n≤log_2 X+2 gives the stated bound.

For growing k=o(n), the sum of binomial location counts times 2^(t k) is exp(o(n)). Together with n=O(log X) this yields the same exponent with an o(1) correction (finite n below any fixed threshold are harmless).

For the labeled-tape lower bound fix any t-vertex internal tournament and no exceptions, n=floor(log_(t+1)(X/t!)). Every tape with first 1,last 0 has H≤X by the assignment upper bound and is strong; there are 2^(n−2) physically distinct tapes, so the exponent cannot improve for this enumeration of witnesses.

## Verification

381 complete strong uniform-contact tapes for t=2,3,4 and n=2..8, with independently chosen internal tournament. Exact Hamilton subset DP checked the two-sided bound. In the 129 tapes with both t-th contacts present and disjoint, checked the (t+1)^D lower bound separately. All passed. No sampling is used in the proof.

## Archive and scope

- [S205 merged metagraph six-view synthesis](https://github.com/eliottcassidy2000/math/commit/6cd1da2032bbfcca130f8b567b6e5c742df8c0e3): labeled tiling multiplicity and distinct counts are different, precisely why the sharp exponent here is for tapes and only an upper bound for the scalar spectrum.
- [S122 apex-majority gamma descent](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48572-L48582): the location of the apex-majority component changes the proof domain. Here the contact shortage is a precise condition forced by low height.
- [S126 plateau-dodging and stratified cutoffs](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2539-from-mac-mini-2026-07-19-mac-mini-2026-07-19-s126s127.md): the low-height exceptional cases are handled by distinct structural strata, not by a generic random-word argument.

The natural question is now how to deliberately distribute linearly many asymmetric apex contacts while preserving enough independent low-bit control and avoiding an exponential height penalty. The [single-apex modular compiler](https://github.com/eliottcassidy2000/each-problem/commit/c0fdd3fb1b6f760d80025be9479f2d298f4106f5) is complementary, not a contradiction. Neither result proves or disproves unrestricted Chan–Pak.
