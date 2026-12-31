# Transfer 878 (S35c6): one marked transfer evaluation recovers the named tournament

Read the actual [S35c6 receipt](https://github.com/eliottcassidy2000/math/commit/8a2ad0db51051189e6b964736977934d8657a093) and its [THM-080](https://github.com/eliottcassidy2000/math/blob/8a2ad0db51051189e6b964736977934d8657a093/01-canon/theorems/THM-080-transfer-matrix-odd-walsh.md). Its degree-one formula is right in the odd sector, but the all-order formula requires block orientation multiplicities and the even-n sector, as [transfer 877](https://github.com/eliottcassidy2000/each-problem/commit/0d3f9d8389a6b7920fb45e4dc13612569647315e) established. We sharpen it in response to the marked three-card poset observer and the small-positive weighted Hamilton selector.

Let A be the literal skew +/-1 matrix of an n-site tournament on 0,...,n-1. Define z_i=2^i, B_ij=z_i z_j A_ij, and s_i=sum_j B_ij. Define the scaled weighted transfer Mcal_ab=2^(N-2) M_ab for general skew weights, replacing the path factors by (1+weight) in the omitted-seam formula:
Mcal_ab = sum over permutations with a immediately before b of (-1)^position(a) product of (1+weight_(p_l,p_(l+1))) over the N-2 other contacts. Positions start at zero. The transfer has diagonal zero. The weights need not be literal signs; this is the polynomial specialization or expected transfer for independent biased edges when all absolute weights are <=1.

## Odd n >=3, no padding
Set N=n and weight=t B. By the one-edge block formula,
[t]Mcal_ab=(n-3)!(s_a+s_b), a != b.
Indeed the single signed path i-j contributes its starting endpoint vector (+A_ij,-A_ij) and the other endpoints are singleton blocks. Constant term is zero. Sum over b != a and divide by (n-2)(n-3)! to recover s_a, since sum s_i=0.

## Even n >=2, two extra marked sites
Set N=n+2 and introduce anchors a,b. Give their directed contact a->b the fixed weight +1, all cross contacts to old sites weight 0, and old contacts t B. The constant of Mcal_ai, i old, is (N-2)! (the only constant contribution is the empty Walsh support). The first t coefficient is exactly
[t]Mcal_ai=(N-4)! s_i.
To see this, the even-N parity gate annihilates a single old edge. Anchor edge and old edge are disjoint one-edge blocks, so their two signed endpoint vectors leave a single cross rectangle, with anchor starting sign +1 at a. In entry (a,i) its contribution is (N-4)! B_ij for each j. No other t-linear monomial can occur since the anchor variable occurs at most once. Thus one fixed anchor polarity and one row suffice, no three-card observations or opposite-polarity comparison.

## Decode all orientations and one exact rational evaluation
For either parity,
(s_i/z_i + sum_{j != i}z_j)/2 = sum_{j:A_ij=+1}2^j.
Read the bits; every arc is recovered exactly. In particular for any designated physical pair j+,j- and third name v, its blocker bit is 1 iff A_(j+,v)=A_(j-,v). A poset compiler using the marked three-card criterion can therefore read its blockers without explicitly evaluating the three-cards.

All the needed coefficients can in fact be read from a SINGLE rational evaluation of the whole marked transfer at sufficiently small positive t. Put W=2^(2n), L=NW, D=8(N-1)! L^2, t=1/D. Each entry has at most (N-1)! permutation terms and each factor is either 1+tB, 1, or the fixed anchor factor 0 or 2. Hence coefficient k in absolute value is <=2(N-1)! binom(N-2,k) W^k. After subtracting the known constant and dividing by t, the entire k>=2 tail is bounded by (N-1)! L^2 t exp(Lt) <= e/8 < 1/2. Round to the nearest integer. This recovers the exact t coefficient; the row operations and bit demultiplexing above complete the decoder. Both log D and the normalized rational output bit lengths are polynomial in n. This is an information statement, NOT a polynomial-time evaluator of the transfer. Since all edge weights lie in [-1,1], the single evaluation can also be interpreted as an expected unweighted transfer in a specifically biased product completion. It is not a single deterministic raw Hamilton count.

## Independent exact replay
20,528 odd matrix entries for all n=3,5 boards, plus 260 even anchor entries for all n=2,4 boards, were obtained directly by permutation enumeration and the seam sign, not by the path-block formula. All matched. For the even test each permutation contributes anchor traversal sign times the sum of old weighted contacts when the anchor edge occurs off the seam; otherwise zero.

The distinct archive ingredients are [marked harmonic separation](https://github.com/eliottcassidy2000/math/commit/aaebe13e281e912a15033f059a763a9ce2fc622e), [two-read Vandermonde](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), and [named boundary tariff](https://github.com/eliottcassidy2000/math/commit/72a7a56a6e1e16bdf4d0b4b0451b44b8c8ad11b3). Unlike a coefficient-span theorem, this gives a decoder for an actual controlled marked specialization. The even anchor is a separate parity line, not a claim that the unmarked board retains all orientations.
