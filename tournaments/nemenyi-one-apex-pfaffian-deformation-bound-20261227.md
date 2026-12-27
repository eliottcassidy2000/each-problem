# A full positive deformation interval on one-apex tournaments

Source: [Opus S68](https://github.com/eliottcassidy2000/math/commit/bfb73c92249d2377e0cd787b3db82dfc7ef57675). Its general H≥|Pf| problem remains open in this transfer, but the entire one-apex class admits a sharp proof throughout a nontrivial x interval.

Let T consist of a transitive spine and one apex; b_i=1 if site i beats the apex. Let N_d count b_j=0,b_(j+d)=1 on the spine. Every directed cycle uses the apex, enters the spine at a 0 contact j and returns at a later 1 contact i through any increasing subset of the d−1 intervening positions. Let M_o count all odd cycles (each directed cycle, not its support), so M_o=Σ_d f(d)N_d with f(1)=1,f(d)=2^(d−2) for d≥2. All such cycles intersect at the apex, so the odd-cycle packing polynomial I(x)=1+M_o x, and the Hamilton count H=I(2)=1+2M_o by the odd-cycle pack identity.

For adjacency A, determinant expansion over disjoint cycles has at most one nontrivial cycle, so
det(I+x A)=1+x³ Σ_{d≥1} N_d(1−x)^(d−1).
The sign is (-1)^(cycle length−1), and the intervening sites give the binomial sum. Consequently for 0<x≤2,
I(x)²−det(I+xA)
=2M_o x+M_o² x²−x³Σ N_d(1−x)^(d−1)
≥M_o x(2+M_o x−x²)≥0.
Here Σ N_d≤M_o and |1−x|≤1. For a nontransitive word M_o≥1, the inequality is strict for 0<x<2; at x=2 it is strict unless M_o=1. A single odd cycle occurs exactly when the only inversion is an adjacent 01; then the word is an ordinal chain with a single C3 block, and all inequalities are equalities at x=2. Transitive boards give equality throughout. Thus the x=2 equality cases within one-apex boards are exactly transitive chains and one C3 with ordinal singleton spectators.

At x=2, I+2A=J+S for skew adjacency S. At even order det(J+S)=det S by skewness (Pf(S) is odd mod2, hence S invertible). At odd order append an ordinary universal sink, which preserves both H and det(I+2A) and gives the even Pfaffian interpretation. The above proves H≥|Pf| for this entire class with the specified equality. At x>2 the single C3 gives Q(x)=−x(x−2)(x+1)<0, so the interval is optimal universally even within this class.

There is also a generic warning about the tempting signed-path interpretation: Pf is not simply Σ_Hamilton paths sign(permutation). Already five-site masks [16,1,3,7,14] yield signed path sum 5 and bordered Pfaffian −3 in the reference labeling (sign convention changes do not fix magnitudes). The one-apex binomial cycle proof avoids that false identity. This uses the same literal inversion-distance carrier as the [normalized Fermat module](https://github.com/eliottcassidy2000/each-problem/commit/48740e24f480089dd6891a623f91107f08a31df4).