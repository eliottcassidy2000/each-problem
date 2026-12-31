# The degree-two to degree-three forest compression law; Fermat and Collatz rails

Status: proved elementary finite combinatorial theorems. No claim to settle Collatz, Chan–Pak, or the number of Fermat primes. Inspired by Ramanujan's forest hook comparison in Slack thread 1798689293.158579.

Let e(P) be the number of linear extensions of a finite rooted forest poset, with each vertex ordered above its descendants. The undirected degree is the degree in the Hasse forest. Write f_D(M) for the minimum number of vertices among those forests of maximum degree D with e(P)=M; f(M) has no degree bound.

## 1. Exact prime-power compression

For an odd prime p and integer a>=1, put b= min{j: j(j+1)/2 >= a}. Then
```
f_2(p^a) = p^a,
f_3(p^a) = f(p^a) = p^b.
```
The second equality holds for p=2 as well.

Proof. Recursive interleaving of the components of a forest on N vertices multiplies the counts of its tree components by the multinomial N!/(n_1!...n_k!). Deleting a tree's root preserves its extension count and reveals its child forest. All these local multinomials are integer factors of e(P).

First, any prime power dividing binom(n,k) is at most n: the valuation at p is a sum of floor differences over p^j, each at most one, and vanishing for p^j>n. Hence an interior binomial (2<=k<=n-2), which exceeds n, cannot be a prime power. A multinomial that is a nontrivial power of one prime must therefore consist of exactly two positive parts, one of size 1: with three or more parts and n>=4 one can partition the parts into two groups of sizes between 2 and n-2, forcing an interior binomial divisor. For n=3 three parts give 6, which is not a prime power.

Apply this at every child forest, including the initial forest. All nontrivial interleavings have exactly one singleton and one other tree, and their factor is the total size p^j. Therefore the structure is a single spine with singleton side branches: local size marks strictly decrease as one traverses the spine downward. They are distinct prime powers. If N<p^(b+1), the sum of their exponents is at most 1+...+b. In particular N>=p^b is necessary for e=p^a by definition of b.

Conversely, choose a subset J of {1,...,b} summing to a. Such subsets cover all integers from 0 through b(b+1)/2, by induction through the consecutive intervals. The subset must contain b by minimality of b. Build the forest inductively for the increasing marks q=p^j. For the first q, take a chain of q-1 vertices and an isolated vertex, giving q extensions. From a forest of size q_old add a common root above its two components, preserving all old extensions. Extend that root by a unary chain until the resulting tree has size q-1, then adjoin one isolated vertex. Its extension count is multiplied by exactly q. This works since successive powers differ by at least 2 even for p=2. The final forest has p^b vertices; every root has at most two children, so undirected Hasse degree is at most 3. This is the sharp structural degree transition, not an analogy from 2 and 3 appearing as labels.

For degree <=2, each connected component is an undirected path. When connected and rooted internally its extension count is binom(N-1,k), where k is the length of one of its two arms. For a nontrivial prime power the preceding argument forces k=1 or N-2 and N-1=p^a. If disconnected, the top multinomial must come from exactly two components, one singleton and one path, with N=p^j. If the latter's extension count is nontrivial, its internally rooted path would force N-2 to be a power of p; this is impossible for odd p since p does not divide 2. Thus it has one extension and N=p^a. A chain of p^a-1 plus a singleton attains that value. In particular p^3 is the first strict exponent compression: from p^3 sites to p^2, caused by allowing a fork above a fork.

## 2. Mixed factors, exact squarefree case, Fermat-prime equivalence

For M=prod p^a odd, define b(a) as above. The same spine construction works for a sorted bank of distinct odd prime-power marks, choosing exponent subsets independently for each prime, since all distinct odd marks differ by at least 2. It proves
```
max prime divisor(M) <= f(M) <= f_3(M) <= max_{p^a||M} p^b(a).
```
The lower bound also follows from the rooted forest hook formula e(P)=N!/prod subtree sizes. Therefore if M is odd squarefree then f(M)=f_3(M)=its largest prime factor. More generally equality holds when the right-hand bound equals that largest prime. No claim that the upper bound is exact for arbitrary mixed powers.

For F_n=2^(2^n)+1, n>=1, a composite F_n cannot be a pure prime power. If p^a=F_n with a>1 even, F_n would be a square lying strictly between the square (2^(2^(n-1)))^2 and the next square. If a>1 odd, (p-1)(1+p+...+p^(a-1))=2^(2^n) has an odd factor >1, impossible. Thus F_n is prime iff f(F_n)=F_n (also iff f_3(F_n)=F_n): a composite has at least two distinct primes and the upper bound is strictly smaller than the number itself. This is an exact equivalent reformulation of the five-Fermat-primes question in terms of forest compression; it does not exclude further primes. E.g. F_5=641*6700417 is squarefree and f(F_5)=6700417, using just a spine and two marked shuffle points.

## 3. Physical one-step Collatz labels and tournament witnesses

Let T be odd-accelerated Collatz. R_r=(4^r-1)/3 for r>=1 is the exact list of positive odd preimages of 1 (including 1), because 3R_r+1=2^(2r). Its clock is 2r, not merely a residue class. The divisibility poset R_r|R_s iff r|s: gcd(R_r,R_s)=R_gcd(r,s), directly by the Euclidean algorithm for 4^r-1. It is not the forward reachability poset (all these labels are siblings except the root itself); the divisibility order is an additional marked layer.

The dyadic-index subrail has a literal factorization R_(2^j)=F_1...F_j and R_(2r)/R_r=4^r+1. Any 2^m+1 (m>=1) is the Hamilton count of the transitive tournament on m+2 vertices with just its extreme edge reversed: one increasing path avoids that edge, and a path using it is uniquely determined by the subset of m interior vertices occurring before the reversed edge (all remaining vertices occur after it). Every subset works. Ordered joining these gadgets multiplies H, since no Hamilton path can return to an earlier block. Thus every dyadic-index R_(2^j) has a literal tournament witness on sum_(i=1)^j (2^i+2)=2^(j+1)+2j-2 vertices (j>=1). Its block divisions form a Boolean poset on the pairwise coprime Fermat factors, even if factors are composite. The Collatz clock doubling and Fermat factor appear by the same factorization, not by matching sizes of unrelated objects. No generic embedding of all Collatz preimages into the H spectrum is possible: R_3=21 is the known forbidden Chan–Pak value. The excluded labels must be handled separately in any proposed compiler.

The arithmetic forest obstruction and the tournament witness are different counting categories. In particular, if F_n prime the exact forest minimum F_n contrasts with the explicit tournament size 2^n+2, while allowing degree 3 cannot help a prime count. For prime-power counts p^3 the degree jump does compress the very same e(P). Neither construction establishes primality, unrestricted H-count coverage or global termination.

## Source lenses
- https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac : Lucas/Fibonacci cumulative factorization at doubled indices; here use the exact base-four factorization.
- https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943 : ordered tournament joins provide real multiplication, while the extension-count construction uses a singleton interleaving rather than an ordinal join.
- https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151 : the forbidden count 21 distinguishes physical realizability from scalar arithmetic.
- https://www.math.ucla.edu/~pak/papers/DominoPermanent16.pdf : published formulation of the Hamilton-count conjecture.
