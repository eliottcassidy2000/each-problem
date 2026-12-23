# S158: square-sum triangular code is an exact dyadic address, with quadratic height cost

Source [S158](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session158_creative_20261103/square_overlap/CONTIGUOUS.md) gives actual tournament counts H(S)=265 prod_{n in S}(1+2^n) for arbitrary finite S subset {4,5,...}; its Zeckendorf packet proves exact integer injection on nonconsecutive S. We prove an exact dyadic residue law, least-height representatives, and information-vs-height cost. The arbitrary-set witnesses need not be strong, and no full spectrum theorem follows.

## Universal dyadic address

For r>=4 put L=r-4. The map

    S subset {4,...,r-1} -> P(S)=prod(1+2^n) mod 2^r

is a bijection to the 2^L residues 1 mod16. In fact, after dividing out all previously selected factors (units modulo 2^r), bit n of the remaining residue is one exactly if n belongs to S. All larger factors equal 1 modulo 2^(n+1), and (1+2^n) has that bit one. This greedy inversion is inductive and works for every residue 1 mod16. Since 265 is odd, H itself runs bijectively over residues 265 mod16, i.e. 9 mod16.

More generally for any finite S, the residue determines exactly S intersect [4,r-1] and nothing about the higher choices. The unique least-H representative in this entire named family for any permitted residue is the truncated subset: higher factors strictly increase H. It is also a smallest-order representative within the literal construction, since the largest selected n controls the outer triangular order. Every such residue has infinitely many distinct H via higher choices.

## Exact height buckets and resource budget

Let K(S)=sum_{n in S}n. Then

    log2(H(S)/265) = K(S)+delta(S),
    0<=delta(S)=sum log2(1+2^-n) < 1/(8 ln 2) < 1.

Use log(1+x)<x and sum_{n>=4}2^-n=1/8. Thus K is exactly floor(log2(H/265)), including the empty set. Count *distinct actual family counts* in the dyadic shell 265*2^K <= H < 265*2^(K+1): coefficient of z^K in prod_{n>=4}(1+z^n). This follows from the archive integer injection, now also proved by the modular inversion. The all-subset arithmetic translates to partitions into distinct parts >=4; the Zeckendorf subfamily restricts adjacent parts.

To store a uniformly random eligible r-bit residue, the minimum log height is a sum of independent Bernoulli(1/2) weights n=4,...,r-1 plus the bounded correction above. Precisely

    E K = (r-4)(r+3)/4,
    Var K = ((r-1)r(2r-1)/6-14)/4.

The worst K is (r-1)r/2-6, attained by every address bit one. Thus typical minimum log height ~r^2/4 and std ~r^(3/2)/sqrt(12), despite storing only r-4 independent bits. The normalized K, and therefore normalized log height, tend to a standard Gaussian by the bounded triangular-array CLT: max weight divided by standard deviation tends to zero. The bounded correction does not alter the limit. The worst address uses the very contiguous strong run S={4,...,r-1}; generic decoded addresses separate into multiple SCCs.

## Zeckendorf admissibility and a sharp finite loss

When the normal form forbids consecutive indices, exactly F_(L+2) of the 2^L possible dyadic addresses occur, because binary words of length L with no adjacent ones have that count. Higher bits cannot rescue a forbidden pair already read. Thus the fraction decays exponentially like (phi/2)^L, and the projective limit supports an address tree of dimension log2(phi) in the 2-adic metric (one cylinder of depth L per admissible word). For the dimension lower bound take the two-state Fibonacci Markov measure with probabilities proportional to the positive Perron vector: every length-L admissible cylinder has mass comparable to phi^-L. The cylinder count proves the matching upper bound. This is the exact information cost of the Zeckendorf restriction, not a statement about prime distributions.

Audit: all 65,535 subsets across r=4..19, direct modular multiplication and low-to-high inversion using modular unit inverses; each residue unique, every decoder exact. The height and dimension arguments are symbolic.

S148's Pell plateaus conceal birth identities until a finer read; S143's carousel binary Frobenius decoder is an analogous exact digit address, and S157's six unary modular templates show that full residue coverage can coexist with sparse height supports. Peer Littlewood S198's height-truncated witness law distinguishes address mass from distinct counts; here injectivity removes that distinction within the named code. The next useful attack is an address-preserving operation making disconnected runs strong without forcing all missing bits on.
