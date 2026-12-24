# Mod-16 contraction-deck decoder: exact quadratic fibres and the smallest physical cube

**Pass 189/5413, S283, 2026-12-24. Proved algebraic criterion, finite minimality certificate. No Chan–Pak completeness claim.**

Source: [S283 synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session283_grammar_20261112/SYNTHESIS.md), especially [contraction deck A1–A3](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session283_grammar_20261112/paths/ADDENDUM.md). S283 classified mod 8; the next bit admits a complete quadratic classification, not a generic cubic or an independent-bit assumption.

## 1. Exact bit dictionary

Let k disjoint TT3 modules be independently cyclicized, x_i in F2. Write a_S=H(B/S), where S is a set of contracted modules. All a_S are odd; S283 proves H(x)=sum_{S subset supp(x)} 2^|S| a_S. Write a_i=1+2b_i+4c_i mod 8 and a_ij=1+2d_ij mod 4 with binary b,c,d.

Set F(x)=(H(x)-H(0))/2 mod 8. In binary, its three bits (low first) are exactly

    L0(x)=sum x_i,
    L1(x)=sum b_i x_i,
    Q(x)=sum c_i x_i + sum_{i<j}(1+d_ij+b_i b_j)x_i x_j.

Indeed the common odd part of all terms is (3^s-1)/2, s=|supp x|, congruent to (s mod 2)+4 binom(s,2) mod 8 (both sides have period 4). The other terms are 2 sum b_i x_i +4 sum c_i x_i +4 sum d_ij x_i x_j. Carry from the second bit is binom(sum b_i x_i,2) mod 2. Triple and higher residual coefficients vanish. This proves the formula including all higher contraction terms; no assumption on independence of the a_S.

## 2. Full classification at arbitrary k

For all eight odd residues to appear, L=(L0,L1) must be onto, equivalent to both singleton types appearing. Let W=ker L; let B_Q(u,v)=Q(u+v)+Q(u)+Q(v), and R=rad(B_Q restricted to W). For each u in F2² choose c_u with L(c_u)=u. On c_u+W the final bit is a quadratic with polarization B_Q|W and linear part shifted by B_Q(c_u,w).

**Surjectivity criterion.** If B_Q|W is nonzero, every coset has both bit values, since a constant function has zero polarization. If it is zero, every coset has both values iff Q|W+B_Q(c_u,.)|W is nonzero for every u. Equivalently Q|W is not in the image of V/W -> W*, c -> B_Q(c,.). This proves necessity and sufficiency, handles k<3 automatically, and costs only linear algebra in k, not 2^k tests once the contraction deck is supplied.

**Exact multiplicity criterion.** The number of assignments with low bits u and high bit v is

    (2^dim W + (-1)^v G_u)/2,
    G_u=sum_{w in W} (-1)^{Q(c_u+w)}.

Squaring and substituting w'=w+r shows
G_u²=2^dim W sum_{r in R} (-1)^{Q(r)+B_Q(c_u,r)}. Hence G_u=0 exactly when the linear functional Q|R+B_Q(c_u,.)|R is nonzero, otherwise |G_u|=2^((dim W+dim R)/2). Its sign can be evaluated by a symplectic basis or the displayed finite sum. In particular exact uniformity on all eight residues iff L is onto and Q|R is outside the image of V/W -> R* induced by B_Q. The map descends since R is radical on W. This distinguishes a merely onto cube from a balanced one, even at arbitrarily many modules. If R=0, balance is impossible irrespective of surjectivity. Neither condition implies an unbroken integer interval; S283's positive span bound still applies.

## 3. Sharp smallest physical surjective cube

At least three modules are necessary by counting. They require 9 vertices. For n=9,10 the quotient respectively has q=3,4 vertices, the first three inflated to TT3, optionally one extra singleton. Exhaust every labelled quotient (8 or64). Number of charts by distinct residues:

| q | 2 residues | 4 | 6 | 8 |
|---|---:|---:|---:|---:|
|3|2|6|0|0|
|4|4|48|12|0|

At n=11 use q=5, first three vertices inflated and last two singletons. In lexicographic pair order (0,1),(0,2),...,(3,4), forward arcs correspond to bits of mask 10 (decimal), reverse all remaining arcs. The 8 contraction values in subset-mask order are

    25941, 165, 387, 27, 1119, 39, 81, 9.

The 8 literal physical Hamilton counts are

    25941, 26271, 26715, 27153, 28179, 28665, 29277, 29943.

Their residues mod16 are 5,15,11,1,3,9,13,7, exactly every odd residue once. The quotient is strong (0->4->3->2->1->0 is a directed spanning cycle), hence all inflations strong. Here b=(0,1,1), c=(1,0,1), d12=d13=1,d23=0, so Q is actually linear and (L0,L1,Q) invertible. Thus 11 is the minimum total order for ANY independent-module TT3/C3 cube surjective mod16, whether strong or not; four or more modules require >=12. Finite census plus explicit witness, not a claim about other kinds of switches.

Replay: for each q, enumerate mask from 0 to 2^binom(q,2)-1; expand each marked vertex to three ordered vertices, and for switch E reverse first-to-last edge in its marked triples. For each literal tournament, initialize D[1<<i,i]=1, update D[S union {j},j]+=D[S,i] whenever i in S,j notin S,i->j; sum D[all,i]. Independently form each contraction by replacing the marked TT3 by singleton and test the full subset expansion. 576 exact deck/count comparisons for q=3,4, plus the explicit q=5 cube. All counts computed as exact integers (<=11!). The finite census is reproducible with this pseudocode and pair order.

## 4. Archive translation

S280's two-bit minimum Smith automaton is a genuine state reduction; here the third bit is a named quadratic, not a scalar weight. S268's Rule90 Hamming chronicle showed that linear parity can hide an entire periodic mask coset; here the radical exactly decides when the remaining bit really balances. S274's cycle-pair tomography uses a cut-gauge quotient, whereas this switch-cube quotient retains two linear addresses and one quadratic form. Riemann's S187 paired physical port reads (commit 3ee8f85204414f73c9cbb37cf02c54e0bb3866d2) similarly repair a lost rank-position address; our three-bit physical controller repairs the missing carry address. These are operational analogies, not identical invariants. This is a bounded-precision residue decoder and sharp size theorem, not all-modulus or all-integer Chan–Pak coverage.
