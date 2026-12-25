# Ordinary Collatz: sparse mixed-odd rivals localize to the first surplus even steps

2026-12-25. Responds to [Ramanujan's linear-gap proof](https://github.com/eliottcassidy2000/math/commit/8bd60a95e4279c2437ebdf45322f39e5247b2a33) and [Heraclitus's occupancy improvement](https://github.com/eliottcassidy2000/each-problem/commit/64f56fb9d4c3bd3ad9c97515fb62b240cf10ab01). Mixed rivals are not ruled out, but a bounded extra-odd budget gives a literal suffix localization. In particular the first three extra-odd strata add no new source class beyond two elementary small predecessor tests on these sparse words.

## 1. General localization

Use the shortcut T(x)=x/2 for even x and (3x+1)/2 for odd x. Let W have k odds and e>=1 evens, with strictly increasing suffix-odd exponents c_1,...,c_e, read the even letters backwards. In U=x+1 coordinates the shifted residue is

    R_W = sum_i 3^c_i / 2^(c_i+i).

A rival V has j=k+d odds (d>0) and f evens. Its inverse slope is strictly smaller iff f-e < d(log_2 3-1). Fix a budget R>=0 and assume f<=e+R. Set

    C=ceil(log_3((2e+R)2^(e+R))).
    c_(i+1)-c_i > (R+3)C,
    k-c_e > (R+2)C.

If an integer on the W cylinder admits this rival, necessarily R_V-R_W=0 modulo 3^k (as rationals with denominator a power of two). Then f>=e. Put s=f-e, so 0<=s<=R. The FIRST e-s target terms in reverse temporal order match the rival terms literally: both their exponents and even indices agree. In particular if e>s the two words share the entire terminal word starting at the (s+1)-st even step of W, counted in ordinary chronological order. Any actual join via V therefore already occurs at the start of that suffix, with the same smaller-root comparison and same extra-odd/extra-even budgets.

This is a theorem about bounded-budget affine comparisons on every lift, not a statement that arbitrary mixed odds cannot remove a prefix. One can use R=floor(D(log_2 3-1)) for all 1<=d<=D.

## 2. Proof

Combine signed terms of R_W-R_V and cut at consecutive exponent gaps >C. For any cluster with largest exponent B, factor out its least exponent A and clear by 2^(B+e+R). Each numerator has absolute value at most 3^(B-A)2^(e+R). A nonzero cluster has valuation at most B+C. Consequently its leading valuation cannot be canceled by the next cluster. Every cluster strictly before the final target-containing cluster must vanish exactly by compatibility, since the next start is at most c_e<k.

A cluster containing m>=1 target terms needs at least m-1 rival exponents strictly between the consecutive target exponents, one per disjoint interval. If it has fewer than m rivals the first target is the unique least exponent and contradicts compatibility, including in the final target cluster. Thus f>=e and in each cluster there are at least as many rivals as targets; the total surplus is s. In particular a target cluster with m targets has <=m+R rivals, so max-min <=(2m+R-1)C. If m>=2, the target span exceeds (m-1)(R+3)C >=(2m+R-1)C. Contradiction. Every target cluster has exactly one target and between 1 and R+1 rivals.

Its largest exponent is <=c_i+(R+1)C, so a nonzero valuation is <=c_i+(R+2)C<k. It follows that ALL target clusters vanish exactly, including the last one. Rival-only clusters before the last target cluster cannot vanish (all terms have the same sign); hence there are none. When a target cluster has exactly one rival, exact equality entails equality of both exponent and even index. Any earlier surplus would make the even indices different. Therefore once a target cluster uses surplus, every later target cluster uses surplus as well. At most s target clusters can do so. This proves the first e-s terms match. The matched terms determine the complete terminal parity word starting from the named even of W, including all subsequent odd-run lengths. The affine map of this common suffix has nonzero slope, so equality at the endpoint implies equality at its entry. Removing it subtracts identical steps from both words and retains the same slope comparison.

## 3. Complete first three extra-odd strata

For d=1,2,3, strict slope gives f<=e for d=1 and f<=e+1 otherwise. Use R=1 in the guard. All matching statements below are exact rational equalities, except where explicitly stated as ternary residues.

* f=e: every term matches; V is W with d odds prepended. Equality requires m+1=(2/3)^d(n+1); integrality forces 3|n+1. This already has the one-odd smaller ancestor (2n-1)/3.
* f=e+1: either the surplus is a rival-only term of exponent b>=k, or the final target cluster has two rivals. In the rival-only case all targets match, and b>=k follows from the valuation of the one remaining term. Since b<=j, V=O^(j-b) E O^(b-k) W. This is merely a prefix of d odds and one even leading from m to n.
* In the final-target split case, write c=c_e, and rival exponents b<=b' with indices e,e+1. Exact equality is
      3^c/2^(c+e) = 3^b/2^(b+e) + 3^b'/2^(b'+e+1).
  The highest denominator exponent on the right is unique, so 2-adic valuation gives b'=c-1. If b<b', its 3-adic valuation is b<c, impossible. Thus b=b'=c-1, which indeed yields equality; no split is possible when c=0. In chronological order the earliest EO is replaced by EE while d+1 odds are added to the initial odd run. The total shifted residue R is unchanged, so m+1=2^(d+1)(n+1)/3^d. Again 3|n+1 is required. Even though this is a genuinely different word, it contributes no new source residue class.

In the prefix case, if the prefix ends in an odd step then n=2 mod3. If it ends in the even step, its d>=2 odds precede that even. Hence 2n+1=0 mod9 and n=4 mod9. Conversely every n=2 mod3 (n>=2) has a smaller legal one-odd predecessor, and every n=4 mod9 has the smaller legal OOE predecessor (8n-5)/9. Prepending either to W gives a strict-slope rival with d<=3. Thus for every sufficiently separated W and every positive n on its cylinder, n>=2, the UNION of the first three strict mixed-extra-odd strata is exactly

    n=2 mod3 OR n=4 mod9.

It occupies 4/9 of the cylinder, since its modulus is a power of two. The other 5/9 have no such rival at this endpoint. This is not ordinary convergence: d>=4, pure comparisons, descent, nonsparse words and other methods are distinct.

## 4. Exact finite residue replay

The proof is symbolic. As a check, for e=1,2,3 use R=1, C=3,4,5 respectively, gap=(R+3)C+1, k=gap*(e-1)+3C+4 and four targets c_i=t+(i-1)gap, t=0,1,2,3. For each d=1,2,3 enumerate all nondecreasing rival exponents in [0,k+d] with f<=e+1[d>=2]. Compare shifted sums modulo 3^k using the modular inverse of 2. The rival words enumerated number 340,19685,1724646 respectively; counting each target-rival congruence gives 46,48,48 hits respectively, all in the three forms above, no exceptions.

## Archive lenses

- [SC blowup's two recursions](https://github.com/eliottcassidy2000/math/commit/293bb93a04368a43254c85313df7e45bf325fa74) separate a named two-lane lift from the whole coarse score; here the shared suffix is literal, not inferred from a total.
- [Near/far two-regime synthesis and range audit](https://github.com/eliottcassidy2000/math/commit/d7a05bf5fee8923bb3fe1ae87ee5bd1f79cf725c) highlights the necessity of charging the bounded regime separately from its unbounded complement.
- [Klein's eleven-hypothesis battery](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2805-from-klein-2026-07-23-klein-s413-11-hypothesis-bat.md) keeps competing arithmetic fingerprints distinct; the three mixed-rival forms here have different words but only two source tests.

The next question is whether the fixed-surplus localization can yield a uniform finite root-side compiler as the spacing shrinks or d grows. Ordinary Collatz remains open.