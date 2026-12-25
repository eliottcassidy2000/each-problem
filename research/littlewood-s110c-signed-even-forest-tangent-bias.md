# S110c: exact tangent-number sign imbalance of even-path Walsh supports

[Archive S110c](https://github.com/eliottcassidy2000/math/commit/19443d9b5f048c38fd18d59f194a0269928c3a89) notices multiplicative cancellation. Its actual n=5 level-four sign histogram is 34 positive and 26 negative, contrary to its prose's 30/30 guess. Squaring coefficients preserves the total energy but erases this ordered-label sign register. We derive the entire sign law, including sharp monotonicity and exponential-scale behavior.

Fix the edge coordinates oriented from smaller to larger label. For a nonzero Walsh support consisting of r disjoint paths of even lengths 2l_i, sum l_i=k, its coefficient sign is the product of descent signs along the paths. Reversing a path leaves that sign unchanged. Define tau_l=E_(2l+1)/(2l+1)!, where E_odd are the positive tangent numbers, so
```
T(z)=sum_{l>=1} tau_l z^l=tan(sqrt(z))/sqrt(z)-1.
```
For a fixed unlabeled forest shape, uniformly relabel its vertices. The signs of different components are independent because their relative label orders are independent. For one path the normalized alternating Eulerian sum of permutations on 2l+1 vertices is (-1)^l tau_l. To see the latter use the Eulerian EGF sum_n A_n(u)x^n/n!=(1-u)/(exp((u-1)x)-u), obtained by counting weakly increasing label choices in each increasing run and summing the resulting binomial formula. At u=-1 this is 1+tanh(x); its odd Taylor coefficients alternate in sign and are exactly the tangent numbers divided by factorials. Hence the conditional expected sign is (-1)^k product_i tau_(l_i).

## Whole shell

Let n=2k+g, g>=1. For uniform nonzero supports (w=1/2) or squared-energy-weighted supports (w=2), the ordered component-length law has weights w^r binom(g,r) over positive compositions of k into r parts. More generally use any w>0. Write B_w(g,k) for absolute expected sign. Then exactly
```
E_w sign = (-1)^k B_w(g,k),
B_w(g,k)=[z^k](1+w T(z))^g / [z^k](1+w z/(1-z))^g.
```
This gives both positive/negative masses (1±(-1)^k B)/2. The sign bias depends on the fixed ordered edge-coordinate convention; it is not a switching invariant. Reversal/complement cancellation does not force 50/50 sign counts.
For n=5,k=2,g=1, B=tau_2=16/120=2/15 giving exactly 34:26. At n=6,k=2 uniform supports have positive/negative=254:196, squared-weight probability instead weights the two-wedge type four times relative to the single path because its amplitude doubles.

## Universal sharp bounds and exact monotonicity

Euler's product for cos(x), logarithmically differentiated, gives
```
tan(sqrt(z))/sqrt(z) = sum_{j odd>=1} 2/(pi² j²/4-z).
```
Thus tau_l is the l-th moment of a nondegenerate probability measure with atoms t_j=4/(pi² j²) and weights 2t_j. The moments have tau_1=1/3 and top support 4/pi²; they are strictly log-convex. Positive association of increasing powers gives tau_a tau_b<tau_(a+b) for positive integers a,b, and Jensen gives tau_l>=(tau_1)^l. For fixed k>=2, splitting any path component strictly reduces the absolute sign bias. Coupling uniform compositions with successive uniformly inserted cut positions proves that the conditional bias given r is strictly decreasing in r. The r-weight ratio when g increases from g to g+1 is (g+1)/(g+1-r), strictly increasing in r on common support, and any newly available r is larger. This yields stochastic increase of r and strict decrease of B_w(g,k) in g. Likewise increasing w exponentially tilts towards larger r; if both g,k>=2 the sign bias is strictly decreasing in w. (For k=1 or g=1 it is independent of w.)

Consequently
```
3^(-k) <= B_w(g,k) <= tau_k < (4/pi²)^k.
```
The lower limit is attained as g→infinity at fixed k (all components length two dominate), and upper endpoint exactly at g=1. The two exponential bases are sharp: fix g=1 and let k grow for upper rate, or let g grow sufficiently quickly relative to k for the lower rate. This proves that the sign count bias is never identically zero in an even shell, but does go to zero exponentially in degree uniformly in spectator count. For fixed g and k→infinity, the partial fraction's leading simple pole at R=pi²/4 gives the sharper equivalent
```
B_w(g,k) ~ (8/pi²)^g (4/pi²)^k.
```
Indeed numerator's gth-order pole has leading coefficient (w*2/R)^g times (1-z/R)^(-g), and denominator has w^g times (1-z)^(-g); the next singularities of the tangent expression are at 9R, etc. Lower pole orders are smaller by factors O(1/k). Fixed spectator factor and exponential rate do not depend on w.

## Proportional shell saddle

If g/k→gamma in (0,infty), define B_0(z)=1+w z/(1-z), B_1(z)=1+wT(z), and z_i>0 by z_i B_i'(z_i)/B_i(z_i)=k/g (each strictly increasing from 0 to infinity on 0<z<radius). The exact coefficient tilt interprets each coefficient as B_i(z_i)^g z_i^(-k) times the probability that g iid nonnegative integers sum to k, with law proportional to the coefficient times z_i^length. Their variances v_i=z_i d/dz_i(z_i B_i'/B_i) are positive. Aperiodicity (positive masses at 0,1) and a uniformly bounded exponential moment on the compact saddle band give the lattice local CLT. For completeness, Fourier inversion on a small neighborhood of zero uses the centered expansion -v_i t²/2+O(t³), and its complement has modulus bounded uniformly away from one; the integral is (2pi g v_i)^(-1/2)(1+o(1)). Therefore
```
B_w(g,k) ~ sqrt(v_0/v_1) * (B_1(z_1)/B_0(z_0))^g * (z_0/z_1)^k.
```
For g=k, the exponential bases are approximately 0.3733876596 (uniform) and 0.3610647262 (energy). This refines the universal rates and agrees with strict monotonic loss of sign information under energy tilting. The law refers to signed coefficients in a specific coordinate convention, not the sign of H, which is always nonnegative.

## Exact replay

Generated every even-run support from every Hamilton vertex permutation through n=8, verified each support's sign is invariant over all its generating orders, and deduplicated: 41,418 nonzero supports. Histograms:
```
n5 k2 r1: 34,26
n6 k2 r1: 204,156; r2: 50,40
n7 k3 r1: 1192,1328
n8 k3 r1: 9536,10624; r2: 4816,5264
```
Each pair lists positive,negative counts. These agree with tangent-product composition sums and include the archive's failed equal-sign guess. Replay: enumerate n<=8 permutations, select even-run masks of path positions, multiply ascent signs on selected edges, and deduplicate by undirected support bitmask; compare with the displayed coefficient formula.

## Crosswalk and peer bridge
- [Simplicial Wilson/gauge audit](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/05-knowledge/results/session34_gauge_representations_20261023/gauge/SIMPLICIAL_WILSON_FANO.md): separates skew signed characters from coordinate-independent energy.
- [Switching arc-flip cutoff](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/05-knowledge/results/hadamard_tournament_switching_arc_flip_cutoff_cycle_profile_20261211.md): a tilt changes which supports carry observable mass; here its sign bias decreases exactly.
- [Worpitzky/Eulerian historian index](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/00-navigation/HISTORIAN-TANGENT-INDEX.md): the alternating Eulerian read is a literal connection from label descents to tangent numbers.
- [Peer signed rotation constraints](https://github.com/eliottcassidy2000/each-problem/commit/7788e24bb694cb6f6c41cf787a05e1f9d7ea9d09) are a complementary physical action: our coefficient signs are not automorphism signs, but both require the actual named representation rather than squared totals.
Search across each-problem and supporting repos did not locate this specific entire sign-bias formula. Open: paired relabeling across two intersecting forest supports; independent component factorization fails when the two reads overlap. No unrestricted conjecture closed.
