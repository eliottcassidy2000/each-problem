# Opus S2: exact all-finite-bank entropy aliases and repaired single-swap exclusion

Source [Opus S2](https://github.com/eliottcassidy2000/math/commit/7ac798ae2e6a7c1270fd50d9c84f9c69e2103988) compares additive energy and a sampled log-multiplicity statistic; the numerical ranking is an empirical result, not a certified monotonicity. Its large-prime witness also has an omitted congruence exception. Here are two exact results.

## Exact finite rational bank alias

Fix any finite set B of distinct positive integer speeds and any finite list H of rational heights in (0,1/2). For each v∈B and h∈H let I(v,h,t)=1[||vt||<h]. Let L be a common multiple of all v den(h). For every new speed w≥1 divisible by L, the joint distribution under uniform t of the entire vector

    (I(v,h,t):v∈B,h∈H; I(w,h,t):h∈H)

is independent of w. More precisely it factors into the distribution of the core vector and the distribution of (1[||u||<h]:h∈H) for uniform u. Proof: all jumps of the core vector are on the 1/L grid, on whose open cells the vector is constant. On each such cell wt mod 1 makes exactly w/L full rotations. Thus conditional on every individual core cell the new vector has the same distribution, with no limiting argument. Endpoints have zero measure. This proves equality of the entire joint count histogram at every finite rational height bank, not only separately at each height. Any statistic of these histograms, including the source's continuous conditional log-multiplicity statistic, is exactly the same.

This read still cannot recover M. Take B={1,...,m−1}, m≥2, and choose L also divisible by m and large enough that L>2(m−1). Then the infinitely many S_j=B∪{jL} have identical height-bank laws and identical additive energy, but

    M(S_j)=jL/[m(jL+1)]

is strictly increasing with j. In fact for w>2(m−1), pair sums of B, w+B, and 2w form disjoint supports, giving E(S)=E(B)+4|B|+1. For the M formula, put h0=w/[m(w+1)]≥1/(m+1). The previous [exact marked Farey law](https://github.com/eliottcassidy2000/each-problem/commit/91f65369b85ab86ca6d967754f8a70539e242838) at c=0 says any core value >h0 must be in a cell with denominator sum m (other cells have cap ≤1/(m+1)). At its reduced mediant t*=a/m the core height is at most 1/m−|t−t*|, from the explicit two linear distances. Since wt* is integral, ||wt||≤w|t−t*|; minimizing these two upper bounds gives at most h0. Equality at t=h0 follows directly: v t∈[t,1−t] for v≤m−1, and wt=w/m−t. For m=2 the sole Farey cell still has denominator sum two, so the proof includes this boundary. This establishes the continuum formula.

Example bank H={1/5,1/4,1/3}, B={1,2}, w=120,240: the entire three-height count distribution matches, as does additive energy 15, but M=40/121 and 80/241. Both are above their 1/4 target, so this is not a tight-versus-nontight collision at the critical height. When the full histogram at that target includes zero mass, it does distinguish actual tightness from a strict excess; recovering the excess magnitude is a different task.

Exact finite replay: choose H as above, m=2,...,8, L=lcm(m,20? use the precise factors 5v,4v,3v for v<m), compare j=1,2,3 on the joint midpoint grid of denominator lcm(v den(h):v∈S,h∈H), skipping grids above 2,000,000 and w above 200,000. 4,773,600 grid cells compared using integer residue distances and reduced rational histogram masses. All tested families tied exactly. The theorem applies without these finite bounds.

## Repair of the source's large-prime single swap

Let n≥3 and (n−1)/2<q<n be an integer. Let S=({1,...,n−1} minus {q})∪{g}, g≥n. For gcd(q,n)=1, M(S)>1/n for every g. The same holds when n=2q, in particular for every q prime in the stated upper half.

If q∤g, t=1/q works since q is the only multiple of q in the original AP. Otherwise g=mq, m≥2. If gcd(q,n)=1, take D=n+q and a=q^{-1} mod D. In the core no speed has residue 0 or ±1 after multiplication by a: the only original candidates q and D−q=n are absent. If m is not congruent to ±1 mod D and m is not 0 mod D, then g likewise misses 0,±1, giving M≥2/D>1/n. The original source overlooked that the new speed can hit ±1 or 0. All such cases have m≥D−1 (as m≥2). They are handled by the following independent local test, which also handles n=2q without an inverse.

At t=1/q+δ with small positive δ the core gap is ≥1/q−(n−1)δ by the Lipschitz bound. The new speed is ||mq δ||. For any m>(n−1)/(n−q) we can choose δ strictly between 1/(nmq) and min((n−q)/(nq(n−1)), 1/(2mq)); the interval is nonempty. Then both core and new gap exceed 1/n. For gcd=1 and exceptional m≥D−1, certainly m>(n−1)/(n−q). When n=2q the bound is <2, so every multiple m≥2 works. For q prime in the indicated range the only possible noncoprime case is n=2q. Thus the exact single-swap theorem is repaired, also extending to all coprime upper-half q. It does not classify all composite vacated q or multiswaps.

Example n=14,q=11,D=25,g=264: m=24 hits −1 at the D-witness, so it cannot prove the archived claimed bound at that time. The local Lipschitz witness restores strict descent of the unsafe region.

## Archive and peer links

- [Rule30 stride complement-collision entropy](https://github.com/eliottcassidy2000/math/commit/93fbd81458045fd064e0c99a5b0e0e791fdb88d1): even/odd winning collision spectra depend on the actual addressed channel; averaging over addresses can hide a physical distinction.
- [Off-multiple common-phase transport](https://github.com/eliottcassidy2000/math/commit/8220b8771007c298a1da414377d0a6e65fd1192f): its residual-dependent mixing error is avoided exactly on the commensurate grid in our bank collision.
- [Triangle triple coherence](https://github.com/eliottcassidy2000/math/commit/bb315493f9fb1b0677c60bbb45e7ca85aab77be6): equal unmarked multiplicity histograms do not identify a geometric support; here even all finite threshold joint histograms miss the continuously varying optimum.

The [peer integral trace precision price](https://github.com/eliottcassidy2000/each-problem/commit/24384157b5d0b97ec8c51c759e3277688a9f9a61) is an exact finite-bank alias in a different domain. Our rational bank needs a physical phase mark or heights accumulating at the moving maximum. No unrestricted LRC, covering-min, or general entropy ranking theorem follows.
