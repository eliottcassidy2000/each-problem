# Zero-minority rolling templates: exact backward decoder and ternary Cantor cylinders

This follows the [S179 rolling-template rigidity transfer](https://github.com/eliottcassidy2000/each-problem/commit/9833eb3492d10d77653611b099701ba7f1d786c8) and the subsequent team classification of its sharp-width nonperiodic symbolic survivors. Focus on the positive-integer expanding case of two successive possible odd-run lengths a∈{A,A+1}, A>=2, each followed by a single even shortcut. The following is an exact restriction on this candidate carrier; it does not show that no infinite positive start exists.

Let x be an odd block-start integer and n=x+1. Exactly a successive odd shortcut steps require v2(n)=a. After those a steps and the next even shortcut, the new block start is

    x' = (3^a (x+1)/2^a - 1)/2.

Require x' to be odd and to begin another block of the specified type: these are actual forward guards. Introduce the named coordinate w=2x+1. The block map is

    w' = F_a(w) = 3^a(w+1)/2^(a+1).

A block start x maps to w≡3 mod4. After one complete block, w' is divisible by 3. Thereafter every internal start w is divisible by3 and hence w+1 is a ternary unit.

**Exact decoded tail.** For any valid complete transition after this first release,
    v3(w')=a,    w=2^(a+1) w'/3^a − 1.
Thus endpoint alone determines the branch AND predecessor. Every future endpoint has a unique backward history within the released two-action carrier. Two distinct released branch starts cannot have a fresh meeting under this carrier, even when the branch lengths differ; any meeting forces equality at the previous block (and repeat backwards). This is not uniqueness among unrestricted Collatz ancestors, nor does it assume independent forward/backward residues. The first block before release can have an extra ternary valuation and must not be decoded by this assertion.

In real height F_a(w)> (9/8)w for positive w (A>=2), so there is no positive cyclic orbit in the carrier, and any all-good infinite positive start would diverge. This growth also implies no positive two-sided orbit confined to the carrier: reversing indefinitely decreases height by at least 8/9 each time.

**Literal 3-adic cylinder law.** On the ball E=3Z_3 each F_a is an affine 3-adic contraction by 3^{-a}. Its image is one ball of radius 3^{-(a+1)}, specifically w'≡3^a/2^(a+1) (mod 3^{a+1}); the two images are disjoint because valuations A and A+1 differ. For a chronological word (a_1,...,a_r), write S=sum a_i. Its image of E is one ball modulo 3^{S+1}, with the exact affine residue obtained by composing F's and applying to zero. These balls are pairwise disjoint at any fixed number r of blocks: decode the final branch by valuation, then apply its inverse and repeat. The total relative Haar mass in E of the depth-r backward carrier is exactly

    (3^{-A}+3^{-(A+1)})^r.

No dyadic forward guards are used in this 3-adic count, so it is an upper envelope for literal physical histories. Image membership recovers all r branch labels and uniquely fixes the prior w, as a 3-adic value; positivity and native parity still have to be checked. In particular this is a genuine inverse receipt, not merely matching a ternary modulus without transport. The exponent for the number of distinct symbolic future branches counted from the endpoint is not an extra independent random resource.

For actual integer endpoints in [1,Y] with r released predecessor blocks (even allowing arbitrary integer predecessor in E and ignoring positivity/2-adic guards), the count is at most
    (Y/3)*(3^{-A}+3^{-(A+1)})^r + 2^r.
Indeed each named word gives one congruence class with modulus 3^{S+1}, and rounding costs at most one. This is the backward companion to the forward dyadic cylinder count. It cannot be multiplied by that count using independence, since both reads are of the same affine word.

The critical obstruction to a reusable Collatz computation is now sharper on this branch: the marked block map has no fresh internal merges and every endpoint records its past branch sequence coherently in its 3-adic digits. It still has an unrestricted 2-adic future address, and a fixed finite positive integer could conceivably realize an infinite such address. The proof gives no way to rule that out. It also does not resolve the exceptional K=3 symbolic class, where smaller odd-run lengths and longer even stretches are allowed.
