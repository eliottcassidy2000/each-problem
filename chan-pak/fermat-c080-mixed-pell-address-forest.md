# C080: exact mixed binary–ternary Chan–Pak address forest and coding tariff

Source receipt: read the complete owner-authorized conversation section C080, UTF-16 [799502,811467), source checksum d581282c, 1,147,554 code units. Topics: finite Fano-line-translation conjugacy, balanced ternary shear (mod 9), Catalan unit-denominator signed Collatz, Hamilton path product, signed binary parent, and Chan–Pak holes. These are distinct from an unconditional Collatz descent proof. The following extension changes the address forest itself by incorporating the physically available ordered-join multiplication by 3.

## 1. Canonical mixed predecessor and finite roots

On positive odds let R(h)=(h+1)/2 if h=1 mod 4 and (h-1)/2 if h=3 mod 4. Let P(h)=h/3 if 3|h, and R(h) otherwise. On h>1, P(h)<h. Delete 7 and 21. Retain an arc parent -> child only when the child has that canonical predecessor. Its forward children are 3h, and whichever of 2h-1, 2h+1 are coprime to 3, discarding h itself and holes.

The entire remaining forest has exactly five roots 1,13,41,43,63. Indeed the only nontrivial roots arise when the parent is one of the deleted addresses. At 7 the forward canonical children are 13 and 21; at 21 they are 41,43,63. This exhausts the possibilities. Every other address strictly descends to one of them. In particular the old binary root 15 is now obtained by multiplying 5 by 3, while 63 is a new root because its preferred predecessor 21 is absent.

All five counts have explicit tournament witnesses:
| count | order | upper-triangle lexicographic arc bits (1 = forward) |
|---|---:|---|
|1|1|empty|
|13|5|1001010000|
|41|6|000110001000000|
|43|6|000110101000000|
|63|8|1100011100000000010011110100|

The standard subset Hamilton path DP D(S,v)=sum_(u in S-v, u->v) D(S-v,u), with singleton 1, verifies each. Ordered join multiplies Hamilton path counts because every directed Hamilton path must traverse the first shore before the second. A directed triangle has count 3.

**Exact conditional equivalence.** The positive-coverage assertion of Chan–Pak (every positive odd other than 7,21 occurs) holds iff, for every attained admissible h, the coprime-to-3 children 2h±1 (other than h and forbidden addresses) are attained. Necessity is immediate; sufficiency follows by induction along P, with the five explicit seed boards and automatic multiplication by 3. This is weaker as a construction obligation than the full binary closure: every admissible multiple of 3 can be delegated to multiplication, with 63 separately seeded. It does not prove the remaining dyadic closure or the nonattainment of the two holes. In this restricted canonical grammar every non-seed 3-unit has its unique producer; suppressing its named dyadic contact blocks that vertex. For positive odd targets <=X and X>=63 there are exactly floor((X+1)/2)-floor((X+3)/6)-5 required such contacts: omit the four 3-unit seeds 1,13,41,43 and hole 7 (21 and 63 are multiples of 3). Their asymptotic proportion is 2/3 of all positive odds.

## 2. Exact Pell growth

Type A = divisible by 3, B = coprime to 3. Below an ordinary A node there is one A child, two B; below B one A, one B. For the complete ordinary subtrees (root itself included), depth series satisfy A=1+z(A+2B), B=1+z(A+B). Hence A=(1+z)/(1-2z-z^2), B=1/(1-2z-z^2).

In the full tree rooted at 1 the self-edge is suppressed, so series 1+zA. Node 7 first occurs at depth two; remove its whole B subtree and reattach the three B roots 13,41,43 and A root 63. The forest's depth series is therefore
F(z)=1+zA-z^2B+3B+A=(5-z^2)/(1-2z-z^2).
Depth counts 5,10,24,58,140,338,816,1970,4756,11482,27720,66922,161564 follow exactly. Exponential growth 1+sqrt(2) is the intrinsic mixed certificate branching, not the ordinary Collatz inverse branching.

## 3. Exact mixed-radix probability and physical height

For a canonical path let M be the product of edge multipliers (3 for join, 2 for either signed dyadic child). Each edge is h' = a h + b with a>=2, |b|<=1. Thus |h/M-r|<=sum_{j>=1}2^-j<1 for root r. For r=1 the first step is 3, so beyond it h/M lies strictly between 2/3 and 4/3; at the root itself ratio=1. Hence h and M are uniformly comparable (the other roots are fixed).

Give every A vertex three equiprobable labels (each probability 1/3), every B vertex two labels (1/2). Missing edges at the deleted nodes or root are rejected labels, not reassigned. Write w_A=3,w_B=2. Along each retained edge u->v the label probability is exactly w_type(v)/(a*w_type(u)): for A->A it is 1/3, A->B each 1/3, B->A 1/2, B->B 1/2. Consequently a named path has weight w_type(h)/(M*w_type(r)), exactly. With equal root weights 1/5, a prefix-free family has total weight <=1 and each weight is Theta(1/h), uniformly. Kraft assigns binary prefix lengths ceil(-log2(weight))=log2 h+O(1) for ANY such family. This is a genuine mixed 2/3 digit certificate without a per-step mode bit; the current state already specifies the radix. It is impossible to use this as a single constant-overhead prefix code for all finite nodes simultaneously: sum over all admissible odds 1/h diverges. Supply a stopping depth or a prefix-free frontier, or pay a self-delimiting overhead. This is a direct complement to Ramanujan's oracle-model Kraft audit: here the model choice is intrinsically state-determined.

The row transfer matrix at weight s is [[3^-s,2*2^-s],[3^-s,2^-s]]. At s=1 its positive right eigenvector (3,2) has eigenvalue 1. All entries strictly decrease with s, so the full ordinary subtree's height-pressure crosses 1 exactly at s=1. Finite holes and startup change neither the bound nor the critical exponent. This is a *physical count-address* result: ordinary positive Collatz uses the actual parity on u=(h-1)/2, where multiplying by 3 and subsequent permitted halving are not arbitrary. Neither the mixed forest's contraction, its coding bound, nor its Fano coincidence proves ordinary Collatz convergence.

## Replay

Independently enumerated all odd addresses below 200000, excluding holes; checked their parent chains terminate at the five roots. Enumerated all 275805 distinct forest vertices through depth 12, verified the predecessor and no duplicates; 375798 total address/edge checks. Direct subset-DP checked the four nontrivial seed masks. The 63 witness was found by a bounded search and verified by its explicit bits. These are finite replays of the exact identities, not claims of a closed general spectrum.
