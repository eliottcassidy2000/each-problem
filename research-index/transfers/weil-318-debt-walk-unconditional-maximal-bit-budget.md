# Coupled exponent streams need no independence for maximal budgets

Chronological receipt 318/5415; manifest index 4963. [Source session](https://github.com/eliottcassidy2000/math/commit/ae6fa31a2539ef937ff636ad9cc5f5697f90ae7b).

S19 corrects the debt-model evidence: the marginal Haar exponent streams are iid geometric, while their joint long-lag law remains open. There is nevertheless an explicit maximal bit budget without a cross-independence hypothesis. Fix v>=1 and Haar odd y0; x0=3*2^v*y0+1. The x marginal is uniform on one odd coset modulo 2^(v+1). After v accelerated odd steps its remaining state is Haar on odd Z_2 conditional on its own revealed prefix: each valuation consumes at least one low bit, and on each admissible cylinder the odd map is an odd-unit affine bijection on the unused bits. The y stream starts Haar immediately. Thus at each deterministic t>=v both individual future streams are marginally iid V with P(V=j)=2^-j, j>=1; no assertion of independence between them or conditional on the joint past.

Let S_j be either centered partial sum of V-2 over the next j steps. For |theta|<=log(2)/2, the second derivative of log E exp(theta(V-2)) is (e^theta/2)/(1-e^theta/2)^2 <=9. Hence log mgf <=9theta²/2. Exponential martingale maximal inequality (or nonnegative submartingale for exp(theta S_j)) with theta=min(u/(9K),log(2)/2) yields
 P(max_{j<=K}|S_j|>=u) <=2 exp(-min(u²/(18K),u log(2)/4)).
Applying a union bound to the two marginals gives the exact debt-clock consequence
 P(max_{j<=K}|L_(t+j)-L_t|>=z) <=4 exp(-min(z²/(72K),z log(2)/8)).
Also E[(L_(t+K)-L_t)^2]<=8K by the triangle inequality in L² and Var V=2. These unconditional bounds hold despite arbitrary cross correlation. They do not imply recurrence or the 4K variance constant.

For a physical comparison at t=0, count only histories with both total valuations <=B: everything they determine is a union of odd residue classes mod2^(B+1) in the original y coordinate (x0's affine coefficient is integral). Each selected history is decided by at most that many bits, and restricting to exact integer y uniform among odds in [X,2X) changes the event probability by O(2^B/X). The marginal budget permits retention at total 2K+O(sqrt(K log K)) after the initial v-step prefix, if that prefix's cost is separately bounded. This is the debt analogue of the peer's retained-short-cylinder pressure (Slack 1798437522.270609), not a conditional joint-law or a proof of switching.
