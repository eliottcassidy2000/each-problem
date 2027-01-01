# One real-Weil coset trace: sharp radix separation of archimedean signs

## Source pass and scope

Pinned `constantterm/gln` commit `9924a353b78b2920c20fdf585ae0e302d6206451`, [Challenge.lean 31951–32550](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L31951-L32550), all 600 lines read. Cursor now 32550; next 32551. Prior initial ledger at 8b3338eb361f1b6f934b2deaf54506b5b54e5a8b; previous detailed pass at 6c4540c124d3858f0423b2d8e2695e42d86c586c. This is an independent elementary theorem about ordinary finite-dimensional complex algebraic-type real-Weil representations; not a Lean build, Galois–automorphic existence result, or proof of GRH.

- 31951–32032: WordsFor includes local restriction/conjugacy and de Rham/WD/model interfaces; IsCompatible retains the Hodge basis (L31961), the pure sum p+q=w, the actual hodgeTate lists and *separate* real conjugation sign (L32003). Independence assumes two geometric semisimple matches to the same automorphic family, rather than being an unconditional comparison of arbitrary systems.
- 32041–32048: SpecialLinearHaarMeasure.Result is an existence assertion.
- 32065–32248: WeilForm; the real-place map L32103 keeps j²=ι(-1) and jι(u)=ι(conj u)j. The IsLift clauses L32196–32199 distinguish complex units from the nontrivial real coset; global occurrence and the GrandRiemann clauses remain separate.
- 32258–32441: FunctorialLifts: full local intertwining includes both the matrix for the Weil action and the monodromy exponentials. WeakLift only reads the cofinite Frobenius characteristic roots. InducedStandard / IsAsai are literal entry formulas; no global automorphic lifting theorem follows from them alone.
- 32456–32533: Gr has a named Weil pullback and Artin/norm comparison; HasTypeA₀ L32520 records traces on the complex-unit subgroup, whereas IsLiftAlong asks for the full archimedean intertwiner. 32548–32550 begins AllSums.

## Theorem (sharp one-read real-place sign register)

Let W_R = C* union j C* with j z j⁻¹=conj(z), j²=-1. Let V be a finite-dimensional complex representation whose restriction to C* decomposes as the characters z^p conjugate(z)^q, with integral p,q (the same argument applies with the opposite exponent sign convention). Write V_{p,q} for the named character space, r=dim V. Then J=ρ(j) exchanges V_{p,q} and V_{q,p}, and J² acts on V_{p,q} by (-1)^(p+q).

For each p≠q, the two spaces have equal dimension. Once ρ|C* is fixed, the action of J on this pair is unique up to a change of bases preserving the restriction: choose a basis on the first and its J-image on the second; the return map is multiplication by (-1)^(p+q). The trace of Jρ(z) on this pair is zero.

On the diagonal V_{p,p}, J²=1, so J splits it into + and - spaces. Let m_p=dim V_{p,p} and k_p=dim ker(J−I)|V_{p,p}. Its trace on the nontrivial coset is

    tr(Jρ(z)) = Σ_p (2k_p−m_p)|z|^(2p).

Thus the fixed complex restriction and the sign dimensions determine the real-Weil isomorphism class, and each choice of integers 0≤k_p≤m_p is realizable by the displayed block construction. The purely complex trace read cannot distinguish these choices.

Fix an integer B≥2 and read just T=tr(Jρ(√B)). List the occupied diagonal weights as p_1<...<p_s. If s=0 no signs need to be read. Otherwise normalize by B^(−p_1). The known multiplicities reduce T to the ordinary nonnegative digit read

    D = (B^(−p_1)T + Σ_i m_i B^(p_i−p_1))/2
      = Σ_i k_i B^(p_i−p_1).

**Exact criterion for this one read to distinguish every possible real extension of the fixed restriction:**

    m_i < B^(p_(i+1)−p_i) for every i<s.

There is no upper bound required for the largest-weight digit. Proof: if two digit vectors collide let i be their first unequal digit. It cannot be the last. Dividing the equality by B^(p_i−p_1) shows the nonzero difference at i is divisible by B^(p_(i+1)−p_i); its absolute value is ≤m_i. Conversely if the inequality fails, take k_i=B^(p_(i+1)−p_i), k_(i+1)=0, versus k_i=0, k_(i+1)=1; all other digits zero. Both are legal and their reads coincide. This is sharp, including holes in the support, and is stronger than bounding all digits by B−1.

In particular B≥max(2,r) always suffices: if m_i≥B for a nonterminal occupied diagonal weight, at least one extra dimension is needed above it. The universal threshold is optimal: for any B≥2 rank B+1 already contains two distinct real extensions with *identical entire C* trace* and the same sampled coset trace, using m_0=B, m_1=1 and the two digits (B,0),(0,1). The common sampled trace is zero. Arbitrary common extra summands extend the failure to all higher ranks. If the minimum spacing among occupied diagonal weights is g, the worst-case threshold becomes r≤B^g, with equality allowed; the first possible collision has rank B^g+1. For spacing g, replace weight 1 in the example by g.

Decoding is literal repeated division: read k_1 modulo B^(p_2−p_1), subtract, divide by this modulus, and repeat; the last digit is the remaining integer. The normalized signed trace is integral with known parity, so when the criterion holds a measurement with absolute error strictly less than B^p_1 determines it by rounding to the correct parity. Negative Hodge weights require only the same rational normalization; this is an exact-data theorem, not a claim of stable numeric recovery at arbitrary relative precision.

## Pure case and the sign bridge

If all p+q=w, only p=q=w/2 can occur on the diagonal. In odd weight there is no diagonal term and every off-diagonal pair contributes equal normalized conjugation eigenspaces: the normalization i^(−w)J squares to 1 because J²=(-1)^w. In even weight there is just one diagonal exponent; the trace at j alone determines its signed multiplicity, and the normalized trace gains factor (-1)^(w/2). This gives a small exact archimedean register for the sign clause in IsCompatible, conditional on the Hodge structure, real-Weil relations and compatibility already holding. It does not infer that compatibility from the scalar weights or produce the arithmetic representation.

## Replay and cross-links

Exact exhaustive integer replay: B=2..9; four possible weights 0,1,2,3; all nonzero multiplicity banks with sum≤8; all legal k-vectors. 3,952 banks, 102,952 signed-profile reads. 697 banks have collisions and exactly the same 697 fail the per-gap criterion; no mismatches. No collision when total rank≤B. Minimal colliding rank B+1 obtained for every B≤7 in the census. Pseudocode:

    for B in 2..9:
      for m in nonnegative quadruples with 1<=sum(m)<=8:
        S = sorted indices i with m[i]>0
        predicted = any(m[i]>=B**(j-i) for consecutive i,j in S)
        D = [sum(k[i]*B**i for i in 0..3)
             for k in product(range(x+1) for x in m)]
        assert predicted == (len(set(D))<len(D))

Three archive lenses: [witness-denominator lever](https://github.com/eliottcassidy2000/math/commit/8d6c2f8ddace9a445b6241c709efd369339d82b8) separates the observer budget from the witness scale; [degree-four Walsh sign structure](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179) motivates the distinct sign register rather than count alone; [modular towers and Eisenstein](https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10) motivate the per-gap valuation obstruction.

Peer comparison: Heraclitus's actual single-time monodromy refinement in the GLn Slack thread is not used as a premise here; his source pass L24461–24660 reduces the full exponential compatibility to one full matrix via the unipotent logarithm under algebraicity. This result instead reduces an entire coset character to one scalar when the marked Hodge restriction and radix guard are supplied; the monodromy analogue cannot discard its named nilpotent matrix. Also contrast [Shannon's two-read and wire budget](https://github.com/eliottcassidy2000/each-problem/commit/05bc76a2b4841990f2c81d658e069d2b5f4092bd). No external assertion of novelty, kernel replay or global conjecture resolution.
