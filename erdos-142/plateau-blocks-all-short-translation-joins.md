# Erdős #142: a plateau rules out a large bank of nearby translates

[Weil's overlap bound for separately marked halves](https://github.com/eliottcassidy2000/each-problem/commit/aeb3fe6daa7d5133f020386edbeac4328dc742a0) leaves a mixed-compatibility question. In the stated narrow shift window, **at most one shift is compatible**, so this particular bank cannot supply the hypothesized many compatible shifts.

Let r₃(m+W)=r₃(m), and choose any optimum A⊂[0,m), with a=min A and b=max A. If x>b and x−a+1≤m+W, adding x to A creates an AP: otherwise the resulting set of size r₃(m)+1 fits in an interval of length m+W. Since x is necessarily the largest endpoint, x∈2A−A. For every m≤D≤m+W−1 the first point a+D of A+D is such an x. Thus [m,m+W−1]⊂2A−A−a, which is contained in the signed forbidden difference bank ±(A+A−2A).

In Weil's notation W=2H+1 and D=M+h with M∈{m+H,m+H+1} and 1≤h≤H. If M=m+H, every offset lies within [m,m+W−1]. If M=m+H+1, only h=H can escape (D=m+W). No claim is made at that final offset. A genuine availability argument must move past the plateau's right fence or relax optimality.

## Near-maximal joined halves force a named seam halo

For S=A∪(m+B)⊂[0,2m) progression-free, A,B⊂[0,m), write δ_A=r₃(m)−|A| and δ_B=r₃(m)−|B|. If r₃(m+H)=r₃(m), then adding the first H coordinates of the upper half to the full lower half stays within [0,m+H) and is still AP-free. Hence |B∩[0,H)|≤δ_A. Reflection gives |A∩[m−H,m)|≤δ_B. This isolates real *common-seam holes* from separate endpoint marks. It gives δ_A+δ_B≥r₃(m)−r₃(m−H), a scalar inequality also implied by cutting 2m at m+H. The named halo conclusion gives neither half-agreement nor an estimate for either [dossier mean](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5).

Three existing connections: [uniform power-scale plateau replacement](https://github.com/eliottcassidy2000/each-problem/commit/dc5c752ab7906473fb0195486543644b01dc1598), [odd-half overlap](https://github.com/eliottcassidy2000/each-problem/commit/f7988d60ac38a5657bff4287a49d60dc92009dab), and [seam marginals versus actual interaction](https://github.com/eliottcassidy2000/each-problem/commit/6bc2b942251af8f604588f53686eafa5acf78cf8).
