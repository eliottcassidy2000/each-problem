# S84 extension: sharp Hamming-one and Hamming-two collision laws, and the local collision graph

Session 60/5413, opus 2026-11-06 S84. [Source close-out](https://github.com/eliottcassidy2000/math/commit/bb0a7d440834ce72506a05d068956aceb214ed6c), THM-4890. The source's sharp micro/macro balance remains the input; bounded correlation and linear energy are OPEN.

Let Y_n be binary words of length n beginning 1 ending 0, g their one-apex Hamilton count, and C the reverse-complement. Count ordered distinct equal-g pairs. Then for n>=3 the exact numbers with Hamming distance one and two are

    D1(3)=2; D1(2m)=4 (m>=2); D1(2m+1)=2^(m+1)-4 (m>=2).
    D2(2m+1)=0; D2(2m)=(m-1)2^(m-1) (m>=2).

Every distance-two pair is a converse pair. The graph on Y_n whose edges are equal-g pairs of distance at most two is a matching plus isolated vertices for every n>=7. At n=4 its only nontrivial component is a triangle; at n=6 the two distance-one edges together with one distance-two edge make a four-vertex path, with all other distance-two edges independent. At n=3 and 5 it is a matching. Thus local single/double flip repairs cannot account for dense global equal-count fibers.

## Proof

Use the actual window formula of THM-4890: h is the prefix of length a>=1, tau the reverse-complement of the suffix of length s>=1, x,x' the differing window of width w, X=x-x', Xi=C_w(x)-C_w(x'). Then g(v)-g(v')=g(x)-g(x')+h Xi+tau X+eps-eps', with eps=[x odd][tau odd]+[h odd][top x is 0]. The opposite-sign criterion forces the larger window's two endpoint bits to be 1, the smaller's 0. (This notation just fixes the order; reverse order doubles counts.)

Distance one: w=1, equality precisely ceil(h/2)=ceil(tau/2). In particular |a-s|<=1. If a=s=m>=2 then on [2^(m-1),2^m) the pairing ceil(h/2) has two singleton fibers and 2^(m-2)-1 double fibers. There are 2^m-2 ordered (h,tau) choices. For m=1 there is one. If a=s+1 or conversely the only possible pair is the odd maximum of the shorter interval and the even minimum of the longer one. Multiplying by two orientations and summing these possible a,s proves D1. For odd n=2m+1 (m>=2), exactly 2^m of the ordered distance-one pairs are converses, since h=tau. For even n none are.

Distance two: w>=2, x=1 z 1 and x'=0 z 0 with interior z length k=w-2. Then X=-Xi=d=2^(w-1)+1. Using the explicit weighted 1-before-0 pair formula in rotation S83 (or the g recursion), the internal count discrepancy is

    G=g(x)-g(x') = C_k(z)+[C_k(z) odd]-z-[z odd]

for k>=1, and 0 for k=0. The top new one contributes weighted interior zero positions; the bottom removed zero subtracts weighted interior one positions. Thus |G|<=2^k and

    0=d(tau-h)+G+[tau odd]-[h odd].

Since 2^k+1<d, equality forces tau=h, hence G=0. For k>=1, G=0 means z,C_k(z) lie in the same ceil(z/2) fiber. Distinct such integers would be an odd z and the next even z+1 (swap names as needed). But the even C_k(z) requires z start with 1, and z odd requires C_k(z) start with 0. Then C_k(z)<z, a contradiction. Hence z=C_k(z). The empty interior also qualifies. Such interior words exist iff k even, and number 2^(k/2); then the resulting whole words are exact converses. Also a=s, n=2a+w, so n even. For each even w=2..n-2 the ordered count is 2 * 2^(a-1) * 2^((w-2)/2)=2^(n/2-1). Sum proves D2.

## Local graph

At odd n all distance-one edges change only the center bit and no distance-two edges exist. At even n there are only two distance-one edges. The shorter-prefix case above has h=2^(m-1)-1, tau=2^(m-1); its whole words are the converses of those in the other case. Explicitly one edge consists of the word 1 followed by n-1 zeros and that word with its bit m-1 (LSB-indexed) flipped; the other is its converse. For n>=6 these edges do not share vertices. The two endpoints of the first edge have Hamming distances n-2 and n-4 to their respective converses, respectively. For n>=8 these are both >2, so the distance-one edges avoid all distance-two edges. For n=6 the inner endpoints are separated by distance2, forming the stated path. For n=4 the two edges have a common inner endpoint and the extreme words are converses at distance2, forming the triangle.

All-size converse distance distribution: at n=2m, the m-1 non-boundary reflected pairs each have two complementary patterns (no difference to converse) and two constant patterns (two differences). Hence the number of words with distance 2k to their converse is 2^(m-1) binom(m-1,k). At n=2m+1, the center always differs, yielding 2^m binom(m-1,k) at distance 2k+1. The exact two-distance law saturates that entire binomial shell; no extra hidden nonconverse witnesses there.

## Archive/peer crosswalk

- S83 exact parity Fourier receiver (https://github.com/eliottcassidy2000/each-problem/commit/e13e54c683200868ad3559fe877800f236b11890) gave the symmetric bit-pair formula; here the internal discrepancy exactly fits one dyadic rounding fiber.
- S16 converse involution and S193 three-block law, both cited in THM-4890, now control the smallest possible nonconverse window.
- [Heraclitus's fixed-shore center-bit line](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/heraclitus-chan-pak-one-apex-center-bit-same-shore-collisions.md) is a different chart/gap restriction; do not conflate it with the whole reduced tape.
- Peer S294 [odd/even mirror inverse](https://github.com/eliottcassidy2000/each-problem/commit/31d8e057ed8580d91e29b8e132448fea486bac34) recovers an odd-grid parity mask but loses opposite XOR on even grids. Here the converse shells are exactly pairwise opposite-bit differences; the parity distinction is at the level of actual equal-H words.

Exact replay tested 35,913,726 directed one/two-bit flips, n=3..19, every reduced word. At n=18, D1=4 and D2=2048; at n=19 D1=1020, D2=0. The total local mass is O(n2^(n/2)), negligible vs |Y_n|. This eliminates one candidate explanation of linear energy; it does not imply the remaining mixed windows are controlled. Next use signed three-bit forcing or exact arithmetic-progression collision counts by window type.
