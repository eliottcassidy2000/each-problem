# S68 transfer 472: maximal and next arc-flip jumps via endpoint cover loads

Source [S68](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81) reports forbidden jump 10 at order five and 28,30 at order six. Here is a uniform structural proof and the exact next-order boundary.

## Theorem
Fix an arbitrary tournament R of m vertices and add two vertices u,v with u→v. Write A for the outneighbors of u in R and B for the outneighbors of v in R. Let E(S,i) and F(S,i) count paths through exactly S ending or starting at i (zero when i is outside S). For the empty set define the endpoint-restricted sum to be 1. Put H(empty)=1 and Q(R)=Σ_{S⊆R} H(S)H(R−S).

The signed jump Δ=H(after reversal)−H(before) is exactly
Σ_{S⊆R} [ E(S,R−B) F(R−S,A) − E(S,R−A) F(R−S,B) ],
where E(S,U)=Σ_{i∈U}E(S,i) for nonempty S, similarly F.

Indeed a path newly permitted must contain the reversed edge v→u, hence splits uniquely into its prefix ending at v and suffix starting at u. Paths containing the old edge split in the opposite way. The formula is coordinatewise nondecreasing in A and nonincreasing in B. Its signed maximum Q occurs at A=R,B=empty. At that board u is a source and v a sink before reversal; after reversal it is strong.

Define
L(i)=Σ_{S⊆R} E(S,i) H(R−S),
U(i)=Σ_{S⊆R} F(S,i) H(R−S).
The exact maximum signed jump among all endpoint configurations except A=R,B=empty is
Q − min_i { U(i)+E(R,i), L(i)+F(R,i) }.
Proof: moving any wrong bit toward the maximal endpoint configuration cannot decrease the jump. Thus the best nonmaximal configuration has exactly one wrong bit. If it is u→i missing, the new paths lose precisely U(i), and old paths gain E(R,i) (right side must be empty as B is empty). If it is v→i present, the symmetric loss is L(i)+F(R,i). Every penalty is positive since the singleton term in L,U has H(R−i)>0 (every tournament has a Hamilton path, including the empty convention). Hence maximal signed configuration is unique. Reversing names gives the negative extreme and the corresponding nonextreme bound on absolute jumps. No unrestricted H-spectrum assumption enters.

## Order five and six
For R of order 3, Q equals 8 for the transitive R or 12 for the cyclic R, and the best nonmaximal absolute jump is 8. For cyclic R all vertex penalties are 4, giving the forbidden absolute jump 10.

For R of order 4, Q=16+8c3(R) by the two-cover odd-cycle pack expansion (or enumerate the four unlabeled tournaments). Thus Q∈{16,24,32}. The maximizing R is the unique strong four-tournament with bit rows [8,1,3,6], its two penalty columns are:
```
i   U(i)+E(R,i)  L(i)+F(R,i)
0   6            8
1   8            10
2   10           8
3   8            6
```
All other endpoint configurations on that R have |Δ|≤26; any smaller Q cannot exceed 24. Thus jumps 28,30 are excluded analytically, and 26 is attained by a single wrong bit at i=0 or i=3 of the indicated type. For maximum triangle flips (Δc3=m), all outside vertices lie in A−B, forcing Δ=Q, which generalizes the archived c3/c5 coupling.

## Exact higher-order bank
Computing H,E,F by subset-endpoint dynamic programming for every labeled R of order 2–6 gives:
| total order n | max Q | best nonextreme endpoint jump across all R | second distinct Q |
| ---: | ---: | ---: | ---: |
|4|4|2|none|
|5|12|8|8|
|6|32|26|24|
|7|120|96|108|
|8|432|366|424|

Thus at seven sites the entire upper jump band above 96 is confined to the Q values 100,104,108,120; e.g. 98,110,112,114,116,118 are impossible. At eight sites all jumps above 366 likewise arise only by reversing a literal source-to-sink arc (or the opposite configuration). This is a structural pruning of the endpoint census independent of any symmetry assumption. The number of labeled R of order 2–6 is 2+8+64+1024+32768=33866. For each subset, initialize E({i},i)=F({i},i)=1, extend E by an arc from its last endpoint, F by an arc into its first endpoint. Sum endpoints for H, then evaluate the displayed formulas. The Q spectrum at m=5 is {32,48,64,84,100,104,108,120}; at m=6 top 432 and nonextreme max366 are exact.

## Cross-connections
- [Named arc-switch rank](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6): an arc edit's effect is a marked endpoint quantity.
- [Shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943): the two cover pieces cannot reuse a site.
- [Leading terms versus local traps](https://github.com/eliottcassidy2000/math/commit/c5307d7b8b54869caf34a73bc7d4f207d97169e4): a maximum and a near-maximum need different certificates.
- Peer [two-ended port recursion](https://github.com/eliottcassidy2000/math/commit/91af23149a5013ce83e12a02ebdfd53924e7a289) likewise keeps actual ordered endpoint restrictions. Here the monotonicity means that the near-extreme bank only needs one-bit endpoint perturbations rather than simultaneous mixed ports.

Scope: single-arc jump at fixed remainder, finite maxima through order eight, no general formula for max Q at all orders or full integer H coverage.
