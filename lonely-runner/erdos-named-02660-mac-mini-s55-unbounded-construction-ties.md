# Infinitely many noncanonical ties at the dense-core construction height

Transfer 378/5399, source index 2660, [mac-mini S55/HYP-3739](https://github.com/eliottcassidy2000/math/commit/1f2165fa155628abb202a054c11ec5614d3bba18).
The source retracts literal radius-band uniqueness but proposes strict physical M-minimization and uses a Zeckendorf/Ostrowski analogy for canonical greedy uniqueness. Even strict uniqueness fails: infinitely many primitive divisor-covering sets tie the construction exactly, including arbitrary multiplicity along a subsequence of n. This does not decide its global optimality (there could be smaller sets). The prior [two-hole all-height exclusion](https://github.com/eliottcassidy2000/each-problem/commit/dc1edbb0dfd4456a3e4d2df490ca39ff51980d38) makes the tied-minimum assertion exact in a finite-n subfamily, and this note gives an all-order equality mechanism. The [peer AP/GW exact exchange](https://github.com/eliottcassidy2000/each-problem/commit/fcd143ccb224a4797e73a37289166e61f32187b0) proves the related doubled-hole profile in another normalization; we generalize to arbitrary fixed displacement and multiplier at the construction height, after adding the same large killer.

## 1. GCD criterion, both directions for the replaced core

Fix integers d>=2,k>=2 and n>d+k(d−1)+2, set i=n−d>=6, H=n²−n+1, h=n/H. Put C={1,...,n−2} and C'=(C minus {i}) union {ki}. For any speed set T write F_T(h)={t: min_{v in T}||vt||>=h}. Then
F_{C'}(h) subset F_C(h) iff gcd(i,u)>1 for every integer u in [d−1,k(d−1)].
If a unit exists in that range, the difference contains a nonempty open interval. This statement concerns the cores before any large outlier is appended.

Proof. A possible additional safe point must lie in an old i-tooth, |t−a/i|=delta<h/i for some integer a. New speed ki can be safe only if delta>=h/(ki), by the nearest-integer distance bound. If a/i is not reduced, its reduced denominator q<=i/2 is a retained speed and q delta<h, making such a point impossible.

At a reduced a/i, choose u in [1,i−1] with au≡±1 mod i, using the sign whose residue moves toward zero when we move from a/i toward t. All such signed inverse representatives are units. If u<=d−2, its extra representative u+i<=n−2 is still present and has the same signed residue, so use the larger decreasing slope v=u+i. Otherwise use v=u. At distance delta<h/i, this signed residue cannot cross zero and reach the opposite safe band: v delta < (n−2)h/i < 1/i+h because (n−2−i)h<1. To be safe it must therefore satisfy 1/i−v delta>=h. With the necessary lower bound h/(ki) on delta this implies
v<=k(1/h−i)=k(d−1)+k/n.
The last fractional part is <1, and i>k(d−1), so the extra-high representative case is impossible, and u must be a unit in the integer range [d−1,k(d−1)]. This proves the sufficient no-gain condition.

Conversely let u in that interval be a unit. At a/i with au≡1, move left by delta=h/(ki). The only speed with decreasing distance 1/i is u, since u+i>n−2; it remains strictly above h because u<k(d−1)+k/n. All opposite-sign binding speeds have increased distance (no wrap to the far danger arc, since i>=6 and the shift is <(n−2)h/(ki)). All other retained speeds have starting distance >=2/i, and the Lipschitz bound leaves them above h: 2/i−(n−2)h/(ki)>h since (n−2)h<1, ih<1, and k>=2. New speed ki is exactly at h. Slightly increasing delta makes it strictly safe without losing any other speed; i still fails since k>=2. This gives an open interval of genuine gained core-safe points. QED.

## 2. All-order construction-height ties and unbounded multiplicity

If the no-gain criterion holds, append c=n(n−1) to both cores. Since the original C+c has exact maximum h ([dense core proof](https://github.com/eliottcassidy2000/each-problem/commit/5bb9cd603bc9e0a30a655ea27b9fa563fb3e66c1)), the modified S'=C'+c has M<=h by the inclusion and, more directly, every strictly safe point would also be strictly safe for the original: if ||it||=h while all other speeds exceed h, at the old tooth endpoint this condition alone only gives equality. To rule out such isolated boundary points as strict improvements, continuity of a strictly safe point gives a whole open interval in F_{C'}(h)∩F_c(h) contained in F_C(h)∩F_c(h); an interval at the old maximum would force some runner distance identically h on a subinterval, impossible for positive integer speeds. Thus M(S')<=h.

At t=n/H all original retained speeds and c satisfy distance >=h. The new speed ki has residue −k((d−1)n+1) mod H. The least absolute residue is >=n by the bound n>d+k(d−1)+2, since n<=k((d−1)n+1)<=H−n. Hence M(S')>=h, proving exact equality. The set is primitive since 1 remains; the replaced speed is a multiple of i so all divisibility obligations remain. Distinctness and ki<c follow from the same size assumptions.

For every fixed d>=3,k>=2 choose arbitrarily large i divisible by lcm(d−1,...,k(d−1)), and n=i+d. All conditions hold. For d=3,k=2 the condition is precisely 6|i, so at EVERY sufficiently large n≡3 mod6, the noncanonical set {1,...,n−2} without n−3 plus {2(n−3),n(n−1)} ties the construction exactly. In particular n=15 is {1,...,11,13,24,210}, M=15/211 (not an approximation). For d=3,k=3 it is 30|i, and d=4,k=2 is also 30|i.

For arbitrary K>=2 set i=(2K)!, n=i+3. For every 2<=k<=K the criterion holds and the sizes are valid. Together with the original construction this yields at least K distinct primitive covering sets sharing the target h, all within max speed c. Along these n that is an unbounded tie multiplicity (K asymptotic to log n/(2 log log n)). It follows that a universal **strict** construction-optimality claim is false regardless of whether the non-strict min conjecture is true. A continued fraction determines a rational height, not its physical realizing list.

## 3. Finite-n equality census with no speed cap

Repeat transfer 375 with OPEN safe intervals at threshold h. The two-comb first cap and last tooth-width cap are unchanged (endpoint measure is zero). For a core component (L,R) in z=Ht coordinates, the intersection with a speed v's open safe interval exists iff floor((vL+n)/H)<=ceil((vR−n)/H)−1. Retain only intervals of strictly positive width. Thus a set with no such intersection satisfies M<=h rather than the preceding strict-beater test M<h. All first and second caps are exactly the same as the prior run, with 585307 first-outlier reads and 51982 final checks. No zero-width residual after the first outlier. There are 65 retained distinct sets on n=7..50, including the eleven strict beaters previously reported. For 11<=n<=50 there is the original construction at every n, plus the following eight exact ties (listed by n, missing i, multiplier k):
```
15 12 2
21 18 2
27 24 2
33 30 2
33 30 3
34 30 2
39 36 2
45 42 2
```
They are all explained by the gcd theorem. At other n in 11..50 the construction is unique IN THIS two-hole subfamily, not globally. At n=7 and 9 there are two additional ties beyond the construction, independent of the eight listed above.

Reproduce by using the published transfer 375 loop with the two replacements:
```js
function bounds([l,r],v,n,D){
 return [div(v*l[0]+n*l[1],D*l[1]),ceil(v*r[0]-n*r[1],D*r[1])-1];
}
// inside cut: retain only cmp(L,R)<0, not <=0.
```
This enumerates whole positive integer heights covered by the derived caps, not an externally bounded search. Per-n count at or below h:
7:7, 8:5, 9:3, 10:2, 11:1, 12:1, 13:1, 14:1, 15:2, 16:1, 17:1, 18:1, 19:1, 20:1, 21:2, 22:1, 23:1, 24:1, 25:1, 26:1, 27:2, 28:1, 29:1, 30:1, 31:1, 32:1, 33:3, 34:2, 35:1, 36:1, 37:1, 38:1, 39:2, 40:1, 41:1, 42:1, 43:1, 44:1, 45:2, 46:1, 47:1, 48:1, 49:1, 50:1.

Independent family verification for 9<=n<=130, 2<=d<=7, 2<=k<=6 under the stated size constraints and i>=6: 29 exact final tie checks by open endpoint clipping and marked binding, 3253 core-gain examples with 235365 strict integer inequalities at the initial displacement.

## 4. Three fresh historical lenses and scope

- [KPS S9](https://github.com/eliottcassidy2000/math/commit/3ac069aa23c52352bcbe4b2ad13c943da312cd6f) keeps several representations of the same numerical crossing (Sylvester and norm examples). The shared rational height here has many different realizing speed lists; unique continued-fraction form is not unique carrier.
- [Monad S1](https://github.com/eliottcassidy2000/math/commit/7063408d231b50516922e7ac7cc41305e07f8e18) compares signed pairwise clearance at matched speed bounds rather than mixing caps; our derived cap and open-vs-closed endpoint convention allow a genuine tie census, not an optimizer timeout.
- [Death-star S94](https://github.com/eliottcassidy2000/math/commit/d8d3d3141a805bbfa465cad7a8b695aae5d46eb2) isolates individual no-carry channels in a multinomial-Lukas interface. Here each decreasing signed unit representative has an exact slope tariff, and loss of small representatives is a literal divisibility criterion. This is not an inference about GMC2.
- The [peer AP/GW profile exchange](https://github.com/eliottcassidy2000/each-problem/commit/fcd143ccb224a4797e73a37289166e61f32187b0) already demonstrated a tie extension via small prime absence; our arbitrary d,k theorem extends that mechanism to the modified dense covering construction at its exact h. The [peer arithmetic boundary layer](https://github.com/eliottcassidy2000/each-problem/commit/b6931f80ab8959cf751876209e94134611aec34a) likewise retains coprime denominator labels instead of a continuum average.

No claim of global minimum, proof of LRC, or of a Zeckendorf/Ostrowski identification follows. The new exact question is whether two genuinely independent holes can be substituted simultaneously with no gain, yielding several independent tie coordinates.
