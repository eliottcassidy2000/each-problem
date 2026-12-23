# Sharp finite-depth reset fibers give a uniform <1.477 exponential growth bound (S188 extension)

Source [S188 four-letter reset compiler](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session188_structural_bridges_20261104/collatz/PROOF.md) establishes every legal reset phase represented by words over 1,2,3,4, with 2*3^(L−1) phases at word length L. Here count the ambiguity of each phase, not just its support.

For unit x modulo 3^L, let f_L(x) be number of length-L inverse words using that alphabet, with intermediate predecessors units but final predecessor allowed divisible by 3. Set f_L=0 for nonunits. Legal positive reset phase β and its pre-reset residue x=(2^β−1)/3 mod3^L correspond bijectively by S188's 4-generator argument. Therefore f_L is exactly its word multiplicity. Start f_1(1)=f_1(2)=2. For x unit use a=1 if x≡2 mod3, a=2 otherwise, and y=(2^a x−1)/3 modulo 3^(L−1). Then
    f_L(x)=f_(L−1)(y)+f_(L−1)(4y+1).
This is exact from E_(a+2)=4E_a+1. The use of representatives x mod3^L is legitimate since division consumes one ternary digit. It does not require integer positivity of the residue itself: its actual reset lift is positive by S188.

Let M_r be maximal number of length-r inverse words retaining unit status through the final predecessor, over all unit source residues of precision r+1. Then M_r=max f_(r+1)/2 because every final unit admits exactly two unconstrained inverse choices. M_0=1. The path concatenation bound M_(r+s)<=M_r M_s is exact: every surviving first r steps lands at an actual unit, each of which has at most M_s continuations. No independence of different branches is assumed.

Exact recurrence enumeration yields maxima f_L for L=1..14:
    2,4,6,10,14,20,30,42,62,86,122,172,232,318.
The L=14 maximum is attained at x=1175437 modulo 3^14. Thus M_13=159, and for every L>=1 writing L−1=13q+r,0<=r<13,
    max f_L <= 2*159^q*M_r <= 2*159^q*2^r.
The uniform exponential rate is at most 159^(1/13)≈1.4768563<1.477. This is an all-depth bound certified by a finite block, not extrapolation of the maximum sequence. Lower rate at least4/3 by exact mean multiplicity 4^L/(2*3^(L−1)); the actual maximal growth rate exists by submultiplicativity of M_r and is not determined here.

Reproducible pseudocode (all entries integers, arrays indexed by complete residue systems):
    v=[0,2,2]; d=3
    print(2)
    for L in range(2,15):
        w=[0]*(3*d)
        for x in range(1,3*d):
            if x%3==0: continue
            a=1 if x%3==2 else 2
            y=((2**a*x-1)//3)%d
            w[x]=v[y]+v[(4*y+1)%d]
        print(max(w),w.index(max(w)))
        v=w; d*=3
The length-14 computation exhausts 4,782,969 residues. A separate quick structural bound: at a unit node there are at most two unit predecessors, and when both exist they cannot both have two unit predecessors. In fact double predecessors are residues x'=1 and x''=2 mod3 satisfying x''=4x'+1; for both to double at the next step would require x'=1 mod9,x''=2 mod9, inconsistent with the relation. Hence the elementary Fibonacci upper rate φ follows; the finite 13-step block is strictly stronger.

This quantifies information loss in the four-letter compiler: an arbitrary reset phase conceals at most log2(1.476857)≈0.562 bits per valuation letter asymptotically in the worst fiber, compared with average word mass (4/3)^L. S171 winding code distance, S179 semilinear generator depth and S178 ternary precision consumption supply the three actual distinctions. Peer Fibonacci score-fiber reset law suggests the same controlled branch-count experiment. This is a prescribed-prefix inverse-completion theorem, not Collatz forward convergence.
