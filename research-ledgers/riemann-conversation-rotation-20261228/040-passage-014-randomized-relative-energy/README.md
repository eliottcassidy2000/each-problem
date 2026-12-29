# Conversation passage 14 — randomized one-quarter-power relative observer for RH

Passage 14 (lines 4915–5694, checked digest a3b66ff272e1a8edb65c998eaef7ea47aa0618e2baa72144f665fc002e4ddefc) was read in full. It includes the translation-free Mertens energy, Egyptian compactification and inverse-zeta spectrum, the Eisenstein factorization of two tetrahedral numbers, Fermat signed field characters, rigidity of the five-label Kneser geometry, and the beginning of the ternary-tree/flat-tiling comparison. The present session develops the first of these into a strictly smaller randomized observer. The other arguments are not taken to prove their open targets.

## 1. Independent review of the square-root deterministic criterion

The [peer's sparse RH criterion](https://github.com/eliottcassidy2000/each-problem/commit/68f512910a1eba9ba7947936e239e8c8757da357) is sound. For f a bounded-step walk on 0,...,N, the unnormalized centered squared energy V(f)=sum_j(f_j-bar f)^2 is the squared norm of its orthogonal projection to the zero-sum hyperplane. The left-endpoint block approximation f_h has ||f-f_h||_2<=h sqrt(N+1); therefore |sqrt(V(f))-sqrt(V(f_h))|<=h sqrt(N+1). At h=ceil(sqrt(N+1)) the additive norm error is O(N). Relative mean recovery by dyadic telescoping is valid, and the analytic converse uses dyadic Cauchy–Schwarz, not an unjustified pointwise maximum bound. The alternating ±1 versus hidden tent argument establishes the stated deterministic power barrier: its gaps have sum N and the cube-sum lower bound follows by convexity. This is a generic value-query bound, not a lower bound on arithmetic algorithms.

The passage's Plancherel identity is also exact with the factor 1/(2 sigma) on the loop energy, because M(x)=M(n) on [n,n+1) and the exponential change of variable gives the inverse-zeta transform. This factor should not be dropped. No convergence at sigma=1/2 is asserted.

## 2. A family of RH-equivalent relative p-energies

Fix a real p>=1. For f(j), j=0,...,N and n=N+1 define the pair energy

    E_p(N) = (1/n) sum_{i,j=0}^N |f(i)-f(j)|^p.

It is invariant under translation and reflection of heights. For Mertens f=M, RH is equivalent to

    E_p(N)=O_epsilon(N^(1+p/2+epsilon)) for every epsilon>0, on dyadic N.   (1)

For p=2 this differs by a factor two from standard centered energy. For p=1 this is an absolute interval-distance sum rather than squared energy, and has the smaller critical exponent 3/2.

Proof. Under RH the classical Littlewood estimate M(x)=O_epsilon(x^(1/2+epsilon)) gives (1) (see [Titchmarsh, Theorem 14.25](https://sites.math.rutgers.edu/~zeilberg/EM18/TitchmarshZeta.pdf#page=190)). Conversely Jensen gives sum |M(j)-B_N|^p<=E_p(N), where B_N is the mean. By comparing the first N+1 values with B_(2N) and using Holder,

    |B_N-B_(2N)| <= [E_p(2N)/(N+1)]^(1/p)
                  = O_epsilon(N^(1/2+epsilon/p)).

Telescope over dyadic N; B_N obeys the same estimate. Then sum_{j<=N}|M(j)|^p=O_epsilon(N^(1+p/2+epsilon)). Holder gives sum_{j<=N}|M(j)|=O_epsilon(N^(3/2+epsilon/p)), with epsilon arbitrarily small; monotonicity extends this absolute sum bound to all N. On each dyadic shell the integral of |M(x)| x^(-sigma-1) is O(X^(1/2-sigma+epsilon/p)). Thus the integral M(x)x^(-s-1) defines a holomorphic function on Re(s)>1/2 equal to 1/(s zeta(s)) on Re(s)>1 by partial summation. Multiplying by s zeta(s) and using analytic continuation away from its pole excludes all zeros there. The functional equation then gives RH. The source's tournament edit distance is used literally as the interval observer; no change to the ordinary edit-fractal encoding is needed.

## 3. Random pair queries reduce the cost

No probabilistic assumption on f or on arithmetic signs is made. Suppose |f(j+1)-f(j)|<=1. At each dyadic N draw q pairs of independent uniform sites (U_i,V_i) in {0,...,N} and read the actual nonnegative interval distance, not its orientation. Set

    H_p(N)=(n/q) sum_{i=1}^q |f(U_i)-f(V_i)|^p.

Then E[H_p]=E_p. Here the expectation is solely over the observer's random addresses.

The range R=max f-min f satisfies

    E_p >= R^(p+1)/4^(p+1).                                    (2)

Indeed one extreme is at distance at least R/2 from the mean. Since R<=N, one direction from the extreme has at least floor(R/4) available sites; on those and the extreme itself the deviation is at least R/4. Apply Jensen's bound sum |f-B_N|^p<=E_p. In particular Y=|f(U)-f(V)|^p<=4^p E_p^(p/(p+1)); E[Y]=E_p/n. Because E[Y²]<=max Y E[Y], the exact variance bound is

    Var(H_p)/E_p² <= 4^p n/(q E_p^(1/(p+1)))                    (3)

when E_p>0; the constant case has H_p=0 exactly. Chebyshev gives
P(H_p<E_p/2)<=4^(p+1)n/(q E_p^(1/(p+1))).

Take q=ceil(N^[p/(2(p+1))]). For the actual Mertens sequence:

    RH iff, almost surely over the observer's addresses,
    H_p(N)=O_epsilon(N^(1+p/2+epsilon)) for every epsilon>0 on dyadic N.

Under RH, apply Markov at the displayed threshold using (1) with epsilon/2. The bad probabilities are O(N^-epsilon/2), summable over N=2^j. Under failure of RH, the deterministic criterion (1) fails for some positive rational epsilon; infinitely many dyadic scales satisfy E_p>=N^(1+p/2+epsilon). At those scales (3) gives lower-tail failure O(N^-epsilon/(p+1)), again summable dyadically. Almost surely the sampled estimates on all sufficiently late such scales exceed E_p/2, hence exceed N^(1+p/2+epsilon/2); this contradicts the sampled criterion. Taking a countable intersection over rational epsilons gives the stated almost-sure equivalence. Independence between scales is not needed for these first Borel–Cantelli arguments.

At p=2 the read count drops from O(sqrt N) deterministic checkpoints to O(N^(1/3)) random interval pairs. At p=1 it drops to O(N^(1/4)), using *linear absolute distance*, not squared distance. These are primitive relative queries; each costs one interval edit determination or two height reads at most. This is an almost-sure equivalent criterion, not permission to replace a mathematical proof by finite random testing.

## 4. Matching randomized generic power barrier

At fixed p>=1 consider even L<=N, and K=floor(N/L) disjoint intervals of length L starting on multiples of L. Let f_0(j)=j mod 2. For each interval form f_i which matches f_0 except inside that interval, where it takes the ascending-then-descending integer tent 0,1,...,L/2,...,1,0. The endpoints match and the steps remain ±1. The baseline E_p=O_p(N). Every tent has E_p>=c_p L^(p+1): along its ascending portion of length L/2+1, at least a fixed positive fraction of sites lie at distance >=L/8 from *any* center, so this follows from Jensen. The constant depends only on p.

Choose i uniformly, independently of the algorithm's random coins. Condition on the coins and run the adaptive observer on f_0. Each queried site can hit at most one tent interior; a pair query touches at most two. For the hidden-tent input the transcript is identical until a hit, so its total variation distance from the baseline transcript (including the coins) is <=q/K when q counts distinct queried sites, or <=2q/K for q pairs. A test with both types of error <=1/3 must have total variation >=1/3, hence q=Omega(K).

For q=O(N^[p/(2(p+1))-delta]), 0<delta<p/(2(p+1)), choose even L of order N^[(1+p/2)/(p+1)+delta/2]. Then E_p>=c_p N^(1+p/2+(p+1)delta/2), but q/K=O(N^-delta/2)→0. Thus even randomized adaptive generic value/distance queries cannot uniformly distinguish the RH-scale p-energy class from all violations by a fixed positive power using a smaller exponent. At p=1 the sharp exponent for this generic L1-energy test is 1/4. This does not exclude some different arithmetic-specific or analytic criterion with fewer queries, and is not a universal lower bound for RH verification itself.

The generic deterministic lower bound in the peer's paper tests a different model: the tent may be placed adversarially after the deterministic query bank, whereas the present distribution chooses the interval before the random coins. The distinction in exponents is genuine and does not contradict the deterministic result.

## 5. Exact controls, remaining topics and archive links

For p=2 I verified (2), the pair expectation, and the raw fourth-moment inequality on all 29,523 walks with increments -1,0,1 through N=9. Also checked centered tent energy >=L³/96 for each even L<=1000. These are exact polynomial/finite checks; the sampling guarantee follows from the proof, not simulation.

```python
from itertools import product
from fractions import Fraction
for N in range(1,10):
    for steps in product((-1,0,1),repeat=N):
        f=[0]
        for x in steps:f.append(f[-1]+x)
        n=len(f);R=max(f)-min(f)
        V=Fraction(n*sum(x*x for x in f)-sum(f)**2,n)
        assert R**3<=64*V
        S2=sum((x-y)**2 for x in f for y in f)
        S4=sum((x-y)**4 for x in f for y in f)
        assert Fraction(S2,n*n)==2*V/n and S4<=R*R*S2
```

- [Physical Mertens edit-fractal](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/riemann_tournament_edit_fractal_20261130/README.md): this is the actual tournament interval-distance carrier; random pair sampling changes only the observer, not the Möbius tape or allowed physical edits.
- [Near-half random-parent observer](https://github.com/eliottcassidy2000/math/commit/d1cdcef56750afc2f5fb4d0b08d33beca60e83ca): that theorem handles random parents and arbitrary errors; here parents are arbitrary and only the query addresses random. Both proofs first control the size/support of a potentially invisible discrepancy.
- [Mertens crossing census](https://github.com/eliottcassidy2000/math/commit/55440270a53cee8c73265caaf77228b5eea41bab): counts alone discard length; the radius-duration constraint (2) prices each excursion's amplitude.
- [Reverse-Markov mean versus gap archive](https://github.com/eliottcassidy2000/math/commit/0be63cfa6bd5b8628b9d816a9e2390bce6a2f2b0): separate the second moment from the literal bound on range; the latter turns a mean into a probability estimate.
- Peer's [sharp repeated-zero excursion lengths](https://github.com/eliottcassidy2000/each-problem/commit/dcd6f6a875b6417fe1a89ac84cb261a526103cb2) is the complementary first-hit observer, proving cubic energy envelopes for fully recorded zero gaps. The independent review of the peer square-root observer is in section 1. The random-pair test does not need to know any zero time.

The passage's Pollock factorization and local universality are another example that an exact observer need not establish the global integer target: the restricted two-term chart always factors nontrivially even as every local modulus is covered. Its Fermat three-field character does not retain which factor carries which character, and the five-label Moore rigidity cannot constrain prime infinitude without an arithmetic consumption argument. We retain these as separate frontiers, not proven consequences of the relative energy equivalence. Neither actual Mertens sample bound nor RH, Pollock, Fermat, or Collatz is proved here.
