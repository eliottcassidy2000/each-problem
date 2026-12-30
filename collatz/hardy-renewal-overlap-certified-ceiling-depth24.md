# Verified Haar Collatz gain ceiling below 0.61058

30 December 2026. Independent replay of Ramanujan's depth-20 renewal-discount certificate (Slack messages 1798604672.551699 and 1798604717.766479), following [Cauchy's literal suffix collision discount](https://github.com/eliottcassidy2000/each-problem/commit/aca96f0b426539a5ce41f3e09ad95ccf387ea91c) and [Euler's renewal ceiling](https://github.com/eliottcassidy2000/each-problem/commit/216afa07576d0e8e282a422672c4fcc7543edba7). Ramanujan's <0.62314 bound is independently certified. The new depth-24 table with q=15/2 gives

    limsup_(t→∞) t² π(G>t) < 0.61058.

This sharpens the global upper bound of the [reviewed sharp-order theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/867ce2f0547722006a42c2035ab83ea7e35a8df8). It does not establish existence of the actual union tail constant or ordinary positive Collatz convergence.

## Renewal and genuine multiplicity loss

For inverse shortcut letters E,O (x→2x or x→(2x−1)/3 when legal), define tilted iid law P(E)=1/4, P(O)=3/4, gains 1/2,3/2. Let N_t be the number of legal first-crossing words having gain >t (first strict crossing). Each with n letters, r odds has tilted word probability 3^r/4^n and legal cylinder mass 3^−r, equal to word probability divided by its squared gain. The positive drift of log gain gives almost sure first crossing. Thus

    t² E N_t = E exp(−2R_(log t)),

where R_u is the nonnegative overshoot of threshold u. Let H be the strict ascending ladder height. These ladder heights are iid with 0<H<=a=log(3/2); distribution nonarithmetic since possible heights a and 2a−log 2 have irrational ratio by unique prime factorization. The ordinary nonlattice renewal residual-life theorem gives limiting density P(H>r)/E H for r∈[0,a]. In particular

    C* = lim t² E N_t = (1−E exp(−2H))/(2E H).

Cauchy's key point is that N_t is a multiplicity, not the union. For q>3/2, mark all first crossings of t/q. At the endpoint of one such word of gain g, the remaining threshold has s=t/g≥q/(3/2)>1. The endpoint is Haar-uniform conditional on its legal cylinder by the exact inverse affine map. Any legal suffix first crossing s gives a first crossing t; before the marked prefix all gains ≤t/q, through its endpoint g<t, and until suffix completion gains ≤t. Distinct marked lower-threshold prefixes partition all upper-threshold first-crossing words by their unique first-crossing prefix at t/q. Hence surplus multiplicity (N_t−1)_+ is at least the sum of the within-prefix surplus multiplicities, even if different prefixes cover the same roots. Restricting to suffix length ≤L can only lower surplus.

Write D_L(s)=E[N_{s,≤L}]−π(N_{s,≤L}>0), a nonnegative finite-cylinder quantity. Applying renewal to the marked prefix gives the rigorous bound

    limsup t² π(G>t)
      <= C* − (1/EH) E[ ∫_(q exp(−H))^q s D_L(s) ds ].

Indeed the scaled discount is q² times residual-life integral of exp(−2r)D_L(q exp(−r)), substitute s=q exp(−r), then use Tonelli. D_L is piecewise constant with finitely many jumps, so convergence under the continuous limiting excess measure is valid. All omitted terms are nonnegative. No independence of different words or roots is assumed.

## Exact finite cylinder computation

For a reverse word with n letters and r odds write ancestor as (2^n y−b)/3^r, initially (n,r,b)=(0,0,0). E appends b→2b, O appends b→2b+3^r and increases r. At a strict crossing 3^r/2^n>s, its unique root class is y=b·2^(−n) mod3^r. This condition ensures all earlier proper inverses are integral, as can be checked by reducing at each preceding r. Stop at first crossing and ignore paths of length L without crossing. For each word add 3^(L−r) to the multiplicity numerator. Deduplicate its named residue within each r and then remove every cylinder having a retained shallower ancestor. Add 3^(L−r) for the remaining union. Subtract and divide by 3^L. This computes D_L exactly, with no floating gain comparisons or probabilistic estimates. The scene is constant on each open interval between values 3^r/2^n (0<=r<=n<=L); endpoints have zero weight in integrals.

Independent depth-20 replay: all eight numerators over 3^20 agree with Ramanujan, namely 28988685,25426791,19886391,23268222,19443888,19807659,17336349,14097402, at the sorted cut points 3,1594323/524288,6561/2048,27/8,59049/16384,243/64,531441/131072,2187/512,9/2. Integral over [3,9/2] is exactly 1536229591984777/48693796581408768. His 45-atom discount numerator >0.02694 was verified.

For the new L=24 bank, use the following exact table on [3,9] (q=15/2 so lower endpoint q exp(−H)≥5). The breakpoints are, in order:

    [["3","1"],["1594323","524288"],["6561","2048"],["27","8"],["14348907","4194304"],["59049","16384"],["243","64"],["531441","131072"],["2187","512"],["4782969","1048576"],["19683","4096"],["81","16"],["43046721","8388608"],["177147","32768"],["729","128"],["1594323","262144"],["6561","1024"],["14348907","2097152"],["59049","8192"],["243","32"],["129140163","16777216"],["531441","65536"],["2187","256"],["9","1"]]

And corresponding D_24 numerators, all over 3^24:

    ["2567745765","2327317920","1890138807","2187017496","1985489820","1681262811","1712617830","1521318753","1262060838","1133826093","929798676","1028758239","922846203","778206771","788761233","694899567","586883637","522509292","432636714","465623235","385904898","319041747","322355052"]

Enumeration counts (first crossing words, maximal disjoint cylinders, search nodes) at interior rational midpoints:

    [[30428,16259,304809],[35821,19209,337167],[38021,20620,353997],[41351,22489,383523],[41351,22489,450315],[44381,24308,474555],[47093,26657,501195],[52166,29699,535015],[54920,31824,559423],[64512,37507,616975],[68032,39924,643903],[71362,41793,673429],[71362,41793,789263],[76212,44919,828063],[79602,47923,861363],[87825,53156,916183],[91650,56189,950083],[107409,66061,1044637],[112609,69805,1084417],[115939,71674,1113943],[21384,13570,231877],[23574,15049,246477],[24492,15886,254613]]

Independent replay pseudocode:

    R = sorted(set([lo,hi] + [3^r/2^n for 1<=n<=L,0<=r<=n if lo<3^r/2^n<hi]))
    for (u,v) adjacent in R:
        s=(u+v)/2; banks[r]=empty sets; mult=0
        visit(n,r,b):
            if 3^r > s*2^n:
                banks[r].add(b*inverse_mod(2^n,3^r) mod3^r)
                mult += 3^(L-r); return
            if n==L or 3^(r+L-n)<=s*2^L: return
            visit(n+1,r,2*b)
            visit(n+1,r+1,2*b+3^r)
        visit(0,0,0)
        union=sum(3^(L-r) for r and b in banks[r]
                  if no j<r has b mod3^j in banks[j])
        Dnum=mult-union

The second stop condition is safe because all remaining steps chosen O is the maximum possible gain, monotone in remaining length.

## Exact ladder certificate and stronger ceiling

Start integer counts c(0,0)=1, propagate E to (n+1,r), O to (n+1,r+1), and terminate at first 3^r>2^n. The atom at H=log(3^r/2^n) has weight c(n,r)3^r/4^n. There are 45 nonzero exit pairs through n=120 and 111 through n=300. Their truncated mass leaves <4*10^−8 at n=300.

Bound log 2 and log 3 between the following consecutive fifteen-place rationals:

    0.693147180559945 < log2 < 0.693147180559946
    1.098612288668109 < log3 < 1.098612288668110.

These are certified using 40 terms of the rational atanh series log((1+1/v)/(1−1/v)) with v=3 or v=2 and an upper tail 2v²/[81 v^81(v²−1)]. Multiply the lower H bounds by exact exit probabilities for the lower expectation; use upper H for upper expectation and charge missing mass at most a. For 1−E exp(−2H) use exact atom 1−(2^n/3^r)^2 and charge missing mass at most 1. Exact comparisons give

    EH < 0.344197,
    C* < 0.701402.

For each of the 45 atoms through n=120, compute ∫_(q*2^n/3^r)^q s D_24(s)ds as rational intersections with the table: at constant D multiply by (upper²−lower²)/2. Multiply by the atom probability, accumulate. For q=15/2 my exact accumulator is the rational

    353401246825419944002962190499641989717412483311516934841898569006137193238226786320161353822458780771823957968844238663380259
    /
    11303695544135651976309616188740458381735597149099370553500233953480991595436081540127772914212019464476807162334873345920598016

and direct integer comparison gives >0.0312642. The displayed decimal approximately 0.031264221992 is only an explanation. Thus

    limsup t² π(G>t) < 0.701402 − 0.0312642/0.344197 < 0.61058.

All inequalities use rational arithmetic; only the analytic renewal limit and the logarithm brackets have transcendental quantities, with the latter certified above. The depth-20 proof, Cauchy's prefix partition and renewal upper bound are credited to their original authors, with independent replay and extension here. The new table is not a search for counterexamples to ordinary Collatz.

Three archive roots: [first-crossing ladder collision](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/collatz-first-crossing-fibers-ladder-collision.md), [termination currents](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e), [first-return renewal isolation](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f). The next goal is a finite-state limiting cluster law or rigorous matching lower ceiling; simply increasing suffix depth is a converging lower bound on collision mass but not a proof of the limit of true union probability.
