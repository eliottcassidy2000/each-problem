# Opus Nov11 S94: exact locally finite ternary-height edge spectrum

Source: S94's reservation was merely a stub, but [the actual two-apex census result](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/experiments/s94_chanpak_proof_20261111/coordinator/Q1_Q2_OUTCOME.txt) gives coverage through 226,079,703 (exclusive, 7 and 21 excepted). A later archived [two-apex extremal theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/chan-pak-two-apex-ternary.md) supplies exact first two heights and sparse edge bounds. Here we extend its marked contact estimate to the entire normalized fixed-distance upper edge: an exact discrete shell-count dictionary with explicit gap, multiplicity, and eventual finite-threshold counts. This is not coverage of interior values or unrestricted Chan–Pak.

## 1. Normalize the edge

Fix a->b, m=2k+e chain sites, e in {0,1}, each letter records the two outgoing apex bits. H counts ordinary Hamilton paths. D=2-H/3^m is the sum of rejection probabilities in the two possible apex orders, for independent uniform three-slot assignments of all spine vertices. Put r=2/3 and scaled defect E=D/r^k.

Each of the two rows has a one contact failure with probability r^(m+1-i) and zero contact failure with probability r^i after summing over the two orders. The archived single-contact lower bounds D>=r^i for a zero or D>=r^(m+1-i) for a one imply that E<=constant forces both ends to be all 3/all 0 except for a bounded central window independent of k. In even width, the reference word is 3^k 0^k; in odd width leave the center column free. At shell j>=0, the two sites are i=k-j and i=k+1+e+j (indices from 1). Let c_j in {0,1,2,3,4} count deviating bits among the four available bits in those two positions. Odd center contributes no deviation cost.

Define
```
B_0=8, B_1=20/3,
w_j(e)=(3/2)^j-(2/3)^(j+1+e),
A_e(c)=B_e+sum_j c_j w_j(e).
```
These sums are finite in the bounded edge window. This is the exact limiting shell energy.

## 2. Quantitative contact estimate

If all deviations are in shells j<d, there are b=k-d compulsory good columns at each end. The sum of individual bad-contact probabilities is exactly r^k A_e(c)-8 r^m, by summing the geometric series of the reference costs and adding the cost at each named deviation. Within each order, two first-contact intersections and two last-contact intersections in total over the two orders cost at most 4*3^(-b); the first-last intersections cost at most 8 r^(2b). These are precisely the archived contact-pair bounds; they apply uniformly to every central pattern. The only additional rejection event is an empty middle slot in the incompatible apex order (probability r^m). Union bound and inclusion-exclusion therefore give
```
0 <= A_e(c)-E <= 8 r^(k+e)+8 r^(k-2d)+4*3^d*2^(-k).
```
The right side tends to zero at fixed d. In particular the scaled defects approach their corresponding shell energies **from below** (not merely in probability).

## 3. The mixed-prime separation theorem

Every two distinct finitely supported shell count vectors c,c' have different energies A_e. Indeed the weight
```
w_j(e)=(3^(2j+1+e)-2^(2j+1+e))/(2^j 3^(j+1+e))
```
has numerator prime to 6. If J is the largest index where the shell counts differ, multiply a putative equality of energies by 2^J 3^(J+1+e). Every earlier differing weight has coefficient divisible by 6; the last numerator is a unit mod 6. It follows that c_J-c'_J is divisible by 6. But its nonzero magnitude is <=4, impossible. Thus there is an exact mixed 2/3 place digit reader for the edge occupancies, even though raw Hamilton values at arbitrary widths can coincide. For maximum shell J, two energy values differ by at least 1/(2^J 3^(J+1+e)) since these are the common denominators.

Consequently each shell vector's *word* multiplicity is exactly prod_j binom(4,c_j), times 4 in odd width. This counts four named choices of deviation bits at each shell and four possible free odd center columns; it does not claim those words have identical finite-k heights. For example even energies start at 8 with weights 1/3,19/18,211/108; the four first-shell deviations give five distinct occupancy energies with multiplicities 1,4,6,4,1, while a one-deviation next-shell energy interleaves them. Odd energies begin at 20/3 with first weight 5/9.

## 4. Exact bounded edge census

For every finite real C, set
```
M_e(C) = (1+3e) sum_(c finite: A_e(c)<=C) prod_j binom(4,c_j).
```
The sum is finite, because w_j(e) grows unbounded and all terms are nonnegative. For ALL sufficiently large k the number of length 2k+e words satisfying E<=C equals M_e(C).
Proof: the single-contact lower bound first restricts any such word to a fixed central window d=d(C). Only finitely many energy values remain in that window. Each c with A<=C produces its exact multiplicity and E<=A<=C for every sufficiently large k. For c with A>C, uniform convergence with explicit estimate above puts E>C eventually (take the minimum positive gap over the finite set). This also works when C is itself an energy, thanks to the one-sided error. Conversely any c with A<=C is eventually in the guard window by the same contact bound or directly since its support is finite. This proves the finite-threshold census, beyond a mere sparse-order upper bound. The first two exact finite-k heights can separate at scales below this leading energy (as the source shows); the shell theorem does not collapse them.

## 5. Finite exact checks and archive bridges

5,120 direct integer path-transfer controls: k=4,8,16,32, both parities, every central pattern with two shells; independently count via two apex orders and three sorted path slots (18 states per order), round no probabilities, compare both sides of the rational bound. 4,882,810 exact shell vectors through J=8 over both parities verified collision-free by exact common-denominator numerators. Proof above covers every fixed shell depth, without enumeration.
Three historical roots: S94's first-miss census, the later 7/23/61 maximal height arithmetic, S93's sharp cyclic-run deficit; connect also to Zeckendorf/Ferrers marked place values and the S250 distinction between state/readout. Peer Shannon's [joint mixed-prime controller](https://github.com/eliottcassidy2000/each-problem/commit/1f4816b73ca1049df66abf93297fff69f971f44a) supplies the analogous joint receiver; here gcd(2,3)=1 forces each highest disagreement to cost at least six, greater than the shell's four-bit budget. The finite-width H multiplicities and lower/central value coverage remain open.
