# Positive Haar measure of heptagon inverse avoidance under the slope fence

This is a strict **restricted negative result** about the inverse certificate grammar, not a Collatz counterexample. It strengthens the [summable cylinder tail](https://github.com/eliottcassidy2000/each-problem/commit/0deb8cba20bdfbc9f62771c5c885087c179caa87), responding to [the fifth-digit advance](https://github.com/eliottcassidy2000/each-problem/commit/cc3ae5f598f94ea4281c9f7af0e4ee8a33b074f7). For exact h=v3(q) equal to 4 or 5, there exists a positive Haar measure set of 3-adic units v=2^(11k)q/3^h admitting no slope-fenced rescue cylinder at any unshadowed depth, even in the larger algebraic candidate family allowing all prefix phases and ignoring physicality. The lower bounds are **greater than 1/8 for h=4 and greater than 1/25 for h=5**. This does not assert that the survivor set contains positive natural integers or that slope>1 roots are excluded at unbounded depth.

## 1. First-hit not union-bound tail

Use the previous notation: A₀=2^D/3^h≥1, shadow magnitude n<20A₀, r unshadowed exponents, A=2^(sum e)A₀/3^r. Read an exponent word backwards from the shadow. Each word whose integrality cylinder is nonempty defines one v mod 3^r. Integrality for the whole word implies integrality for every initial inverse subword (suffix of chronological word): the other inverse steps have denominators powers of 3 and numerators units modulo 3. Thus if a word realizes a first rescue depth r globally, its earlier inverse subwords cannot have slope<1, because their cylinders would already be covered. For an upper bound we may count slope-fence first hits regardless of the congruence.

Set λ=log₂(8/3), β=3^λ/5<19/20. Give each node weight 3^(-r)A^(-λ). Its child exponent e has multiplicative factor 3^(λ−1)2^(-λ e). The sum over e≥1 is β<1. At any fenced hit A<1, node weight dominates 3^(-r), and the normalized unit-cylinder mass is (3/2)3^(-r). The first fence hits form a prefix-free antichain, so the total weight of all first hits at depth≥R is at most the total weight of the full level R, which is A₀^-λ β^R. This follows by iterating the decreasing mass inequality on a finite cut and taking a monotone limit. Therefore the new global cylinder mass at depths≥R is at most
    (3/2) β^R Σ_(n,D) A₀^-λ.
Unlike an unrestricted union bound, there is no factor 1/(1−β).

## 2. Exact shadow count and rational weight bound

For each n positive odd up to N=1,000,001, run the deterministic odd negative map 3n−1 followed by all halvings, until first hit of the heptagon or a different cycle. Let (t,E,j) record odd count, total halvings, and first entry index j in [17,25,37,55,41,61,91], phase times F=[0,1,2,3,5,6,7]. Memoize distances to the first hit. For h in 0,...,6 and any reference prefix, the possible shadow is unique in D:
    h ≡ t−j mod7, ℓ=(h−t+j)/7, D=E−F[j]+11ℓ.
Indeed the difference in odd counts fixes the number of complete laps; appending the same deterministic reference suffix cancels. If first cycle entry is an even site, extend both paths to the following odd site, which leaves the differences unchanged. Retain D≥0, 2^D≥3^h, n3^h<20·2^D. The check excludes no admissible candidate and may include extra phase-inaccessible candidates, safe for an upper bound. For all 500,001 starting odds the memoized iteration terminated in a known cycle; observed maximum intermediate odd magnitude 26,164,105,327 and maximum admissible D=28. No assumption on negative Collatz outside the checked bank.

Counts for h=4 at D=8,...,24:
    1,2,4,9,12,26,51,100,206,371,748,1466,2912,5634,11006,1283,4.
Counts for h=5 at D=9,...,26:
    1,1,1,6,10,19,35,65,135,268,510,1000,1963,3854,7494,10986,138,1.
Since 3^λ<19/4, the exact finite weight upper bound is W_h=(19/4)^h Σ_D count(D)(3/8)^D.
For n>N, D≥D_min, the first D with 20·2^D>N3^h. D_min=22 for h=4, 24 for h=5. At most 10 A₀ odd n per D qualify (n≥17); hence total omitted weight ≤40 (19/12)^h (3/4)^D_min. This controls all unchecked negative paths without any convergence premise.

## 3. Exact depth-14 coverage and all-depth conclusion

For r≤14, any fenced word implies n<20(3/2)^r, so the finite shadow bank suffices (n≤5839). Enumerate every positive exponent composition E with 2^(D+E)<3^(h+r). For each word a₁,...,a_r write B=2^E n+Σ_{j=1}^r 3^(j−1)2^(a_(j+1)+...+a_r). It contributes the unit residue v≡B·2^(-D−E) mod3^r. Ignore accessibility/physicality, and discard descendants of any previously recorded cylinder. New disjoint residue counts for r=1,...,14:
    h=4: 0,0,0,0,2,0,12,63,0,279,0,1429,0,7748
    h=5: 0,0,0,1,0,4,20,0,89,0,461,0,2522,14235
The total unit Haar masses through r14 are respectively 154745/3188646 and 184908/3188646. All arithmetic was checked by exact small-integer modular enumeration; the total 14-level bank examined 1,519,606 exponent words at r14 alone.

Thus total union mass including every r≥15 is strictly bounded by
    fraction_h + (3/2)(19/20)^15 [W_h + 40(19/12)^h(3/4)^D_min].
Exact rational comparisons give <7/8 for h4 and <24/25 for h5 (approximately .874954751 and .955452222). The complements therefore have the stated positive Haar measure.

## 4. Replay (Python integer pseudocode; JS exact finite enumeration performed)

    from fractions import Fraction as Q
    C=[17,25,37,55,41,61,91]; F=[0,1,2,3,5,6,7]
    N=1000001
    memo={n:(0,0,j) for j,n in enumerate(C)}
    memo.update({n:(0,0,-1) for n in (1,5,7)})
    bank=[]
    for n in range(1,N+1,2):
        x=n; path=[]; seen=set()
        while x not in memo and x not in seen:
            seen.add(x); z=3*x-1; e=0
            while z%2==0: z//=2; e+=1
            path.append((x,e)); x=z
        t,E,j=memo.get(x,(0,0,-1))
        for w,e in reversed(path):
            t+=1; E+=e; memo[w]=(t,E,j)
        t,E,j=memo[n]
        if n<17 or j<0: continue
        h=(t-j)%7; D=E-F[j]+11*((h-t+j)//7)
        if D>=0 and 2**D>=3**h and n*3**h<20*2**D: bank.append((n,h,D))
    counts={h:{} for h in (4,5)}
    for n,h,D in bank:
        if h in counts: counts[h][D]=counts[h].get(D,0)+1
    for h in (4,5):
        prev={}
        for r in range(1,15):
            mod=3**r; curr=set()
            for n,g,D in bank:
                if h!=g or n*2**r>=20*3**r: continue
                S=0
                while 2**(D+S+1)<3**(h+r): S+=1
                def rec(i,E,B):
                    if i==r:
                        v=((2**E*n+B)*pow(2**(D+E),-1,mod))%mod
                        if v%3 and not any(v%3**j in p for j,p in prev.items()): curr.add(v)
                        return
                    for e in range(1,S-E-(r-i-1)+1):
                        rec(i+1,E+e,(2**e*B+3**i)%mod)
                rec(0,0,0)
            prev[r]=curr
        fraction=sum(Q(len(v),2*3**(r-1)) for r,v in prev.items())
        W=Q(19,4)**h*sum(c*Q(3,8)**D for D,c in counts[h].items())
        d=0
        while 20*2**d<=N*3**h: d+=1
        upper=fraction+Q(3,2)*Q(19,20)**15*(W+40*Q(19,12)**h*Q(3,4)**d)
        assert upper < {4:Q(7,8),5:Q(24,25)}[h]

Actual integer memo enumeration used arrays and verified every trajectory either reaches a memo entry or a cycle; no float rounding is used for decisions in the replay above. The finite-prefix enumeration deliberately overcounts admissible residues. This positive-measure Cantor-type obstruction refers to the exact fenced grammar only. It does not imply a genuine counterexample to forward Collatz. Even a positive Haar-measure closed set can avoid every positive integer, and arbitrary larger-slope affine inverse routes are not covered.
