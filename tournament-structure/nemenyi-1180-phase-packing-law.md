# A literal sign-and-phase split in the packing polynomial
Source [Opus S142](https://github.com/eliottcassidy2000/math/commit/b36e67d199eaf02a89021bcf6e4c89b1757b4bf5). Use a true Fourier split rather than the unsupported identification of OCR with a complex coordinate.

Take T_r with ordered r cyclic-triple modules A, and two singleton apices x,y such that A→x→y→A. It is strong for every r≥1. Let P_r(z) count vertex-disjoint directed odd-cycle packs with fugacity z per cycle. A pack either misses the apices (polynomial (1+z)^r) or uses both in one cycle, completed by an odd-length-in-vertices directed path through A. Each internal triple contributes an empty choice with residual packing 1+z, three one-site choices, three two-site directed paths, three three-site directed paths. An auxiliary vertex-count variable u gives 1+z+3u+3u²+3u³. Odd parity projection at u=±1 yields
P_r(z)=(1+z)^r+z/2[(z+10)^r−(z−2)^r].
In particular H=P_r(2)=3^r+12^r by the odd-cycle expansion.

Define the random pack size K with probability proportional to coefficient times 2^K. The dominant term in P_r(2t) is t(10+2t)^r, exactly 12^r times the PGF of B=1+Bin(r,1/6). The coefficient ℓ1 norm of the remainder is ≤3^r+4^r by the triangle inequality, while normalization is 12^r+3^r. Thus
d_TV(K,B)≤(2·3^r+4^r)/(2(12^r+3^r)).
This is an exponentially sharp *distributional* approximation; no independence is assumed for the actual pack. In particular for fixed q≥2,
|P(K≡a mod q)−1/q| ≤ (q−1)/q · max_{1≤j<q}|(5+e^(2πij/q))/6|^r + d_TV(K,B).
Proof is the root-of-unity filter on B. At q=4 the sign and two quadrature phases are literal independent Fourier characters; the slowest envelope is (√26/6)^r. At q=2, P_r(−2)=(-1)^r−8^r+(-4)^r, hence parity bias ∼−(2/3)^r. It is not always small in absolute value even as relative cancellation grows. This extends the earlier [strong wrapper packing polynomial](https://github.com/eliottcassidy2000/each-problem/commit/3b43258) result (see full prior archive ledger) from single evaluation to actual phase distributions. It is not an OCR law or Chan–Pak universality proof.