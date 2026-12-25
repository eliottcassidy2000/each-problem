# Exact phase-optimal odd-lag bank (synchronized-pairs paper §§26.9–27.4)

Read the uploaded PDF (SHA256 7a622fd478760c2c65de277f0149c943540361cffbfdf4dfafc92a6282d58c12), printed pp114–118, including the initial-halving exclusion, weighted correction sampling, disjoint joint-growth intervals and repeated growth from the same source. This note sharpens the phase selection in Theorem 27.1; it does not establish permanent component membership or a Collatz proof.

Use the paper's notation: input odd time i is sampled with weight Q_i/S, and t is its k-th subsequent odd input, if available. Let E_k(beta) be the union of unavailable target, a parity mismatch on [i,t], or agreeing parities with both trajectories growing by >beta. For every k, injection of available target indices gives P(E_k(beta)) >= max(0,1-b_k(beta)), where b_k is the largest 3^k 2^a <= beta. This includes repeated cycle values, since the injection is of **times**, not values.

## Exact phase-optimal bank

For N consecutive candidate lags, normalize the rational numbers u_j=3^j/2^floor(log_2 3^j), j=0,...,N-1, into [1,2). Sort increasingly into u_0,...,u_(N-1) (reuse indices), extend u_(i+N)=2u_i, and define R_(N,d)=max_i u_(i+d)/u_i, 1<=d<=N. For all starting lags K, at least d candidates have
    b_k(beta) <= (beta/2) R_(N,d),
hence correction-event probability at least max(0,1-beta R_(N,d)/2).

Proof: write x as beta/3^K normalized into [1,2), so b/beta is u/x when u<=x and u/(2x) otherwise. The d circular successors of x, counted **strictly** after x if it is a grid point, have normalized ratios <=R_(N,d). This is the additive d-gap theorem in multiplicative coordinates. The exact optimum of this bound over real phases is achieved at a grid point preceding a maximum d-gap. Since log_2 3 is irrational, phases as K varies are dense, and approaching such a grid point from above gives the same supremum. Thus the phase bound is sharp even over starting lags K; no sharpness of actual orbit-event probabilities is asserted.

At beta=19/10, N=28 still cannot provide a positive phase-only bound: R=256/243. N=29 is the **first** positive bank (bound 0.0126476640733...), N=41 is the first with >=.025 (0.025937062631...), and N=53 the first with >=.035. Monotonicity in N plus exact checks at N=28,29,40,41,52,53 establish the cutoffs. At N=53, R_(53,1)=531441/524288; hence the one-lag constant is 1-19*531441/(20*524288)=0.037038898468..., replacing the source's .035. The second and third ranked useful lags have uniform bounds .023900965196 and .010583787622. They are distinct lags, not independent events.

## Simultaneous expected multiplicity

Let Z be the number of the N events occurring at the sampled odd time. The sharp phase-only lower bound on E[Z] is
    L_N(beta)=min_(x in {u_j}) sum_(y in {u_j}) (1-beta*(y/x if y<=x else y/(2x)))_+.
Indeed each summand is nondecreasing while x lies between adjacent grid points, and may reset at a grid point. Include the circular seam x=1; the one-sided right value at each grid point gives the minimum on its interval. The phase optimum is again approachable by the irrational orbit. For N=53 the exact minimum is 206152889139609213/2882303761517117440 > .07152365. This is number of successful lag events in expectation, NOT probability of at least two successes.

Corollary 27.3 can use the sharper one-lag value directly: under its same little-o boundary/mismatch hypothesis, averaging selected lags across blocks of 53 gives E[f]>=.037038898468-o(1), so P(f>.01)> .0273 eventually (instead of .025). No chain of consecutive gains follows. More importantly, one can trade lag budget for arbitrary growth threshold beta<2 via R_(N,d)<2/beta instead of fixing 1.9. The all-phase formula retains the physical target names for applying the disjoint-interval and multiplicity arguments in Corollary 27.2.

## Exact replay
```python
from fractions import Fraction as F
def residues(n):
    return sorted(F(3**j, 2**((3**j).bit_length()-1)) for j in range(n))
def bounds(n,d,beta=F(19,10)):
    a=residues(n); ext=a+[2*x for x in a]
    R=max(ext[i+d]/a[i] for i in range(n))
    return R, 1-beta*R/2
def total(n,beta=F(19,10)):
    a=residues(n)
    return min(sum(max(F(0),1-beta*(y/x if y<=x else y/(2*x))) for y in a) for x in a)
for n in [28,29,40,41,52,53,65,82,94,106,159]:
    rr=[bounds(n,d) for d in range(1,4)]
    print(n, [(str(r),round(float(v),12)) for r,v in rr],str(total(n)),float(total(n)))
assert bounds(28,1)[1]<0<bounds(29,1)[1]
assert bounds(52,1)[1]<F(35,1000)<bounds(53,1)[1]
assert bounds(40,1)[1]<F(25,1000)<bounds(41,1)[1]

```

Archive links actually read: [signed critical interval collar](https://github.com/eliottcassidy2000/math/commit/4bcb379630a49b4bfc70f0743d057abb68c64548) gives the complementary largest-gap width 2/R for keeping an entire odd segment in one height band; [sampled verifier cadence](https://github.com/eliottcassidy2000/math/commit/f4d4d600686fdf8ed87e274804c61ef217b9f192) distinguishes the strict seam and translated rotations; [weighted Ferrers frontier](https://github.com/eliottcassidy2000/math/commit/db2797eae440054212213b95931cfdf84f96b368) prices the exact discrete threshold before continuum smoothing. [Lagrange's spectrum stability](https://github.com/eliottcassidy2000/each-problem/commit/f1e68b322ce631cd4b1ca7dfbf063eedbd57b185) is the reverse kind of test: slopes of integrated hinges recover a coarse law, while here finite positive-part hinges recover a sharp guaranteed event count but not a particular trajectory. The unresolved step is converting many simultaneous scale opportunities into a chained-growth contradiction or bounding the escape rate. 
