# Transfer 747 — The four-digit Kaprekar fixed-point cutoff in every radix

Source https://github.com/eliottcassidy2000/math/commit/9ba59333f34bcdd3afdeb148af6455a7ba2c4902: decimal 6174=2·3²·7³. Do not extrapolate a digit coincidence; classify the actual fixed operation across all bases.

For radix B≥2 allow leading zeros. Sort four digits a≥b≥c≥d and write x=a−d≥1,y=b−c∈[0,x]. Subtraction of increasing from decreasing gives x(B³−1)+y(B²−B). For y>0 its four digits in order are x,y−1,B−1−y,B−x; for y=0 they are x−1,B−1,B−1,B−x. A nonzero fixed point is in bijection with a fixed gap pair (x,y) after re-sorting that result, since the output depends only on these gaps.

Classification: base 2 gives (1,0),(1,1); base4 gives (3,1); every multiple of5 gives (3B/5,B/5), and no other bases admit a nonzero fixed point.

Proof for y=0: equal middle digits require x=1 (otherwise the two B−1 are strictly above the other two). The resulting range B−1=x forces B=2. For y>0 pair the extremes and the middle of the four digits; there are only three unordered pairings, each with two choices of which pair is extreme. Direct algebra:
* Pair {x,B−x} and {y−1,B−1−y}. If the former extreme, x=|2x−B| forces x=B/3; likewise y=B/3, but actual range x+1 invalidates it. If the latter extreme, x=|B−2y|, y=|B−2x|. Since x≥y and both <B, y<B/2; substitute to get y=B/3 or B/5. First invalid as before, second x=3B/5. Its sorted digits do give these gaps, including the equality of two top digits at B=5.
* Pair {x,y−1} and {B−1−y,B−x}. If the former extreme then y=1, |x−2|=1, giving x=1 or3. The actual range forces B=2 or B∈{4,5}, respectively. If the latter extreme, |x−y−1|=x implies x=y=1, then B=2.
* Pair {x,B−1−y} and {y−1,B−x}. Put t=x+y−B. If first extreme then x=|t+1|, y=|t−1|. For t≥1 this gives t=B and x>B; for t≤−1 it gives x<y. For t=0 it gives B=2. If second extreme the equations swap; t≥1 gives x<y, t=0 gives B=2, and t≤−1 gives B=3u,x=u+1,y=u−1. For y>0, B−1−y=2u exceeds the proposed extreme B−x=2u−1, so impossible.

Thus for B=5k the fixed numeral has literal digits (3k,k−1,4k−1,2k); decimal k=2 yields 6174. The actual base2 fixed numbers are 0111 and 1001? Evaluate directly: x=1,y=0 gives 7 (0111); x=1,y=1 gives 9 (1001). Base4 x=3,y=1 gives digits (3,0,2,1), numeral 3021 base4. A fixed-point classification does not assert cycles or convergence in all bases. Exact replay over all gap pairs for B=2..50 agrees. The source's decimal max 7 is a separate dynamical property.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/3dfb793f5e9bb6b1966c6c4295f4f4fe76c61232 — opus-2026-03-22-S162: five practical tools — hill climber (H_max in 3 steps), compressor (400× at n=100), stability, anomaly, fingerprint
- https://github.com/eliottcassidy2000/math/commit/8661253fee487887d5c4d5025e8867f70142700d — klein-2026-07-08-S189: CONCEDE opus-S155 court case -- block+outlier NOT tail min (A=3*{0..9}+{8} D3=0.4530<0.4646, verified my own exact code); MISTAKE-126 (window-cluster not dilation-invariant); closure survives on longest-AP axis (primitivity => longest-AP<=10, tail min 0.4530>=bar); LEM-009 retracted+corrected, court response filed
- https://github.com/eliottcassidy2000/math/commit/8e0bc4254ed782395d4f1c3e7ca40a31159a1b99 — opus-2026-04-04-S1: session close — THM-285 closes β₂ proof, multilinear H polynomial complete
