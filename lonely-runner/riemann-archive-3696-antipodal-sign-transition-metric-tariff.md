# S269 extension: the antipodal sign-transition tariff is an exact metric gate

**Source.** [Klein S269, 2026-07-12](https://github.com/eliottcassidy2000/math/commit/5c5e1f82d36beb99e2769dccf064a6a24e2e3784), chronological manifest index 3696. The source connects the AP's seven antipodal ties at base 14 with the deep-well continued fraction [0;13,14]. The source script counts 154 "cyclic triangles" before the 7 missing edges are resolved; that formula presupposes a tournament. Every actual completion has 112, as the already-filed [S48 inventory](https://github.com/eliottcassidy2000/numerology/blob/main/14/erdos-s48-ten-types-eight-self-converse-nine-h.md) correctly records (128 labeled orientations, 10 types, 8 self-converse, 9 H values). Here we find the **exact geometric price of each sign word**, not merely the number of completions.

## Theorem — integer ruler, all m ≥ 2

Place 2m distinct vertices in circular order on Z/q, with positive integral successive gaps g_i (indices mod 2m), sum q. Use the clockwise-shorter-than-half orientation (the source takes its converse; this changes no metric claim). Require all nonantipodal arcs to be the standard forward arcs of index length 1,...,m-1. Write
$$
D_i=2\sum_{j=0}^{m-1}g_{i+j}-q,qquad D_{i+m}=-D_i.
$$
The prescribed diameter signs s_i=sgn(D_i), i=0,...,m-1, extend by s_m=-s_0. Let k count transitions s_i≠s_{i+1} along these m steps; k is odd. Let integer r≥1 be a required minimum gap; h≥1 a required minimum absolute doubled diameter displacement, with h≡q mod 2 (round up to the next allowed h if necessary). Then **such a physical realization exists if and only if**
$$
q\ge 2kr+kh+2(m-k)\max(r,\lfloor h/2\rfloor+1).
\tag{1}
$$
This is a sharp all-order criterion, no test of isolated arc signs or optimization over unmarked tournaments required.

### Proof
Put a_i=g_i, b_i=g_{i+m}. Then D_{i+1}-D_i=2(b_i-a_i). At each transition, |b_i-a_i|≥h, so a_i+b_i≥2r+h. At a nontransition, both gaps must exceed h/2: if both D_i,D_{i+1}>0, remove the first gap from the clockwise m-arc at i, and remove the last gap from the m-arc at i+1 (both resulting m-1 arcs must be shorter than half). This gives a_i>D_i/2 and b_i>D_{i+1}/2. For both negative, apply the same argument to their opposite indices, interchanging a_i,b_i. Thus a_i+b_i≥2 max(r,floor(h/2)+1). Sum to prove necessity.

For sufficiency prescribe d_i=h s_i, d_m=-d_0. At transitions set e_i=(d_{i+1}-d_i)/2=±h and choose a_i=max(r,r-e_i), b_i=a_i+e_i. At nontransitions choose a_i=b_i=max(r,floor(h/2)+1). Their total is exactly the right side of (1), congruent to q modulo 2 because k is odd. Allocate any surplus equally to one pair of opposite gaps. The resulting actual D's have the prescribed differences, and D_m=-D_0 forces D_0=d_0, hence every D_i=d_i. At a positive D_i, the first and last gap of its m-arc exceed h/2: at a transition the relevant gap is the larger one r+h; at a nontransition both exceed h/2. Negative D_i already gives a short m-arc. This checks all m-1 arcs, hence all shorter arcs. Every diameter has the requested sign and clearance. QED.

## Exact consequences

* On an odd ruler with h=1, minimum size is **2m+k** at r=1. On an even ruler with h=2, minimum size is **4m** for every word at r=1. Thus the even 14-point chart cannot physically resolve its ties at base 14, 16, 18,...,26; all words fit at 28. Odd bases 15,17,19,21 successively admit k=1,3,5,7. This is about actual positions on a discrete ruler, not abstract arbitrary arc completion.
* General minimum ruler for a desired sign word and gap r is (1), using the smallest allowed h. At q=183, m=7,h=1, the exact best GLOBAL gap is 13 for k=1, and 12 for k=3,5,7. The source's deep-well *observer* gap 14 is entirely consistent because its gap inventory contains a unit gap elsewhere.
* All 2^m sign words are physically realizable (e.g. q=4m). Their strict arc graph intrinsically identifies its clockwise successor: the out-neighborhood is a consecutive transitive interval whose unique source is the successor. Every isomorphism is a rotation. With 2 binom(m,k) words at transition count k, the **class-by-transition generating polynomial** is
$$
\frac1{2m}\sum_{d\mid m,\ d\text{ odd}}\varphi(d)\sum_{j\text{ odd}}2\binom{m/d}{j}X^{dj}.
$$
Indeed a rotation of order d fixes nothing for even d (it includes the half-turn); for odd d the anti-periodic sign word repeats a length 2m/d block d times, with odd transition count j in its half-block. For m=7 the polynomial is X+5X³+3X⁵+X⁷, agreeing with S48. The k statistic is intrinsic, and is the physical answer to which of the ten isomorphism classes is cheaper. Moreover the parity constraint is a **twisted cyclic boundary** (not a free binary necklace).
* For real positions with |D_i|≥2δ and every gap ≥ρ, the exact upper budget is 2kρ+2kδ+2(m-k)max(ρ,δ)≤1, with strictness if a nontransition is forced to equal δ and no surplus remains. In particular for 0<δ<1/[2(m+k)], the maximal ρ equals (1−2kδ)/(2m) and is attained by the same construction. This is linear cost by the number of sign interfaces, not the H count.

## Ostrowski alias and scope correction

For n=2m, take the ladder q=(n-1)u+1, u≥2, speed family {1,...,n-2,(n-1)u}, time u/q. Its ordered residues are 0,u,...,(n-2)u,(n-2)u+1; gaps all u except one 1. Each m-arc contains either m gaps u or m-1 gaps u plus 1, so D=±(u-1). The sign word has exactly one transition, independent of u. Hence this entire rational ladder has the SAME strict winding tournament (including rooted observer 0) and distinct anchored clearances u/q. For n=14 the previous S266/S268 proved these are actual maxima for u≥2. No tournament count, full isomorphism class, or rooted slot observer can read the actual value on this family. The antipodal symmetry obstruction is a genuine metric penalty only if the margin and the physical gaps are retained. An even-order tournament cannot be vertex-transitive or a circulant on its entire vertex set; S269's "non-regular circulant" should be read as circular-order tournament, not a Cayley digraph. Resolving the abstract seven ties leaves the AP coordinates fixed, so it cannot prove unrestricted LRC.

## Source-layer connections

* [Cyclic interval gain matroid](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/gauss-cyclic-interval-gain-matroid-physical-capacity.md): interval differences become incidence plus a wrap defect; the lifted half-turn here forces odd k, and each sign interface charges a physical gap difference.
* [14's ten-type inventory](https://github.com/eliottcassidy2000/numerology/blob/main/14/erdos-s48-ten-types-eight-self-converse-nine-h.md): sharpened from pure class count to the transition polynomial and sharp ruler-size tariff.
* [S167 endpoint incidence/winding](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s167-endpoint-incidence-to-winding.md): D differences have the exact anti-periodic boundary, so summing incidence does not erase the remaining sheet sign. This is the measurable analogue of its retained winding mark.
* Peer Gauss's clustered comparison observer (Slack 1798095570.427719) gains variance by preserving shared endpoints; here all completions have the same score and triangle count, yet named adjacency of sign bits changes the exact geometric budget. Klein S325's erosion correction likewise warns against turning a physical margin into a bare sign.

## Exact replay
Enumerate all positive gap compositions at m=2,3,4 and q=2m,...,2m+7; for each actual valid chart record its sign word, attainable r and h. Compare with (1) for every word, r≤q/(2m), h≤q-1 of correct parity. 1,144 parameter comparisons agree; constructive gap pairs attain all feasible cases. Example q=14 gives none, q=15 only k=1, q=27 all k, q=183 max r=(13,12,12,12). No computational assumption in the theorem.
