# Collatz two-mismatch synchronization is the positive 3x−1 basin problem

The user's two multiplication-table rails (3x+1 and 3x−1) meet literally in the relative affine coordinate of synchronized pairs. This extends the [two-mismatch inverse word guard](https://github.com/eliottcassidy2000/each-problem/commit/14bafb4ac82f2b0eb8f35fb8587bc39ff99cbe47), [affine compiler](https://github.com/eliottcassidy2000/each-problem/commit/b25c5f150384761c25e4de4a70f4e7e9624e87f4), and [Ramanujan's two-step meeting atoms](https://github.com/eliottcassidy2000/math/blob/6ba6cb9cf84a28b8052ab5e370209a72238321f3/research/ramanujan-plasma-parity-translation-quarter-extremizers-eighth-gap.md). All physical pair statements refer to finite parity histories, not global Collatz descent.

## Nonzero relative count levels: literal minus-clock matching spine

Write the current relation y=a x+b, a=3^(J_y-J_x) unequal to one, b in the 2-adic integers. Let q=nu_2(a-1) and w=b/(a-1). Along equal parity e, the *same* slope persists and the normalized offset changes by

    w -> w/2 if e=0;   w -> (3w-1)/2 if e=1.

Thus as long as w is integral 2-adically, choosing e=parity(w) follows exactly the minus shortcut clock M(w); it keeps w integral. Choosing the opposite parity instead makes its valuation -1. From then on, either common parity lowers the valuation by exactly one at each step. Since nu_2(b)=q+nu_2(w), the next mismatch occurs when w reaches valuation -q.

This gives a sharp description of every matching hold, strengthening the earlier congruence compiler. If nu_2(b)<q, the hold's matching length is deterministically ell=nu_2(b), and every common word of length ell is admissible. If nu_2(b)>=q, every matching length ell>=q is possible. The matching word consists of
- ell-q deterministic minus-clock parity bits;
- one bit opposite to the minus-clock parity (the exit);
- q-1 arbitrary common bits.

Then the next step is the mismatch, with either first-start parity admissible. This yields exactly 2^q prefix lifts of length ell+1 in the second case. Every bit choice here is physically realizable in a current starting cylinder: the relative-gap parity determines only whether the two bits match, while the first-start parity is a free next bit and its suffix chart remains a bijection. In particular a four-mismatch primitive excursion has nonzero levels |S|=1,2,1; there are deterministic spines with free tail widths q=1,3,1. No independence between actual integer trajectories is needed.

## Exact return function at two mismatches

Start with positive odd integer gap d between two positive starts. The first parity necessarily differs. Immediately after the first mismatch the two possible slopes and normalized offsets are

    a=3,   w_+=(1+3d)/4;
    a=1/3, w_-=(1-3d)/4.

Exactly one w is integral, the other has valuation -1. At q=1 the nonintegral branch returns or continues its mismatch sign at the very next step, while the integral branch can follow the deterministic minus clock for any chosen length and then exit. Choose the returning sign at the next mismatch, so the two odd counts become equal. There is exactly one parity-prefix cylinder of each length t>=2 with first/last mismatches and no intermediate mismatch (as a starting residue mod 2^t). Its Haar mass is 2^-t. This also gives the physical returning-gap function:

- If d≡1 mod4: at t=2 the gap is (3d+1)/4. For t>=3 put W=M^(t-3)((1+3d)/4) and sign e=+1.
- If d≡3 mod4: at t=2 the gap is (3d-1)/4. For t>=3 put W=M^(t-3)((1-3d)/4) and sign e=-1.

For t>=3 the exact signed returning gap is

    d_t = e*(W-1)/2 if W odd,
          e*(3W-2)/2 if W even.

To derive the latter, the forced exit at odd W uses common even, sending w to W/2; at even W uses common odd, sending w to (3W-1)/2. The opposite mismatch then restores slope one; its gap is w_exit-1/2 for a=3 and 1/2-w_exit for a=1/3. The formulas include possible exact coalescence. The immediate-return branch follows by the same final mismatch formula.

Exactly one word per t and gap means this is a deterministic return kernel on odd gaps, not a random selection of alternate words. The choice of t under Haar given eventual return after two mismatches is geometric, with unnormalized masses 2^-t totaling 1/2. If the next mismatch has the other sign instead of the returning sign, the process leaves this two-mismatch sector. After a nonzero return gap, its valuation gives the next deterministic same-slope common interval. This makes repeated excursions physically composable.

## Exact equivalence to the minus fixed-point basin

The even-W returning gap cannot be zero, and the odd-W one is zero precisely at W=1. Immediate returns t=2 are nonzero for positive odd d. If d≡3 mod4, the integral branch starts negative, and the minus clock preserves negative integers; it can never reach 1. If d≡1 mod4 the integral start is positive.

Consequently:

    There exist two positive ordinary Collatz starts at odd gap d
    that synchronize in value and count at their second mismatch
    iff d≡1 mod4 and M^j((3d+1)/4)=1 for some j>=0.

The iff is exact: any finite legal parity prefix has a whole residue cylinder of actual positive integer lifts, and at equal slope the returning gap is independent of which lift is selected. Its zero makes both values coincide. This is a genuine reduction between a specific two-start synchronization problem on the + rail and the fixed-point basin on the − rail. It does not claim that every gap coalesces after exactly two mismatches, nor that either the plus or minus global dynamics is decided.

Conversely basin membership for any positive integer W under M reduces to this gap problem: if W≡1 mod3 take d=(4W-1)/3, an odd integer congruent1 mod4. If W≡2 mod3 replace W by 2W, which reaches W in one step and is 1 mod3. If W is divisible by3, follow initial halvings to its odd part then one odd minus step, yielding a positive integer congruent1 mod3. This is an explicit equivalence of the two membership questions.

The known little negative-cycle analogues have literal return-gap laws: d=9 gives integral W=7 and minus orbit 7→10→5→7. The immediate return gap is 7; the later gaps repeat 3,14,2. For d=13 the same cycle is rotated. For d=1 the integral W=1 is fixed, so every t>=3 return gap is zero. This agrees with the exceptional parity cylinders, and explains why the two-mismatch rare-gap guard is not simply a fixed modulus excluded forever.

## Exact controls

For every exponent difference -6..6 except zero, affine offset numerator B=-16..16 with a=A/D and b=B/D in the usual powers-of-three chart, and matching length ell=0..9, compare the deterministic-spine/exit-tail matching words plus both mismatch parities against simulation of all first-site residues mod2^(ell+1). All 3960 cases and their 4364 literal valid prefix words agree exactly.

Separately for every odd positive d<100 and t=2..10 simulate all first-start residues mod2^t; keep exactly first+last mismatch with equal odd count. All 450 one-cylinder return cases have precisely the formula above, after 102200 literal starting-residue controls. This independently tests the normalized offset law and the return-gap prediction.

Three archive lenses:
- [Burnside sign-flip correction case](https://github.com/eliottcassidy2000/math/commit/48b961402b09dd960f443e88e2e15739d3aabc90) emphasizes that the sign must be carried at every transition; the two orientations here have different integral branches and return-gap formulas.
- [Even-ladder pinch census](https://github.com/eliottcassidy2000/math/commit/6fa6dcf3e7586fc561ac2f56ac60373f9480e134) records why a discrete extremum need not live at a reduced fraction. Here the exact parity cylinder, rather than a nominal odd part, determines the legal return word.
- [Blue/black line fibration](https://github.com/eliottcassidy2000/math/commit/f81fd562d4c481e40cd9729cc7df038e3bd846b8) gives a useful distinction between a unique marked partner and aggregate multiplicity. Our one-cylinder-per-return-time theorem is a literal marked fibration.

Next: compose the exact minus-spine exits through a four-mismatch primitive excursion (levels 1,2,1), or use the return-gap basin equivalence to classify the exceptional tubes supporting highly populated actual synchronized groups. The global Collatz conjecture, and the original maximizing-population extraction, remain open.
