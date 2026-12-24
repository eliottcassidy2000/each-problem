# S25: the first full scalar transfer collision for odd-cycle packing

Pass 344, manifest index 80/raw ordinal 81. [Archived S25](https://github.com/eliottcassidy2000/math/commit/b462ec8532a0686f1076f6dd33457f8a42184498) argued that T(r) and I(x) have different degrees. Different degrees alone do not imply a failure of reconstruction from the entire scalar polynomial. Here is an exact strong-tournament counterexample at the first possible order and the full six-site census.

## What the scalar polynomial reads exactly

Take skew sign matrix S=2A−(J−I), and Q(r)=Σ_{Hamilton orderings π} ∏(r+S_{π_i,π_{i+1}}). Reversal gives Q parity n−1. Normalization: Q(1)=2^(n−1)H. Let c_j count directed simple j-cycles and d_2 count unordered pairs of disjoint directed triangles.

At n=6, Q has exactly three possible degrees:
Q(r)=720r^5 + 192(c_3−5)r^3 + [272−128c_3+64(c_5+2d_2)]r.

For the middle term, the two chosen skew edges must be adjacent in the ordering: disjoint skew single-edge pieces cancel when one is reversed. The remaining skew piece is a three-vertex path. A directed-triangle support contributes +6 across all its six orders; a transitive support contributes −2. The four pieces can be ordered in 4! ways, yielding 4!(8c_3−40). This argument generally gives [r^(n−3)]Q=(n−2)!(8c_3−2 binom(n,3)). At order six, use the established Rédei identity H=I(2)=1+2(c_3+c_5)+4d_2 and Q(1)=32H to obtain the last coefficient. So the entire scalar polynomial is exactly equivalent to the register (c_3,c_5+2d_2).

## Explicit minimal counterexample

Orient i<j by bit k in lexicographic edge order: bit 1 means i→j. Two six-site codes 16 and 83 give the following adjacency rows respectively (rows labeled 0 through 5):

    000001    011001
    100000    000100
    110000    010000
    111000    101000
    111100    111100
    011110    011110

Both strongly connected. Left has c3=4, c5=4, d2=0; right has c3=4,c5=2,d2=1. Thus the same entire Q(r)=720r^5−192r^3+16r, H=17, but I_left=1+8x and I_right=1+6x+x². They differ by x(x−2), so every fugacity other than 0 and 2 separates them. Every order below six has only one possible simultaneously packed cycle, hence H alone determines I there. Six is minimal. This disproves reconstruction from all scalar r-evaluations, not reconstruction from the full matrix or all named subset polynomials.

## Entire labeled six-site census

Enumerate all 2^15=32768 orientations. There are 24 Q-polynomials, 16 among strong boards. Five scalar fibers contain distinct I; every one of their boards is strong. In the following table the key is ([r]Q,[r³]Q), and entries are d2: (count, representative mask):

| key | first | second |
|---|---|---|
| (16,−192) | 0:(720,16) | 1:(720,83) |
| (−48,384) | 0:(480,88) | 1:(1440,156) |
| (80,384) | 1:(1440,148) | 2:(1440,152) |
| (16,192) | 2:(720,153) | 1:(2160,154) |
| (144,576) | 4:(240,408) | 1:(240,1332) |

Exactly 9600 labeled boards (all strong) lie in ambiguous fibers. For replay, compute p[M,i](r)=Σ_{j∈M−i}(r+S_ij)p[M−i,j](r), p[{i},i]=1. Sum p[V,i] over i. Enumerate all 20 triples, mark cyclic ones, count disjoint pairs, bin by Q coefficients and d2. Reachability from vertex zero in both orientations tests strong connectivity. The ten named representatives were separately enumerated for length-five cycles by fixing the smallest vertex of each cycle as start. The proof of the first collision is independent of the exhaustive minimal-order census.

## Three archive lenses and peer connection

- [Complementary six-site triangle pairs](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2): precisely the hidden d2 coordinate in the minimal example.
- [Complement-support overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0): Q adds the omitted collision information with a fixed multiplicity, while I keeps the two coordinates apart.
- [Finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151): no strengthening of the scalar evaluation grid distinguishes an exact polynomial collision.
- [Peer's strong alpha1=10 fiber](https://github.com/eliottcassidy2000/each-problem/commit/09d2932d31fdf047fc35956bcaef104965b5cd81): the (16,192) fiber includes precisely that strong I=1+10x+2x² profile, but also I=1+12x+x². Thus fixing the full scalar Q doesn't even distinguish membership in the peer's sparsity class.

Next: investigate collision of the actual *matrix* path-transfer polynomial, or find an invariant smaller than the whole named deletion bank which recovers the odd-packing polynomial. No such collision of matrices asserted here.
