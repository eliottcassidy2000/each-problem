# Optimal partial sheet synchronization

Source: [sheet tables and root-27 rank](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/sheets_root27_rank_untouchables_20261025.md), the modular-sheet component of [Opus S57](https://github.com/eliottcassidy2000/math/commit/b96c47480d8dac01e4bf4a61a2778e55f3dd25dc).

Take odd m>=3, a named halving k and shift t>=0. Compare the plus-sheet target (3x+1)2^(-k) to the minus-sheet target from -x with k+t halvings. Let g_t=gcd(m,2^t+1). The number A(t) of exactly agreeing source residues x mod m is
- g_t if 3 does not divide m/g_t;
- 0 otherwise.
Indeed the equality is (2^t+1)(3x+1)=0 mod m. Dividing out the gcd reduces to a single equation modulo m/g_t which has one root if 3 is invertible and none otherwise. This compares actual named rows, not whole-sheet signs alone.

For each prime power p^e||m form v_p=v2(ord_(p^e)(2)); it equals v2(ord_p(2)) by the odd-prime kernel. Define M_v=prod_(p^e||m,v_p=v) p^e for v>=1. Then:
- If 3 does not divide m, max_t A(t)=max(1,max_v M_v).
- If 3 divides m, max_t A(t)=M_1 (the group containing the full 3-power).
In particular full agreement occurs exactly when all prime-power factors have one common positive v.

Proof: for a positive valuation g_t at p, t has exact 2-adic valuation v_p-1, because 2^t=-1 mod p is equivalent to t being an odd multiple of half the order. Thus g_t divides the one compatible M_v. To attain M_v, write ord_(p^e)(2)=2^v d_p with d_p odd, take t=2^(v-1) lcm_(p|M_v)d_p. This gives the full -1 at every prime power in that group and no contribution from other groups. If 3 divides m only v=1 with sufficient 3-adic precision gives nonzero A(t). Otherwise a gcd of 1 gives one row even without a compatible group.

The full-M_v shifts have exact density 1/(2^v lcm d_p) in the integers, because t must have that single congruence class modulo 2^v lcm d_p. Thus the maximal partial match has a sharp phase price as well as a size. Examples m=15: max A=3, not 5 because the residue obstruction at 3 kills the competing strip; m=35: max A=5, not 7 because 2 has odd order modulo 7; m=21: max A=3. None has a common all-row seam.

This lifts the classical all-modulus alternation criterion to an exact best-agreement problem even when synchronization globally fails. It says nothing about the physical halving valuations along a Collatz orbit.
