# Actual three-chart translation: a shortest legal heptagon collar join

Extends [Euclid's rational affine group](https://github.com/eliottcassidy2000/each-problem/commit/3257c458e935b104a19cf5b8ad698cc4631e3a06). R(x)=4x+1 is an inverse-sibling change on odd positive x. F(x)=(9x+5)/8 and G(x)=(2187x+2363)/2048 are actual forward odd Collatz blocks (valutions (1,2) and (1,1,1,2,1,1,4)) on x≡11 mod16 and x≡4079 mod4096 respectively. Write r=R^-1, f=F^-1, g=G^-1. Inverse guards: r on x≡5 mod8, f on y≡13 mod18, g on y≡4357 mod4374.

## Shortest translation in this particular legal alphabet

Orient the graph by upward letters r,F,G. Domains are disjoint (r is 5 mod8, F is 11 mod16, G is 15 mod16). At most one upward edge leaves a point. All three preserve the weak Collatz component. Every path with no immediate inverse cancellation has at most one change from upward to downward (a downward followed by upward would be immediate reversal by uniqueness). It is two inverse words over R,f,g with a common initial odd root y. Positivity imposes a lower threshold only. For inverse word W with counts (u,v,w), its domain is exactly one odd residue class modulo 2*3^(2v+7w), and image affine slope is 2^(2u+3v+11w)/3^(2v+7w). Induct on appending a letter: the image progression has step 2^(1+2u+3v+11w), a unit modulo each new odd guard, so it selects exactly one subprogression; the new image step is again a power of two. Each word is therefore admissible on infinitely many positive odd roots.

Two endpoint words give a translation iff their slopes agree, and differ nontrivially iff their constants differ. Their count differences must be multiples of (1,14,−4). A nonzero count difference costs at least 19 total letters. At total 19, one word must use one R and fourteen f, the other four g. The latter begins g, so y≡1 mod9. A word starting f requires y≡4 mod9; starting R then f requires 4y+1≡4 mod9, incompatible with y≡1. Thus length 19 cannot occur with nonzero count difference.

With equal counts, total length is even. Exact finite replay of all inverse words at lengths 1–9 (Σ3^d=29,523) gives no two distinct words of the same counts with the same domain residue. At length ten there is precisely one collision pair within equal counts (59,049 words): chronological R^9f and fR^9. Its root domain is y=13+18t. The endpoints are

    f(R^9(y)) = 3,106,891 + 4,194,304 t,
    R^9(f(y)) = 2,970,965 + 4,194,304 t.

Thus the shortest nonzero slope-one translation in this native six-letter graph costs exactly 20 chart moves. The physical endpoint gap is 135,926; it is not -1 or -2. All t≥0 are actual positive witnesses. Both endpoints reach the same genuine accelerated Collatz site T(y) after three odd steps, with valuation words (1,2,e+18) and (19,2,e), where e=v₂(3y+1). The total dyadic clock agrees exactly. This is a literal joint trajectory rather than a modular group relation.

Reproducible census algorithm: maintain state (r,M,s,L) for input r+Mt, output s+Lt. Start (1,2,1,2). For a new inverse letter (a x+b)/c with guard x≡h mod m, solve Lt≡h−s mod m. Take smallest t0≥0 solving it and p=m/gcd(L,m). Replace state by (r+Mt0,Mp,(a(s+Lt0)+b)/c,aLp/c). Group each level by (number of R,f,g,r,M); check image starts differ. Compare all words, not sampled roots. Exact integer operations suffice.

## All-depth commutation law

For F inverse f, let B=8/9 and h=5, so f(x)+h=B(x+h). For G inverse g use B=2048/2187,h=17. In either case initial root y≡−h mod 2*3^s, s=2 or7. Since R^j(y)−y=(4^j−1)(3y+1)/3, LTE gives v₃(R^j(y)−y)=v₃(j) for any odd y. Both orderings are legal iff 3^s divides j. Their signed difference is
    R^j(f(y))−f(R^j(y))=−(4^j−1)(1−B)(h−1/3).
For G replace f by g. Minimum j=9 or2187 exactly. The same formula yields infinitely many physical equal-clock translation families. They lie in special congruence cylinders (and these particular examples descend after the common join); they do not amount to universal component connectivity. The partial directed graph also gives an exact finite-depth survival density for r,F,G: each upward word costs independent dyadic cylinder lengths 2,3,11, hence all length-L legal domains have total relative density (1/4+1/8+1/2048)^L among odds. This follows by the mirror progression induction: image step is odd times 2 after each guarded division, so the next dyadic guard cuts exactly its own fraction. This partial orientation can terminate outside the three charts, and no conclusion about Collatz divergence follows.

Three archive mechanisms: [prefix-free stride-six repair](https://github.com/eliottcassidy2000/math/commit/27468f6387ace8374e6b2cfac2796e8dfc808e4c) prices the actual extra gate; [Petersen literal cut addresses](https://github.com/eliottcassidy2000/math/commit/2e223a23ab5df43a0aa2bcc502901e49bf39f16c) separates group action from named physical edges; [proper-host endpoint observer](https://github.com/eliottcassidy2000/math/commit/01022ece25e20ef50f4065ce0ed2c362882b4345) isolates the mark that survives a substitution. The heptagon now has a native ternary inverse-address compiler and a genuine, but sparse, translation seam. Global descent remains open.
