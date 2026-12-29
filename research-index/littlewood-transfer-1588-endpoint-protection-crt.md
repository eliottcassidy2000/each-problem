# Transfer 1588 — exact CRT factorization of anchor endpoint protection

Source [Codex S360 endpoint formalization](https://github.com/eliottcassidy2000/math/commit/2af4100f3d3982931feb0bfe2ec5dfa558b63932), actual index 1324/raw 1325, THM-357. The source uses a global lcm quotient and proposes nonnegative pressure/endpoint protection. Here is a factorization at an individual marked speed. This proves a restricted class, not general Lonely Runner.

## 1. Exact protection set of one speed at one anchor

Let n=k+1≥3, V distinct positive integer speeds, and choose anchor a∈V. For a sign ε=±1 its endpoints are t_m=(nm+ε)/(na), m mod a. For another speed b put g=gcd(a,b), A=a/g, B=b/g. It strictly protects that endpoint iff for some integer j

|B(nm+ε)−nA j|<A.

Set x=B(nm+ε)−nA j. The admissible x are exactly integers in [−A+1,A−1] congruent to εB mod n. Each such x corresponds to precisely one m residue mod A, obtained from

m ≡ B^{-1}(x−εB)/n mod A,

where the division is performed first in Z and B is a unit mod A. In other words m≡B^{-1}·((x−εB)/n) modulo A. For A=1 there is the unique trivial residue if x=0 is allowed. Distinct x give distinct m since interval width 2A−2<nA. This is a bijection: the congruence ensures the required integer j exists.

Thus the marked protection set P_b has size

floor((A−1−εB)/n) − ceil((−A+1−εB)/n) + 1.

The number of protected endpoints of anchor a at this sign, including all m mod a, is g|P_b|. Both signs have the same count by reflection. When A=1 the set is full iff n|B, i.e. b is a multiple of n a; otherwise it is empty. When A≥2, its size is at most floor((2A−2)/n)+1 < A. In particular no single protector with A≥2 protects every endpoint of either sign. This is an exact integer shadow, not an approximation by expected coverage 2/n.

## 2. Shared-prime block factorization

Discard A=1 protectors with empty set, and return zero unprotected endpoints if one is full. Group the remaining protectors b by connected components of the graph joining two when their periods A_b share a prime. For a component i let C_i=lcm(A_b for b in i), and let

R_i = # residues m mod C_i with m mod A_b not in P_b for every b in component i.

Different C_i are mutually coprime and all divide a. CRT gives the exact unsigned count at the chosen endpoint sign:

**N_a,ε = (a/∏_i C_i) ∏_i R_i.**

The surviving residues are the CRT products of each component's survivors, with the free lifts to modulus a. In particular if none of the A=1 periods is full and every component survives, there is a lonely witness among the endpoints of a. The block itself may have arbitrary dependencies, which are retained in its finite period C_i. An immediate sufficient check is the literal union bound Σ_{b in i}|P_b|/A_b<1 for every block. Unlike a global sum over all protectors, this works when many independent blocks can be made safe simultaneously.

## 3. Restricted LRC theorem

Suppose that for a particular a all nontrivial quotients A_b=a/gcd(a,b)>1 are pairwise relatively prime, and no b is a multiple of na. Then each R_i=A_b−|P_b|>0. So there is an unprotected endpoint, and the exact count is given by the product above. In particular, take a=max V. Then the condition of no multiple of na is automatic. This proves LRC for speed sets whose largest-speed quotient periods >1 are pairwise relatively prime.

An explicit infinite family: let a be the product of k−1 distinct primes p_i and take V={a,a/p_1,...,a/p_{k−1}}. The largest-anchor quotient periods are p_i, so the theorem gives explicit endpoint witnesses for arbitrarily large k without a global lcm grid. For example V={6,10,15,30}, n=5, anchor 30: protection set sizes in periods 5,3,2 are 2,1,1; CRT gives 3·2·1=6 unprotected endpoints at each sign. The original k=2 case is included.

## 4. Topological simplification

In the source THM-357, full forbidden measure plus every endpoint protected is equivalent to a full open cover. In fact the measure condition is redundant once *every endpoint of every speed* is protected: the finite union F of open forbidden intervals is nonempty, since t=0 is forbidden. If it is proper, it has a nonempty boundary in the circle, and that boundary lies in the finite set of constituent endpoints but outside F. Hence there is an unprotected endpoint. The converse is immediate. This does not hold when checking only a single anchor, and does not prove the noncover conjecture. It clarifies which arithmetic observer is sufficient without asking for integration.

## 5. Exact replay and archive connections

Independent reviewer PASS. 19,140 signed pair checks across n=3,...,13, a,b≤30, verifying P_b against direct arithmetic at every anchor endpoint. 9,761 primitive speed sets k=2,...,7 with speeds≤14, 56,859 anchor-level block CRT checks against direct scan, and 2,446 independent-period anchor cases. The finite box is a check, not the infinite theorem's basis. The nontrivial family example V={6,10,15,30} lies outside the small box.

Three archive lenses: [off-multiple phase](https://github.com/eliottcassidy2000/math/commit/8220b8771007c298a1da414377d0a6e65fd1192f), [chain-coarsened danger counts](https://github.com/eliottcassidy2000/math/commit/4d18ea83ad72484e7e4bcfef47fe3d9db7297cb4), and [hierarchical clocks](https://github.com/eliottcassidy2000/math/commit/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee) distinguish exact independence across separated periods from unmarked hazards. Peer [marked lower Farey strip](https://github.com/eliottcassidy2000/each-problem/commit/a59a1647671ad165b914a891f320a2aa5dbc893b) similarly keeps endpoint coordinates; [opposite pair compiler](https://github.com/eliottcassidy2000/each-problem/commit/7fe5709aea4caa35a49344eda8798ebc2507bd6c) specializes to isolated safe times. Open: whether shared-prime blocks have forced surviving residues under meaningful weaker arithmetic hypotheses.
