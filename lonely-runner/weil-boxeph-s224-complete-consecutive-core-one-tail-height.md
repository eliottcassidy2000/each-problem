# S224 exact consecutive-core one-tail height and maximizer count

Frozen [S224](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2736-from-boxeph-2026-07-21-boxeph-s224-leveraging-the-to.md) found exact rational deep-well values by pair-sum scan. Here is a direct all-height derivation and complete maximum register for the unbroken consecutive core, not a two-far or unrestricted Wall A result.

Let n>=2, C={1,...,n-1}, integer w>=n. Then
M(C union {w}) = 1/n if n does not divide w; otherwise w/[n(w+1)].
If n∤w, the maximizing phases are exactly the phi(n) primitive fractions j/n. If n|w and w>n, exactly two: t=w/[n(w+1)] and its reflection. If w=n, the maximizing phases are exactly the primitive fractions of denominator n+1.

Proof: on each Farey cell a/b<c/d of order n−1, the old minimum is min(bt−a,c−dt). Any numerator-denominator pair with positive denominator <=n−1 is outside the open cell; expand in the unimodular basis (a,b),(c,d). On the lower side its second coefficient is nonpositive and first is positive, so its error vt−u is at least bt−a. On the upper side the analogous error is at least c−dt. Both endpoints give actual candidate errors. Thus the cell maximum is 1/(b+d) at its mediant. Since b+d>=n, equality 1/n occurs exactly at the reduced fractions of denominator n (their two Farey neighbors have denominators summing to n, by the Farey insertion rule).

If n∤w, every such fraction is safe for w with distance >=1/n, proving the first assertion. If n|w, set M*=w/[n(w+1)]. For w>n this is strictly larger than 1/(n+1), so a contender must lie in a cell with b+d=n. Its center t0 is primitive j/n and wt0 integral. If old minimum >=M*, write x=t−t0. Then |x| <= (1/n−M*)/a0 where a0=b for x<=0 and d for x>=0. Consequently ||wt||<=w|x|<=M*/a0<=M*. Equality requires a0=1 and |x|=1/[n(w+1)]. The only denominator-one neighbors are 0/1 and 1/1, so t=M* or 1−M*. In those outer cells equality indeed occurs. The case w=n is the ordinary consecutive core of size n, using the same Farey proof.

At n=13,w=182 formula yields 14/183; w=364 gives 28/365. More generally all *nonmultiples* of n preserve the entire old maximum set, every multiple above n leaves just two outer phases. This supplies a sharp distinction between height and marked maximizing phase entropy. The peer's [one-drop 12-core result](https://github.com/eliottcassidy2000/each-problem/commit/0ca94cc1607bd06e11623748bbfc0c45790e1827) handles additional missing-speed cores; the proof here only uses the unbroken AP.
