# Transfer 1024 — ideal screw-helix quotient and exact first directed cycle count

Source: [KPS S18y](https://github.com/eliottcassidy2000/math/commit/873b09dc259a074a8dc971a696f6a45fe26bc735), mentions i→i+4 and nominal 18/5 residues per full turn, then proposes a quaternion/OCF connection. We only analyze an ideal discrete graph model, with step lengths 1 and 4, and nominal period 18. This is not a model of actual folding pathways, biological function, or structural prediction.

## The finite sequence is not the periodic quotient
On ordinary integer sites 0,...,N−1 direct backbone and contact arcs forward by +1 and +4 when both endpoints are present. The graph is acyclic: every arc increases the label. It has no directed cycles and exactly one Hamilton path (the increasing order), since a path visiting all sites must traverse successive labels. If some consecutive arc is removed, no Hamilton path exists, though the odd-cycle polynomial is still 1. Thus the tournament OCF identity cannot be transferred to arbitrary partial contact graphs. In a quotient by a screw period, new directed cycles arise because labels wrap; they are not directed cycles of the finite sequence.

## Periodic cycle theorem
Take the cyclic directed graph on Z/N with arcs x→x+1 and x→x+4, N=18m, m>=1. Its directed girth is L=3ceil(N/12)=3ceil(3m/2). The number of shortest directed cycles is
N/L * binom(L,(N−L)/3).
Indeed a length ell closed positive-step word with b long steps has lift displacement ell+3b=qN, q>=1. Since N multiple 3, ell must be multiple 3; since each step <=4, ell>=N/4. Thus ell>=L. For this L we have L<=N and 4L<2N, so all closed words have q=1. The integer b=(N−L)/3 lies between 0 and L. Every such composition reaches N with strictly positive increments, hence its partial sums before the end are strictly between 0 and N and it is simple in the quotient. Choose N starts and binom(L,b) ordered step words; divide by L (each actual directed simple cycle has L starting vertices even when its step word is periodic). This proves both attainment and exact count.

At N=18 the girth is 6, with b=4 and count 18/6*15=45. Directed odd girth is 9. At that length the q=1 words have b=3, giving 18/9*binom(9,3)=168 cycles. There are also exactly two q=2 cycles, because displacement 36 requires all steps +4, whose permutation on Z/18 has two orbits of length 9. Total first odd cycles: 170. The distinction 45 versus 170 separates the shortest cycles from the first odd ones, even though the same two local steps are used. For m>=2 the odd girth is the smallest odd multiple of 3 at least N/4, say L_odd; 4L_odd<2N for m>=2, so the same binomial formula with L_odd applies. These arithmetic counts are exact for the quotient graph only.

The actual screw transformation in an ideal helix includes translation as well as rotation, so a phase of 18 residues is not a closed trajectory in space. The new cycles are quotient artifacts in precisely the sense highlighted by the archive: the angular projection forgets axial displacement. Neither a geometric chirality nor quaternion multiplication follows from an integer contact offset.

Three archived lenses:
- https://github.com/eliottcassidy2000/math/commit/b45f00702e205bb52917bd03b0adc6b41169e184 — kind-pasteur-2026-03-06-S20: DRT/LTT classification verified at n=7, DC-OCF negative result
- https://github.com/eliottcassidy2000/math/commit/89e450c62c60727bb518a81beed44fb3eb41b915 — boxeph-2026-07-17-S68: close-out -- LEM-041 effective frame theorem (capstone closed: envelope x2.5-3.3, effective Chebyshev, per-character bounds) + HYP-7215
- https://github.com/eliottcassidy2000/math/commit/245bc253c43cb227021cdf3bfad4b7f6c4f949df — opus-2026-04-02-S10: CR2/DNG/NEF support — embedded JPEG preview extraction in browser
- [Marked winding cycle enumeration](https://github.com/eliottcassidy2000/each-problem/commit/c96153f29f21ae76862cb1d6166282efdc38ce0c) distinguishes total winding from actual support; the two +4 orbits at winding two give a small literal counterexample to counting only winding one.
