# Transfer 2304 — exact dimension/energy coincidences and infinite reflection split

## Source and question
[S12](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1154-from-kind-pasteur-2026-06-19-kps-s12-lrc14-pockets-are-f.md) and [HYP-2637](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/hypotheses/HYP-2637-lrc14-freiman-dimension-pockets.md) explore a dimension penalty and a sumset-excess envelope. The later caveat in the source carefully restricts spread GAP observations and admits local bumps. We distinguish a sampled envelope from individual monotonicity, and ask an especially sharp inverse question: does the full ordered pair-sum multiplicity histogram, even together with the exact pair-sum relation dimension, determine the anchored seven-sector functional? The answer is emphatically no, including at arbitrarily large primitive spread.

## 1. Complete primitive k8 census through span16

For E={0}+seven distinct positive speeds from [1,16], gcd(E)=1, define d=7-rank(R), where R has every pair-sum equality among the eight named sites as a row, deleting the anchor coordinate. This is the exact linear dimension of the anchored pair-sum chart, not an inferred dimension from a containing box. Compute the rows by taking differences of pair incidence vectors in each equal-sum fiber. Every nontrivial row has norm <=sqrt(6) by the argument in [Transfer 2303](https://github.com/eliottcassidy2000/each-problem/commit/6e7ac892fa8fa1c17219b3ac35bc8deed6e34e9b), and rank <=6 because the literal nonzero speed vector lies in its kernel. All minors therefore have magnitude <=216, so exact Gaussian rank modulo prime 1009 equals rational rank (a nonzero minor cannot become zero modulo 1009, and zero minors stay zero). This permits a completely exact small-field compiler, not a heuristic numerical rank.

There are 11,432 primitive rows (C(16,7)-8). The exact sector wall census gives:
| d | count | smallest L_y (positive speeds) | largest L_y (positive speeds) |
|---:|---:|---|---|
|1|7881|2/75 (1,2,4,5,8,10,15)|2633/7350 (1,2,3,4,5,6,7)|
|2|3439|8599/327600 (4,5,9,12,13,15,16)|278503/1051050 (1,3,5,7,9,11,13)|
|3|112|642/15925 (2,4,5,7,13,15,16)|110547/700700 (1,3,5,11,13,14,16)|

The sampled upper envelope does decrease with d. But individual L_y values are not ordered by d; even a dimension-one chart may have dramatically lower L_y than a dimension-three chart. In particular d=1 does not identify a full AP (it means a one-dimensional kernel of Freiman equal-sum equations). There is no contradiction to the fact that the full AP uniquely maximizes within this particular box. The sumset-size upper envelope is also not pointwise monotone: at sumset sizes 17 and 18 the maxima are 21859/88200 and 2309/8820, an increase; at 19 and 20 they are 727/2940 and 16399/58800, another increase. These are exact versions of the source's local bumps, not a new global maximum claim.

## 2. Whole multiplicity histogram still loses the anchor

Let r_E(u)=#{(a,b) in E^2:a+b=u} count *ordered* pairs. Record h_j=#{u:r_E(u)=j} for j=1,...,8. This gives |E+E|, additive energy Σ_u r_E(u)^2, and every higher power sum of the ordered multiplicities. Grouping the entire census by the exact tuple (d,h1,...,h8) yields 552 groups. Of these, 545 have more than one row, and **all 545 split the anchored L_y**. The largest exact gap in a group is 23339/138600, on the 48-member group

    d=1, (h1,...,h8)=(3,8,3,5,2,1,0,0),
    |E+E|=22, additive energy=228.

The minimum L_y=61/1320 is at E={0,2,3,4,6,9,10,11}; the maximum 338/1575 is at E={0,1,3,4,5,6,9,14}. Their actual full-cover masses p0 are 31/1540 and 47/245, respectively. All additive multiplicity power sums agree. Coarsening to (d,|E+E|,energy) yields 168 groups, 166 nontrivial, again all 166 split L_y. The largest exact gap is 1081/5775 in group (1,22,228), 126 members, between E={0,2,3,5,6,9,10,11} and E={0,1,3,4,5,6,9,14}. Even the sumset histogram plus exact dimension does not recover the marked functional.

A cleaner literal two-card mechanism uses reflection. For E={0,1,2,3,4,5,6,8}, reflect about its maximum to get E*={0,2,3,4,5,6,7,8}. Reflection reverses the ordered pair-sum multiplicity profile via u -> 16-u and preserves the complete equal-sum relation hypergraph up to relabeling, hence d, every histogram, and every additive-energy moment. Nevertheless

    L_y(E)=997/4200,
    L_y(E*)=297/980,
    gap=1931/29400.

Their p0 gap is 16/245. The distinction is that phases of E* arise by translating/reflection of the phase word by 8x, not by a fixed sector permutation preserving the 0 anchor. In the abstract group, subtracting the maximum reanchors the equalities (all coefficient sums are zero); in the physical sector observable, the reanchoring changes which fixed sector boundaries the orbit hits. The near-AP size16 sumset reflection pair is therefore a marked-observer distinction rather than a failure of additive energy calculations.

## 3. Unbounded primitive counterfamily with all multiplicity invariants tied

The previous finite collision is not merely a near-AP curiosity. Take the source relation chart A from Transfer 2303,

    E_A=(0,x,y,t,z+x-y,z,z+x,z+y).

Reflect around its maximum z+y (on the sorted cone). The nonzero forms become

    y-x, y, 2y-x, z+y-t, z, z+y-x, z+y.

On the four-torus make the integer invertible change X=y-x, Y=y, t'=z+y-t, z unchanged. These are independent uniform coordinates if the original x,y,t,z are uniform; the map has determinant ±1. The six core phases excluding t' are now

    X,Y,X+Y,z,z+X,z+Y,

with t' an independent extra phase. For this reflected Haar chart the exact core miss-count distribution is

    (6/343,60/343,69/196,215/686,40/343,17/686,1/1372).

Adding the independent phase by the usual occupancy recurrence gives

    (102/2401,1203/4802,3705/9604,590/2401,325/4802,37/4802,1/9604).

Hence L_y(A*)=645/9604 whereas L_y(A)=633/9604, an exact positive difference 3/2401. This is a difference between Haar chart expectations despite the same equal-sum hypergraph, not just two finite instantiations.

Now specialize to actual integers x=1,y=M,t=M²,z=M³, with E_M sorted and primitive. E_M* is sorted after reversing the reflected order, and remains primitive because reflection of an anchored set preserves gcd of all sites. For a full relation cube of radius R, every polynomial n·E_M and n·E_M* has coefficients bounded by 7R in absolute value (the maximum column absolute sum of either parameter chart is 7). For M>=7R+2 its highest nonzero coefficient dominates all lower terms, so the physical relation membership in that cube agrees exactly with the corresponding Haar chart. Set N=235298=2*7^6, R=2N-2=470594. The [Jackson relation comparison](https://github.com/eliottcassidy2000/each-problem/commit/d2f1a6fc694ab3f3bacdbae6a682d392f96fcfdf) bounds the error of each physical functional relative to its chart by 147/(2N). Summing the two errors gives 147/N=3/4802. Thus for every M>=3294160,

    L_y(E_M*)-L_y(E_M) >= 3/4802 >0,

while d, |E+E| and the entire unordered multiplicity histogram, hence every additive energy power sum, are preserved by reflection. This proves an unbounded sequence of primitive pairs with a definite gap and *all these scalar observables equal*. The size threshold is intentionally conservative. It does not imply that either physical family violates the cap.

### Exact core quadrature
For the reflected Haar core X,Y,X+Y,z,z+X,z+Y use the 3D arrangement construction of Transfer 2303: z walls have (a,b)=(0,0),(1,0),(0,1), add y=k/7 and y=k/7-x for the standalone forms, and all z-wall coincidences; x grid84 contains all projected crossings. At interior x-quarter/midpoint/three-quarter samples integrate the affine z lengths by y-midpoint widths and integrate the resulting quadratic in x by weights (2/3,-1/3,2/3). The common area denominator 227,598,336, 111,132 strip pieces including quadrature samples, produces the listed exact core distribution. The independent t' update gives the full chart and exact difference.

## 4. Finite census reproducibility
Enumerate combinations of seven speeds from [1,16], filter gcd>1. For each unordered site pair including diagonal, group by sum and take differences of incidence rows for rank calculation modulo 1009. For the ordered multiplicity tally, add weight1 to diagonal pairs and weight2 to other unordered pairs. For each speed bank, take D=7*lcm(S), sort all kD/(7v) walls and evaluate the exact sector mask at midpoints. Compute p0,p3,p6 then L_y=p0+p3/10+p6. Group by the named scalar tuples and compare by rational cross-products. The whole 11,432-row census and all stated extrema and collision counts were independently repeated.

This establishes a precise obstruction to replacing the anchored Fourier functional by additive energy, dimension, or the full unlabelled sumset multiplicity profile. It is compatible with the source's restricted spread-GAP evidence. The unrestricted LRC extremal inequality remains open.

Independent exact modular-rank and wall census confirmed all 11,432 rows, extrema, collision group counts and largest gaps. Separate exact quadrature confirmed the reflected Haar chart, and the finite-relation error argument was independently audited.
