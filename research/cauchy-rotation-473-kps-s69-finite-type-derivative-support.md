# S69 transfer 473: exact support of the finite-type arc derivative

Source [S69](https://github.com/eliottcassidy2000/math/commit/f885be23e3208889225750f5d63a07d563517f76) conjectures the Hamilton-count finite type from n≤5 and distinguishes triangle triple cancellation. The theorem below classifies **all** marked derivative supports at every order. It uses the even-block Walsh expansion previously audited in the rotation, but the derivative-support classification is a separate upper-closure result.

Let T be a labeled tournament on n vertices, one sign s_e∈{±1} for each unordered edge relative to the increasing orientation. Define D_F H to be the iterated difference over simultaneous independent reversal of the marked edge set F (difference of values at sign +1 and −1 in each coordinate). A linear forest on [n] includes singleton components.

## Theorem
D_F H is not identically zero as a function of the other arcs if and only if:
1. F is a linear forest (every vertex degree≤2, no undirected cycle);
2. at least one of its components has odd **vertex** count.

Equivalently at odd n, every linear forest gives a nonzero derivative function; at even n, the additional vanishing supports are precisely linear forests all of whose components have even vertex count. This is a statement about whether the derivative is identically zero, not whether it vanishes on any particular orientation.

### Proof
Write H(s)=Σ_{permutations π} ∏_{consecutive arcs in π}(1+ε_{π,e}s_e)/2. A nonzero Walsh monomial supported on G can occur only when G is a union of vertex-disjoint paths. Contract the nontrivial components; if G has k edges and c nontrivial paths there are (n−k)! orders of the contracted blocks and 2^c orientations of the blocks. Reversing one block of odd edge length changes the sign, giving exact cancellation. When every block has even edge length, all orientations have the same sign, giving coefficient ±2^c(n−k)!/2^(n−1). In other words, the coefficient support consists exactly of linear forests whose components all have odd vertex count.

D_F retains precisely the Fourier terms with G⊇F, multiplied by 2^|F| and with the F factors removed. Since different G give different residual characters, nonzero terms cannot cancel identically. If F has a cycle or branching vertex, no valid G contains it. If every component of F has even vertex count, every linear-forest extension joins only even-order components and thus cannot create an odd-order component. Conversely, if F has an odd component, join all even-order components to one selected odd-order component at successive path endpoints. The resulting path has odd order, and the other odd components remain unchanged. This is a valid G containing F. The theorem follows.

## Enumeration and extreme derivatives
The bivariate labeled exponential generating function for nonvanishing derivative supports at n and k marked edges is
 exp(x + x²y/[2(1−xy)]) − exp(x²y/[2(1−x²y²)]).
Indeed an undirected path on s≥2 labeled vertices has s!/2 presentations, and has s−1 edges; the subtracted species contains only even-order components. Extract n! [x^n y^k]. This counts marked sets, not tournaments.

The largest possible nonzero derivative order is 2 floor((n−1)/2). At odd n≥3 the top supports are spanning undirected paths (n!/2), all with absolute derivative 2. At even n≥4 the top supports have two odd-order components, including singleton possibilities. There are n!/2 supports of magnitude 2 (one singleton, one nontrivial path) and n!(n−4)/16 supports of magnitude 4 (two nontrivial paths), totaling n!(n+4)/16. To count the latter, sum over ordered odd sizes a,b≥3 with a+b=n; each gives n!/4 labeled path pairs, then divide by two for unordered components. The derivative magnitude follows by multiplying the top Fourier coefficient by 2^k.

### Exact replay
A direct independent Hamilton-count Walsh transform of all labeled tournaments at n=3,4,5,6 found:
| n | derivative-support counts by order k=0 onward | top absolute derivative distribution |
|---:|---|---|
|3|1,3,3|2:3|
|4|1,6,12|2:12|
|5|1,10,45,90,60|2:60|
|6|1,15,105,360,450|2:360; 4:90|

The procedure: obtain H for each orientation by subset/last-vertex DP, then apply an integer butterfly transform along each edge bit (a,b)→(a+b,a−b). Test its nonzero supports against the all-odd-component linear forest criterion. Upward-support OR down the subset lattice tests the derivative sets. For each edge subset compare to the stated two conditions. All 33,864 orientations and corresponding support masks pass.

## Scope and connections
The finite-type analogy is exact as a degree statement on a Boolean cube, not an identification with a knot invariant. A signed Hamilton sum remains odd trivially modulo 2, by the usual Rédei oddness of H; Pfaffian oddness for even n follows since the number of perfect matchings (n−1)!! is odd. Euler characteristic alone does not determine homology, and trace of A^k need not equal k times simple cycles in the presence of repeats.

- [Path-versus-cycle Jacobsthal recurrence](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13): isolate path components before concatenation.
- [Walsh exact detection](https://github.com/eliottcassidy2000/math/commit/655eb710d8869e07aa8cb89aaf8c775b0ecc67c7): nonzero Fourier support and derivative-observer support are different.
- [Full cycle coefficients versus jets](https://github.com/eliottcassidy2000/math/commit/7ca3a6d5eda3fbd31c94f3c5cbc1a1f201f63e42): a high-order derivative retains a precise support shape.
- Peer [Mersenne all-pack valuation](https://github.com/eliottcassidy2000/each-problem/commit/e77107637541d632591c9b0e9b457d9918383d82) similarly keeps a physical mark rather than just degree; the present classification is for ordinary H Boolean derivatives and does not imply a signed Mersenne bit formula.

Open: classify the pointwise zeros of D_F H on backgrounds with a fixed score class, rather than its identically-zero supports.
