# S223 extension: full square-sum graph of signed binary repunits

Source [S223 square-sum bridge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session223_root_changes_and_local_factors_20261107/bridges/REPORT.md) proves the plus-only graph on P_a=2^a+1 has exactly one edge 3–33. This note classifies the graph on BOTH signed rails, M_b=2^b−1 (b≥2), P_a (a≥1), identifying duplicate numbers (the only duplicate is P_1=M_2=3).

Same-minus edges are impossible: M_a+M_b≡2 mod4 for a,b≥2. Same-plus edges are exactly the inherited 3–33 edge. For mixed pairs the equation reduces to
```
P_a+M_b=2^a+2^b=s².
```
If a=b this is square iff a is odd, then s=2^((a+1)/2). For a≠b, put u=min(a,b), d=|a−b|≥1. Then exact 2-adic valuation is u, so u must be even. After dividing by 2^u the square condition is 1+2^d=v². The positive even factors (v−1),(v+1) are powers of two separated by two, hence precisely 2 and4, giving v=3,d=3. Conversely every such pair works and s=3·2^(u/2).

**Complete component theorem:** on the union of the signed rails, excluding 1, there is precisely one two-vertex component (M_3,P_3)=(7,9), and for each odd j≥5 one four-vertex path
```
P_(j−3) — M_j — P_j — M_(j−3).
```
Indeed every even index≥2 occurs as j−3 for exactly one odd j≥5, every odd index≥3 belongs to its own j component, and P_1=M_2 belongs at the end of j=5. The inherited same-plus edge 3–33 is exactly the already listed M_2–P_5 mixed edge; it is NOT an extra chord. Thus all components are paths, no cycles, and every signed-repunit vertex is covered. If M_1=1 is adjoined, the extra edges are exactly 1–M_(2i), i≥1 (plus edge to P_1 is the same as 1–M_2). The entire graph then consists of K2 and a single infinite tree, an infinite star whose arms each have four edges. This is an actual infinite odd/even transition structure rather than identification with a Moore graph; its center has infinite degree, so a bounded-degree regular Moore condition fails.

## Prime-induced graph

For odd j≥3, P_j is divisible by3 and greater than3. Hence the prime subgraph contains at most one edge from each P4, precisely P_(j−3)–M_j if both are prime. This makes the prime subgraph a matching plus isolated vertices. The necessary exponent conditions are j−3=2^r (Fermat candidates), and j prime (Mersenne prime candidates), and both original primality conditions are still needed. In particular the five known Fermat primes 3,5,17,257,65537 have in this restricted prime graph, respectively, no partner, 31,127, no partner, 524287. Exact square witnesses 6²,12²,768²; the missing 257 partner would have been M_11=2047=23·89, a composite. The last 89 is a literal numerical link to the archive's Golay centroid cells, not a demonstrated code isomorphism. This restricted graph theorem does NOT classify Fermat primes' square-sum partners among all primes, or exclude further Fermat primes.

## Independent controls

Build the exact BigInt union of 2^a±1 for a=1..100, merging the duplicate3 and including1. For all 19,701 unordered vertex pairs (199 vertices), determine squarehood by integer binary-search square root and compare to the explicit path and star list. All agree; 195 edges in this truncated induced graph. The infinite classification follows from the elementary factor proof.

Historical links: S219's mixed signed monoid normal form retains the same duplicate 3 and shows that multiplicative primitivity differs from this additive forest; S222's odd-chain grid distinguishes a genuine shared vertex from geometric overlap; the prior {15,16,17,23} square-sum path boundary concerns the graph on a consecutive integer interval, unlike this disconnected induced graph. The recently posted S213 zero-zero physical contact bank likewise requires the actual named endpoints before combining two apparent edges: here 3–33 would otherwise wrongly close a cycle. No unrestricted square-sum or Chan–Pak conjecture is proved.
