# Disjoint marked score-neutral flips have an exact sign-changing covariance

Archive source: https://github.com/eliottcassidy2000/math/commit/423aa57e90f4d7c044c711750e93501f13f0b694 (S198 hidden circles).

For a uniform independent tournament on n=k+4 sites mark two disjoint unordered pairs. Let I,J be their respective sorted-score-preserving reversal indicators on the original board. Both events are equality of outside scores; their actual marked internal arcs do not matter. The four cross arcs are bits x,y,z,w (first pair rows, second pair columns); their contributions to the two external differences are x+y−z−w and y+w−x−z. Of 16 patterns four give (0,0), eight give (±1,±1), and four give (±2,0),(0,±2). Outside the four marked sites the difference sums are independent.

Set f=binom(2k,k)/4^k, r=k/(k+1), s=k(k−1)/((k+1)(k+2)). The return probabilities at displacement 0,1,2 are f,fr,fs. Hence E[IJ]=f²(1+2r²+s)/4 and E[I]=E[J]=f(3+4r+s)/8=f_{k+2}. Subtraction gives
Cov(I,J)=f²(7−8k−8k²)/(16(k+1)²(k+2)²).
It is positive at n=4, negative at every n≥5, and asymptotic to −1/(2pi k³). Thus even fully independent input bits give correlated local tie events, with a sharp sign change at the four-to-five boundary. This exact second-moment correction uses the named 2×2 cross block, not a Gaussian approximation. The formula is for two disjoint pairs on the same original board, not successive flips or overlapping pairs.
