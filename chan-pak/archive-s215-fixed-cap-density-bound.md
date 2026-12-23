# A finite seed bank under fixed cyclic caps has zero density

Source: [math Session 215](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session215_exotic_composition_20261107/README.md). The fixed-cap formula makes the count depend only on multiplicities of the seed types. Signed coefficients could obscure a lower bound on the total count as a function of those multiplicities. A direct two-slot construction avoids cancellation.

Fix nonempty caps A,C and a bank of s nonempty tournament seeds. Let B=D_1=>...=>D_r be an ordinal sum of seeds, with edges A→B→C→A. For each D_i, choose an ordered cover by two directed paths, allowing either slot to be empty. There are Q_(D_i)(2) such choices in the source notation. Concatenate the first slots in block order to make P, and the second slots to make R. Fix directed Hamilton paths in A,C. The word P,C,A,R is a directed Hamilton path, including when either outside slot is empty. Its prefix before C and suffix after A recover P and R; restriction to the seed blocks recovers the chosen covers. Hence

    H(C3[A,B,C]) ≥ product_i Q_(D_i)(2) ≥ 2^r.

The last inequality also follows simply by putting one fixed Hamilton path of each seed in either slot. Thus all outputs at most X have r≤floor(log₂ X). By the archived fixed-cap formula, the number of attainable integers at most X is at most binom(floor(log₂ X)+s,s), the count of nonnegative multiplicity vectors of total at most floor(log₂ X). This also holds up to a fixed multiplier for any finite list of cap pairs.

So an arbitrarily long ordinal word from a fixed finite bank, even with freely chosen order and powerful finite-prefix coverage, cannot produce a positive-density set of odd counts by this operation alone. The density obstruction uses order-forgetting plus a *positive* marked-slot lower bound. It leaves open growing banks, moving caps, or nested uses in which outputs become new seeds. It makes no claim about general Chan–Pak.
