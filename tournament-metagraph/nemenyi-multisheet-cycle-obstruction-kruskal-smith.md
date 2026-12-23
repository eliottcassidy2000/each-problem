# Multi-sheet metagraph symmetry: all prime-power cycle obstructions by Kruskal filtration

Archive S130 [integral reflection splitting](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session130_blue_black_theorems_20261031/gain_cohomology/THEORY.md) gives a (Z/2)^10 obstruction for the literal order-five blue/black metagraph. We extend to heterogeneous finite sheet sizes, supplying the complete integral invariant factors, not just the index.

## Model and theorem

Let G be a finite oriented multigraph with a finite group permuting its edges, fixing each vertex and preserving edge orientation. Let Q be the quotient multigraph, with m_e≥1 the number of parallel sheets over each quotient edge e. Loops are allowed; reversed orientations are not. Write Z_1 for the integer cycle lattice, q_* for sheet-sum projection. Let L_inv be the subgroup of cycles invariant under the edge action; L_0=ker q_* is the zero-sheet-sum subgroup (the analogue of the reflection-odd part). Define

    H=Z_1(G)/(L_inv+L_0).

For every prime p let v_e=v_p(m_e), and Q_<t be the spanning subgraph retaining edges with v_e<t, including isolated vertices. Then for every t≥1,

    number of p-primary cyclic factors of H of order≥p^t
      = β1(Q)−β1(Q_<t).

Equivalently, choose a minimum-weight spanning forest of Q with edge weights v_e (Kruskal, omitting loops). The p-primary elementary divisors of H are exactly p^v_e for the nonforest edges e with v_e>0. In particular the reflection theorem is the special case m_blue=1, m_black=2.

## Proof 1: reduce the sheet split to a congruence lattice

The quotient map on cycles is surjective by choosing one sheet per quotient edge, lifting boundaries identically. An invariant cycle pushes to a quotient cycle with every coordinate divisible by m_e; conversely splitting such coordinates equally gives an invariant cycle. Therefore

    H ≅ image[ Z_1(Q) → ⊕_e Z/m_e Z ].

The p-primary group H_p is the image of the same cycle lattice modulo p^v_e: this follows by CRT projection of the finite ambient group, using multiplication of inputs by an integer which is 1 on the p-primary exponent and 0 on every other exponent. No independence of random edge gains is assumed.

## Proof 2: index of the weighted boundary image

For any nonnegative bank u_e let D=diag(p^u_e), B=∂ Z^E the ordinary integer boundary lattice (zero total per connected component). Set H(u)=image[Z_1(Q)→⊕ Z/p^u_e Z]. The quotient of the latter ambient group by H(u) is canonically B/(∂D Z^E), by the first isomorphism theorem. Choose one omitted vertex row per connected component; the ordinary incidence becomes a full-row-rank integer matrix with image all of Z^(|V|−c). Its maximal minors are 0 or ±1, with a nonzero minor exactly for a spanning forest. For the weighted columns in ∂D the nonzero maximal minors are ±p^(Σ_{e forest}u_e). The gcd of these minors is the index of the image, so

    log_p |H(u)| = Σ_e u_e − min_{F spanning forest} Σ_{e∈F}u_e.

Kruskal's weight filtration expresses the minimum as Σ_(j≥1)[c(Q_{u<j})−c(Q)]: the forest pays one unit for each retained edge at each positive grade, and at threshold j it has exactly c(Q_{u<j})−c(Q) edges of weight≥j. Thus

    log_p |H(u)| = Σ_(j≥1)[β1(Q)−β1(Q_{u<j})].

## Proof 3: individual elementary divisors

Reduce H(v) coordinatewise modulo p^max(v_e−t,0). Its image is H((v−t)_+); its kernel is exactly H(v)[p^t], because in the original coordinate group Z/p^v_e the elements killed by p^t are precisely the indicated multiples. Therefore

    log_p |H_p[p^t]|=log_p |H(v)|−log_p |H((v−t)_+)|
                   =Σ_(j=1)^t [β1(Q)−β1(Q_<j)].

Consecutive difference is the number of cyclic elementary factors of exponent≥t. The nonforest edges of any minimum-weight forest have exactly this threshold count (all edges above threshold minus the forest edges above threshold). This proves the full group structure, not merely a cardinality formula.

## Consequences

For the order5 quotient Q with beta1=11 and blue spanning graph of beta1=1, every one of the 10 missing low-sheet cycles contributes one Z/2. If the black multiplicities were all raised uniformly to 4 (an abstract four-sheet variant, not a verified tournament realization), the obstruction becomes (Z/4)^10, not (Z/2)^20. A heterogeneous example of a triangle with sheet sizes 2,4,8 gives obstruction Z/8, because its primitive cycle has a single coordinate parameter seen modulo all three powers. Two parallel quotient edges of sizes 3,4 give Z/12, via independent elementary factors Z/3 and Z/4. The formula also handles loops as nonforest edges automatically.

For a general graph the invariant plus zero-sheet-sum lattice may be split over Q but still have a highly nonuniform integral recovery grade. The least positive scalar clearing the quotient is the lcm of the largest nonforest elementary factors over primes, while the total index uses their product. These can be very different, exactly as in the archived order-versus-image index distinction.

Three archive joins: S128's ideal/lattice precision clock exposes grades rather than determinant alone; S125 rooted-forest cofactor extremizers retain named vertex ports; S77 factorial-filtered observers retain the actual Smith horizon. Here the prime filtration is a literal graph operation; low-valuation monochromatic edges first kill cycle obstructions, with the remaining grades read by Kruskal. The symmetry group may have any order but only its oriented orbit sizes enter this particular quotient; other geometric action invariants need extra data. This is not a universal tournament metagraph realization theorem or a Chan–Pak proof.
