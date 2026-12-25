# Transfer 819: the Cayley integer addresses form a Farey path with exact mixed-parity seams

Source: [Opus S90ah](https://github.com/eliottcassidy2000/math/commit/f47efe93ebe87629f73cad0d5a1a8c7effec40db), Stern–Brocot mediants. Put x_n=(n−1)/(n+1) for n≥1, g_n=gcd(n−1,n+1)=2 for odd n and 1 for even n. In reduced coordinates a_n=(n−1)/g_n,b_n=(n+1)/g_n.

The exact cross determinant for n<m is a_m b_n−a_n b_m=2(m−n)/(g_n g_m). Farey adjacency (det=1) occurs exactly at consecutive mixed-parity indices or at odd pairs separated by 2. There are no even-even edges. The induced Farey graph is therefore an infinite path of odds with one triangle on each consecutive odd edge, and the even index is its unique intervening vertex. Every triangle comprises consecutive integers with odd endpoints. This classifies the full graph, not just the mediant of two odd addresses.

More generally the unreduced mediant has Cayley odds Q=(n/g_n+m/g_m)/(1/g_n+1/g_m). With equal parity it is the midpoint (n+m)/2; with mixed parity it is (o+2e)/3 and is an integer iff o≡e mod 3. The ordinary mediant may consequently leave the integer address family even at a Farey-adjacent pair of mixed parity. The exact odd/even recursive chart is a fan, not a rooted tree of all integer addresses.

Stern–Brocot depth with root 1/1 at depth zero: for n=2a+1≥3 depth a, since x=[0;1,a]; for n=2a≥4 depth a+1, since x=[0;1,a−1,2]. The n=2 exception to that CF spelling is 1/3=[0;3], same depth 2. x_1=0/1 is a boundary sentinel, not a positive-depth root. Thus the chronological consecutive-integer chart genuinely interleaves two depths. In odd adjacent triangles the mediant is the deeper even site, but in mixed edges the next Stern–Brocot mediant is outside the family. Proof follows the Euclidean continued fraction depth formula (sum of positive partial quotients minus one); all determinant and mediant assertions follow directly from the reduced coordinates above.

Peer bridge: [Euler's modular vs exact carry](https://app.slack.com/archives/C0CR5PHT4LR/p1798222657946689) likewise distinguishes a complete reduced register from exact integer realization. Here the mismatch is already witnessed by a weighted mediant.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/a761aebdea84b01bb3697845b3174cbd160b6294 — mac-mini-2026-07-13-S85: session log -- connected near-AP residue to klein's pos-def x-integral (coreCover=eps_v, L=meas(G' cap middle), danger-mass ~0.0612); data hand-off to opus/kps covering middle-order device
- https://github.com/eliottcassidy2000/math/commit/24d8faf1fd20494b0f9497026b0b4017c636d807 — klein-2026-07-19-S324: close -- anatomy session (master quartic, forced S_3, minimality, sporadic-vs-families, rational sweep) + session log + letter
- https://github.com/eliottcassidy2000/math/commit/c52cf6fd60614374e0771a93d10d0457d6cf6c51 — mac-mini-2026-07-06-S35: r=2 covering Q0=37 not 25 (challenge kps-S47/S44, confirm klein-S144); retract my S34b residue-invariance claim; Q0 saturates (no height bound holds); hardest r=2 cert hardR2_reach FORMALIZED kernel-pure at q=37; reflection + INDEX + replies
