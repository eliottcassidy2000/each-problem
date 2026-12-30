# Exact folded Farey bad-phase mass and a sharp shell energy tariff

Let G be a finite union of open time arcs of measure μ>0. For an extra speed v≥1 with translated phase α, require some t∈G with ||vt+α||>h, 0<h<1/2. Write a=1−2h, m=vμ, and E_v=Var N_v, where N_v(θ)=Σ_{j=0}^{v−1} 1_G((θ+j)/v). This is the [Bernoulli shell energy](https://github.com/eliottcassidy2000/each-problem/commit/6bd5d21d1b6476c2546c29b7db00779e8b3e4c6d).

The exact bad-phase measure is L_v=Σ_j(ℓ_j−a)_+, where ℓ_j are the lengths of complement gaps of the folded set vG mod 1. The tail-safe open phase arc has length a; its translations miss vG exactly when they fit within one such gap. Equality ℓ_j=a allows one bad phase in that gap, of measure zero. The gap ledger is obtained by folding each selected signed endpoint x to vx mod 1, merging duplicate signed jumps, and setting the mean of the resulting step count to m. Its zero intervals are the gaps (isolated missing points do not affect any test for a>0). The mean is essential if every jump cancels.

**Sharp scalar estimate:**
 
    L_v ≤ [E_v/(E_v+m²)−a]_+ ≤ (1−sqrt(a))² E_v/m².

Indeed if Z is the zero mass of N_v, Cauchy–Schwarz gives m²≤(1−Z)(E_v+m²). Then Σ(ℓ_j−a)_+≤(Z−a)_+. For y=m²/(E_v+m²) with 0<y<1−a, divide by E_v/m²: the bound is y(1−a−y)/(1−y)≤(1−sqrt(a))², equivalently (y−1+sqrt(a))²≥0. Outside this range it is trivial. A single physical arc of length (1−sqrt(a))/v attains both bounds exactly; rational arcs can approximate it if necessary. In particular, E_v<a m²/(1−a) ensures success for EVERY phase, since then no gap has length a. At h=1/14 this sufficient threshold is E_v<12m².

If the physical endpoints have common denominator D, choose one representative v≥V for each residue in a fixed gcd shell g. The mean bad-phase mass is at most (1−sqrt(1−2h))² U_g/(V² μ²), where U_g is the exact shell mean of E_v in the linked paper. If individual E_v are known the nonlinear first bound can be summed directly. No bound for a specified phase follows from small phase mass alone; if needed use the actual gap placement or the strict variance threshold.

For h>1/(n+1) and a consecutive core, the [Farey zoom](https://github.com/eliottcassidy2000/each-problem/commit/e032690025349297f4d874ff03c84e4f77f804cf) produces the level-crossing points in only the high charts. Map these signed points back into the physical j/n cells before folding by v. This preserves inter-cell overlap and the phase owners; adding the zoomed chart energies would not. Thus exact level-crossing atoms give the phase mass, while their gcd-shell histogram gives only the averaged energy tariff. No unrestricted Lonely Runner consequence.
