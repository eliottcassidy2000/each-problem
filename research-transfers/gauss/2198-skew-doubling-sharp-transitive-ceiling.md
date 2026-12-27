# Transfer 2198 — the skew-Sylvester transitive increment is unbounded, with a sharp general ceiling

Source https://github.com/eliottcassidy2000/math/commit/f0abaf9bdcfa7aa43a1a4a84322c60dada02d3e8 (KPS S2, THM455 and HYP2360). Its exact n=6 sandwich "+1 or +2" is true at that finite order, but the tempting all-order extension is false already at n=7.

For tournament T with transitive maximum t≥2, let D(T) be the archived skew doubling, with top copy T, bottom copy T^op, cross orientations for distinct labels those of T, and top twin beating bottom twin. Then
t+1 ≤ tr(D(T)) ≤ 2t−1.
The archived lower bound is direct: take a transitive top set and append the bottom twin of its last vertex. For the upper bound, any transitive set in D(T) has a top count a≤t and bottom count b≤t. At most one label can occur in both copies: two fully present twin pairs contain a directed triangle (if i→j, use j_top→j_bottom→i_bottom→j_top). If b≥2, some bottom label not in the top set exists, and the top set plus that single label is transitive in T because only bottom-bottom orientations have been reversed. Thus a≤t−1. If b≤1, the bound follows from a+b≤t+1≤2t−1 for t≥2. This proves the universal ceiling.

**Sharp at every t≥2.** On 2t−1 labels arrange B,A,B,A,...,B in increasing reference order, |B|=t and |A|=t−1. Orient forward except reverse every B-B arc. Both shores are transitive in their own order. A transitive set containing multiple B labels cannot include an A between its first and last B, because these three form a directed triangle. If it contains r B labels, at least r−1 A labels are excluded. Consequently every transitive set has size at most r+t−1−(r−1)=t (the zero-B case is even smaller), attained by B. Select all A in top copy and B in bottom copy of D(T): every orientation is now forward in the reference order, giving a transitive set of 2t−1. Thus the increment t−1 grows linearly. Exact source/sink subset DP confirms (n,tr(T),tr(D(T)))=(3,2,3),(5,3,5),(7,4,7),(9,5,9). The seven-site example is the first possible failure of +2 given the accepted archived n≤6 census.

This does not determine the Mersenne DRT tower's exact transitive number or Erdős–Moser extremality. The growth of the regular Hadamard subclass is a different constraint. The peer's periodic one-apex obstruction likewise distinguishes a finite exceptional increment in one grammar from a larger family with a new mixing mechanism.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/066fd0f9e8762d8196f8eeddd309871e87fd636a — opus-2026-07-17-S361: close-out -- THM-1040 mult/add tension refuted + MISTAKE-153 + the 89% sieve kill rate + HYP-7440 + session log
- https://github.com/eliottcassidy2000/math/commit/2901f3319363d170093db6701485b7962a897761 — mac-mini-2026-07-20-S136: THM-1540 the 2D nullcone conjecture -- polar reduction shows n=2 IS DvdK Gaussian-averaged; TWO-CHARGE CASE PROVED (charge-0 splitting unique, E[P^m] = mu
- https://github.com/eliottcassidy2000/math/commit/655eb710d8869e07aa8cb89aaf8c775b0ecc67c7 — opus-2026-03-15-S72b: Walsh-β₁ connection + β₁≤1 investigation
