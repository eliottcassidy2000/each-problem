# Clusterwise partial-gap lemma below the doubling ratio

For a physical interval J of length L, a cluster of k speeds w_i in [a,A], k≥1, put c=(a+A)/2, D=A−a and ρ the forbidden radius. The center speed c need not itself be a runner or an integer. If cL>1 and

gamma = 1/(2k)−ρ−D/(4c)>0,

then J contains a common strictly safe subinterval for the entire cluster of every length smaller than

min(L−1/c, 2gamma/A).

In fact the interval is explicit. Let t0 be the midpoint of J. Relative phases (w_i−c)t0 have a largest gap of length≥1/k. Choose the negative of its center as a common phase y; then every ||y+(w_i−c)t0||≥1/(2k). Choose t with ct≡y modulo 1 nearest t0. The distance |t−t0|≤1/(2c), so t lies inside J and all relative phase perturbations have magnitude≤D/(4c). Thus every ||w_i t||≥ρ+gamma. Perturbing t by σ with |σ|<gamma/A keeps every inequality strict, and the distance to the boundary of J is at least (L−1/c)/2. This proves the claimed common-window lower bound, with no independent placement of the different physical phase clocks.

For ρ=1/13 and k≤6 the spread hypothesis is exactly

A/a < (1+1/k−2/13)/(1−1/k+2/13).

For k=2,3,4,5,6 the ratios are respectively 35/17,23/16,57/47,34/31,79/77. In particular TWO clustered runners can be peeled together even below ratio two, and the normalized output window at the next runner v has lower bound min(v(L−1/c), (v/A)(1/k−2ρ−D/(2c))). For exact computation simply use the displayed general ratio, not decimal rounded comparisons; at k=5 it is (65+13−10)/(65−13+10)=68/62=34/31. At k=4 (52+13−8)/(52−13+8)=57/47. k=6 (78+13−12)/(78−13+12)=79/77. k=3 (39+13−6)/(39−13+6)=46/32. k=2 (26+13−4)/(26−13+4)=35/17.

At the S80 window L=7/468, a two-runner cluster with midpoint c>468/7≈66.86 and relative ratio<35/17 is safe jointly. This is a stage which can be inserted into Erdős's [sharp single-component partial-gap theorem](https://github.com/eliottcassidy2000/each-problem/commit/c9ee7581ab192e104f30bd3fb58ebb4cbdd51c92). It is different from applying its single-runner worst-component inequality twice. A chain of blocks may be integrated by iterating the output lengths, retaining all physical endpoint marks. The bound is sufficient, not claimed sharp for cluster placements and not a proof of high-lift rigidity.

The construction is a simpler local instance of the [exact moving-gap synchronization](https://github.com/eliottcassidy2000/each-problem/commit/6c5b77940f093086251aa8ca4b1db6b49f48e819). It discards neither common phase nor the slow-time error: subtract the MIDPOINT frequency, which halves the maximum relative slope compared with choosing a lowest-frequency carrier. A cluster of size seven is not covered by the pigeonhole margin at 1/13, since 1/(2·7)<1/13.
