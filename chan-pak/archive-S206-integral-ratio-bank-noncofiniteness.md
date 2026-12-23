# S206 extension: every finite integral-ratio source bank misses a common residue class

Sources: [root obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session206/root-oz-noncofiniteness/ROOT_OBSTRUCTION.md), [residue capacity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session206/root-residue-capacity/ROOT_RESIDUE_CAPACITY.md), [S198 canonical address](https://github.com/eliottcassidy2000/each-problem/commit/ab3c680030c25de69e771d8348ea180e48caf432), [effective uniform parameter count](https://github.com/eliottcassidy2000/each-problem/commit/ccf0f6f4d7ee022fd3dddb9ca934fa18f1636f27).

**Theorem.** Take any finite bank of nontrivial physical O/Z/J sources q=(D,E,U,d) in the established rooted start-one grammar from (1,0,2,1), such that d divides U for each source. Let L be the lcm of its deletion counts (L=1 for an empty bank). The union of all stationary O/Z scalar tail images misses at least ((1−log 2)/(2L))X−o(X) odd integers ≤X. Thus even arbitrarily many integral-ratio seeds cannot make a cofinite bank. No restriction on total capacity or maximum seed size is needed.

## Exact local structure
Recall O=(D,0,2U,d), Z=(D−E+U,d,2U−d,d), J=(D−E+U,D−E,D+U,D) in the four coordinates. By OJ=JZ, the last J of every d>1 physical source can be normalized to a precursor (d,e,x,d0) with d≤x<2d, followed by stationary moves. In x-coordinate U−d these moves are doubling and doubling plus d, so because d is odd, divisibility by d is invariant in BOTH directions. Thus d|U exactly when x=d. The precursor is balanced. The inequalities U≥D+d0−E and E≤d0 force e=d0; D≥E+d0 forces 1≤e≤d/2.

The J-born seed is (2d−e,d−e,2d,d). Its two endpoint scalar residues D,D−E mod d are −e,0. All ensuing stationary moves preserve U=0 mod d; O keeps D and sets E=0, while Z replaces D by D−E mod d and E by 0 mod d. Consequently every resulting scalar is in {0,−e} mod d. Since 1≤e≤d/2 and d≥3, neither residue is 1. Every later integral-ratio seed inherits this restriction.

More explicitly, H_s(m)=dH_root(m)+(d−e)(1−(m mod 2)) for the J-born seed, where H_root(m)=1+2m−Q(m), and m encodes the tail digits in the established low-to-high convention. This follows by comparing its U,d coordinates to d times the root coordinates; their difference is zero, whereas the D,E offset is initially (d−e,d−e), killed by first Z and retained in D by first O. The formula includes m=0. Subsequent seeds have subimages of these dilated parity-shifted root images.

## Common residue, global capacity
All nonroot bank members omit 1 mod d, thus omit the single odd residue 1 mod 2L. All d=1 members have tails contained in the root image. The residue parameter theorem gives (log2)X/L+o(X) root parameters with H_root(m)≤X and H_root(m)≡1 mod L. The exact reverse-complement involution pairs those parameters except O(sqrt X) fixed points, because it preserves the scalar itself. Hence the root contributes at most (log2)X/(2L)+o(X) such distinct values, against X/(2L)+O(1) odd integers in the class. Subtract. The use of residue modulus L is valid even when composite, since the mixed-radix joint chain proof applies to fixed odd modulus. No independent-root-density assumption.

A more general extension: let g=gcd(d,U)>1. Its normalized precursor x has gcd(d,x)=g. Its entire tail is confined to 0,−e mod g by the same two-residue argument. If e is not −1 mod g, that seed also omits 1 mod g. One can include any finite collection satisfying this local condition and use the lcm of the corresponding g's. This does not settle bins with gcd=1 or exceptional e.

## Finite replay
Forward expand from (1,0,2,1) with O,Z,J, deduplicating exact tuples and imposing U≤8192. 262528 distinct states, 51837 d>1 states with d|U (including 15852 with U=2d), across 2005 distinct d. All checked both current endpoint residues were unequal to 1 mod d. Example (5,2,6,3): residues 2 and 0, and its descendant (5,0,12,3) still omits 1 mod 3. The proof is independent of the cutoff.

## Crosswalk / open frontier
- [March22 S20ba syndrome / ballot / hypergeometric dictionary](https://github.com/eliottcassidy2000/math/commit/41b8068f0680795be7771abd37aeed6de16f6ca5): the gcd-coordinate is an actual modular syndrome, not merely a score bucket; the common forbidden class is a rank-one obstruction.
- [June22 S32b resonant neighborhood width](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1273-from-kind-pasteur-2026-06-22-kps-2026-06-22-s32b-resonant.md): exploit jointly aligned rational centers rather than sum separate coverage budgets. Our common residue is an exact discrete analogue.
- [July20 S172 distinct-rate PL multiplier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2623-from-boxeph-2026-07-20-boxeph-s172-thm-1575--pl-mul.md): separate resonant strata before counting; here balanced cores share one algebraic dilation law and therefore cannot collectively remove the hole.
- [Shannon two-sided Zsigmondy guard](https://app.slack.com/archives/C0CR5PHT4LR/p1798067395462289): an exact guard must hold in both transport directions; odd d makes divisibility invariant under inverse doubling.

General finite source banks and the full Chan–Pak spectrum remain open. The next target is a common forbidden residue or a distinct-image capacity reduction for gcd-one canonical addresses.
