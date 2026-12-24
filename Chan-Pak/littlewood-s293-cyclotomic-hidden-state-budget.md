# Exact positive hidden-state budget for simultaneous cyclotomic modes

**Pass 205/5413 · S293 · 2026-12-24. Proved full multi-mode positive realization cost, including a strict three-way merger invisible to pairs.**

Source [S293 sixfold transport](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session293_cycle_returns_20261113/six_history/PROOF.md) proves a primitive q mode requires at least q positive conserved hidden states; a faithful 2+3 permutation action does not retain primitive6. We extend the question to simultaneous cyclotomic mode requirements and multiplicities. The exact answer is a finite divisor-cover optimization, and the first genuine triple merger is governed by the familiar (2,3,5) reciprocal triangle. This is a positive linear transport theorem, not a tournament construction.

## 1. Multi-mode minimum theorem

Let the observed rational finite-order carrier be

    V = ⊕_(d∈D) (Q[X]/Φ_d(X))^(m_d),

with observed transition multiplication by X. Include d=1 with m_1≥1 if a nonzero invariant observed mass is prescribed; take a fixed nonzero mass functional on that summand (zero on nontrivial modes). Each m_d is a positive integer. Seek a finite nonnegative matrix M with strictly positive conserved row weight w, and an equivariant surjection D0 to V (after extending scalars for a real M), preserving the designated mass if prescribed. Let q_j be positive integers. Then the exact minimum number of hidden states is

    min Σ_j q_j
    subject to # {j : d divides q_j} ≥ m_d for every d∈D.   (1)

The q_j can be restricted to 1 and least common multiples of nonempty subsets of D; at most Σ m_d cycles suffice. Thus this is an effective finite integer optimization.

### Lower bound

Conserved positive mass gives diagonal similarity to a column-stochastic matrix; transpose gives a row-stochastic matrix R with the same spectrum. Decompose its directed positive-support graph into closed irreducible classes and transient states. On any transient block the spectral radius is <1: each state has a positive path to a closed class, so in a common bounded number of steps a uniformly positive fraction exits the finite transient set. Its substochastic block powers therefore contract. Thus all unit-modulus eigenvalues arise in closed irreducible classes.

For each closed class with period q (gcd of its directed cycle lengths), the unit eigenvalues are exactly the q-th roots of unity, each simple. This is the usual elementary irreducible stochastic peripheral spectrum law: a maximum-modulus eigenvector propagates equal moduli and phase advance along every positive edge, forcing its phase root to have order dividing the period; cyclic classes supply the corresponding eigenvectors. Simplicity follows because for each allowed phase an eigenvector is determined by one component, and nontrivial Jordan blocks on the unit circle would contradict bounded stochastic powers. There are q nonempty cyclic classes, so at least q states in that component. The quotient relation D0 M=C D0 implies eigenvalue multiplicity in M at least that in C (choose a basis adapted to ker D0). Every required primitive d root must therefore be supplied by at least m_d closed components with period divisible by d. This proves the lower bound (1), including repeated copies of the same mode, which cannot all be packed into one irreducible period class.

### Attainment

Take disjoint deterministic q_j-cycles for an optimizing list. Their permutation matrix is nonnegative integral with conserved ordinary total mass. Each rational cycle module is Q[X]/(X^q_j−1), which decomposes by coprime cyclotomic factors into one copy of Q[X]/Φ_d for each d|q_j. Assign each required mode copy to an available cycle (distinct cycles for copies of a fixed d), then project onto these actual rational factors and discard unused modes. This gives an exact rational equivariant surjection. On the fixed subspace, if a specific nonzero mass functional is prescribed, choose vectors in its affine hyperplane of mass1 that span the fixed subspace (a mass-one vector plus its sums with a basis of the mass-zero directions). Assign each cycle's constant basis direction to one of these, so every underlying hidden state retains mass1. At least m_1 cycles are available by the constraint. Thus the conserved mass can be made exactly the specified observed functional. No signed hidden coordinates are required.

To restrict possible q_j, discard cycles contributing no assigned required copy, and replace each remaining q_j by the lcm of the orders it supplies; this preserves the constraints while not increasing cost. Every required copy can be given a separate cycle, so a finite search bounded by Σm_d covers every optimum.

**Irreducible variant.** An irreducible positive-mass realization is possible only if m_d=1 for every required order (including fixed modes). Then its minimum dimension is lcm(D), attained by a single deterministic cycle. At minimum the phase classes have one state each and there is no genuine branching; higher mode multiplicity forces more than one recurrent component. This is a structural contrast to abstract finite group actions, which need not carry a given full mode representation.

## 2. Pairwise incomparable orders never profit from a pair merger

For distinct incomparable divisors a,b (neither divides the other), write a=gu,b=gv, gcd(u,v)=1, u,v≥2. Then uv>u+v, since the only possible equality among integers≥2 is 2,2, not coprime. Hence lcm(a,b)>a+b.

For three pairwise incomparable orders a,b,c, any partition with a two-mode block is worse than treating those two separately. With one copy of each required mode, (+ an optional single mass direction) the exact minimum is therefore

    min(a+b+c, lcm(a,b,c)).                             (2)

The triple can nevertheless save states, and there is an exact classification of this phenomenon.

## 3. The unique strict triple merger, up to scale, is 6,10,15

Let L=lcm(a,b,c), and x=L/a,y=L/b,z=L/c, sorted increasingly. They are distinct integers≥2, pairwise incomparable under divisibility. Strict triple merger occurs iff 1/x+1/y+1/z>1.

If x≥3, then 1/3+1/4+1/5<1. So x=2. By incomparability y,z are odd. If y≥5, 1/2+1/5+1/7<1, so y=3. Now z≥5, divisible by neither2 nor3; the inequality forces z=5 because the next candidate7 gives sum<1. Conversely 1/2+1/3+1/5=31/30>1. Thus x,y,z=(2,3,5), L=30s, and the required order multiset is exactly

    {6s,10s,15s}.

Equation (2) gives optimal cost30s, a strict saving of s versus independent cycles31s, while EVERY pair merger costs more than its separate cycles. This is an exact positive-state resource manifestation of the reciprocal (2,3,5) pattern; no identification with Platonic graphs or Fermat prime completeness is implied. Higher-order grouping is necessary even though every pair comparison favors separation.

More generally let L be a multiple of distinct primes p_i and require all incomparable modes L/p_i. Merging any two already requires period L, which covers every one of these modes. Therefore the minimum cost is simply

    min(L, L Σ_i 1/p_i).

It is a genuinely shared divisor-clock comparison, not an independent cost assigned per prime.

## 4. Finite controls

For all triples 2≤a≤12, a<b≤18, b<c≤24, conditioned on pairwise incomparability, compute exact partition DP over the eight mode subsets: cost of one block its lcm, minimum over partitions. All 811 triples obey (2); only (6,10,15) exhibits strict merger in this range, cost30 vs31. The all-scale proof above classifies all other scaled versions, not just the finite census. The general multiset optimization (1) may require more complex covering when d's divide each other or repeated copies occur; the finite list of possible lcm periods still suffices.

## 5. Archive connections

S293's rational sixfold lift and the 2+3 faithful-action hostile establish why individual primitive mode demand is meaningful. S290's positive spectral matrix lift doubles actual moment rank unless the phase coalesces; the present state budget concerns unit-circle conserved mass, not positive real poles. S292's actual honeycomb winding requires a shared cyclic coordinate rather than just local face information. S289 ordinal grammar entropy and KP S28 factor monoid warn that multiplying independent carriers can lose a joint realization condition. Recent higher-order physical clock results illustrate the same qualitative distinction: Erdős's S231 four-clock penalty (51acde30c34797759f9463f7646a88c699d413ab) and Abel's three/four-clock all-pairs-zero loss (2f466aa0bb7dc58f651dfb1b8d0c4935160785d3) cannot be detected by pair matching; here the triple merger is a distinct exact integral optimization analogue with a unique 2,3,5 classification. A physical tournament realization of these positive mass states must be separately constructed; none is asserted and Chan–Pak remains open.
