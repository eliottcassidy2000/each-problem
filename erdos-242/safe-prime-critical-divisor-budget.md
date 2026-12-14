# Erdős–Straus safe-prime ports: classify the one-short divisor budget

This sharpens the safe-prime corollary in the [signed divisor-box criterion](https://github.com/eliottcassidy2000/math/blob/498e8690c06aefd4438b973e0d89fb007ce83c9e/research/erdos_straus_two_divisor_boxes_signed_cycles_20261213.md). It classifies a fixed box, not the existence of a successful box for every input of [Erdős #242](https://www.erdosproblems.com/242).

## Classification

Let m=2r+1 be prime with r an odd prime, and let gcd(N,m)=1. List the residues of prime-factor copies of N, repeated with multiplicity. Omit all copies with residue 1 and let k be the remaining count. Assume k≥r−1. Then the divisor residues contain **no** opposite pair exactly in one of these cases:

1. Every factor is a square modulo m.
2. k=r−1 and every active factor lies in one inverse pair {a,a⁻¹}, with a a nonsquare and a≠−1.

In particular at the old threshold minus one, a single nonsquare factor suffices if there is a second active residue outside its inverse pair. A factor −1 gives the immediate certificate 1 and that prime itself.

## Proof

Write D for the product of the k two-element sets {1,u}, one with each active prime-factor copy. These products are exactly the divisor residues. If D∩(−D)=∅ then |D|≤r. Its multiplicative stabilizer cannot contain −1. The only possible nontrivial stabilizer is the subgroup of order r, the squares. If a nonsquare factor occurs, D contains both 1 and a nonsquare; invariance by the squares would then make it the whole group. Thus in that case a failed box has trivial stabilizer. Every prefix product, in any order and grouping, has trivial stabilizer too: a stabilizer of a prefix would stabilize the final product.

By [Kneser's theorem](https://arxiv.org/abs/1303.3539), each two-element factor now grows a prefix by at least one. If k≥r this contradicts |D|≤r. When k=r−1, suppose u and v are active factors with v neither u nor its inverse. The grouped factor {1,u,v,uv} then has four distinct elements, growing its contribution from two to three. This grouping already gives |D|≥k+2>r. Hence a failed one-short box with a nonsquare requires every active residue to lie in that same nonsquare's inverse pair.

Conversely all squares cannot give opposite residues since −1 is a nonsquare for m≡3 mod 4. In the other case a has order 2r, and all divisor exponents of a range over a contiguous interval of integer width k=r−1. No two exponents differ by r modulo 2r, so there is no opposite pair. This also proves that the new hypothesis cannot be weakened to nonsquare presence alone at the one-short budget: m=11, N=2⁴ is a failing box.

## A witness in the hard congruence class

Take p=54601≡1 mod 840 and m=11, with N=(p+m)/4=13653=3²·37·41. The four active residues are 3,3,4,8, and 8 is a nonsquare. They are not in a single inverse pair. Divisors U=111 and V=1517 read 1 and −1 modulo 11; the two complementary factors are NU/V=999 and NV/U=186591. The denominators are (13653,72728532,993956604); direct integer cross multiplication verifies the identity, and trial division verifies p prime. This is a new sufficient test for the given port, not a claim that this p had no previously known decomposition.

Exact replay: for each m in {7,11,23,47,59,83,107} and 1≤N≤50000 coprime to m, trial-factor N, start D={1}, and for each prime copy q replace D by D∪qD mod m. At the 51485 boxes with k≥r−1, compare opposite-pair presence with the stated classification. There were no discrepancies. At the one-short threshold, 10026 boxes had a nonsquare, no factor −1, and a successful pair.

## What survives

The relevant extra data is a second *multiplicative direction*: not every additional prime copy provides a different direction. Two noninverse factors give a literal four-point product set, which adds one to the growth budget without presuming any new denominator. The next obstruction is to force this near-critical budget at some port of each prime, or to use a different mechanism at smaller k. This result does neither and does not settle #242.

**The next deficit has one exceptional orbit.** [Uniform proof and literal replay](https://github.com/eliottcassidy2000/math/commit/79c3d2eb4012376dd044f193487e27ebf9d6482f): for safe q≥47, mixed opposite-free boxes remain short arcs at deficit floor(r/3)+3. The only new exception over all safe q with r≥5 is at q=23, Cayley’s (1,1,8,8,8) up to inverse signs and generator change. Three heterochromatic triples force a useful majority; in the square-majority case, the two layer increments constrain the nonsquares to exponents 1 or 3 in the square-root generator. This classification does not force a successful port for every input.
