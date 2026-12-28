# S13 transfer: constructive tribonacci bijection and sharp converse defect

The [March 5 S13 source](https://github.com/eliottcassidy2000/math/commit/8d692e1ecebea8fc0e87d40cc35e0c9f36f2e278) asks for a direct bijection underlying the full tiling tournament's known tribonacci count. The precise family is T_n on 0,...,n−1 with i→i+1 and j→i when j≥i+2 (see [THM-4731](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/01-canon/theorems/THM-4731-tiling-line-metagraph-self-lines-by-twisted-burnside-sigma-twins-depth-and-the-tribonacci-partner.md)), not the converse of a transitive tournament. The result gives an actual recursive bijection and its precise reflection limitation.

## Two word models

A Hamilton path splits into maximal ascending consecutive runs. The first run must contain n−1: if it ends at b<n−1, the only upward crossing of the cut [0,b] to [b+1,n−1] is b→b+1, and b has already been used. Induction on the remaining lower interval forces the runs in descending order of their physical intervals. The transition between two consecutive runs of sizes a,b is legal exactly when a+b≥3. Hence the paths correspond to compositions of n with no adjacent parts both 1.

Every directed cycle has consecutive support: between its minimum and maximum, each cut must be crossed upward, forcing the unique edge i→i+1 across it. Thus the cycle is the entire consecutive increasing chain followed by the closing backward arc, with length ≥3. In particular colored odd-cycle packings correspond to tilings of the ordered n sites by singletons and odd tiles of length ≥3 in two colors A,B. Adjacent tiles need not gap. Let F(z)=(1−z²)/(1−z−z²−z³), the common counting series.

## Constructive common code

Use the three reduction symbols of weights 1,2,3 on states of size n≥3, stopping at the unique state of size 0,1,2. This is an unambiguous bijection, not an inference from equal counts.

On a run composition, read the first part ≥2 (after an optional single initial 1).
- Symbol 1: if that part is ≥3, shorten it by one, preserving the optional initial 1.
- Symbol 2: if it is 2 and there is no initial 1, remove the 2.
- Symbol 3: if it is 2 and there is an initial 1, remove (1,2).

These cases are disjoint and invertible with the indicated lower size. For symbol 1, every composition of size n−1≥2 has a part ≥2, so one can extend precisely the same first non-singleton part. For symbols 2 and 3 insert the deleted prefix (the last part of either prefix is 2). At sizes 0,1,2 the words are empty, (1), (2).

On a colored packing tiling:
- Symbol 1: remove a leading singleton.
- Symbol 2: a leading odd tile of length ≥5 is shortened by two in its own color; a leading A triangle is changed into a singleton.
- Symbol 3: remove a leading B triangle.

The inverse of symbol 2 extends the first odd tile by two or turns a leading singleton into an A triangle. Its lower size is always ≥1. At sizes 0,1,2 the tiling is uniquely all singletons.

Both reduce to precisely the same recursive code language and terminal size, hence mapping through the common code is a full constructive bijection. It can be streamed by run blocks: a part k≥2 after an optional singleton emits k−2 copies of symbol 1, then a 2 (if no preceding singleton) or 3 (if preceding singleton), except the terminal state. Conversely one decodes the pack by recovering the prefix tile from each code.

The code also keeps statistics: a symbol 3 creates one B cycle; a maximal nonempty run of symbols 2 creates one A cycle iff its following code is 1 or the nonempty terminal state (if followed by 3 it merely extends that B cycle). This is because symbol 2 creates a new tile only when applied to a singleton. Thus the ordinary Hamilton run description determines the exact packing count and colors under this map.

## Converse reflection: a sharp unavoidable even-order defect

The anti-automorphism i↦n−1−i reverses the run composition when applied to a Hamilton path and its order reversed. Its fixed paths are precisely palindromic compositions with no adjacent singleton parts. On the pack side, reflect physical intervals and allow a fixed choice of color permutation (identity or interchange) for each odd tile length.

Let D(z)=1−z²−z⁴−z⁶. The generating function for no-consecutive-one compositions ending nontrivially with a part ≥2, plus empty, is E(z)=F(z)/(1+z)=(1−z)/(1−z−z²−z³). A palindromic composition either has no central part (its half ends with ≥2), a central singleton (same condition), or a central part ≥2 (arbitrary half). Therefore its fixed-count series is

H_fix(z)=(1+z)E(z²)+[z²/(1−z)]F(z²)=(1+z)(1+z⁴)/D(z).

A reflected packing tiling is determined by its left half and its possible central tile. Every reflected pair of tiles has free color choice on the first tile, independently of whether its mirror uses the same or opposite color. A centered singleton is always fixed; a centered colored tile is fixed exactly when its particular length's color permutation is identity. Thus

P_fix(z)=F(z²)[1+z+2 Σ_(odd l≥3, color fixed at length l) z^l].

The central tile is odd, so **at every even n≥4**, every such color rule has the same deficit H_fix(n)−P_fix(n)=2[z^(n−4)] 1/D(z). This is strictly positive. In fact the best equivariant partial bijection leaves exactly that many objects unmatched on each side: for equal finite sets with C2 actions, match the smaller number of fixed objects and the smaller number of free two-orbits. No reflection-preserving full bijection can exist at any of those even orders.

At odd n a remarkable exact repair is available. Preserve the color of tiles of length 1 mod 4 (lengths 5,9,13,...) and switch colors on lengths 3 mod 4. The added central term is 2z⁵/(1−z⁴). Then
P_fix(z)=[(1+z)(1−z⁴)+2z⁵]/D(z),
H_fix(z)−P_fix(z)=2z⁴/D(z).
The difference is purely even. Hence there exists a full equivariant bijection at **every odd order**, by matching fixed objects and free orbits. Among length-only rules this is the unique rule working for every odd order, since the required central-tile series uniquely gives Σ z^l=z⁵/(1−z⁴). The constructive common code itself need not be equivariant; existence of an equivariant bijection is a separate consequence of the exact fixed counts. No local equivariant decoder is claimed.

For example the fixed-count data (Hamilton, preserve-all colors, swap-all, mod-four rule) are:
| n | H fixed | keep | swap | mod4 |
|---:|---:|---:|---:|---:|
| 3 | 1 | 3 | 1 | 1 |
| 4 | 3 | 1 | 1 | 1 |
| 5 | 3 | 5 | 1 | 3 |
| 6 | 5 | 3 | 3 | 3 |
| 7 | 5 | 9 | 3 | 5 |
| 8 | 9 | 5 | 5 | 5 |
| 9 | 9 | 17 | 5 | 9 |
| 10 | 17 | 9 | 9 | 9 |
| 11 | 17 | 31 | 9 | 17 |
| 12 | 31 | 17 | 17 | 17 |

All 0≤n≤18 fixed counts independently checked by literal word enumeration. The series proofs apply to every n.

## Three archive lenses and peer bridge

- [S637 perspective-carrier compression](https://github.com/eliottcassidy2000/math/commit/7258a75a46cd199244e211d396fe7f137956769e) uses a converse Burnside correction; here its fixed population is exactly a half-size word series, rather than another enumeration problem.
- [S274 cross-sector constant](https://github.com/eliottcassidy2000/math/commit/6a9c65ec53ec50fe3163e83949b178416c3f541c) shows why a hidden interval seam matters; our central interval and whether its color is fixed entirely price the converse defect.
- [S261 interaction/self-loop complementarity](https://github.com/eliottcassidy2000/math/commit/73d59f6a5767fd6f9bb04258605bed586f1556f0) warns that equal counts do not imply identical action semantics; the exact even-order fixed-point defect is a concrete instance.
- [Eerily similar affine packing/path defect](https://github.com/eliottcassidy2000/each-problem/commit/518fae921b98455e1008664a042444fef31d3318) separates free path orbits from fixed colored packings. Here the anti-automorphism acts differently from an automorphism and the odd-order defect can be repaired by a physical tile-length character, whereas the even-order defect cannot.

Next test: exhibit a local, reflection-equivariant code at odd order for the mod-four color action. Cardinal repair is proved; local transport remains open. This is only the full-tiling family, not Chan–Pak universality or a general odd-cycle-formula bijection.
