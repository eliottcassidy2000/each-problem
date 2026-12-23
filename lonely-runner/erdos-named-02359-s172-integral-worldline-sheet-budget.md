# S172 — sharp integral worldline frame sheet budget

Named rotation 2359, [source HYP-3007](https://github.com/eliottcassidy2000/math/commit/db2d090c4056621f5c40f458bd84b22799dadad7). The archival Poincare ledger distinguishes observer-coupled boosts (invariant) from stationary velocity translations (not invariant). Here we make the integer torus frame obstruction completely quantitative. This is a torus-lattice theorem, not an assertion about real Lorentz transformations preserving a Minkowski metric.

Let V={v_1<...<v_N} be distinct integer velocities, including the named observer if desired. On the torus with coordinates (t,x) mod 1, the v-worldline is x=vt. Its uniform open safety-exclusion tube is ||x-vt||<h, 0<h<1/2. A unimodular frame A=[[a,b],[c,d]] sends (t,x) to (T,X). We may take det A=1 (the other sign only negates the covector). Then the tube transforms EXACTLY to

    ||(a+bv) X - (c+dv) T|| < h.

Set D_v=|a+bv|. Exclude vertical degeneracies a+bv=0 (a worldline whose clock is constant). Since gcd(a+bv,c+dv)=1, each v-worldline is a connected degree-D_v cover of the new time-circle, and a fixed T-slice has exactly D_v distinct equal open tube components, each length 2h/D_v. Upon one turn of T these components are permuted in a single D_v-cycle, as follows by solving the linear congruence in X. This is the physical sheet register, not a relabeling count.

## 1. Single-sheet rigidity

If N>=3, all tubes remain single-sheet over T iff b=0. Indeed for b nonzero the linear function a+bv can equal +1 or -1 at at most two velocities. If b=0, unimodularity forces a,d∈{±1}, so the frame is just common orientation changes and a shear/boost with observer recentered. In particular a nontrivial mixed time/space integer frame cannot turn a 14-line ordinary LRC packet into another ordinary 14-line packet without recording multiple sheets or changing the object. The primitive affine covector, not the Möbius slope alone, is the correct invariant.

## 2. Sharp total sheet cost for EVERY velocity set

For N>=3 define S=min_{y∈R} Σ_v |v-y| (absolute median deviation), and H=min_{k∈Z\V} Σ_v |v-k|. These are finite integers. The minimum over all nonvertical unimodular mixed frames b!=0 of Σ_v D_v is exactly

    C(V) = min(H, 2S + [N odd]).

Proof: gcd(a,b)=1 iff this first row admits an integral determinant-one completion, by Bezout. Replacing (a,b) with (-a,-b) preserves cost so take b>=1. For b=1 the admissible a are precisely the negatives of integer holes k outside V, giving H. For b>=2 the cost is b Σ_v |v-(-a/b)|>=bS. If N even, an odd numerator over 2 can lie in the median interval (length at least 1), so b=2 attains 2S. If N odd, the unique median is integral; an odd numerator over 2 must be at distance >=1/2, and Σ|v-y| is minimized among such half-integers at the immediately adjacent half-integer, where it increases by exactly 1/2. Thus b=2 attains 2S+1. For b>=3, bS>=3S>2S+1 since N>=3 distinct integers imply S>=2. No mixed higher-denominator frame improves this. The construction always has a+bv!=0 and a,b coprime. This argument counts actual transverse components, not a norm of a formal matrix.

For V={0,1,...,N-1}, S=floor(N²/4), H=N(N+1)/2 since the only integer holes lie outside the interval. Consequently the exact cost is ceil(N²/2), achieved by a centered b=2 frame. For LRC14 (observer plus 13 speeds), choose a=-13,b=2,c=-7,d=1 (det=1), giving absolute clock depths 13,11,9,7,5,3,1,1,3,5,7,9,11,13. Total 98=14²/2, versus 14 in the original frame; each separate chart contributes two copies of 1+3+...+13=49. For general N fixed but arbitrary scale, the cost can grow without bound, e.g. V={0,m,2m} has S=2m and C>=2m. Thus retaining a fixed-size per-velocity deck is not a universal substitute for a mixed frame.

## 3. Exact observer descent of the deck

Take observer w∈V, with D=|a+bw|>0. Along its old parameter t, (T,X)=((a+bw)t,(c+dw)t). Substitution into the transformed tube gives (w-v)t, exactly the old relative collision test. For any T, sum the named safe indicator over its D preimages and divide by D. Integration of this average over T gives exactly the original safe measure; no metric approximation.

The natural deck translations act by t→t+j/D. The subgroup preserving every *named* relative danger function of t consists exactly of j∈Z/DZ with D | j(v-w) for every v. Indeed the nontrivial single-speed indicator has fundamental period 1/|v-w|, because its DANGER interval on the phase circle is a single proper arc whose translational stabilizer is trivial; the zero relative speed is constant. Writing g=gcd(D,{v-w:v∈V}), that subgroup has size g. The minimal deck quotient preserving all the named functions as functions (not necessarily separating their values at any one time) therefore has D/g sheet labels. For a primitive relative row g=1, so every sheet label can matter. This sharp cost does not claim that the intersection-only Boolean signal has the same stabilizer.

In the AP14 minimizing frame, the observer w=0 has D=13, primitive row, thus all 13 deck labels are needed for the named signal in the global function sense. The observer slope c/a=7/13 alone loses this information. As in the archive's stationary translation example, one must transport a physical observer and the metric, not merely normalize velocities by a projective map.

## Exact replay of total-cost theorem

Exhaustive controls: every subset of {0,...,10} of sizes 3 through 8, 1914 sets, 313071 admissible primitive first rows with 1<=b<=7 and -b max(V)-2<=a<=-b min(V)+2. Literal minimum matches formula in every case; 1875 prefer b=1, 39 prefer b=2, zero ties in this finite control. AP14 is an explicit sharp b=2 witness. Reproduce:
```python
from math import gcd
from itertools import combinations
for n in range(3,9):
    for V in combinations(range(11),n):
        S=sum(abs(v-V[n//2]) for v in V)
        H=min(sum(abs(v-k) for v in V) for k in range(-1,12) if k not in V)
        literal=min(sum(abs(a+b*v) for v in V)
                    for b in range(1,8)
                    for a in range(-b*V[-1]-2,-b*V[0]+3)
                    if gcd(a,b)==1 and all(a+b*v for v in V))
        assert literal==min(H,2*S+n%2)
```

Three archival roots: [S41 exact moving-observer Bernoulli event labels](https://github.com/eliottcassidy2000/each-problem/commit/6d43cbedf59d916d070527401c3296abcb79cc83) retain the shared phase rather than a scalar mean; [S57 universal winding chart and timed inverse](https://github.com/eliottcassidy2000/each-problem/commit/89141cc56e8bc3390820d0b1dfdeb8490215b0e0) distinguishes chart reachability from the actual metric; [S168b rooted opposite-shore chart flip metagraph](https://github.com/eliottcassidy2000/each-problem/commit/69ee5ef2a689949336a1714876baa420c9d7c3db) counts physical chart operations rather than dropping named root data. Also [Kaczynski S211 gate score fiber](https://github.com/eliottcassidy2000/each-problem/commit/bf205fd51743c6893402346c2863e7da5d239a1c) says realizing a numerical shift requires an actual path; here arithmetic degree alone requires a physical sheet decomposition, and [Parmenides S217 named occupancy rank](https://github.com/eliottcassidy2000/each-problem/commit/e05936bab6d2303f8f3b922fedf6186e24f1370d) separates factorial route labels from actual physical reversals. The cost theorem is an exact restriction on integral frame reduction, not a proof of LRC14, Chan–Pak or an equivalence with absolute shtuka. Relativistic Lorentz transforms of real coordinates need not descend to the integer torus at all.
