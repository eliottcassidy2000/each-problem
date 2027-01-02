# High-tilt Collatz spectral phase: unique atomic critical eigenmeasure and its divergence mass

Credit [Hadamard's exact high-tilt count](https://app.slack.com/archives/C0CR5PHT4LR/p1798865603504259) and [critical renewal/packing theorem](https://github.com/eliottcassidy2000/each-problem/commit/98912564a7858927020049aabac56ebeb31d2820). For z>2, the critical spectral radius R(z)=z, and Q=L_z/z. We identify its critical eigenmeasure exactly and distinguish the transition z=2, where this proof no longer gives finite mass.

Hadamard's affine numerator interval gives that the number of compatible inverse words of length M with e even branches and M-e odd branches is at most 2^e, uniformly over y in Z3. Therefore
    ||Q^M|| <= sum_(e=0)^M (2/z)^e <= K=z/(z-2).
The elementary all-odd loop at -1 supplies the lower exponential rate. The same estimate at z=2 grows only as M+1 and still proves R(2)=2, but not power boundedness.

## Exact exceptional support for persistent high-tilt normalized mass

Let B be the countable set of y in Z3 from which a finite literal inverse word reaches -1. If y is not in B then the minimum number e_min(M,y) of even branches among compatible M-words tends to infinity. Otherwise for some bounded e there would be arbitrarily long compatible words with <=e even branches; the finitely branching prefix tree would give an infinite path with at most e even branches. Its tail is all odd. But the odd inverse map O(y)=(2y-1)/3 sends y+1 to (2/3)(y+1), so an all-odd infinite tail requires y+1 divisible by every 3^j, i.e. its start is exactly -1. This contradicts y outside B. Consequently
    Q^M1(y) <= sum_(e>=e_min(M,y)) (2/z)^e -> 0
for every y outside B. This is a literal pointwise result, not a Haar estimate.

If eta is any probability eigenmeasure Q*eta=eta, integral Q^M1 d eta=1. The uniform power bound and dominated convergence outside B force eta(B)>=1/K>0. Since B is countable, no nonatomic eigenmeasure can exist. In fact every eigenmeasure is purely atomic: the atomic and nonatomic parts are separately preserved by Q* (each branch map is injective, and the branch weights are clopen), so any nonzero nonatomic part could be normalized to a forbidden eigenmeasure. And every probability eigenmeasure must charge -1, since any atom in B is carried there by a positive finite path of Q*.

## Constructive uniqueness and exact critical divergence mass

Q*delta_(-1)=delta_(-1)+z^(-1)delta_(-2). Therefore the measures (Q*)^M delta_(-1) increase, with total mass <=K, and converge to a finite eigenmeasure
    nu=delta_(-1)+z^(-1) sum_(M>=0)(Q*)^M delta_(-2).
Its support as a countable measure is the negative-integer inverse tree rooted at -1: both valid inverse moves preserve negative integers. Moreover nu({-1})=1. Indeed a literal path from -1 to itself must use O only, because on integers the forward shortcut is single-valued by parity and has the odd fixed point -1. Hence it cannot return after an E departure. (The same uniqueness of backwards recovery holds on reduced rationals of odd denominator.)

For any probability eigenmeasure eta, put b=eta({-1})>0. Positivity gives eta>=(Q*)^M(b delta_(-1)) for every M, hence eta>=b nu. The nonnegative eigenmeasure eta-b nu has zero mass at -1; it must vanish by the preceding necessary condition applied after normalization. Thus the unique critical probability eigenmeasure is eta=nu/nu(Z3).

Let U(y)=sum_(M>=0)Q^M1(y), and D the critical divergence set. U(-1)=infinity. Taking the total mass in the displayed formula shows U(-2)<infinity and
    nu(Z3)=1+U(-2)/z.
Every other atom of nu is reached by an inverse path from -2 (initial O loops at -1 can be omitted); the positive path weight then implies its U is finite because U(-2) is. Therefore this eigenmeasure has an exact positive divergence mass
    eta(D)=1/nu(Z3)=1/(1+U(-2)/z) >= (z-2)/z.
It comes solely from the atom at -1. This complements the nonatomic Frostman theory in the region R(z)>z; it does not imply a positive Hausdorff lower bound in that different region.

All arguments rely on z>2 for the power bound and geometric tail. No statement about uniqueness or atomic mass at z=2 follows, and there is no conclusion about positive-integer Collatz convergence.
