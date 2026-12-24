# S290: exact one-arc repair boundary for the unpaid birth-four head

Cauchy session 174. Frozen [S290 repairs](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session290_core_descent_20261113/repairs/PROOF.md) gives the actual precursor Q(a), H(Q(a))=−5+12·2^a+8·3^a, missing exactly +2 from R(a)=−3+12·2^a+8·3^a. We classify EVERY single arc reversal of this actual precursor for all lengths. Finite successes and exact impossibility beyond four identify the need for multiarc/core change, not just another length scan.

## Theorem
A one-arc reversal of Q(a), a positive integer, realizes R(a) iff a∈{1,2,4}. At a=1 exactly one reversal works, at a=2 exactly three, at a=4 exactly one; at a=3 or any a≥5 none works. This is an exact restricted edit theorem, NOT a general nonexistence claim for R(a).

The six-vertex Q(1) core has rows (34,36,41,19,7,24), with port0 replaced by TT_a. Label exterior vertices by their core labels1,…,5. There are three classes of single reversal.

## A. Fixed exterior arc
Compress all maximal module visits to port symbols and enumerate fixed vertices once. The one-port skeleton counts of Q(a) (positive number of visits) are a1=43,a2=36,a3=8; so H=−5+12·2^a+8·3^a. For each exterior pair the exact Hamilton difference Δ from reversing it is:
```
1-2: 6*1^a + 0*2^a + -8*3^a; repairs a=none
1-3: -6*1^a + -3*2^a + 4*3^a; repairs a=none
1-4: -4*1^a + -3*2^a + 4*3^a; repairs a=1
1-5: 0*1^a + -3*2^a + 0*3^a; repairs a=none
2-3: -2*1^a + -1*2^a + -2*3^a; repairs a=none
2-4: 0*1^a + -6*2^a + 2*3^a; repairs a=none
2-5: -6*1^a + 3*2^a + 0*3^a; repairs a=none
3-4: 0*1^a + -3*2^a + 0*3^a; repairs a=none
3-5: 6*1^a + -3*2^a + -4*3^a; repairs a=none
4-5: 4*1^a + -3*2^a + -4*3^a; repairs a=none
```
Zero-base terms disappear at positive a. The expressions with all nonpositive coefficients or constant less than their dominant negative term cannot reach2. For edges1-3 and1-4, the variable part 4·3^a−3·2^a increases strictly; at a1 deltas0 and2 respectively, and a2 both exceed2. Edge2-4 has −6·2^a+2·3^a, values−6,−6,6 at a=1,2,3 and strictly increases thereafter. Edge2-5 is a multiple of3. Remaining signs give strict negativity or at most zero. Thus only edge1-4 at a=1.

## B. Arc within the transitive block
If the flipped two vertices were adjacent in its intrinsic order, the resulting internal tournament is still transitive and Δ=0. Otherwise it contains a directed triangle, hence H(A)≥3 for the substituted module A. Every C_r(A) is at least r!S(a,r), since each partition into r nonempty subsets has at least one Hamilton path per part and r! orders. The positive substitution formula H=43 C1(A)+36 C2(A)+8 C3(A) forces Δ≥43·2=86. No internal reversal pays exactly2.

## C. One arc between a module vertex p and fixed exterior v
Split P into its l vertices before p, p, and r vertices after p, so a=l+r+1. This produces two active ports oriented transitively, lengths l,r≥0, with p fixed. The finite two-port skeleton counts give exact differences in the following table; interpret 0^0=1 so the boundary modules of length0 disappear completely. Here row index v is the original exterior core label.
```
1: 1*1^l*0^r + -3*1^l*2^r + -12*2^l*1^r + -8*3^l*2^r + 12*2^l*3^r; repairs (0,1)
2: 1*1^l*0^r + -7*1^l*2^r + -6*2^l*1^r + 16*3^l*2^r + -6*2^l*3^r; repairs none
3: 1*0^l*1^r + -8*1^l*2^r + -3*2^l*1^r + 10*3^l*2^r + -6*2^l*3^r + 6*4^l*3^r; repairs (0,1)
4: 2*0^l*1^r + -1*1^l*0^r + -5*1^l*2^r + -4*2^l*1^r + 10*3^l*2^r + -8*2^l*3^r + 6*4^l*3^r; repairs (0,1)
5: -3*0^l*1^r + 2*1^l*0^r + 2*1^l*2^r + -9*2^l*1^r + -8*3^l*2^r + 6*2^l*3^r; repairs (1,2)
```

For l,r≥1, reducing each expression modulo4 forces respectively r=1,r=1,l=1,r=1,l=1 (otherwise Δ is divisible by4). Substitute:
- v1,r1: Δ=−6+24·2^l−16·3^l. Equality2 requires 3·2^l−2·3^l=1, impossible since at l1 it is0 and thereafter negative.
- v2,r1: Δ=−14+32·3^l−24·2^l>2.
- v3,l1: Δ=22·2^r+12·3^r−6>2.
- v4,r1: Δ=−10−28·2^l+20·3^l+18·4^l>2.
- v5,l1: Δ=−22·2^r+12·3^r−18. Equality2 iff 6·3^r−11·2^r=10, uniquely r2 (r1 gives −4, then strictly increasing from r2).

At l=0, the five expressions are respectively
−11·2^r+12·3^r−12+[r=0];
9·2^r−6·3^r−6+[r=0];
2·2^r−2;
5·2^r−2·3^r−2−[r=0];
−12−6·2^r+6·3^r+2[r=0].
Their only repairs are r=1 for v1,v3,v4, by direct comparison at r0,1,2 and monotonicity after r2 (the fourth expression drops strictly after r1). At r=0,l≥1 each expression is either strictly negative (v1,v5) or exceeds2 (v2,v3,v4), by the positive dominant base terms. This proves the exact table over all l,r and completes classification.

## Reproducible physical coefficient method
For one-port or split two-port skeleton enumerate states (mask of used fixed vertices,last type,number of port runs). Fixed vertices used at most once, successive types must follow actual arcs, and adjacent repeats of one port are forbidden. Between port visits consume fixed vertices because the two ports are acyclic, so each count is bounded by one plus the number of fixed vertices. Record each full fixed-vertex cover once at each admissible completion; ordered module runs lift in q!S(length,q) ways. Convert via q!S(m,q)=Σ_(j=0)^q(−1)^(q−j)binom(q,j)j^m. Subtract the original polynomial from the flipped one. The exact integer recurrence computes the displayed finite coefficients including zero base terms; no fitting to numerical samples.

Independent literal subset DP enumerated all 344 single-arc flips of the precursor at a=1…8 and found precisely the listed one, three, zero, one, zero, zero, zero, zero repair moves. Actual successful expanded outgoing masks:
```
{"a":1,"i":1,"j":4,"H":45,"D":[34,52,41,19,5,24]}
{"a":2,"i":0,"j":2,"H":117,"D":[66,68,73,83,39,15,48]}
{"a":2,"i":0,"j":4,"H":117,"D":[86,68,72,83,38,15,48]}
{"a":2,"i":0,"j":5,"H":117,"D":[102,68,72,83,39,14,48]}
{"a":4,"i":1,"j":8,"H":837,"D":[286,28,280,272,288,335,159,63,194]}
```
The all-order inequalities, rather than these checks, exclude later a. A separate heuristic later-start search (24,150 candidate evaluations, 913 encounters at H309) found no complete chart for R(a=m+2); near-matches at first two terms gave subsequent count2289 vs required2325. That heuristic does not certify exclusion of that larger universe and is not used above.

## Bridges and scope
S288 synchronized ports give exact two-clock responses; S289 single-base offset compiler separates bounded local cancellations; S286 replica cancellation demonstrates why common changes may remove large interactions, but a literal +2 repair still needs a valid physical domain. The present birth-four case shows a sharp cutoff for single-arc repair even when split positions can vary arbitrarily with a. The remaining all-a construction and Chan–Pak remain OPEN.
