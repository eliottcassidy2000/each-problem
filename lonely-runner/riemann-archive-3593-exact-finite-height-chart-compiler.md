# Exact finite-height chart compiler and the missing torsion registers

Rotation 3593 / [klein July 10 S243](https://github.com/eliottcassidy2000/math/commit/ee642d8839c67b9cc827932a6ed1869f925f2049), stable source ID klein:2026-07-10:S243. The historical session proves six arithmetic cores in Lean (including the strictly-safe interval factory and missed residue class); its reported Lean build is historical, not a new build here. The source's named next obligation is finite-V composition. We supply an all-rational exact chart compiler, without presuming any unproved global LRC hypothesis. We also close the measurement question from [S239](https://github.com/eliottcassidy2000/each-problem/commit/4018890783c5af16bdaae5077e37240222ce01f5).

## Sharp uniform fattening

For a reduced test point a/q with 8≤q≤13 and positive speed p≤13, p≠q, write r=pa mod q. Its exact open symmetric safe radius (around the given floor) is

    rho_p = min(14r-q, 13q-14r)/(14pq).

The largest closed interval of radius 1/W valid for ALL such speeds and points requires W>2184, hence the least integer W is 2185 (rather than 4732). Proof: q≤12 gives rho≥2/(14·12·13)=1/1092. At q=13, nonzero residue implies p≤12, so rho≥1/(14·13·12)=1/2184. Equality occurs at a=1,p=12,q=13. The original certificate D=Wq, x=Wa−q, y=Wa+q works with W=2185; any smaller integer fails for this example including W=2184 due to strictness. Its all-modulus closed-interval transfer guarantees every ruler Q≥1093 for the core, compared with Q≥2367 for the source uniform certificate. This is only a core certificate, not a thirteen-speed theorem.

## The exact finite-V chart composition

Let alpha=a/q, S_V=P union {V-e:e∈E}; normalize min E=0, D=max E, V>D. Fix a core floor j_p and a cluster floor j_e in a lifted phase plane with t=alpha+h and beta independent. The chart imposes strict inequalities

    1/14 < p(alpha+h)-j_p < 13/14
    1/14 < beta-e(alpha+h)-j_e < 13/14.

The core inequalities give an open interval in h (intersect a finite rational window if P is empty). Set A_e=j_e+1/14+e alpha and B_e=j_e+13/14+e alpha. Thus beta must lie strictly between L(h)=max_e(A_e+eh) and R(h)=min_e(B_e+eh). The positive-width h-domain is exactly the core interval intersected with every linear inequality (e-f)h < B_f−A_e. Compute its rational endpoints l,r; l≥r means this chart is empty. No enumeration of V-dependent breakpoints is needed.

For l<r define

    F_lower = V(alpha+l)-R(l)
    F_upper = V(alpha+r)-L(r).

**The entire chart intersects the real trajectory iff there is an integer n strictly between F_lower and F_upper.** The trajectory condition is beta=Vt−n. Proof: the feasible open polygon is convex, and the linear functional V(alpha+h)−beta has interval image. For every h its values are between V(alpha+h)−R(h) and V(alpha+h)−L(h). Both envelopes are strictly increasing since the slopes of R,L lie in [0,D] and V>D. Their limiting extrema therefore occur at l,r as displayed; endpoints are not attained. The full image is the entire open interval by convexity. This gives the exact integer range floor(F_lower)+1,...,ceil(F_upper)−1, not a nearest-integer heuristic.

For any such n, add the simple rational constraints

    (n+A_e−V alpha)/(V−e) < h < (n+B_e−V alpha)/(V−e)

to (l,r). The resulting interval is nonempty; take its midpoint and set t=alpha+h. For each p the chosen floor stays j_p; for fast speed V−e it is j_e+n. This is an explicit arithmetic witness and its entire interval is strict. To emit the S242 SafeIvStrict interface, take a closed rational subinterval e.g. the middle half and a common denominator. No new Lean compilation is claimed.

The width of the projected integer interval is exactly V(r−l)+R(l)−L(r). In particular V > [1+L(r)−R(l)]/(r−l) suffices (together with V>D), and this length>1 criterion is sharp for arbitrary translates of the projected interval; the actual integer V and a/q may already succeed at smaller height by the exact integer test. The formula preserves the widths and both endpoint owners, as opposed to charging every speed the maximum slope. The source pigeonhole picks a missed residue to start a nonempty chart, but the chart itself can instead use any gap from a torsion receiver. This closes finite-height composition for any given feasible chart, not coupled multi-scale positivity.

Exact-rational audit: 3,882 nonempty random charts from 4,000 trials, 3,754 integer-hit charts and 128 misses. Independent interval intersection for every prospective integer n matched the projected range and every constructed physical witness was strict. Exhaustively checking all allowed q,p,a gives the stated sharp radius.

## Torsion gap-profile sequel: fixed cost 0,1,4,7 but adaptive cost 0,1,1,1

For prime q let S be a nonempty proper occupied residue set, s=|S|. At step d (unit multiplier d^-1), denote its cyclic gaps in integer units by g_i, and N_r(d)=sum_i (g_i−r)_+. For width (r+u)/q, 0≤u≤1, q times the exact uncovered mass equals (1−u)N_r+u N_(r+1). Here N_1=q−s and N_2=q−2s+A_d where A_d is the S239 autocorrelation. The second difference N_(r−1)−2N_r+N_(r+1) is the number of gaps of size r. Thus the whole marked gap-length multiset (not locations) is equivalent to all N_r(d).

A single width-cell query is dominated by the pair (N_r,N_(r+1)); equivalently width (r+1/(q+1))/q packs q N_r+N_(r+1) after rescaling, since 0≤N_(r+1)<q. Therefore arbitrary real widths do not evade a finite lower-bound audit: any query can be replaced by one such packing query, and any cell with singleton endpoint N_r gives no extra information beyond its adjacent packed cell. For q=11,13,17,19, enumeration gives:

| q | distinct ambiguous autocorrelation bins | max distinct gap profiles per bin | different-profile pairs | undominated fixed queries | minimum extra fixed | minimum extra adaptive |
|---:|---:|---:|---:|---:|---:|---:|
|11|0|1|0|0|0|0|
|13|5|2|5|1|1|1|
|17|184|2|184|16|4|1|
|19|645|2|645|27|7|1|

The fixed bank attains the minima at width 7/(2q), at d sets {1}, {1,3,4,5}, {1,2,3,4,5,6,9} respectively. The half-cell packs both integers only for these actual ambiguous pairs, not universally; replay verifies all pairs are separated by these half-width banks (see below). The adaptive finding is stronger: once the full autocorrelation is known, there are at most two different complete gap profiles within each bin; one extra separating query chosen according to that bin is both necessary and sufficient in worst case. No need to guess the actual set or get every gap position. The fixed lower bound uses all-width packed queries and exact hitting set, not a restricted width assumption.

At q13, by step scaling it suffices to consider step1. Every width strictly between 3/13 and 4/13 works (all conflicting pairs are separated between these breakpoints). To see why neither side works for every pair: size-four sets {6,8,11,12} and {3,9,11,12} agree through N_3 at step1 (N_1,N_2,N_3=9,6,4), but N_4 is 3 versus 2. (This replaces a proposed size-nine example which did not in fact separate at N_4.) Size-six sets {0,1,3,5,7,8} and {0,1,2,4,7,9} have identical autocorrelation and largest gaps 3 and 4, so every width≥4/13 returns zero in both. This is additional information, not an improved lower bound at the original LRC width.

### Reproducible finite audit (Python, equivalent to independent JS census)

    from itertools import combinations
    from collections import defaultdict
    def audit(q):
        M=(1<<q)-1; m=(q-1)//2
        groups=defaultdict(set)
        for S in range(1,M):
            # translation canonical; reflection is automatically collapsed by profiles
            if any((((S<<j)|(S>>(q-j)))&M)<S for j in range(1,q)):continue
            P=[]
            for d in range(1,m+1):
                z=[j for j in range(q) if S>>(j*d%q)&1]
                gaps=[v-u for u,v in zip(z,z[1:]+[z[0]+q])]
                P.append(tuple(sum(max(0,g-r) for g in gaps) for r in range(q)))
            groups[(S.bit_count(),tuple(v[2] for v in P))].add(tuple(P))
        G=[list(g) for g in groups.values() if len(g)>1]
        pairs=[(x,y) for g in G for x,y in combinations(g,2)]
        Q=[(d,r) for d in range(m) for r in range(2,q-1)]
        def read(x,z):
            d,r=z;return q*x[d][r]+x[d][r+1]
        masks=[sum(1<<i for i,(x,y) in enumerate(pairs) if read(x,z)!=read(y,z)) for z in Q]
        und=sorted(set(v for v in masks if v and not any(w!=v and (v&w)==v for w in masks)))
        full=(1<<len(pairs))-1
        def union(bank):
            a=0
            for v in bank:a|=v
            return a
        k=next(k for k in range(len(und)+1) if any(union(b)==full for b in combinations(und,k)))
        bank={11:[],13:[1],17:[1,3,4,5],19:[1,2,3,4,5,6,9]}[q]
        assert all(any(x[d-1][3]+x[d-1][4]!=y[d-1][3]+y[d-1][4] for d in bank) for x,y in pairs)
        # half-cell width step1, q13: linear function cannot have interior zero if endpoints same-sign, one nonzero.
        if q==13:
            assert all((x[0][3]-y[0][3])*(x[0][4]-y[0][4])>=0 and (x[0][3]!=y[0][3] or x[0][4]!=y[0][4]) for x,y in pairs)
        return len(G),max(map(len,G),default=1),len(pairs),len(und),k

At q19 all 296,010 six-subsets of the undominated bank fail. At q17 all 560 three-subsets fail. Separate full-mask sorted-gap verification of the optimal banks was performed in the initial background calculation; the independent rotation-quotient audit here reproduces the ambiguous-bin counts, exact minimum costs and adaptive maximum bin size. An additional independent half-cell replay on 630, 7,710 and 27,594 translation representatives at q13,17,19 found no collisions. Credit that initial calculation for the fixed-budget theorem.

## Three retrieval-layer questions and peer comparison

- [Opposing binary registers](https://github.com/eliottcassidy2000/abstract-structures/commit/9ed2bcd793cd16d49d47b468cd0c799997e88e0e): can a pair of extremal phase registers (left and right polygon support) produce a similar cancellation of source-count distortion? Here their support difference is literally the projected interval width; no tournament Hamilton-path identity assumed.
- [One-apex Hamilton weighted inversion translation](https://github.com/eliottcassidy2000/translations/commit/d9c625f1ed16dfb172c344759019c73ba0817fd1): does its two-size overlap admit an exact integer-hit chart rather than asymptotic count? Different object, but marked endpoints matter for both.
- [Numerology 323](https://github.com/eliottcassidy2000/numerology/commit/15ca1c7f9aac712d8faf49ff8e4637b0338b31ef): support contains H=323 for a fixed three-cycle two-source family, while 12/323 is a named projective repair fraction. Can the same separation of support from physical realization explain why a gap profile is insufficient for positions? No equality of the two numerical mechanisms is asserted.
- [Hadamard's unnamed deletion deck](https://github.com/eliottcassidy2000/each-problem/commit/5ff45debe216e6f2aad35822dac247592bdf97da) exhibits a different sharp named/unnamed observation gap: any two named deletions suffice, while the multiset deck has distance ceil(r/2)−1. Here autocorrelation is the compressed known register and adaptive querying reduces seven extra fixed measurements to one. The [peer S196 prime-cube rigidity](https://github.com/eliottcassidy2000/each-problem/commit/a7a7b78f42b061013aea736f62b2a05d513f4906) suggests asking whether transparent orbit structure explains why all small-prime ambiguous torsion bins have exactly two profiles; this is an open structural question, not an implication.
