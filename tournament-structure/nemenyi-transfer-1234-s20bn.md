# Exponential conflict degree does not create a finite hard-core phase transition

Source [S20bn](https://github.com/eliottcassidy2000/math/commit/5a322ffef1204cd130fd6d54771cb57e87746585). Let Z_T(z) be the independence polynomial of the intersection graph of all simple directed odd cycles in a tournament. Its exact marked recurrence is
Z_T(z)=Z_{T-v}(z)+z Σ_{C∋v, |C| odd} Z_{T-V(C)}(z).
A disjoint cycle packing either does not cover v, or contains exactly one named cycle through v, giving the formula. In a transitive sequence of SCCs, no directed cycle crosses components, so Z factors over SCCs. These are physical local recursions; tree Gibbs uniqueness thresholds do not apply automatically.

A sharp example: start with transitive n and reverse only the arc between its first and last vertices. Every directed cycle uses that return edge; the odd cycles correspond to odd subsets of the n−2 intermediate vertices. Thus the entire conflict graph is K_{2^(n−3)}, and
Z_T(z)=1+2^(n−3)z.
Its maximum degree grows exponentially even though it has a single negative real root and an elementary, unique finite Gibbs measure at every positive z. This refutes the use of a degree-four tree uniqueness cutoff as an explanation of a finite tournament score-fiber phase change. At z=2 the expression is 1+2^(n−2), also the actual path count from the consecutive return construction. The expected packing size is a Bernoulli mean α/(1+α) for α=2^(n−3)z; variance α/(1+α)^2. Centering log fugacity at −(n−3)log2 produces the exact logistic profile at every n, not an inferred central charge. Independent copies joined in SCC order give Bin(k,α/(1+α)) and polynomial (1+α)^k. A genuine infinite-volume transition needs an explicitly defined limit, not merely a large local degree.
