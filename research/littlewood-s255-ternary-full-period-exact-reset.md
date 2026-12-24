# S255: an exact full-period conditional reset of the ternary shortcut register

Pass 161/5413, 2026-12-24. Source [S255 modular Collatz spectral proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session255_modular_collatz_20261111/finite_infinite/PROOF.md), F5 and conductor filtration F5b. The source gives the characteristic determinant and explicitly leaves Jordan form, accepted-path numerators and cancellation unresolved. Here we settle the pure ternary scalar Jordan problem and an exact strong mixing identity, even after conditioning on the number of odd letters. This is a finite-register theorem, not a statement about independence of a specified Collatz trajectory.

## 1. The characteristic polynomial hides a semisimple tower

Let q=3^a, a>=1, sigma=+/-1 and E,O be pullbacks on complex-valued functions of r mod q by r/2, (3r+sigma)/2, respectively. Put A(u)=E+uO, L_j=2*3^(j-1), L=L_a. For real u>0, A(u) is diagonalizable over C, with minimal polynomial precisely

    (X-(1+u)) (X^L-1).

In fact this holds over C(u) for formal u. (No claim of diagonalizability at a complex specialization with 1+u an Lth root of unity.)

Proof. The source's Fourier conductor filtration decomposes the functions into V_0 (constants) and V_j spanned by characters of exact order3^j, 1<=j<=a. E preserves each grade and cycles its basis in a single orbit of length L_j. O maps V_j to V_(j-1), with coefficient exp(2 pi i sigma*l*2^(-1)/3^j) on character labelled by the unit l mod3^j; on constants both maps are identity.

For j>=2 take an E-eigenvector in V_j of eigenvalue lambda satisfying lambda^L_(j-1)=1. Its character coefficients agree at the three positions separated by L_(j-1) around the even permutation cycle. These three frequency labels are exactly the three unit lifts of one label mod3^(j-1), because 2 has order L_j at level j and L_(j-1) at level j-1. Under O all three land on the same lower frequency, while their phase multipliers are proportional to 1,omega,omega^2 in some order (omega a primitive cube root). Their sum is zero. Hence O kills this eigenvector **before** any projection to a lower eigenspace. Every inherited root is an exact A-eigenvector at that grade.

For every remaining E-eigenvalue in V_j, lambda^L_(j-1)!=1. Such a newborn root is absent from all lower grades. It is also distinct from 1+u over C(u) or for positive real u. Therefore the lower-triangular correction (A_lower-lambda I)^(-1) cancels its O component and yields an A-eigenvector with precisely its original top component. At j=1 the same correction works for both roots, since the only lower eigenvalue is 1+u. Together with the constant vector we have independent eigenvectors spanning the entire space by induction on the top grade. The highest grade contains every Lth root and the constant contributes1+u. This proves the assertion; the determinant alone would not prove it.

## 2. Exact weighted regeneration, including odd-count conditioning

Let P_b denote the corresponding row-transition matrices, so A=E+uO acts on column functions. For formal u, A^L-I has range the constant functions by the preceding diagonalization. Therefore ALL ROWS of A(u)^L-I are identical. Since the entries are polynomials, this identity specializes to every u, including complex exceptional values.

**Theorem.** For every a>=1 and s=1,...,L, the number of length-L binary branch words with exactly s odd steps sending r to t is independent of r, for every destination t. The sole all-even word acts as the identity.

Indeed the coefficient of u^s in the common row of A(u)^L-I counts precisely those words. This is a stronger reset than the obvious pathwise fact that s>=a kills the affine slope: even one odd is sufficient if its position is uniformly randomized over this entire clock. It is a statement about the conditional law, not that a particular word forgets its input.

For s=1 the result is also direct: the terminal output is 3r+sigma*2^i mod3^a, i=0,...,L-1. The powers of2 enumerate all units; translation by3r preserves the set of units. Thus the uniform one-odd position gives the uniform distribution on all units, regardless of r.

This full-clock universal reset is **sharp in length** for a>=2 if every positive odd-count slice is required to reset. At arbitrary length k the single-odd output is 2^(-k)(3r+sigma*2^i), 0<=i<k. Its multiset is independent of r only if the power multiset is invariant under translation by3, i.e. constant on each of the two nonzero residue classes mod3. Write k=bL+c, 0<=c<L. The complete cycles contribute equally; the leftover prefix visits distinct units, and alternates mod3. A nonempty proper prefix cannot contain either entire nonzero residue class and none of the other (each has at least3 units); and it cannot contain both. Thus c=0. The necessary condition is also sufficient for all slices, by A^(bL) and the rank-one identity (or convolution across blocks). For a=1 every nonempty word containing an odd letter already forgets the start pathwise; the minimum exception is1 rather than L=2.

## 3. Exact stationary law and mixing clock

Choose fixed independent branch bits with P(odd)=p in (0,1), u=p/(1-p), and P=A/(1+u). Write rho=1-p and let pi be the probability row obtained by normalizing the common row of A^L-I by (1+u)^L-1. It is nonnegative and sums to1. Since A^L-I commutes with A and has constant rows, pi P=pi. The simple eigenvalue 1 proves uniqueness. Therefore exactly

    P^L = rho^L I + (1-rho^L) 1*pi,
    P^(bL+r) = rho^(bL) P^r + (1-rho^(bL)) 1*pi
    for b>=0, 0<=r<L.

In particular at every multiple n=bL>0, the worst-case TV distance to pi and the Dobrushin row-contraction coefficient are both exactly rho^n. More generally the latter is exactly rho^(bL) times the contraction of P^r. The stationary measure is supported on units: an odd step sends every state to a unit, and an even step preserves every additive-order class. Every initial multiple of3 has mass rho^n still outside the units after n steps, giving worst-case TV >=rho^n for arbitrary n. The lower bound cannot be improved at multiples of L. At p=1/2 the q=27 minimal clock is18 and exact worst-case distance there is 1/262144, rather than a generic spectral estimate with unknown prefactor.

There is a genuine strong stationary-time implementation for these finite registers: inspect independent disjoint L-blocks, stop at the end of the first block containing any odd symbol. Conditional on that block event the endpoint is pi, independent of the incoming state and the waiting time. The waiting law is L times a geometric variable of success probability 1-rho^L; its tail at block boundaries is exactly rho^n. If instead only the single-odd-count event is selected, its common endpoint law is uniform on units, not generally pi. For a word with more than a odds the pathwise reset is shorter, but the endpoint distribution need not be stationary. These distinctions separate actual stopping events from scalar spectral decay.

## 4. Validation and dictionary

Direct DP counted every initial state and destination, every positive odd-count slice, at a=1,2,3 and both signs, L=2,6,18: 27,252 exact equality controls. For a=1,...,4 (L through54), both signs and weights u=1,2, exact integer DP checked all 29,520 initial/destination entries of A^L-I against its initial-zero row. Pseudocode: initialize v[0][start]=1, update v'[s][r/2]+=v[s][r] and v'[s+1][(3r+sigma)/2]+=v[s][r] over each letter step; for the weighted version collapse the s index and multiply odd transition by u. Every comparison passed. At u=1, q=9 the common row is [0,8,16,0,11,4,0,2,22], denominator63. Its unit support is visibly not uniform.

Three recovered mechanisms: S255's Fourier conductor filtration, the old THM-4658 conductor spectrum and the source's synchronization firewall (one binary branch before CRT). The new cancellation is a whole three-lift packet, analogous to S254's exact observer smaller than the full jet. Weil's S37 canonical ternary lift orthogonality uses the same three-lift phase cancellation; here the cancellation is exactly what makes the Jordan coupling disappear for inherited eigenspaces. This is an equality of arithmetic Fourier mechanisms, not a proof of Collatz or an implication from equal spectral radii.

Remaining: arbitrary regular-driver Jordan structure, mixed modulus m with nontrivial conductor orbit lengths, and actual deterministic positive integer trajectories. In particular the independent-bit stationary law only describes the stipulated register process / finite cylinder distribution, not an individual integer orbit, the denominator-divisibility problem or descent.
