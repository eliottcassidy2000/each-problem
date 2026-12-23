# S237 continuation: exact state complexity of every linear fixed-port residue observer

Status: proved for all M and every linear arithmetic output of the inherited fixed-port tail system. No arbitrary-integer coverage or Chan–Pak proof claimed.

Source [S237 minimal modular tail memory](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session237_chanpak_synthesis_20261109/arithmetic_states/PROOF.md), and [endpoint observer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session237_chanpak_synthesis_20261109/arithmetic_states/ENDPOINT_OBSERVER.md). The old Session206 pumping theorem in the former supplies reachability; the new result is the general exact quotient.

Write m=2j+p, p∈{0,1}, and z=Q(m)/2, with the inherited binary pair energy Q. For a modulus M≥1 retain j,z modulo M and p exactly. The arithmetic state space is (Z/M)^2×{0,1}, all reachable by the source's pumping lemma (including every parity separately). On appending binary input d most significant first, transition
```
(j,z,p) -> (2j+p, z+d(j+p), d) mod M in the first two coordinates.
```
Fix a,b,c in Z/M and output y=a j+b z+c p modulo M. Additive constants in the output do not affect the minimal state count. This includes every fixed physical seed normalized tail count, because
```
(H_s(m)-1)/2=(h-1)/2 + Rj - d_s z + ((R-e_s)/2)p,
```
where h is odd and R-e_s even. The source's actual endpoint count E=m-Q has coefficients (2,-2,1); normalized full root H has (2,-1,1).

## Exact formula

If b≠0 modulo M, the minimum state count is
```
2 M^2 / (gcd(a,b,M) gcd(b,M)).
```
If b=0, put g=gcd(a,M). The minimum is M/g if a≡2c mod M and g divides c, and 2M/g otherwise. At M=1 this gives one state. The optimal automaton is the reachable quotient by future-output equivalence described below. Any two inequivalent states are distinguished by a suffix of length at most two, which is sharp for the general linear observer.

## Proof

Compare states with differences J=j-j', Z=z-z', P=p-p'. Use arithmetic modulo M and note P∈{-1,0,1}. Equality of outputs on suffixes empty, 0 and 1 implies respectively
```
aJ+bZ+cP=0,
a(2J+P)+bZ=0,
b(J+P)=0   [subtract output at 0 from output at 1].
```
The suffixes 00 and 01 additionally yield
```
a(2J+P)=0,
b(2J+P)=0.
```
These follow by comparing the differences at the node after 0 and its two children. Taking the difference between the two b-equations implies bJ=0 and bP=0.

If b≠0, bP=0 forces P=0 even for composite moduli, since P is 0 or ±1. The remaining conditions are precisely aJ=bJ=bZ=0. These are sufficient for **all suffixes**: after either digit the new differences are (2J,Z+dJ,0); all three annihilation relations remain true. Thus each equivalence class within a fixed parity has gcd(a,b,M) gcd(b,M) members, and distinct parities never merge. Divide the 2M² reachable states by that class size.

If b=0, z is invisible. For equal parity, aJ=0 (classes of size g). For opposite parity, the first two equalities require a≡2c mod M and aJ=−cP, solvable iff g|c. These conditions imply the latter two equalities; after either digit parity is equal and a(2J+P)=0, so all continuations are equal. Whenever opposite parity merging is possible, it pairs each quotient class of one parity with exactly one of the other parity; otherwise no merge occurs. This proves the formula and the two-step distinction bound.

For sharpness take M=2 and (a,b,c)=(0,1,0). The empty/0/1 signature has only four values, whereas the full quotient has eight states. Explicit states (j,z,p)=(0,0,0),(1,0,1) have identical current and one-bit output, but suffix 01 yields different z. This is a parity-shadow leak needing a second read.

## Mixed moduli and exact joint register

For simultaneous normalized full root count modulo M and endpoint count modulo N, put K=lcm(M,N/gcd(N,2)). If M≥2 the exact joint state count is 2K², regardless of whether N is odd or even. Each constituent minimal equivalence relation follows above (or S237); their intersection is precisely equality of p, j,z mod K. This is reachable from the source pumping lemma at K, and the pair output is sufficient to distinguish different quotient states by a suffix of at most one bit, since both constituent observers have that property. M=1 reduces to the endpoint formula already in S237 (including N=1). Thus the mixed observer prices the shared arithmetic register by an lcm, not by multiplying independent state counts. For arbitrary families at a common modulus, the corresponding annihilator conditions can be intersected in the same way; if any b is nonzero then parity is fully observable from future outputs.

## Independent finite corroboration
For M=1..10 exhaust all M³ coefficient triples and all 2M² states. Group by length≤2 output signatures; verify that each group has a single pair of successor groups and count against the closed form. This checks 3025 distinct arithmetic observers and 441650 state/output tests; 276 of these observers genuinely require depth two for some distinction. Each finite signature check uses only modular additions. The proof above supplies all moduli, not an extrapolation.

## Synthesis
Three archive themes are explicit here: S205's binary pair energy, S226's Smith congruence budget, and S232's diagonal subgroup code quotient. The second suffix step acts like a kernel read rather than a redundant measurement; the peer's signed-noise incidence distance (Slack p1798060408295299) furnishes a complementary example of named measurements revealing a hidden class. The physical tournament seed coefficients matter: modular memory is now precisely priced, including degeneracy when its Q coefficient disappears. A finite observer's surjectivity or minimality cannot prove actual integer occupancy, distinguish all rooted physical objects, or settle Chan–Pak.
