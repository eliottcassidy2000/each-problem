# S281 — all gap-preserving left preparation phases and exact minimum order

Source [receiver proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session281_chanpak_20261112/receiver/PROOF.md), and [S280 fusion law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session280_arbitrary_switching_20261112/escape/PROOF.md). Rotation index 5336.

Suppose a physical r-bank of consecutive odd Hamilton counts shares (h,V,e), with h odd, V>=h. The S280 paid doubling gate needs e'=h, V'>h+2r, V'≡h+2r mod2h. S281 supplied a sufficient orbital criterion using special one-apex preparations. Here is the complete necessity and exact height window for arbitrary common LEFT same-root fusion preserving the +2 gaps. Assume r>=2 (a singleton does not constrain gap preservation). No assertion about right fusion or internal-arc changes.

**Theorem.** For m>=1 added vertices the completed receiver values of all such preparations are exactly

    V'=2^m(V-h)+h(1+2j),  0<=j<2^(m-1).

Each value comes from a unique one-apex root cut on the transitive deletion order. A completed paid doubling preparation exists at that size iff

    2^(m-1)V ≡ r (mod h),     2^m V > 2(h+r).

In particular the least positive preparation length is the least m satisfying these two conditions. If already e=h and V satisfies the paid gate, zero length also works. When the modular condition is solvable, all exponents m-1 make one residue class modulo ord_(h/gcd(h,V))(2), with modulus-one order interpreted as one. This gives an exact phase clock and exact first feasible size rather than only an eventual sufficient condition.

Proof. Use the 4x4 rooted-fusion carrier whose first row is (h,U-h,d-h,H-h). For common h,V,e on the right bank, H differences after left fusion multiply by h_L. Thus preserving differences +2 forces h_L=1. A tournament with exactly one Hamilton path is transitive: a cyclic triangle has three Hamilton paths and each extends to a path through the entire tournament by inserting one vertex at a time without changing the relative order of old vertices. Contradiction. Conversely transitive has one. Every admissible left context is therefore a root over an ordered transitive deletion of m vertices. A sequence of common left fusions collapses to one by associativity.

For this deletion Q_L=2^m and K_L=0: every subset splits the two ordered path slots uniquely, with alternating signs in the latter sum. Each deletion endpoint i=0,...,m-1 has E_i=2^i: every earlier vertex independently chooses a slot, every later vertex is in the other slot. Its signed F_i vanishes for i>0 by pairing any preceding vertex's slot, whereas F_0=-1. The root's incoming-set mask I gives V_L=1+I and e_L=1-(I mod2). By the source fusion laws,
 
    V'=2^m V+(V_L-2^m)h,
    e'=K_L e+(e_L-K_L)h.

So completion means I even, giving precisely the displayed progression. Every one of these contexts translates the counts equally, since the full receiving triple was common initially. All entries share the same residue mod2h, which matches the paid gate iff 2^(m-1)V≡r modh. Maximum V'=2^m V-h, hence the strict height test is necessary and sufficient. Dividing the linear congruence by gcd(h,V) gives the stated period (if r is not divisible by that gcd, no solution). Multiplication by 2 is invertible modulo odd h, so this proves orbital necessity throughout the specified preparation language.

The smallest successful V' at a permitted m is the first member of the progression strictly exceeding h+2r; the number of successful contexts is exactly the number of j above that threshold. For the archived raw bank h=15,V=1203,r=6 the m=2 phase is minimal even for a fully shared bank, and the completed values are 4767 and 4797. For the actual raw bank the e's differ, so the full progression of gap-preserving contexts is NOT asserted there; the source C1 with V'=4797 is certified. Necessity of the modular condition still holds for all raw-bank common LEFT *unit-deletion* preparations. The theorem does not prove that every nonunit context preserves raw-bank gaps, or that the widened bank re-arms.

Finite replay: m=1..8, positive odd h<=15, h<=V<=3h, r=1..16, enumerate every root incoming mask, retain even masks, check that at least one V' passes the gate iff the two conditions hold. 17,408 exact checks.

Connections: the S280 paid-carry deficit is the price of this next receiver; S276 unequal root-deletion corridor explains why one may not silently multiply gaps; S48 conditioned native receiver repairs motivate the full physical completion chart. This phase is literally the doubling orbit of an odd multiplication table (after dividing gcd), not a Collatz convergence argument. Fermat's S6039 joint safe unit wheel gives a richer comparison: in this restricted left language a single cyclic unit subgroup is the entire selector, even though broader seven-letter controls generate all finite residues. To extend the physical bank we must change the operation, not repeat a forbidden phase or treat residue selection as absolute-height selection.
