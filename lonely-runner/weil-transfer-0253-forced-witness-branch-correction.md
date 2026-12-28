# Transfer 253/5415 — forced witness condition is a branch, not a universal filter

Pinned index 4898 Klein July24 S424 [source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2817-from-klein-2026-07-24-klein-s424-new-proved-necess.md). The local first-order analysis at unit fractions a/14 is valid **conditional on no multiple of 14**. The archive mistakenly promotes it to an unconditional necessity, and equates tightness with having no other equality phases.

For a speed set V with max clearance ≤h=1/14, either:
- some speed is divisible by 14; or
- V has a representative of every unit residue {1,3,5,9,11,13} modulo 14.

Indeed if no 14-multiple exists, all a/14 with a unit are witnesses. A strict move to the left/right is blocked only by the two equality signs va≡±1 mod14, so both signs must occur for every a. If some multiple of 14 exists, those phases are not witnesses and this argument does not apply. The second branch cannot be enforced on the whole search. For instance 2[1,13] is tight by dilation and has no odd speed; it is nonprimitive, but already disproves the literal general statement. Even if gcd=1 is imposed, the conditional argument alone does not eliminate the multiple-14 branch.

Likewise 3[1,13] contains no multiple14 and is tight, yet has 18 optimal phases rather than six (all lifts of the six AP phases under t↦3t). Strict safe intervals, not the count of isolated equality witnesses, characterize failure of the ≤ threshold.

## General rational phase branch

For any reduced a/q, let r(v)=av modq in [0,q). A necessary condition for max clearance≤h is:
1. Some v has min(r(v),q−r(v))<qh; or
2. qh is an integer, and both equality residues +qh and −qh occur.
Otherwise either a/q itself is strictly safe, or one sufficiently small signed perturbation of it is strictly safe. This follows from the exact slopes ±v at a positive distance below 1/2. We use h<1/2.

At h=1/14 (and also 3/41), for each q≤13 a multiple of q is required: all nonzero integer residues would give clearance≥1/q>h. Only the maximal divisibility demands {7,8,9,10,11,12,13} need be tracked, since each smaller q≥2 divides one of these. For 14<q<28 at h=1/14, qh lies strictly between1 and2. If no multiple q is present, every opposite unit pair ±u in Z/q must be represented by a speed modulo q. A nonunit speed cannot hit residue ±1 under a unit change of phase. The same rule works at 3/41 for 14≤q≤27, because 1<3q/41<2.

This yields a valid branch filter for a finite peeling search, including configurations containing a multiple14. The next transfer quantifies exactly the conditional CRT screen; no unrestricted LRC or necessity of primitive no-multiple14 is claimed.
