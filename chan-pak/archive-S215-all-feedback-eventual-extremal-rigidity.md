# S215 extension: eventual extremal rigidity at every fixed feedback vertex budget

Source: [all-k apex-gap transfer and homogeneous idempotents](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session215_exotic_composition_20261107/multi-exit/PROOF.md), and [our exact two-apex Hamilton-cycle extremum](https://github.com/eliottcassidy2000/each-problem/commit/9864e8f3cb66382cb4639591ea1412cc3d18d871). Here the statistic is total Hamilton PATH count, not cycles. We turn the all-k transfer into a uniform finite-window theorem and then prove eventual exact monotone boundary rigidity for every fixed k.

Consider tournaments with k named apex vertices A and a transitive chain of L vertices. Every tournament of feedback vertex number at most k and order k+L has such a representation. Let M(k,L) maximize H over all apex tournaments and incidence words; for k=0, M=1. Write q=k/(k+1) for k≥1.

**Theorem (all k).** For all sufficiently large L (effective bound O(k log k)), EVERY maximizing marked representation has word
```
full^r zero^r                         L=2r,
full^r c zero^r, c arbitrary mask     L=2r+1.
```
Full means every apex beats that chain vertex; zero means every apex loses. The apex tournament and the odd center mask are selected by finitely many exact profile polynomials. In particular
```
M(k,2r)   = k!(k+1)^(2r)   [1−2k q^r+O_k(q^(2r))],
M(k,2r+1) = k!(k+1)^(2r+1) [1−k(1+q) q^r+O_k(q^(2r))].
```
At even L and k≥3, every maximizing apex tournament must eventually have balanced scores: regular for odd k, near-regular for even k. This is a physical optimum statement, not just a typicality heuristic.

## 1. Uniform deficit forces a bounded middle
For each of k! apex orders, Hamilton words correspond to assigning each chain vertex to one of k+1 ordered gaps, subject to the start and end constraints of the inherited transfer. The unconstrained assignment count is U=k!(k+1)^L. The all-full then all-zero candidate with r=floor(L/2) and s=ceil(L/2) achieves probability at least 1−k(q^r+q^s) of satisfying every condition, because it suffices for every slot following an apex to have a vertex in the full prefix and every slot preceding an apex to have a vertex in the zero suffix. A missing specified slot in a block of length r has probability q^r. This suffices regardless of the apex arcs; the union bound is legitimate here.

If an early chain vertex i (zero-indexed) has some bit0, the corresponding apex cannot precede it as the first vertex in its gap. That exact cylinder has k!·k^i (k+1)^(L−1−i)=U q^i/(k+1) assignments, over every apex order. Similarly if a late vertex i has some bit1, the cylinder where it is last in the gap preceding that apex is lost, of size U q^(L−1−i)/(k+1). These lower bounds on the defect do not rely on adding potentially overlapping forbidden cylinders.

Choose integer C with q^(−C)>2k(k+1). Since the candidate deficit is at most U·2k q^r, every maximizer has all-full entries at i≤r−C and all-zero entries at L−1−i≤r−C. Thus for p=r−C+1≥1, only a middle of length ell=2C−2+(L mod2) remains:
```
full^p w zero^p.
```
That is a genuinely finite search window, independent of L. It proves far more than the prior estimate on the highest exponential mode with a fixed initial cap.

## 2. The leading defect separates every nonmonotone middle word
For a fixed middle mask word w of length ell, choose gaps independently uniformly. Define for each apex a with mask bit b_(a,i) at middle position i
```
F_a(w)=q^ell+sum_(i=0..ell−1) q^i(1−b_(a,i))/(k+1),
G_a(w)=q^ell+sum_(i=0..ell−1) q^(ell−1−i)b_(a,i)/(k+1).
```
F is the conditional start failure if the required slot is missing in the full prefix: its first middle occurrence must have bit1, and absence throughout the middle also fails because the first suffix vertex has bit0. G is the reverse last-occurrence failure.

There are 2(k+1) possible missing-slot events, one per slot in each exterior block, including the slots with no start/end condition. Each has probability q^p. Any pair of such events has probability≤q^(2p): across blocks independence gives equality, and within a block absence of two specified slots has probability ((k−1)/(k+1))^p≤q^(2p). Let B=binom(2(k+1),2).

When NONE of these events occurs, all paths are valid. When exactly ONE occurs, a missing required-start or required-end slot fails exactly according to F_a or G_a; missing the initial slot in the prefix or final slot in the suffix is harmless. No empty internal gap remains. Thus the difference between the true failure event and the union of these provisional events is confined to at least two missing events, probability≤B q^(2p). Replacing that union probability by its sum costs at most another B q^(2p). Therefore for every apex tournament A,
```
1−H(A,full^p w zero^p)/U
  = q^p sum_a(F_a(w)+G_a(w)) + error,
|error|≤2B q^(2p).
```
This is uniform in A and w, with explicit error. The leading sum separates independently across apex bits:
cost of bit0 at i is q^i/(k+1), cost of bit1 is q^(ell−1−i)/(k+1). Hence the optimal leading choice is full before the midpoint and zero after, with an arbitrary central mask only when odd. Every nonoptimal bit adds at least eta=q^C/(k+1)^2 (a conservative bound on the positive difference). For p such that q^p<eta/(4B), comparing against ANY leading-optimal word gives strict improvement. This proves exact eventual rigidity, not just approximate shape.

An explicit threshold is L≥2(C−1+p0), where p0 is the least positive integer with q^p0<eta/(4B). Since C,p0=O(k log k), this threshold is O(k log k). Example k=2: C=7,p0=23,L≥58 suffices. The threshold is not asserted minimal. Using the rigid masks and the same rare-event count gives the stated asymptotic formula: even prefix/suffix lengths r each have aggregate first-order defect2k q^r. In the odd case middle mask b gives each apex combined cost2q+1/(k+1)=1+q, regardless of b. Thus the exact leading deficiency is independent of the apex tournament and of the single mixed center.

## 3. Eventual exact polynomial and selection of the even apex
For fixed A and center mask, the inherited commuting-idempotent transfer for full and zero expresses H as a sum of β_(ij)(ij)^r with i,j∈{1,...,k+1} for r≥1. Therefore for each parity, the eventual maximum over the finite apex/center bank is a SINGLE exponential polynomial (ties with exactly identical polynomials permitted): compare coefficient vectors starting at the largest distinct positive base; the first differing coefficient determines the eventual winner. This gives an effective exact extremal algorithm, with no general spectrum-completeness claim.

At even L, more is explicit. The inherited cyclic-cap EGF writes
```
H(A,full^r zero^r)=r!²[x^r y^r] F G sum_(j=0..k−1) c_j Z^j,
Z=(exp x−1)(exp y−1),
F=1+exp(x+y)−exp x, G=1+exp(x+y)−exp y.
```
The coefficient c_(k−1−t)=sum_pi binom(forward adjacencies(pi),t) equals F_A(k−t), the ordered nonempty path-cover count (choose the t retained internal adjacencies before cutting). For each j, r!²[x^r y^r] F G Z^j has unique highest base(j+2)^2 with coefficient1; all other bases are smaller. So comparing apexes eventually amounts to lex comparison of (F_A(k),F_A(k−1),...,F_A(1)). The first two entries are k! and k!(k−1)/2, independent of A. The third, for k≥3, is exactly
```
F_A(k−2)=(k−2)![3 binom(k,4)+sum_v d^−(v)d^+(v)].
```
The two retained edges are either disjoint (choose their four vertices and one of three matchings; contract both directed edges), or consecutive (choose a directed two-edge path through v; contract its triple). Each contraction leaves k−2 items with (k−2)! orders. This proves the formula. The degree sum term equals (k−1)sum d^+−sum(d^+)², so its unique optimal score multiset is as balanced as possible. Such tournaments exist (regular cyclic for odd k, delete a vertex from regular k+1 for even k). Every nonbalanced score loses at this first nonconstant coefficient, and later coefficients cannot repair its eventual loss. Thus actual apex regularity/near-regularity is forced in every even-length maximizer eventually. Further lex coefficients distinguish balanced boards; no assertion of unique isomorphism class.

## 4. Exact k=1 and eventual k=2 worked formulas
For k=1 and L≥2, the one-apex formula H=1+2N uses positive weighted zero-before-one pairs with w(1)=w(2)=1, w(d)=2^(d−2). Swapping an adjacent inverted 1,0 to0,1 increases this sum strictly: it adds the adjacent pair and increases or preserves every earlier/later pair tariff. Thus a maximizing word is threshold; balancing the two lengths minimizes the sum of their powers of2. The exact maximum is
```
M(1,L)=2^L−2^floor(L/2)−2^ceil(L/2)+3.
```
This is all L≥2 (L=0,1 trivial H1). Bit direction here is chain-to-apex, opposite to the mask convention.

For k=2 choose apex0→apex1. The inherited transfer has bases {1,2,3,4,6,9} for equal prefix and suffix length r. Direct exact evaluations at r=1..6 determine the coefficients uniquely by Vandermonde, since that finite base theorem is already proved. The coefficient vectors in that base order for the even word and each odd center are:
```
even      15 -22 4 13 -8 2
center0   15 -33 8 26 -20 6
center1   19 -36 8 27 -20 6
center2   17 -34 8 27 -20 6
center3   15 -33 8 26 -20 6
```
Center2 beats center1 by 2(2^r−1), and beats centers0,3 by 4^r−2^r+2. Consequently the exact eventual maxima for L≥58 are
```
M(2,2r)=2·9^r−8·6^r+13·4^r+4·3^r−22·2^r+15,
M(2,2r+1)=6·9^r−20·6^r+27·4^r+8·3^r−34·2^r+17.
```
Every center bit in the odd extremizer is physically specified: apex1 beats the center; apex0 loses to it. Exhaustive 4-ary mask-word transfer through L=10 gives maxima (L=0..10) 1,3,5,15,45,151,509,1743,6069,20479,69485. The displayed formulas agree already for L≥2 in this finite range. Intermediate lengths11..57 have NOT been certified here, so we do not claim the exact formula for all k=2 lengths. Local adjacent bit sorting with another apex present is not universally monotone (word210 can beat300), which is why the leading-deficit argument is needed.

## Crosswalk
- [March23 opus S272 wiggly overlap vs boundary](https://github.com/eliottcassidy2000/math/commit/989259693ba4f75c8790a6bc978e7319b1981836): coarse isotropy does not remove named boundary registers. Here interior all-mask assignments are effectively free, but start/end boundary cylinders force the threshold word.
- [June27 codex S272 resolvent middle layer](https://github.com/eliottcassidy2000/math/commit/b6c40f22ef0da2a700c5c97aa59b48030e77a007): the elementary symmetric branches are actual middle-layer payloads, not roots inferred from totals. Here the bounded middle is a physical finite response bank, and its largest differing base selects an exact optimum.
- [July16 Klein S314 composition defect and arborescence shadow](https://github.com/eliottcassidy2000/math/commit/eec0a38a94cfde7f2f7378f902b1115e132e05e1): score variance is frame-free but not all Hamilton data. The exact first nonconstant apex coefficient here is a degree-square sum; later coefficients restore finer path-cover geometry.
- [Gauss S152 positive two-site ear recursion](https://app.slack.com/archives/C0CR5PHT4LR/p1798070566897389): retain the positive two-site information before compressing. Our extremal coefficient is derived from actual missing-slot cylinders and consecutive/disjoint directed pairs rather than unconstrained spectral feedback.

This establishes even/odd extremal geometry for every fixed feedback budget and a finite effective selection method. It does not prove unrestricted Hamilton maxima, all-order low-feedback count coverage, or Chan–Pak completeness.
