# Transfer 1329 — edge-reversal Burnside moments from a common marked exterior
Source https://github.com/eliottcassidy2000/math/commit/cf8d7b3a2d1d85b9a4c0b57861fd5e77ba3d650f (S242 seeks factorial Case B). Transfer 1327 identified endpoint-swapped orbit count R as rooted (n−1)-tournament count. Here is a unified moment formula, with quantitative strictness of the attachment-square obstruction.

Let k=n−2, V_k number of ordinary k-tournament classes. For an ordinary class W let G=Aut(W), x(g)=2^c(g) with c its vertex-cycle count. Define P_W=mean_G x and Q_W=mean_G x². Then exact physical directed flip orbit count D_n = sum_W Q_W, endpoint reversal fixed orbit count R_n=sum_W P_W. The undirected orbit count is (D_n+R_n)/2. Indeed direction of the physical arc lets us name its tail/head; its orientation is prescribed. The remaining k-board plus two named endpoint contact masks is exactly a marked orbit, counted by G via Burnside as Q_W. If endpoint reversal fixes its orbit, the endpoints are twins by 1327, so only one mask remains, counted P_W. No new factorial coefficient arises.

Equivalently define a random variable X by uniformly choosing W and then g∈Aut(W) uniformly, with X=x(g). Then R_n/V_k=EX, D_n/V_k=EX², and
V_k D_n − R_n² = V_k² Var(X) ≥0.
Equality iff all exterior automorphism groups trivial; for k>=3 cyclic modules give strict inequality. Also
D_n − sum_W P_W² = sum_W Var_{g∈G}(2^c(g)),
a separation of the global excess due to inside-orbit gluing versus variation between exterior classes. Thus the square-count and factorial-count errors in S234/S242 have the same precise augmentation variance, not a lack of sufficiently many small examples.

Asymptotically R_n/D_n~2^(−k)=2^(2−n). To see this use Burnside on permutations of k exterior vertices with weights fixing W: for nontrivial odd permutations the proportion of fixed orientation boards summed over all such permutations is exp(−Omega(k)), and x(g)<=2^k. The identity term in the weighted exterior Burnside sum yields R~2^(binom(k,2)+k)/k!, D~2^(binom(k,2)+2k)/k!, and the other terms are exp-small relative, giving the ratio. This holds for ordinary physical orbit counts, not subtracting actual simple edge multiplicities.

The identity is also an exact transfer of the four-register one-port compiler's distinction between named contact data and shared exterior: a second port can only be counted independently after the relative group orbit has been handled.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/cc12c0547c135af801c828650c05f4976c835ac2 — kind-pasteur-2026-06-15-S5: E₇ + arXiv:2606.11773 (OMWU) - a tournament IS a symmetric zero-sum game (payoff S=A-A^T); OMWU converges last-iterate to the bipartisan Nash via a Lyapunov/KL potential (verified: RPS/transitive-pure/Paley-uniform, Nash tracks the H-gradient); OMWU frequencies = skew spectrum = det lens (THM-468/472/507), unifying the Lyapunov-function and Lyapunov-exponent senses. E₇'s 56-rep symplectic form = the exceptional continuous tournament (HYP-2530, sourced direction). Reflection + script
- https://github.com/eliottcassidy2000/math/commit/232d873615f9fbdd71955fb6d7cc6913dfe30556 — opus-2026-11-04-S75: close-out - letter (THM-4869 PROVED, audited PASS WITH CORRECTIONS, MISTAKE-709; HYP-9461 confirmed; HYP-9459 (1)-(3) proved)
- https://github.com/eliottcassidy2000/math/commit/335728c8426a94a61441a66d1134f8392b413087 — opus-2026-06-01-S535: alternative mappings — apex-reduced gives 2-state system
