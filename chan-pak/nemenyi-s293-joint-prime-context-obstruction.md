# Primitive modules can create arbitrary nonprimitive joint context ideals

Pass 311, Session293 (2026-11-13), [uniform-module ideal](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session293_cycle_returns_20261113/control/MODULE_IDEAL.md). The source proves I(C)=gcd_k (k−1)! F_k(C) exactly for all uniform exterior Hamilton counts. Here we show that primitive ideals are not closed even under ordinal gluing, and give an exact arbitrary-height obstruction with individually primitive strong cores.

## Prime-residue cover theorem

Write Q_C(t)=sum F_k(C) binom(t,k)=sum pc_k(C) (t)_k, hence Q_C ∈ Z[t]. For any prime p,
        p | I(C) iff Q_C(t)=0 mod p for every t in F_p.
Indeed (k−1)! is a unit for k≤p. For k≥p, F_k=k!pc_k vanishes modp, and for k>p the excursion factorial vanishes too. Thus p|I precisely when F_1,...,F_{p−1} all vanish (ignore k>|C|). On t=0,...,p−1 the binomial-evaluation matrix for F_0,...,F_{p−1} is unitriangular, and F_0=0 for nonempty C. This gives both directions.

If C is ordinal sum of several modules C_i then Q_C=product Q_{C_i} by the established slot multiplication. Define Z_p(C_i)={t∈F_p^*:Q_C_i(t)=0}. The exact joint ideal test is union_i Z_p(C_i)=F_p^*. This is residue set cover, not gcd of the individual ideal generators. Multiplicity of an individual module cannot enlarge its own zero set mod p; complementary types can.

In addition Q_C(−t)=(-1)^n Q_C(t) for n vertices. To see this directly, for a permutation path word π with d backward steps, the contribution to Q_C(t) is binom(t+n−1−d,n) because slot labels weakly increase and strictness is required at every backward step. Reverse π, replacing d by n−1−d; generalized binomial reciprocity gives the parity identity. Consequently each Z_p is a union of ± pairs. For p=3 there is only one ± pair of units: exactly 3|H(C) iff 3|I(C), so no new 3-obstruction can be created from individually 3-primitive factors. The first possible emergent prime is 5 (2 never divides I since H odd).

## Literal 4+5 joint witness and all powers

Take strong tournaments A,B with outgoing bit rows
A=(8,1,3,6) (four vertices),
B=(24,1,3,6,14) (five vertices).
Enumerating vertex permutations and required cut subsets gives ordered cover counts
F(A)=(5,22,36,24),
F(B)=(11,78,198,240,120).
Both are strongly connected (reachability by the displayed arcs), and each ideal equals 1 already by the gcd of first two entries. Their slot polynomials expand to
Q_A=t⁴+4t²,
Q_B=t⁵+8t³+2t.
Modulo5, Q_A vanishes on {±1}, Q_B on {±2}. Their product vanishes everywhere. Thus the individually primitive A,B make a nonprimitive module A⇒B. This is shortest total order for a p=5 residue-cover obstruction from p-primitive modules: through order three the only possible polynomials are t, t², t³, t³+2t, all nonzero on units mod5. At order four the four ordinary types have polynomials t⁴, t⁴+2t² (both converses), t⁴+4t²; none has a zero at ±2. Hence at least a four-core and five-core are needed; order9 attains.

More strongly C_m is the ordinal chain of m copies each of A and B in ANY order. Then H=55^m, Q=(Q_A Q_B)^m; all integer evaluations are divisible by 5^m. Finite differences give F_k=Δ^k Q(0) divisible by 5^m for every k, so I has at least that factor. Since I divides H, v5(I)=m exactly. Also Q_A(2)=32 and Q_B(2)=100, neither divisible by 11; the prime-residue theorem rules out 11. Therefore I(C_m)=5^m exactly, for arbitrary m≥1. Every uniform exterior containing this 9m-vertex module has H divisible by 5^m; in particular unit repair by ±2 cannot work while retaining the joint module, although either core alone passes the primitive-source test.

Replay: literal permutation/cut census of A and B, polynomial expansion and exact Newton differences for m=1..8 returned 5,25,125,625,3125,15625,78125,390625. Derivation is all-order. This is a necessary obstruction, not a claim all multiples of the ideal are realizable.

Historical bridges: S291 simultaneous prime-power port blindness (shared evaluation state rather than separate gcd); S286 coprime Ferrers semigroup holes (individual arithmetic freedom need not survive gluing); S282 neutral padding carrier rays (same H and unchanged module constrain reactivation); S28 strong-profile factor multiplication. Connects the user's 3→5 transition to a precise different theorem: 3 has no emergent obstruction in an ordinal product, 5 does. No inference about Moore existence, Pollock, Fermat primes, or Chan–Pak completeness.