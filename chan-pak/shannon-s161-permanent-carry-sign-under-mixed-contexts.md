# S161 — permanent carry sign under every mixed triangle/ordinal context

2026-12-23. Historic [carry fingerprint](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session161_source_matching_20261103/carry_fingerprint/NOTE.md) proves that a named edge flip of jump +2 changes sign after one directed-triangle wrapper precisely when the carry length t>=2. We prove this sign cannot subsequently be repaired by ANY finite sequence of triangle wrappers and ordinal pads (including arbitrary fixed tournament pads). Also the first wrapper alone determines t at each fixed source order. This is a contextual obstruction for these literal balanced pairs, not every +2 edge flip or unrestricted Chan–Pak.

## Inputs

For a balanced carry pair on source size 2k+4 let

    Delta(r)=2 r^(2k−t−1) Q_t(r),
    Q_t(r)=r^(t+1)−(r²−1) sum_{j odd,1<=j<=t} binom(t,j)r^(t−j),
    0<=t<=k−3.

Here Delta is the difference of ordered r-slot path-cover polynomials, with empty slots permitted. Delta(1)=2. The permitted operators on profiles are G f(r)=r² f(r)+r(f(r+1)−f(r−1)), from G(X)=C3[X,1,1], and P_X f=F_X(r) f(r), from ordinal join with a fixed tournament X on either side. They produce literal enlarged pairs retaining the same named reversed edge. G makes any nonempty carrier strong; pads need not preserve strongness if last.

Let W be any finite word of those operators containing at least one G. Define its scalar receiver h_W(n)=(W r^n)(1); this is the H count of its application to the transitive n-tournament. We prove

    h_W(n+2)>2h_W(n)   for every n>=1.                    (A)

In fact h_W(n+2)/h_W(n) >= (1+2^(n+2))/(1+2^n).

## Cone proof

Use falling factorial basis (r)_j. The scalar receiver has nonnegative coordinates w_j=h_W((r)_j), because both operators have entrywise nonnegative matrices in this basis. For G this is the S159 positive-profile formula: column j has rows j−1,j,j+1,j+2 with coefficients j(j−1),j(j+2),2j+1,1. For padding F_X, its falling-factorial coefficients are unordered path-cover counts, hence nonnegative; multiplication of two falling factorials is nonnegative, by arranging the overlapping injection labels.

Propagate the receiver backwards through the word, starting from the r=1 evaluation row, which has w1=1, w_j=0 for j>=2. Any ordinal padding to the left of the first backward-encountered G acts only by multiplying this evaluation by F_X(1)>0. The G step establishes w2>=2w1/3, since the relevant columns are (3,3,1) and (2,8,5,1), beginning in row1. This inequality is preserved by every G step for any nonnegative row.

It is also preserved by every padding. By positive linearity it suffices to multiply by a single basis factor (r)_s. For s=0 nothing changes; for s>=1,

    (r)_s(r)_1 = (r)_(s+1)+s(r)_s,
    (r)_s(r)_2 = (r)_(s+2)+2s(r)_(s+1)+s(s−1)(r)_s.

When s>=2 the second polynomial dominates the first coefficientwise. When s=1 the new first coordinate is w2+w1 and second w3+2w2, preserving w2>=2w1/3. Thus w2>=2w1/3 and w1>0 at the end (every applied actual context on a singleton has positive H).

Now h_W(n)=sum_j w_j S(n,j), S Stirling second kind. For n>=1, S(n,1)=1, S(n+2,2)=4S(n,2)+3 and S(n+2,j)>=j² S(n,j) for j>=3, by adding each new label to one existing block. Hence h_W(n+2)−2h_W(n)>=−w1+3w2>=w1>0. For the sharper ratio R=(1+2^(n+2))/(1+2^n)<4, the j>=3 terms remain nonnegative, and the j=1,2 terms are at least w1[(1−R)+(2/3)((4−R)S(n,2)+3)]=0: this is exactly the single-G equality. (A) follows.

## Permanent sign

For t=0,1 Delta is a positive monomial, so every context gives a positive jump. For t>=2 the coefficients of Q_t, ordered from highest power to lowest, have exactly one sign change from negative to positive (ignore zeros). In fact they are 1−t, then differences binom(t,2h−1)−binom(t,2h+1), with binomial coefficients outside range zero. The ratio of successive odd-index binomial coefficients decreases with the index, so the sign changes at most once, and the final nonzero term is positive. All powers have the same parity. At r=sqrt(2),

    Q_t(r) <= r^(t−1)(2−t) <=0,

by retaining only the j=1 term of the nonnegative sum. All monomial degrees in Delta are positive, because t<=k−3.

Write Delta(r)=sum_i c_i r^(d+2i) with d>=1. In ascending i, c_i are positive first, then negative. By (A), h_W(d+2i)/2^i is strictly increasing. At the last positive index I, compare every ratio with h_W(d+2I)/2^I. The positively signed terms are bounded above by that common multiplier times c_i 2^i, and negative terms are strictly smaller. Consequently

    (W Delta)(1) < [h_W(d+2I)/2^I] sum_i c_i 2^i <=0.

This gives the strict claimed sign for every mixed context containing G. Pads alone preserve the original positive jump by multiplication of the H counts. The resulting theorem is stronger than permanence under repeated G: arbitrary fixed ordinal factors may be interleaved, with no assumption on their internal profile or SCCs. A wholly different operator that is not in this semigroup could still repair the sign; no general obstruction to exact scalar landing follows.

## Fingerprint from a single read

The old first-wrapper formula is

    W(k,t)=2+2^(2k)[2+3/2^(t+1)−(3/2)^(t+1)].

At fixed k the bracket is strictly decreasing in t, so a single wrapped H-difference uniquely determines the carry length. One does not require the full profile or its coefficient valuation. It does not identify the source count: the historical distinct prefixes with identical k,t still collide. For variable k, even the two positive types collide across adjacent orders (t=0,k and t=1,k+1).

## Archive bridges

* [Shared-center fan](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session161_source_matching_20261103/matched_sources/FAN.md) has two equal first jumps. A positive profile cone, rather than equality of the first scalar, is the transport invariant.
* [Wedge center lattice](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session161_source_matching_20261103/lattice/WEDGE_CENTERS.md) has exact modular obstruction gcd(d,N)|t. The cone is an independent real-order obstruction not removed by clearing that integral center.
* [q-response family](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session161_source_matching_20261103/q_response/NOTE.md) gives exponential roots 2,4,6; their mixed response is an instance of the same carry sign comparison.
* Kaczynski S203's nine-coordinate minimal interface reads the complete state, whereas a single scalar here suffices to classify sign for a restricted semigroup. Hardy S278's signed remainder similarly needs a quantitative order certificate beyond the initial positive count.

Controls: exact monomial-polynomial transfer for k=3..12, every t=0..k−3 and every length1..6 word of G and transitive single-vertex padding containing G, total 6,600 cases; all signs pass. The proof uses arbitrary ordinal pads and all depths; finite controls are only the simpler subfamily. No universal Chan–Pak claim.
