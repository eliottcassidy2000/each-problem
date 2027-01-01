# Transfer 2314 — sharper boundary currency and exact rational-apex collar

## Source

Read [codex June20 S40, HYP-2666/T908](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69193), the two-gate boundary currency argument. Its 31,788 primitive anchored core rows through 18 verify the joint budget p0+(1/7+3/8)p1<=cap9, and isolate the shell-1-full register. Raw p1/3 already has counterexamples. We strengthen the coefficient budget, extend the core range, and certify the actual apex cover at unbounded height and dilation. The separate [transfer 2309 shell-1 theorem](https://github.com/eliottcassidy2000/each-problem/commit/32ba6c4fcc6049e7bb296e7d7c5fd773c966bc6c) concerns relative safe mass of a different twelve-runner set; no unproved implication from that set to this core is assumed.

Let cap=1979/4004. For a primitive seven-positive core S and E'={0} union S, write p_j for the probability of exactly j missed nonzero sectors. Let P=p0+p1/7. The normalized core bank in this transfer is S⊂[1,B], B=18 or20, with gcd S=1. The final nine-site board is E={0} union gS union {w}, w>g max S. Divide by gcd(g,w) to represent E={0} union qS union {a}, gcd(a,q)=1, a>q max S. Actual cover is p_0(E). Define tax T=(p_0(E)−P)/p1 when p1>0.

## 1. Exact joint budget through20

For both B=18 and B=20 the exact extremizers and values are unchanged:

| core register | max P+(3/8)p1 | max P+(2/5)p1 | max P+(1/2)p1 | smallest allowed c=(cap−P)/p1 |
|---|---|---|---|---|
|all|12449/27440|11828/25725|1993/4116|388929/718718|
|shell-1-full|6389/15680|6131/14700|5357/11760|194226/323323|

The all-core extremizer in every column is S={1,2,3,4,5,6,7}; the shell-full extremizer is {1,2,3,4,5,6,8}. There are 31,788 primitive rows at B18, of which 364 shell-full; B20 has 77,400 primitive rows, 560 shell-full. In particular an entire **half-p1** budget is safe on this larger bank: a stronger statement about the admissible currency, not a claim that the actual tax always obeys it. The minimum allowed c is sharp, since increasing it beyond the given value breaks the corresponding maximizing core. These shell marks refer to the normalized base, not to an arbitrary overall dilation.

Proof: integer common cell clock D=7*lcm(S); enumerate distinct walls, keep actual sector counts, and integrate p0,p1 by exact ticks. Compare all rational entries by cross multiplication. This directly reproduces the source c=3/8 result and extends the range and the c values. Neither the low-safe-mass gate nor any global unproved p1 tax enters the computation.

## 2. Rational apex and actual-cover rank

**Theorem.** For every primitive seven-positive S⊂[1,20] and arbitrary positive g,w satisfying w>g max S, the three largest p_0(E) values, up to overall dilation, are uniquely attained by:

| reduced E | p_0 | actual tax |
|---|---|---|
|0,1,2,3,4,5,6,7,8|2447/5880|2225/10052|
|0,2,4,6,7,8,10,12,14|99/245|11/32|
|0,1,2,3,4,5,6,7,9|1181/2940|815/5026|

All other boards in the family have cover <2/5. Thus all these boards satisfy cap strictly. The ranks extend transfer 2306, which covered normalized bases through16; the second even-heavy finite witness was credited to HYP-2898 there.

Use the [exact folded-sheet law from transfer2306](https://github.com/eliottcassidy2000/each-problem/commit/86279bd84fc9a5e8f729259df03b823e81a37a27). Given core phase y={qx}, the q equiprobable sheets are permuted by gcd(a,q)=1. If there is exactly one missing sector s then its conditional fill probability is (h+1_{I_s}({a y}))/q, where q=7h+r, I_s starts at {qs/7}, length r/7. For r=0 it is precisely 1/7. Let p1 be the mass of the single-missing core cells; merge adjacent such cells when s is unchanged, and let c_supp be their number. Then

    p_0(E)−P <= (7−r)p1/(7q),
    |p_0(E)−P| <= r(7−r)c_supp/(49qa).

For target A>P use delta=A−P; enumerate q<=6p1/(7delta), excluding r=0 and q failing the sharper first inequality. Then enumerate a>q max S, gcd(a,q)=1, a<=r(7−r)c_supp/(49q delta). All other candidates are strictly below A. Direct integer primitive evaluation computes actual cover; no independence assumption is used.

At target 2/5, exact counts (a q node includes an empty numerator range):

| B | cores | q nodes | actual tests | maximum admitted q bound | maximum a bound |
|---:|---:|---:|---:|---:|---:|
|18|31788|6743|85836|3|102|
|20|77400|10767|145364|3|113|

The largest plateau is 621/1715 (AP core), so every cutoff was finite. Both scans give exactly the same three strict high rows, no equality at the target.

Replay formula: with D the common core clock, H=D/7 and the core single-miss intervals [l,u]/D with labels s, set P_t(z)=floor(z/D)*H+clamp(z mod D−tH,0,H). Let U be the sum over intervals and r consecutive t beginning at q*s mod7 of P_t(a u)−P_t(a l). Then actual cover is (q a D p0+a h D p1+U)/(q a D), and actual tax is (7U−r a D p1)/(7q a D p1). All terms in these numerators are integers.

The envelope comparison also holds throughout a continuous coefficient interval. At c=0 the largest P is 621/1715 for all cores and 129/490 for the shell-full bank (both at the same extremizers stated above). At the corresponding sharp c endpoints in Section 1 all rows are <=cap and the named extremizer attains cap. Affine interpolation proves that the listed maximizing core remains a maximizer for every real c between zero and that sharp endpoint, not only at the three test values.

## 3. Fractional-apex branch: sharp tax in the B18 bank

There is a useful exact distinction between integer and genuinely fractional apex ratios. Independently of the core, the pointwise upper bound T<=(7−r)/(7q) gives:

- q=2: T<=5/14;
- q=3: T<=4/21;
- every q>=4: T<=3/28 (true also for q divisible by 7, where tax is zero).

The last bound is attained by the pointwise expression at q=4 or8; q>=9 are bounded by 6/(7q) and the intermediate residues are checked directly. Therefore the old 3/8 tax obstacle *cannot come from q>=2*, even with arbitrary core shape. This is a restriction of the actual phase relation, not just an assertion that the numerator is large.

**Fractional-rank theorem (B18).** On all primitive seven-positive normalized bases S⊂[1,18], and all reduced q>=2,a>q max S, the largest actual normalized tax is uniquely
    532265/3919321,
at S={1,3,5,9,10,13,14}, q=2, a=29. Its actual cover is 234179/1662570. All p1 are positive in the bank. This is substantially below even the sharp abstract pointwise ceiling, and it does not extend as asserted to arbitrary normalized bases outside this bank.

For a positive target t, the first bound for tax eliminates every q with (7−r)/(7q)<t, and the second eliminates a>r(7−r)c_supp/(49q t p1). In particular for t=1/5 only q=2 remains. The two exact root implementations both certify no equality or excess in 1,216,941 tests (31,788 q nodes; max a236); this suggested the smaller exact candidate above from the tested bank. To certify the candidate itself, repeat at t=532265/3919321: only q=2 or3 can pass the pointwise bound, giving 63,576 q nodes, 3,726,485 exact tests, max a348. No strict excess and exactly the given equality. This does not infer a maximum from a scan without excluding the untested region.

Thus both the two-gate budget and actual cover admit full height-free and dilation-free bounded-normalized-core statements. The raw tax and cover are different objectives: for example the fractional tax leader has small cover, illustrating why the joint budget is the useful observer. General unbounded normalized cores and arbitrary twelve-runner configurations remain open.

Independent audit confirmed the B18/B20 exact direct-cover threshold scans, both half-tax envelopes, maxima of P and affine interpolation, and all 3,726,485 sharp fractional-tax candidates. The independent scan split the latter as 2,041,844 q2 rows and 1,684,641 q3 rows (eight q3 nodes have empty numerator ranges). No unrestricted LRC or Lean replay.
