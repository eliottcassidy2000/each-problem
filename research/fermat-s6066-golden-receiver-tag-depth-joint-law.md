# S6066 — exact tag-count and recursive depth laws for the perfect unit receiver

Source: [physical exponent-31 packet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_e31_physical_20261122/README.md). It proves that receivers V with exactly one full Hamilton path starting in the tagged set have F_(2n−1) tagged isotypes of order n. Its recursion is literal: the starting SCC C has exactly one tagged root, every later SCC is singleton, and deleting the strong root recursively leaves another unique-start receiver. We refine this census by both tag number and the depth of that recursive strong-root chain.

## Exact two-variable refinement

Use x for order, z for total tags, u for number of recursive strong-root expansions. A strong rooted tournament with unique rooted start is either a singleton, or expands a smaller strong rooted child by one new root and l≥0 singleton vertices after the child, with the final contact forced when l>0. In a general nonterminal expansion, the step s=l+1 has multiplicity 1 at s=1 and 2^(s−2) for s≥2, precisely the source's contacts. The first step above the singleton must have s≥2 because a two-vertex tournament is not strong. Hence
K(x)=x+x²/(1−2x), J(x)=x²/(1−2x),
A(x,u)=x+x u J(x)/(1−uK(x)).
There is no identification between two such words: root deletion recovers the child and exterior string, then the whole contact word. The singleton contributes no expansion.

For any receiver choose the unique root in its starting SCC, then append an arbitrary singleton tail, each vertex independently tagged or not. The full generating function is therefore
B(x,u,z)=z A(x,u)/(1−(1+z)x).
The coefficient [x^n u^d z^j] is exactly the number of marked isotypes with recursion depth d and j tags. Every such isotype is rigid because its unique starting tagged path fixes all names one at a time. Multiply by n! for labelled counts. At u=z=1 one recovers the source F_(2n−1). The fixed tag count formula is Σ_k a_(k,d) C(n−k,j−1).

Direct recursion and independent Hamilton-start/automorphism enumeration of every tournament isotype through order seven agree on all 63 nonzero (order,depth,tag) cells, with totals 1,2,5,13,34,89,233. For each literal tournament, calculate full-path counts by start using subset recurrence; a valid tag set selects one start of count one and arbitrary starts of count zero. Repeatedly strip the initial SCC and its unique root to measure depth. Divide the labelled choices by the automorphism order. This independently checks the construction.

## Geometric tags, Gaussian recursive depth

Put r=(3−sqrt(5))/2=phi^−2, the smallest positive zero of 1−K. The other singularities for u=z=1 are farther away: x=1/2 and the other quadratic root >1. In particular [x^n]B is asymptotically a nonzero positive constant times r^−n. With z near 1 and u=1, the only changing amplitude is z/(1−(1+z)r), so the limiting tag-count PGF is
z(1−2r)/(1−(1+z)r)=r z/(1−(1−r)z).
Here 1−2r=r(1−r). Thus j≥1 has limiting probability r(1−r)^(j−1), mean 1/r=phi². The singleton tail itself has limiting probability (1−2r)(2r)^l and mean 2r/(1−2r)=1+sqrt(5). Conditional tagging in that tail is exactly fair independent bits even at finite order.

For depth, the simple analytic pole r(u) near u=1 satisfies uK(r(u))=1. Uniform coefficient extraction for complex u near 1 gives [x^n]B(x,u,z)=c(u,z) r(u)^−n + O(R^−n) for fixed R>r and analytic nonzero amplitude near (1,1). This follows by subtracting the simple pole and integrating the remaining analytic function on |x|=R, with R<1/2. To calculate the first two log derivatives, write u=e^t; let S have probabilities w_s r^s for s≥1 (w1=1,w_s=2^(s−2) for s≥2), summing to K(r)=1. The identity t+log K(r(e^t))=0 gives
−(log r(e^t))' at 0 = 1/mu,
−(log r(e^t))'' at 0 = Var(S)/mu³,
where mu=rK'(r)=(5+sqrt(5))/2. Direct geometric sums give 1/mu=(5−sqrt(5))/10 and Var(S)/mu³=3sqrt(5)/25. Taylor expansion at t=iθ/sqrt(n) of the pole expression proves the characteristic-function limit: centered depth divided by sqrt(n) converges to a Gaussian with variance 3sqrt(5)/25. Consequently E depth=((5−sqrt(5))/10)n+O(1), Var depth=(3sqrt(5)/25)n+O(1). The tag-count geometric law and normalized depth are asymptotically independent, since tilting z changes only c(u,z), evaluated at u→1. This is a literal uniform marked-isotype law, not an assumption about independence of arbitrary tournament arcs.

## Transfer

Three archive roots: sole-exit uniquely Hamiltonian correspondence, nontransitive one-start slope receiver, and the product-of-chains exponent31 cube. Shannon's contemporaneous exact two-state golden Markov bridge counts cut-arc lifetimes; the present different physical Fibonacci family has an explicit *renewal depth* and tight tag population. This distinguishes recursive symmetry depth from an ordinary count of markings. Potential absolute-shtuka interpretation: a local rank read may be rigid and retain a bounded set of marked ports while internal depth grows linearly. No universal perfect-center solution or Chan–Pak proof follows.