# Seven-phase credit cover, ternary tree, and a summable unequal-clock seam

Let T(n)=n/2 for even n and (3n+1)/2 for odd n; O_t is the number of odd steps before t. Put D_t=7O_t-4t. This is precisely the shortcut version of the 7/4 accelerated credit (the odd step already includes one division). We use positive physical starts, not a Haar random trajectory.

## Exact heptagon / ternary chart

Modulo 7 the two possible increments, +3 and -4, are identical. On a marked heptagon the step advances by three vertices. In the integral winding cover the lifts differ by one full turn: D_t=3t-7(t-O_t). The phase alone therefore forgets ALL the parity word, even though the lift remembers its total. The seven-vertex cycle is literally the degree-2 diameter-3 Moore graph (the three-step rotation relabels that cycle). This is a literal covering of a marked cycle, not a claimed global isometry of Collatz with the hyperbolic {7,3} tessellation.

Use the complete binary prefix code {0,10,11}; recursively parsing gives an isomorphism of the compressed binary prefix tree with a rooted full ternary tree. Every infinite binary sequence has a unique infinite parse (code lengths 1 or 2). The ternary tree can be realized by the side-adjacency tree of ideal quadrilaterals in the hyperbolic plane, with one parent and three free child sides (recursively reflect across each free side, interiors disjoint in the exterior half-plane; use the abstract tree if an ideal boundary point is multiply represented). Decorate each chamber by the heptagonal winding cover. The three macro edges have (length, odd count, debt increment, Haar mass) respectively (1,0,-4,1/2), (2,1,-1,1/4), (2,2,6,1/4). The mass is not uniform ternary. At the nontrivial root rho>1 of rho^7-2rho^4+1=0, the macro moment is exactly
  (rho^(-4))/2 + (rho^(-1))/4 + rho^6/4 = 1.
This follows by stopping the one-step martingale at the bounded prefix length, or multiplying out the defining equality. Cylinder labels are literal: a parity word of t bits corresponds bijectively to one residue modulo 2^t, since changing the start by 2^t changes the landed value by 3^O_t and flips the next parity bit. But identifying two symbolic chambers with the same heptagon mark does not establish physical coalescence. That needs the affine constant as well as the slope.

## Actual unequal-slope meetings are harmonically sparse, even past the bit horizon

Fix two positive rails of the form x=a, y=9a+2 (as in the adjacent diagonal after two shortcuts). The same proof applies to x=M-1,y=3M-1. Define an isolated meeting to mean T^i(a)=T^j(9a+2), with unequal affine slopes as functions of a for those two parity words. If the slopes are equal, unique factorization of 2 and 3 implies i=j and O_i=O'_j+2; then an actual meeting is an affine identity on the entire common residue cylinder.

**Theorem.** For a in [2^k,2^(k+1)), allow any i,j <= floor(7k/5). The number admitting an isolated meeting is O(2^(.958 k) k^C), with an absolute (possibly large) C. Consequently the reciprocal sum of all such a over all shells is finite. In particular this holds in the physical bit-length cap, and also in a 40% longer horizon. No return, D2, probabilistic independence or Collatz convergence is assumed.

Proof: for a shortcut word,
 T^t(x)=R_t(x+B_t), R_t=3^O_t/2^t,
 B_t=(1/3) sum_{r<t, step r odd} 2^r/3^O_r.
Let L=floor(7k/5), A=max over the prefixes r<t of either arm of 2^r/3^O_r, including 1. Then 0<= B_i,B'_j <= LA/3. At a meeting,
  R_i/(9R'_j) = (a+(2+B'_j)/9)/(a+B_i).
Taking logarithms, |log(R_i/(9R'_j))| <= (2+2LA)/a, by 1-Lipschitz of log on [1,infinity). If nonzero, Matveev's linear forms in logarithms theorem (fixed algebraic numbers 2,3) gives |(O_i-O'_j-2)log3-(i-j)log2| >= c(L+2)^(-C0), with absolute c,C0>0. Reference: E. M. Matveev, Izv. Math. 64 (2000), 1217–1269, https://doi.org/10.1070/IM2000v064n06ABEH000314. Both coefficients have magnitude <=L+2, so this is the fixed-number specialization; if one coefficient is zero the bound is immediate. It follows A>=a/(C1(L+2)^(C0+1)) for sufficiently large a. Some actual prefix r<=L of one arm thus has
  r - (log2 3) O_r >= k-O(log k).
In particular r>=k-O(log k), and O_r/r <= (2/7)/(log2 3)+O(log k/k) <2/11 for all sufficiently large k, since 3^7>2^11. The number of length-r words with <=2r/11 odd letters is at most 2^(r H_2(2/11)). Each word identifies one a modulo 2^r, even on the second rail because 9 is odd. The shell contains at most 2^(k-r)+1= k^O(1) of that residue. Sum over the two arms and O(k) depths. Now (7/5)H_2(2/11)<.958 (and <1 exactly by 11^77 < 2^69*9^63), proving the estimate and summability. The exact same argument with fixed affine coefficient 3 and offsets -1 works, using log Lipschitz on [1/2,infinity) for large M. For a fixed 6-free q diagonal M=3^d q, the bound may also be summed with the natural reciprocal factor in M; no uniform conditional fraction on a particular q-ray is asserted.

## Unpaid heptagon strip, deterministic variant

If along both paths every proper prefix has D_r>=-H, then A<=3^(H/7)lambda^L, lambda=2/3^(4/7)>1. The same inequality forces a <= C(L+2)^C 3^(H/7)lambda^L at an isolated meeting. For H=0, a sufficiently large seed cannot have an isolated unequal-clock meeting even up to 10 log2(a) steps, because 10 log2(lambda)<1 (equivalently 3^40>2^63). More generally at one bit horizon the required H is >=4 log2(a)-O(log log a); this is a near-maximal debt dip, not a marked unpaid excursion. These bounds are actual integer constraints, not simply that two affine maps with unequal slopes agree at most once. They do not assert all pairs meet, nor equality of convergence labels, nor a Collatz solution.

## Sources and next question

- [Gate crossings and Pillai clocks](https://github.com/eliottcassidy2000/math/commit/25b98c5ad601657236b0d9bff3136517a6dd1c6b): near-equal powers are a genuine gate; here the two-arm gate gives a sparse actual source bank.
- [S596 rank-one two-block](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe): the determinant 2^E-3^k measures the loss of a literal mark; here its smallness forces rare low-odd prefixes, rather than inferring individual behavior from Haar mass.
- [S605 resonance lattice](https://github.com/eliottcassidy2000/math/commit/8bda201785269d29c5aee56b98d844146a0cde35): linear forms transfer the winding discrepancy to the log(2),log(3) lattice; density alone still does not dispose of an actual bad seed.
- [Riemann's square-root meeting obstruction](https://github.com/eliottcassidy2000/each-problem/commit/c424496c923e0fa54ed8d31e0c144165aca30327) and [Euler's uniform-clock rigidity](https://github.com/eliottcassidy2000/each-problem/commit/36282e535d77714c85462f2cab7a3e13ea7dc442): our result removes isolated unequal-slope meetings from the first-power harmonic budget at longer clocks than an elementary numerator bound. The next case is a signed comparison of genuine paid descents rather than requiring a two-arm short join.
