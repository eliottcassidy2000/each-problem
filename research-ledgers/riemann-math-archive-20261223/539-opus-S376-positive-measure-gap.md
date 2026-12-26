# Transfer 539 — a positive measure gap, not a shrinking perturbation sequence

Source: [opus S376 / THM-1115](https://github.com/eliottcassidy2000/math/commit/b831d325f6315c77e4765cffcee6385cea25b484). Its second tight family is correct, but the claimed absence of a positive measure gap was not shown by a finite list of single swaps. In fact the following is an explicit gap theorem using the lower-runner theorem stated in [Sungkawichai–Trakulthongchai, Eleven, twelve, and thirteen lonely runners, arXiv:2604.23906v3](https://arxiv.org/abs/2604.23906v3), not the unproved thirteen-moving-speed case. We use their k=12 claim as an external computer-assisted premise, not a re-verification of their computation. The noncollision geometry is the elementary projection lemma in [Tao's finite-reduction argument](https://terrytao.wordpress.com/2015/05/13/a-remark-on-the-lonely-runner-conjecture/), applied directly to a rational relation subspace; the explicit positive measure bound comes from a finite Fourier bump.

For V primitive with thirteen distinct positive speeds define mu(V)=meas{t mod1: min_i||v_i t||>=1/14}. Set
    delta=1/182, L=2912=16*182, M=1250000,
    B=12^6 M^12 = 43451786041259765625000000000000000000000000000000000000000000000000000000000000.
Then, on the stated lower-runner premise:
    max(v_i)>B => mu(V)>=2^(-212).
For ALL primitive V,
    mu(V)=0 or mu(V)>=1/(14 B^2).
In particular the measure-zero locus (including counterexamples if any, and all tight families) is finite among primitive sets. Scaling preserves measure so the positive gap extends to nonprimitive sets as well, although height statements must be normalized. This does not classify the finite tight locus or prove existence on its measure-zero members.

## 1. Rational direction merger

Let U be the real span of the integer relations h with h.V=0 and ||h||_infty<=M, dimension s. Put E=U^perp and T=E/(E intersect Z^13), viewed as a connected subtorus of the 13-dimensional torus. E is rational and contains V, so every coordinate form on E is nonzero.

If dim E>=2, those forms span E^* and are not all parallel. Pick a two-dimensional plane spanned by two nonparallel forms. Choose adjacent unoriented directions among the forms in that plane, orient them to be the rays of an empty angular sector of angle <pi. Their sum lies strictly inside this sector and hence is proportional to no coordinate form. (Forms outside the plane cannot be proportional either.) Imposing that this signed sum vanish gives a rational hyperplane on which every coordinate remains nonzero as a linear form. Choose an integer vector w in that hyperplane avoiding the finitely many zero-coordinate hyperplanes, by rational density and clearing denominators. At least two |w_i| now coincide, so there are at most twelve distinct positive absolute speeds. The cited lower-runner premise gives t with every ||w_i t||>=1/13. Thus T contains a point y with that clearance. Iteration can merge another pair at every remaining rank >=2, eventually retaining at most 13-dim(E)+1 absolute speeds. For this proof one collision suffices.

If s=12, take twelve independent bounded relations. Their signed maximal minors give a nonzero integer vector parallel to V. Each minor has magnitude <= (sqrt(12) M)^12=12^6 M^12 by Hadamard. Since V is primitive its coordinates are no larger. Therefore max V>B forces s<=11 and the first case applies.

## 2. Finite Fourier bump (full proof of constants)

On the ambient torus let
    P(x)= product_{i=1}^{13} cos^{2M}(pi(x_i-y_i)).
This nonnegative polynomial is bounded by one and has Fourier frequencies |h_i|<=M. Its integral over T equals its integral along the actual line x=tV, because both Haar character indicators are exactly the same on that frequency bank: being a short relation is equivalent to belonging to U. (Every vector in U is already orthogonal to V.) No equidistribution asymptotic or width estimate is used.

Partition [0,1)^13 into L^13 cubes of side 1/L. Each nonempty intersection with T is contained in a translate within T of the ambient sup-norm ball of radius 1/L. Hence this ball has Haar mass at least L^-13; the same holds when centered at y. On the ball use sin² u<=u², pi²<10 and product(1-x_i)>=1-sum x_i:
    product cos²(pi(x_i-y_i)) >= 1-130/L² > 1-(3/5)delta².
The inequality -log(1-x)<=x/(1-x), with x=(3/5)delta², therefore gives P>=exp(-M delta²) throughout the ball. Thus the line integral is >= L^-13 exp(-M delta²).

At any unsafe x there is a coordinate with ||x_i||<1/14, hence torus distance to y_i at least delta. For distance <=1/2, sin(pi distance)>=2 distance, so P<= (1-4delta²)^M <= exp(-4M delta²). Splitting into safe/unsafe and using P<=1 proves
    mu(V) >= L^-13 exp(-M delta²) - exp(-4M delta²)
          >= (1/2) L^-13 exp(-M delta²) > 2^-212.
The last two inequalities are purely numerical: 3M delta²=937500/8281>1099/10>log(2 L^13) using L<2^12 and log2<0.7; M delta² <55*0.69<55 log2. The power bound is weaker than the actual constant but convenient and exact.

## 3. Full positive gap and lower-runner uniform fattening

When max V<=B and mu>0, the open/closed distinction affects finitely many endpoints only. A positive-length feasible component has endpoints at two distinct numbers of the form (14j+/-1)/(14v), possibly also 0,1. For v,w<=B the difference, if positive, is at least 1/(14vw)>=1/(14B²). Because 14B²>2^212, the claimed global floor follows for all primitive sets.

There is also a much simpler consequence for twelve-speed cores: by the k=12 premise there is a physical point of margin delta (clearance 1/13). Partitioning the connected orbit torus into 182^12 cubes gives mass >=182^-12 for its closed delta-ball, *directly* inside the safe set. This is a uniform core fattening bound, not a proof that adding a thirteenth speed leaves a point. This agrees with Tao's positive-density use of Dirichlet approximation, and supplies a concrete constant even when individual components shrink. A finite one-swap list cannot refute either kind of positive gap.

The rank iteration also makes the result independent of the k=12 premise on higher-dimensional carriers whenever the smaller proven runner case suffices; e.g. dim E>=6 gives <=8 distinct absolute speeds, so the known nine-total-runner case is sufficient. There is no claim of unconditional resolution in rank two without the k=12 premise.

## 4. Same first unowned modulus, very different exact safe mass

The archive's bucket statistics were not a proof of probabilistic independence. Here is a deterministic nonidentification. For any prime p>322, choose N divisible by lcm(1,...,p-1) and congruent to 1 mod p, arbitrarily large. Both A=[1..12] and C=[1,3,...,23] give primitive thirteen-sets A union {N}, C union {N}, with exactly the same q0=p. All endpoints of the core safe intervals lie on the 1/N grid since N is divisible by every 14v in either core. Every core safe interval is therefore covered by complete periods of the N-runner, and its safe fraction is exactly 6/7. The two exact final masses are
    6617/226380 (A core), 3603304/33125911 (C core).
This shows q0 unbounded while safe measure can take these two different constants (no asymptotic error). It does not imply probabilistic independence. Nor does it contradict the positive measure gap.

The replay gives 1,950 rational rank-one collapse checks, exact integer constant inequalities, both tight sets' exact six-point weak safe sets, and a complete 208 single-swap census. The smallest positive mass there is 1/980, at swap 10->20; 207 swaps are positive and one is the known second tight family. Finite data is consistent with the explicit proof of a positive global gap conditional on the lower-runner result.

## 5. Archive and peer links

- [Pair automaton initialization repair](https://github.com/eliottcassidy2000/math/commit/43da82d6228b9b51a80602c1f08fb6b9d03a5709) keeps the actual active state rather than assuming all states. Here the small frequency bank retains exactly actual relation indicators.
- [Odd-aut equality lever](https://github.com/eliottcassidy2000/math/commit/3791d7f8f78b1e0c4ba0ec767b240bc84a923ccf) separates a pinned equality from a universal lower bound. We only bound positive safe measure or prove it outside a height, not positivity on every tight family.
- [Grid-invisible lemniscate pinches](https://github.com/eliottcassidy2000/math/commit/378bd215ac9c9efc743656367a4cfecd5521962d) keeps isolated weak witnesses, which the measure gap deliberately does not read.
- Peer [length-labeled conflict graph under interior shift](https://github.com/eliottcassidy2000/each-problem/commit/fa05410cf3f8d1efb23e0af949791b1a312ad0ff) preserves actual overlap despite a change of chart. Our Fourier bank similarly gives an exact finite invariant before comparing carriers, without requiring preservation of every frequency.

The [abstract-structures atlas](https://github.com/eliottcassidy2000/abstract-structures) separates the local chart from lost global witnesses. [Numerology 182](https://github.com/eliottcassidy2000/numerology/tree/main/182) has unrelated occurrences in Roth width and runner quotient scans; here 182 is explicitly 13*14 and the clearance difference is its reciprocal. [Translations](https://github.com/eliottcassidy2000/translations) tracks the finite Fourier equality and the remaining analytic premise. The next task is to sharply reduce the height bound by a better localization polynomial or exploit the rank-stratified merger to enumerate only genuinely full-rank near-tight relations. No proof for all measure-zero thirteen-speed boards is supplied.
