# S243: the compact vertex-gap compiler has a uniform relative anchor law

Source: [Session243 physical gap universality](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session243_prime_gap_bridges_20261110/constructions/GAP_UNIVERSALITY.md). This extends its actual induced one-vertex pair, not the later endpoint-count mass calculation.

Write the unique O/Z word from U=2 as z_1,...,z_k (Z=1). Its final response N is in (2^k,2^{k+1}], all 2^k values once. Set V=sum z_i/2^{k-i+1}. The state laws give U_i=2U_{i-1}-z_i, E_i=z_i, D_i=D_{i-1}+z_i(U_{i-1}-E_{i-1}), with D_0=1,E_0=0. Since inverse U is ceiling halving, U_{i-1}=ceil(N/2^{k-i+1}). Consequently

    D-1-N V = sum_i z_i (ceil(N/2^{k-i+1})-N/2^{k-i+1}-z_{i-1}), z_0=0.

Every summand lies in [-1,1), so |D-1-NV|<=k. This is a literal signed-carry repair, retaining both consecutive input bits rather than using a scalar reversal approximation.

## Joint law

For a uniformly sampled N in this dyadic band, (N/2^k,D/N) tends in distribution to independent Uniform[1,2] and Uniform[0,1]. Indeed N/2^k=2-sum z_i/2^i. Approximate this by the first floor(k/2) bits and V by the last floor(k/2) bits. Those banks are independent; each gives a uniform dyadic grid with mesh 2^{-floor(k/2)}. The discarded pieces are at most the same mesh, and |D/N-V|<=(k+1)/2^k. Comparing lower-left rectangles, including their boundary strips, gives uniform discrepancy O(2^{-floor(k/2)}+k2^{-k}). This also proves the same relative anchor law on any fixed nonempty subinterval of the band.

For the actual strong pair L_N,R_N with H_L=D+2N,H_R=D+4N, gap 2N, the relative lower and upper costs converge to (2+V,4+V). The *ratio* R/L converges to (4+V)/(2+V), whose CDF is 1-[2/(r-1)-2]=3-2/(r-1) on [5/3,2], zero below and one above. Mean ratio = 1+2 log(3/2). The law is not count uniformity over the union of all pairs, because common outputs may collide. Prime pairs are not selected.

## Reproducible exact finite control

For k=1..16, enumerate all words and use integer reversal numerator B=sum z_i*2^(i-1). Check

    abs(2^k*(D-1)-N*B)<=k*2^k.

131,070 words checked. Direct state iteration, no graph-isomorphism assumptions. The all-depth identity is the proof, the census is a control.

Historical links: S199 chronological caterpillar reversal determines the carrier; S237 O/Z/U modular reachability keeps the quotient separate from actual occupancy; KPS S19's bit-reversed receiver uses the same two independent dyadic address banks but a different marked state. The new observable is the compact induced extension's relative Hamilton cost, not a prime gap theorem or Chan–Pak coverage.
