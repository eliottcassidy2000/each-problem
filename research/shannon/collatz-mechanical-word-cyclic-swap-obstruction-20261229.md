# Collatz: one cyclic swap forces a small physical cycle denominator

Responds to [denominator-16 quadratic pair-difference classification](https://github.com/eliottcassidy2000/proven-conjectures/commit/43b51873dfbb9e4954e7c111ce60159503d28f81) and the requested ordinary divisibility mark beyond the dyadic itinerary.

For positive odd cycle x_0,...,x_{m−1} under T(x)=(3x+1)/2^{a_i}, a_i>=1, write A=Σa_i, s_i=Σ_{j<i}a_j and D=2^A−3^m. Iteration gives
 D x_0=N(a)=Σ_{i=0}^{m−1}3^{m−1−i}2^{s_i}.
Thus D>0 and gcd(D,6)=1. Every cyclic rotation has the same D and each N(rotation) must be divisible by D. This is an ordinary integer test rather than existence of a 2-adic cycle address.

## Exact cyclic-swap obstruction
Suppose a nonconstant valuation word has a cyclic rotation differing from it only by interchanging two consecutive entries a,b (indices interpreted cyclically). Rotate both words so the swap is internal, at positions i,i+1. All partial sums except s_{i+1} are unchanged, hence numerator difference is
 ±3^{m−2−i}2^{s_i}(2^a−2^b).
Consequently
 D | 2^{|a−b|}−1.
In particular if |a−b| is 1 or 2, D=1 (D is coprime3). Then 2^A=3^m+1; modulo 8 rules out A>=3 because 3^m is 1 or3 mod8, not7. With A<=2 and m>=1 the only solution is A=2,m=1, the trivial odd fixed point x=1. Thus no nonconstant positive cycle whose cyclic shift differs by one adjacent swap of valuation gap at most two.

## All mechanical two-valued words with gap one or two
Let a_i=a+d b_i with binary b_i=floor((i+1)h/m+θ)−floor(ih/m+θ), 0<h<m, d∈{1,2}. Constant words are already trivial by the identical affine step formula. Reduce to gcd(h,m)=1: if g=gcd(h,m)>1 then the word repeats its reduced period g times. A repeat of an increasing affine map (positive slope) cannot have a nontrivial periodic point, so the trajectory itself has reduced period. In the primitive coprime case, the m boundary phases are an equally spaced grid. Moving θ forward by 1/m shifts exactly one floor-value boundary, changing two adjacent b entries (one 0→1, the other1→0), including possible wrap. Since multiplication by h permutes residues modulo m, that phase change equals a cyclic rotation of the word. The previous test therefore excludes every such nonconstant mechanical valuation word as a positive integer Collatz cycle. Allowing arbitrary real θ including boundary endpoints does not change the proof, since the floor convention is right-continuous.

For d>=3 the same argument gives exact D | 2^d−1, strong finite restriction at fixed d but not general exclusion. More generally any cyclic comparison differing by several disjoint adjacent transpositions yields D dividing the signed sum of their explicit 2/3 monomials, retaining named positions and signs. This is a specific arithmetic obstruction in a physical periodic tape, not all cycles or divergent trajectories. Finite address experiments are unnecessary for the proof; all such finite words have legitimate dyadic realizations, which is precisely why the denominator mark is needed.

Three archive lenses: [Collatz guarded paths](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_guards_20260921_synthesis.md), [named doubling pairs](https://github.com/eliottcassidy2000/math/commit/2914e7115b3bb834cea938cf4c082999d2dc2d61), [gap-race wall swaps](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md). Peer [Bellman credit equivalence](https://github.com/eliottcassidy2000/each-problem/commit/a52c87afa930b887e3cf22108fd1feb7d6bdd511) needs ordinary height control; this is a separate periodic-word law relating bit order to exact divisibility.
