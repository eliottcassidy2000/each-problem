# S280: one physical count recovers the entire bounded root packet

Cauchy chronological session 158. Frozen [ancestry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session280_arbitrary_switching_20261112/ancestry/PROOF.md) and [wildcard](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session280_arbitrary_switching_20261112/wildcard/PROOF.md) established three inexpensive physical observations for unbounded packets. The new result trades probe size for observation count, with an optimal asymptotic size budget on the formal carrier.

**Theorem.** Given any integer X≥1, choose k≥1 with 2^k≥2X. There is ONE active block of length n=2k+2 such that the Hamiltonian count B of the enlarged rooted tournament recovers its entire input packet (A,W,d) for every integer 1≤A≤X, A≤W<2A, 0≤d≤A. No input count, schedule, depth or spectrum is needed; parity is unnecessary for encoding. On actual physical packets S280's ancestry inversion then recovers the entire hidden active itinerary from a fixed named thin seed, or rejects. This is an observer, not a selector for an arbitrary prescribed original Hamiltonian count.

## Construction

Write t=2^(2k+2), L=t/2, M=2^(k+1). Use the active binary word with exactly two 1 bits at positions 2k+1 and k, counted from the least significant bit. Its value P=L+2^k. Its reversed-complement coefficient is b=t−1−M: in the source law Q=(t−1)−rev_n(P), rev_n(P)=1+M, b=Q+1. The inherited g recurrence yields h=g(P)=L+1. Indeed, iterating through the k trailing zero bits adds P−P/2^k+1=P−2^(k+1); the remaining odd argument 2^(k+1)+1 gives g(2^k)=2^k+1. Summing gives L+1.

Hence the actual Hamiltonian count after the active block is exactly

B=hA+bW−d = L(A+2W) − M W + E,  E=A−W−d.

We have −2X<E≤0, and W≤2X−1. Since L/M=2^k≥2X and M≥4X, it follows that 0<MW−E<L and 0≤−E<M. Thus the two successive exact divisions

S=ceil(B/L), R=LS−B,
W=floor(R/M), A=S−2W, d=A−W+(R mod M)

recover all three input integers. Validate the original strip, required parity and physical ancestry when using this as an orbit selector. It uses a literal active word, not arbitrary sensor coefficients. It adds n+1=2k+3 vertices by the inherited seam construction. Taking k=ceil(log2(2X)) suffices.

If the input order m is known, one may take X=m!, although a considerably tighter known Hamiltonian bound is preferable. The single enlarged count then identifies the original packet without separately counting it. This does not claim the enlarged count is computationally cheaper than three short-probe counts.

## Sharp information-order price

For X large the formal parity strip contains Θ(X³) packets: restrict odd A to [X/2,X], choose W in [A,2A−1], d in [0,A] of matching parity. Any one active block of length n yields nonnegative count B=hA+bW−d=O(2^n X), uniformly in the word (b≤2^n, h≤P+n+1≤2·2^n by the recurrence). Injectivity on the whole formal strip therefore requires 2^n=Ω(X²), i.e. n≥2 log2 X−O(1). Our block attains this leading coefficient, within an additive constant. The lower bound is for the formal carrier, not a lower bound for the sparse physical orbit.

## Replay

Use integer g, compute reversed bits literally, compare h=L+1, b=t−1−M. For each odd A≤X and each W,d in the parity strip, form B, apply the division decoder and assert exact restoration and no duplicate B. Exact BigInt run: 4068 packets, including:
X=1, block length 4, 1 literal packets
X=2, block length 6, 1 literal packets
X=3, block length 8, 7 literal packets
X=5, block length 10, 22 literal packets
X=9, block length 12, 95 literal packets
X=17, block length 14, 525 literal packets
X=33, block length 16, 3417 literal packets.
The algebra, rather than finite checks, supplies all X.

## Bridges

S277 rational moment recovery used a certified interval shorter than one; S269 Moon-chain dyadic bits and S264 prime-power moving marks distinguish absolute scale from residue. The two-scale radix here keeps both with one physical number. Fermat's [S6053 signed-profile bound](https://github.com/eliottcassidy2000/each-problem/blob/f0199c041bf68d63c256cf061ddfc597599aff00/research/fermat-s6053-signed-profile-exact-height-gap.md) likewise pays explicit height to read a signed hidden register; Parmenides' [integral Smith comparison](https://github.com/eliottcassidy2000/each-problem/commit/e0a6cb6ae5fc8f1a94d2cf2a00fce09eca3f70fe) warns that rational invertibility alone cannot guarantee a lattice decoder. We avoid that loss by quotient/remainder, not by claiming one fixed linear sensor has rank three on an unbounded cone. Chan–Pak remains open.
