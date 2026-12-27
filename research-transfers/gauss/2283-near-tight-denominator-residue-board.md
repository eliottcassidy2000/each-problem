# Transfer 2283 — Near-tight arithmetic board at denominator Np−1

Source: https://github.com/eliottcassidy2000/math/commit/fb102fc3d400ec52447380d6b509364c440b8e36 (targeted gap floor at D=14q−r).
The raw crossing denominator need not equal the reduced height denominator. Start with a candidate actual time t=u/D, gcd(u,D)=1, D=N p−1 for N≥3 and integer p≥1. We ask whether every speed is safe at height p/D>1/N.

## Exact residue board
Set z=Nu v mod D for each speed v, least nonnegative representative. Then
 ||v t||≥p/D iff z lies in one of the residue rows
 z=N s+j, 0≤s≤p−1, 1≤j≤N−2.
Equivalently the interval [0,D−1] loses precisely residue classes 0 and −1 mod N (with the last endpoint D itself omitted). Proof: let r=uv mod D. Ordinary safe residues are p≤r≤D−p=(N−1)p−1. Write r=j p+s with 1≤j≤N−2 and 0≤s<p. Since Np≡1 modD, multiplication by N maps r to j+Ns, and its maximum N(p−1)+N−2=D−1 needs no wrap. gcd(N,D)=1, so this map is bijective. Therefore the safe count is (N−2)p and two binding extreme residues r=p,D−p map exactly to ±1 mod D (represented 1,D−1). If this t realizes M=p/D<1/2, a binding pair exists by the sum-only theorem of transfer 2271, and its z-residues are precisely opposite ±1. Conversely such a pair at a clearing time is a local peak (opposite branches), but not necessarily the global highest peak.

At N=14 the near-tight candidate filter uses a 14-column integer board deleting columns 0 and13. The folded multiplication table's sign is now literal; a mod14 raw-speed covering condition does not imply which columns the *transformed* residues occupy, because reduction mod D introduces wraps of D≡−1 mod14. Example p=2, D=27: allowed transformed residues 1..12 and15..26; two exclusions 13,14 plus 0. p=1,D=13: 1..12 allowed. This is a finite exact parameterization for the sharpest near-threshold family. It does not show that arbitrarily large p cannot occur, nor that the candidate local maximum is largest. The original search mixed raw and reduced denominator; this theorem explicitly uses the candidate time denominator D=Np−1. More general D=Np−r gives z≡jr+Ns, with modular wrap and gcd(N,D)=gcd(N,r), so nonunit r need not give a bijection; that is a different ledger.

## Three archive lenses
- https://github.com/eliottcassidy2000/math/commit/08b04c0e32b924050c43dff24d8d49c8b3c6d665 — kind-pasteur-2026-03-14-S110e: |N(S)|^2 = 4^r * ((n-2k)!)^2 — UNIVERSAL formula
- https://github.com/eliottcassidy2000/math/commit/43fc93060744978157d656d0fddb2dc17af5e6e1 — opus-2026-03-07-S35c10: signed HP permanent S(T) and skeleton structure
- https://github.com/eliottcassidy2000/math/commit/750edd9dccb7c6cd61a8e5d95a4706c751ee6afc — codex-2026-06-05-S656: add CH carrier atlas
Even-block Walsh factors keep the literal support, the signed HP permanent skeleton keeps the signs, and CRT carry-fiber glue keeps the wrap count. These are exactly the cautions needed when using the residue board to test near-1/14 contacts.
