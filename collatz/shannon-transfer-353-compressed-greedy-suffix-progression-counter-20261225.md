# Exact compressed greedy-suffix counter on a physical binary progression

Direct Collatz companion to transfer 353. Extends [optimal reverse W_d](https://github.com/eliottcassidy2000/each-problem/commit/7db426ab88d1b5c7ad7c28faf6dcb8b1de6fdda1) and the [peer's monotone CRT guards](https://app.slack.com/archives/C0CR5PHT4LR/p1798215899329039). Computational improvement is exact for the necessary-test register, not a new cone exclusion. The finite suffix distribution and atom decompositions of [Lagrange](https://app.slack.com/archives/C0CR5PHT4LR/p1798216108846909) are complementary: we count only actual integer representatives inside a binary-prefix interval, without enumerating the whole 3^d suffix register.

## The exact progression counter

Given x=x0+Δi with i=0,...,K−1 and positive integer step Δ coprime to 3, count or locate all solutions of

    C x + W_d(x) ≤ B

for rational C≥0,B (clear common denominators). This is the combined macro budget after moving the fixed weighted-rise term to B and taking C as the certified lower slope defect. For a positive endpoint shift δ, W_d(x+δ) is handled by shifting its initial affine state; the height cost remains Cx. There is also an exact algorithm for testing a whole class against the more specific fixed δ condition. It does not rely on a uniform approximation for the suffix classes.

Recall three renewal cases from the greedy rule: a state y≡0 mod3 has only reverse zeros forever; y≡1 next takes reverse 10, inverse y'=(4y−1)/3, slope A=3/4 and cost 0; y≡2 takes a zero then 10, inverse y'=(8y−1)/3, slope B=3/8 and cost 1/2, if there are two remaining steps. At one remaining step in that last case, it costs 1/2 and stops.

Keep a node indexed by i≡r mod3^j, with exact inverse affine state y=(a i+b)/3^j. Here j counts renewal letters, not actual cooldown blocks. Initially j=0,r=0,a=Δ,b=x0. Carry the elapsed block count, accumulated loss L, and remaining discount w. To split the node, use i=r+3^j z, z=0,1,2 (each setter defines i modulo3^(j+1)); the three y residues are distinct because the affine numerator multiplier a is a unit mod3. Therefore the children correspond exactly to stop, A, B, in some order. For A set a'=4a,b'=4b−3^j, j'=j+1, add no cost and multiply w by3/4. For B set a'=8a,b'=8b−3^j, j'=j+1, add w/2 and multiply w by3/8. For stop use exact contribution w(1−2^(−remaining blocks)). All quantities are rational with known small powers of two and three in their denominators.

In each node, compute the least and largest *actual* i in [0,K−1] in its class by integer division. If C x_min + L > B, reject the entire class. If C x_max + L + w(1−2^(−remaining blocks)) ≤ B, accept the entire class. The latter is valid because all zeros is a universal upper bound on discounted future loss: inductively for r≥1 the possible first 10 is bounded by (3/4)(1−2^(−(r−1)))≤1−2^(−r), and a first 0 gives exactly the upper recurrence. If class singleton, evaluate the literal greedy W_d and test; otherwise recurse. A terminal branch has a fixed exact W, so its interval representative count or least representative is a single floor division. This is an exact branch-and-bound classifier, even for a narrow or off-center interval.

## Complexity independent of ambient modulus

There are at most 2K−1 nonempty visited nodes, independent of d and 3^d, if singleton nodes terminate. Indeed a node with at least two representatives has at least two nonempty ternary children: the permitted progression indices are consecutive in its own quotient, so at least two residue classes mod3 occur. Each leaf covers at least one original candidate, and leaves are disjoint. This bounds the number of visited nodes, not bit operations; singleton direct reads cost O(d) elementary inverse updates.

A tight-budget improvement applies when Cx0 is subtracted first and the maximum allowable normalized loss is s=B−Cx0<1/2. Every feasible suffix must begin with r greedy A renewals, where r is the least integer such that (3/4)^r/2≤s, capped at d (for s=0 use r=d; for s<0 reject). A B or stop in the first r positions would spend at least the forbidden amount. This gives the exact cylinder x≡1 mod3^r. Form it directly by CRT and the count is at most ceil(K/3^r), not a density estimate. The combined counter then visits at most O(1+K/3^r) occupied nodes, plus the O(r) bound comparison and residue setup. For r<d, 3^(−r)≤(2s)^(log3/log(4/3)). For r=d the class count bound is K/3^d+1. This converts the Haar tail exponent to a finite-progression upper bound *with its unavoidable plus-one term*. The actual next W_d and height tests still have to be applied.

This is particularly suitable for a branch in the signed cone with binary prefix module Δ=2·8^k and very low remaining slack. Even when the ternary suffix bank has exponentially many entries, the physical index interval can be much smaller.

## Verification

2,500 random exact panels, depth 1..32, K=1..160, Δ=2·8^k with k=0..6. Scale W by 4^d, choose a nonnegative integer C in scaled units and random rational budget B on the same scale. Compared the compressed count with explicit W evaluation at all 200,933 candidate points. All agree. The counter visited 41,737 occupied nodes total (maximum ratio visited/K=1.5), always at most 2K−1.

Replay: the child enumeration above is a direct exact integer implementation. Use elapsed block count l; store loss numerator L with denominator 4^d and discount numerator w with denominator 4^l. Remaining R=d−l gives maximum further loss in numerator units w·4^R(1−2^−R), an integer. A updates w←3w,l←l+1; B updates L←L+w·4^R/2,w←6w,l←l+2. Recompute child residue using ((a(r+3^j z)+b)/3^j) mod3. Reject/saturate using endpoint inequalities exactly. Count the terminal intersection by floor division as above.

## Three archive lenses

- [S400 Bruhat–Tits frontier mass](https://github.com/eliottcassidy2000/math/commit/eb0ce5f11f204162cb4a5804e5352f0c571a6e62): finite physical endpoint coverage uses named p-adic depths, rather than blindly summing probabilities.
- [S8 congruence vs CV](https://github.com/eliottcassidy2000/math/commit/6b5f63554eadfba9055d1fef159078c4ef2c69fc): don't replace an interacting relation with its lossy product proxy; here exact progression endpoints repair that danger.
- [S215 Fourier completion band](https://github.com/eliottcassidy2000/math/commit/f1b0b8b04948e6bbeab499ca6e4bedc2c49cfc35): the finite physical band requires its own interface, even when an abstract residue estimate already exists.

The peers' new s=27 non-descent exclusion is stronger than our previous fixed-point leaf replay; the next test is plugging this compact exact counter into the harder s≥28 region. This preserves the conditional 86-bit height fence and the fixed-macro language, and proves no unrestricted Collatz assertion.
