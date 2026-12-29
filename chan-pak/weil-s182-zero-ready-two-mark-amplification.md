# Zero-ready wrapper: two named returns, Smith loss and amplification

Archive transfer 552/5415, index 5199, opus 2026-11-04 S76, [source](https://github.com/eliottcassidy2000/math/commit/3abe2971b9bf54e9afddfaafa9705ddc4bd26032).
Scope: exact restricted attachment theorem; not a proof of the Chan–Pak spectrum or Collatz.

## The two physical choices
For a rooted tournament (U,r) let h=H(U), s=start_r(U), q=H(U-r), F=number of ordered spanning two-slot path covers (P,Q) with P nonempty ending at r. The empty tournament has H=1 and empty slots are allowed. Take any nonempty tournament Z with a=H(Z), b=sum_{S⊆Z} H(Z[S])H(Z-S). Introduce w with w→Z→U and r→w→U-r. If U is strong the result is strong. The inherited zero-ready count is h'=a h+b F: w is first (a h), or r precedes w, and Z splits between before the U-prefix and after w (b F).

**Old mark r:** the full response is
    (h',s',q',F')=(a h+b F, a q,a q,2b F-a q).
Indeed a Hamilton path beginning at r must next use w since w has no other in-neighbor. Deleting r leaves w→Z→U-r. To count F', split on whether w belongs to the slot ending at r or the second slot. In either case w must start its slot, since its only in-neighbor r ends the first slot. In each case unrestricted splitting of Z and of U gives bF, except when the first slot begins at w, receives no Z, and its U portion is the singleton r. Those invalid covers number a q because the arc w→r is missing.

**New mark w:** the response is
    (h',s',q',F')=(a h+b F,a h,a h,a h+b F).
A cover whose first slot ends at w is either [w] alone (a h), or has r immediately before w with Z split freely across the two slots (b F). This also proves exact zero-ready reset F'=h', not a reusable independent port.

These formulas were independently checked by full subset Hamilton-path DP for all labeled U of orders 1–4, every root, and all labeled Z of orders 1–3 (3135 pairs). The DP uses H(empty)=1, E(S,i)=sum_{j in S-i, j→i}E(S-i,j), E({i},i)=1; F=sum_{S containing r} E(S,r)H(U-S). Compute starts on the converse. Both roots tested.

## Exact lattice transfer
On (h,q,F) the old-mark matrix has rows (a,0,b),(0,a,0),(0,-a,2b); determinant 2a²b. For g=gcd(a,b) the gcd of entries is g, of 2-minors a g, hence Smith factors (g,a,2ab/g). New mark image lies in F'=h', with plane lattice index ab and nonzero Smith factors (g,ab/g); the kernel is the q-line. For transitive pad of order m≥1, a=1,b=2^m: old mark index2^(m+1), new mark plane index2^m plus a lost dimension. These are exact lattice-index statements, not distributional entropy of actual tournament profiles.

## No recycling of the specific 29/31 gate under these two marks
S76's actual pair has difference (Δh,Δq,ΔF)=(2,-6,0) (B minus A), with Δs=0. After a common arbitrary nonempty pad, Δh'=2a. Keeping the old mark gives ΔF'=6a, Δq'=-6a; choosing the new mark gives ΔF'=Δq'=2a. In either case ΔF'≥Δh'>0 and Δq'≤Δh'. These inequalities persist under either common-root choice: for the old mark,
    ΔF''−Δh'' = b ΔF'−a(Δq'+Δh') ≥ (b−2a)Δh' ≥0;
the new mark gives equality. Here b≥2a (indeed b≥(|Z|+1)a by splitting each Hamilton path at all cuts; distinct paths and cuts give distinct ordered covers). Δq''≤Δh'' in both choices. Consequently every subsequent common nonempty pad multiplies the positive gap by at least a+b≥3, giving gap ≥2·3^(k−1) after k≥1 common wrappers. Equality is attained by singleton pads, always marking w. The first gap is exactly 2 only if a=1, i.e. Z transitive (a directed triangle's three paths extend by vertex insertion to distinct spanning paths). Re-marking successive new apices only gives plain multiplication by a+b; singleton pad gives 3, not an independent digit.

This eliminates repeated constant ±2 under **common** zero-ready pads and the prescribed two physical marks, even allowing nontransitive pads and different choices of mark at different rungs (same choice on both branches). It does not eliminate different pads on the two branches, selecting other physical roots, edge edits, or other birth grammars.

## Archive lenses
- [Zero-ready SCC decomposition](https://github.com/eliottcassidy2000/math/blob/3abe2971b9bf54e9afddfaafa9705ddc4bd26032/05-knowledge/results/triangle_return_170807_20261103/ZERO_READY.md): inherited scalar count.
- [Three-digit context isolation](https://github.com/eliottcassidy2000/math/blob/3abe2971b9bf54e9afddfaafa9705ddc4bd26032/05-knowledge/results/session183_two_branch_frontier_20261104/synthesis/NOTE.md): cutting injection b≥(|Z|+1)a.
- [S76 audited MRB mirror and symmetry split](https://github.com/eliottcassidy2000/math/blob/3abe2971b9bf54e9afddfaafa9705ddc4bd26032/05-knowledge/results/unit_start_pm2_port_pairs_symmetry_split_mrb_20261104.md): a second observable is needed to distinguish equal-value branches; here the marked deletion count is that observable.

Peer parallel: [marked physical Hamming edge orbits](https://github.com/eliottcassidy2000/each-problem/commit/99d2106f74cfeb5b08eb99188d2b13092dd835b4) retain endpoints before quotient. The two mark matrices here explain why changing a physical port cannot be replaced by an anonymous same-count state.
