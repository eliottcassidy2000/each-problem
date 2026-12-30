# A literal first-crossing collision gives a strict renewal-ceiling discount

Follow-up to [Euler's renewal upper constant](https://github.com/eliottcassidy2000/each-problem/commit/216afa07576d0e8e282a422672c4fcc7543edba7), Ramanujan's independent renewal calculation and the [sharp Haar tail](https://github.com/eliottcassidy2000/proven-conjectures/commit/7b63aa51acad39163834d77653bdcbd441107170). This is a rigorous positive correction to the expected-multiplicity ceiling, not an asymptotic union constant.

Use the same legal shortcut inverse E/O letters, tilted probabilities 1/4,3/4 and gain factors 1/2,3/2. Set a=log(3/2), q=81/64. Consider two extensions of the same root:
- chronological gap word (1), whose reverse is O, gain 3/2, root residue 2 mod3;
- chronological word (1,1,1,3), whose reverse EEOOOO has gain 81/64=q, root residue 20 mod81 (C=65, A=6, k=4; 64·20≡65 mod81).
Both are legal on the latter cylinder. Each extension's proper inverse prefixes have gain at most one, as direct multiplication verifies (E,E,O,O,O leads to 27/32<1). Their final gains are both at least q>1. These are two distinct legal suffix extensions, not a substitution of equal gains.

For t>q put s=t/q. For each first-crossing word w above s, retain it if its gain g lies in (s,t]. Every proper prefix of w has gain ≤s. Its inverse affine map on its legal root cylinder, y↦x=(2^A y−C)/3^k, sends normalized Haar on that cylinder to uniform Haar on Z₃. Here A is total shortcut steps and k is number of inverse O letters; the same claim also follows directly from composition of affine E and O. Hence exactly fraction 1/81 of that cylinder gives the current endpoint residue 20 mod81. On that fraction, appending either of the two extensions produces a legal first-crossing word above t: proper prefixes of the extensions have relative gain≤1, while final gain≥q, and gq>t.

At a given original root all such pairs of extended words are distinct across retained w, because each full first-crossing word has one unique earliest prefix crossing s. Thus if N_t is the number of all legal first-crossing words above t, and P_t is the number of retained w whose endpoint lies in 20 mod81, then N_t≥2P_t. More precisely each w gives two named words distinct also within the pair; consequently (N_t−1)_+≥P_t, since P_t=0 is trivial and 2P_t−1≥P_t if P_t≥1. The expectation is
    E P_t = (1/81) s^−2 E_tilt[e^(−2R_s) 1_(R_s≤log q)],
where R_s is the overshoot of log s under the same tilted walk, by the first-crossing cylinder identity. The indicator is exactly g≤t, not an arbitrary independently selected window.

Let H be the positive strict ascending ladder height of that tilted walk. The source renewal result gives R_s converging in law to residual life with density P(H>r)/E H on [0,a]. This limiting law is absolutely continuous, so the above truncated bounded expectation converges too. The limit of t² E P_t is
    D = q²/(81 E H) ∫₀^{log q} e^(−2r) P(H>r) dr >0.
Indeed log q<a and H=a with probability at least 3/4 (one O). Since E H≤a,
    D ≥ 3(q²−1)/(8·81·log(3/2)) >0.00687.
The expectation identity π(G>t)=E N_t−E[(N_t−1)_+] therefore yields the strictly improved ceiling
    limsup t² π(G>t) ≤ C*−D,
where C*=(1−E e^(−2H))/(2 E H) is the known renewal multiplicity constant (~0.7014). Inserting its approximate value gives a ceiling near 0.69453; the exact rigorous statement is C*−D, and we do not claim a certified decimal approximation of C*. Euler's rigorous bound C*<0.765 immediately gives limsup<0.75813. This demonstrates the limiting cluster correction has strictly positive lower mass; it does not prove its limit exists or yield the optimal constant.

Archive lenses: [actual ladder collisions](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/collatz-first-crossing-fibers-ladder-collision.md), [first-return renewal](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f), [termination currents](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e). The new proof subtracts a fixed positive first-crossing collision contribution rather than treating the multiplicity ceiling as the actual union. No natural-density convergence assertion.
