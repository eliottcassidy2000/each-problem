# Collatz tree, ternary renewal, heptagon phase, and Banach contraction
2026-12-31. Inspired by the four congruent pentagon tiles collapsing to a tree, the archive's signed odd multiplication tables, Pythagorean ternary tree, and 7/4 height ledger. This is a scoped theorem, not a proof of global Collatz.

## 1. Literal ternary isomorphism
Use the shortcut T_s(x)=x/2 for even x, (3x+s)/2 for odd x, s=±1. A binary parity word of length L determines exactly one residue class mod 2^L: inductively lifting x by 2^L leaves the first L bits fixed and changes T_s^L by 3^o, hence toggles the next parity. This works on Z_2. The space of infinite words avoiding 111 is coded uniquely by successive renewals B={0,10,110}; every infinite such word contains infinitely many zeros. The completed renewal-prefix tree is literally the free rooted ternary tree (also the abstract Berggren tree of primitive Pythagorean triples, with a fixed ordering of the three children). This is an address isomorphism, not an identification of integer heights.

For L steps with o odd steps the affine linear multiplier is A=3^o/2^L. Haar cylinder mass is 2^-L. A completed prefix of k renewal blocks has o=L-k, so
    2^-L A (4/3)^L = 3^-k.
This is exactly the uniform ternary probability, not an approximation. Inverse parity-word maps on Z_2 contract by 2^-L. At depth k the ordinary dyadic cylinder mass of the union is (7/8)^k, because the child sizes are 1/2,1/4,1/8. It is a null subset of Z_2 and thus does not constrain all positive integers merely by measure.

For arbitrary prefix of length L avoiding 111, define M with rows indexed by trailing 1-run r=0,1,2: M_{r,0}=1/4 and M_{r,r+1}=3/4 for r<2, other entries zero. This tracks Haar mass times A. Its positive right eigenvector h=(1,2/3,1/3) has eigenvalue 3/4; hence (3/4)^L <= e_0^T M^L 1 <= 3(3/4)^L. The Doob-normalized transition probabilities are (1/3,2/3) from 0, (1/2,1/2) from 1, and 1 to 0 from 2. The three complete blocks are equiprobable. This is stronger than simply counting the seven allowed length-three binary words. The overlapping prohibition is not an independent seven-ary tree.

For positive integer plus-rail starting x>=B>=1, a trajectory with no state below x during L steps has actual ratio at least 1 and at most A(1+1/(3B))^L. Therefore its possible starting residue classes mod 2^L that also avoid 111 have total density at most 3[(3/4)(1+1/(3B))]^L. This is a cylinder upper bound, not a statement about every orbit. For B>=2 the base <1. The completed-block isomorphism exactly pinpoints why indefinitely rising 110 prefixes cannot be ruled out by a finite-depth tree argument: T_s^3 on 110 sends x+5s to (9/8)(x+5s). On the plus rail x=8^k m−5 gives arbitrary long rising prefixes when positive. All three block inverse maps are contractions in the 2-adic metric; the real forward map of 110 expands.

## 2. Seven-phase heptagon and the 7/4 ledger
Let D_j=7o_j−4j. Each parity step changes D by +3 or −4, both 3 mod 7: the heptagon phase is just a clock and loses winding. A full turn j=7m gives D_j=7(o_j−4m). A good turn contains at most four odd steps. For a fixed number o of odds in seven steps, moving all odds to the end maximizes the additive term (exchange odd-even with even-odd, incrementing the affine offset), and that term is 2^(7−o)(3^o−2^o) <=520 for o<=4. Consequently T^7(x)<=(81x+520)/128<x for integer x>=12. The true pointwise threshold can be computed more finely, but this suffices.

More generally, if infinitely many j=7m have D_j<=0, then the positive plus-rail orbit reaches 1. Otherwise all states are >=3 (2 maps to1), so each odd ratio is <=5/3 and each even ratio is 1/2. At such checkpoints T^{7m}(x)<=x(10/3)^{4m}/2^{7m}=x(625/648)^m, a contradiction as m tends to infinity. Every nonconvergent orbit therefore eventually has strictly positive winding at all full turns. This is an actual conditional convergence theorem, not a proof that negative or zero winding recurs. The sharper asymptotic slope threshold log_3(2) exceeds 4/7; no finite heptagon phase detects winding without a lift.

## 3. Why the geometry is not yet a global contraction
The hyperbolic model z↦(3^o z+C)/2^L of each affine branch on the upper half plane is an isometry for ds=|dz|/Im z. A geometric heptagon sectors visualization is therefore not a Banach contraction. The 2-adic inverse similarities do contract, but the forward shortcut is conjugate to the left shift on all binary addresses. Topological contraction of a tree skeleton in a polygon does not establish the existence of a dynamically contracting metric on all of N.

For the accelerated odd map U on positive odds, the following are equivalent: all orbits hit 1; there exists a complete metric inducing the discrete topology in which U is globally Lipschitz with some constant q<1. The reverse follows from Banach and isolated 1. For the forward, define depth d(x) to 1, and D(x,y)=q^{-max(d(x),d(y))} for x≠y, 0 otherwise. This is a complete ultrametric, distinct points at least 1 apart. Depth decreases by one unless already 0; if images are distinct, their maximum depth decreases by one, giving D(Ux,Uy)=q D(x,y). Thus a constructed global metric must certify eligibility without presupposing the depth.

## Archive connections
- Prior signed tables and 110 ascent: exact shifted rail multiplier 9/8.
- Pythagorean ternary tree: literal isomorphism of word-labelled completed renewal vertices; the three generators' arithmetic values are not conjugate.
- Heptagon sectors and 7/4: D mod7 is a phase but D itself is a winding register. The ternary Doob transform is a valid contraction of mass, distinct from Banach contraction of the integer map.
- [Pentagon four-color contact multinerve](https://github.com/eliottcassidy2000/each-problem/commit/6e1d3b1264e38a0e2041c2171bf494849d6aee09): a collapse certificate gives a named rooted skeleton, not proof of globally reachable root in a separately defined dynamic graph.

Independent audit of the heptagon estimates and metric equivalence: arithmetic_bridges. No claim of global Collatz, no claim of literal graph isomorphism with the full heptagonal tessellation.
