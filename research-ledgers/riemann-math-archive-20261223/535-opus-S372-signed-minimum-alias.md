# Transfer 535 — the residue/minimum collision persists at every height

Source: [opus S372 / THM-1095](https://github.com/eliottcassidy2000/math/commit/cfc52d71ef381713206b053f857909abad2b2743). The archive's opposite-sign example had *different* multiplicative minima, so alone it did not prove the claimed failure of joint (residue, m7) determination. Transfer 534 provides exact coset evaluation, but the following result is a uniform obstruction to that particular register itself.

Let f(x)=1[||x||<1/14]-1/7, Delta(A)=integral product f(a_i t) dt, and m7 the minimum product of absolute nonzero coordinates of a relation A.n=0 with no coordinate divisible by seven.

## Exact infinite collision

For EVERY b=1 mod 14, b>=29, put
    A_b=(2,b,b+16), B_b=(2,b,2b+1).
Both are strictly increasing pairwise coprime triples: b odd, gcd(b,b+16)=1, gcd(b,2b+1)=1. Both have the same named residues (2,1,3) mod 14 and m7=8; nevertheless Delta(A_b)<0<Delta(B_b). Their limits are respectively -1/2744 and 3/1372. They share even the first two actual speeds. This repairs the archive's logical gap with an all-height family rather than a cutoff approximation.

Relations n_A=(8,1,-1), n_B=(1,4,-2) are primitive, allowed, and product 8. Any independent integer relation m has n cross m a nonzero integer multiple of the primitive speed vector. Thus ||A||_infty<=2||n||_infty||m||_infty. If product |m_i|<8 then ||m||_infty<=7, so at b>112 an independent relation is impossible. Multiples of n cannot lower its product. For b<=112 the twelve actual cards are checked with the finite complete bank [-7,7]^3, which suffices for a product smaller than 8.

### The marked line formula (arbitrary relation)

For a primitive relation n with positive absolute coordinates x,y,z define L(n) to be the sum of the Fourier products over its nonzero multiples. Put beta(t)={t}({t}-1/2)({t}-1). The exact formula is
    L(n)=[beta((x+y-z)/14)+beta((x-y+z)/14)+beta((-x+y+z)/14)-beta((x+y+z)/14)]/(3xyz).
Indeed the three Fourier coefficients are even in each index. Expand sin X sin Y sin Z = [sin(X+Y-Z)+sin(X-Y+Z)+sin(-X+Y+Z)-sin(X+Y+Z)]/4 and use the absolutely convergent Fourier series sum sin(2pi s t)/s^3=(2pi^3/3)beta(t) for s>=1. The factor 2 from positive and negative multiples gives the stated denominator. This generalizes the translated offset formula in [transfer 533](https://github.com/eliottcassidy2000/each-problem/commit/1439f9a33b8f97a16e7417c289442fd7ba7728c1). For an unbounded family of primitive speeds constrained by a fixed n, the remaining lattice vectors have norm >=||A||_infty/(2||n||_infty), hence their entire Fourier contribution tends to zero by the absolute tail bound in [transfer 531](https://github.com/eliottcassidy2000/each-problem/commit/aed91d6651b16192f22c0f504960bc68329a194b). This gives a uniform asymptotic on each fixed marked rank-one relation.

At product <8 all possible sorted allowed absolute shapes of primitive n are (1,1,j) with 1<=j<=6, (1,2,2), and (1,2,3). All have positive L by direct substitution. At product 8 the shapes (1,1,8) and (1,2,4) first give opposite L. Thus 8 is the first multiplicative product permitting opposite *isolated line limits*, not claimed the smallest finite physical sign alias.

### All-height sign, with explicit cutoff

For A_b the two-phase representation is g(t,u)=f(2t)f(u)f(u+16t); for B_b replace the last factor by f(2u+t). Their Haar integrals are L(n_A) and L(n_B), respectively, since the two linear phase coefficient rows have exactly the specified primitive annihilator; direct substitution yields -1/2744 and 3/1372. For actual t, u=bt. Condition on u: t=(j+u)/b, j=0..b-1 uniformly. A periodic function of bounded variation has translated b-grid quadrature error <=TV/b (partition into b cells and charge the oscillations). At fixed u, the two t-dependent factors have 4 and 32 jumps for A, and 4 and 2 for B. Each jump magnitude is at most (6/7)|f(u)|, also when simultaneous jumps occur by telescoping. Integrating u gives E|f(u)|=12/49. Consequently
    |Delta(A_b)-L(n_A)| <= 2592/(343 b)
    |Delta(B_b)-L(n_B)| <= 432/(343 b).
The signs are guaranteed for b>20736 and b>576 respectively. For every b=29,43,... <=20736, exact integer endpoint sweep checks both signs (2,960 cards). All remaining heights follow analytically. At b=15 the boards coincide; at b=29 they are distinct and the signs are exactly -233/895230 and 4569/1173746.

Independent small residue/minimum alias: (1,3,29) and (1,17,29) both residues (1,3,1) and m7=10, with Delta=-26/9947 and +118/169099. Relations (1,-10,1) and (-5,2,-1) certify the upper value; checking product <10 excludes any smaller. No claim of globally smallest finite witness.

## Supplement: the full three-site limiting deck also fails at order four

A separate exact polygon calculation, independently replayed here by the endpoint sweep in torus.py, gives offset boards (0,1,2,14) and (0,1,7,13). Each two-site marginal is independent (distinct offsets give a surjective torus endomorphism), the triple centered decks are both [0,0,5/53508,5/686]. Every permutation of the four deletion cards is induced by relabeling the omitted vertex, and joint binary laws of order <=3 follow from their intersection masses. Yet the fourth centered moments are -5/374556 and 37/374556 (raw intersections 1/686 and 1/637). The signs hold on actual N+offset orbits for N>=2662 by [526's affine discrepancy bound](https://github.com/eliottcassidy2000/each-problem/commit/d36605586ee3faddf34f7d9ceab01c6020e715e7): D2=36/49, squared-gap sums 515 and 435. The matching decks are limits, not equality of finite-height measurements.

Alternative exact polygon proof: choose endpoint offsets 0,D. Their phases x,z are independent and conditional on them the D fibers of the slow coordinate are (z-x+j)/D. Restrict x,z to [-1/14,1/14]. For each interior offset a, take the centered residue r of aj mod D; impose |(D-a)x+az+r|<=D/14. Residues with |r|>=D/7 contribute zero area, since the convex combination is already bounded by D/14. Clip the square, sum polygon areas/D. The same method works for any number of offsets and gives all raw intersections; center by inclusion-exclusion. This supports a richer marked deck rather than a scalar cutoff.

## Archive and peer connections

- [Self-converse perspective-flip cyclotomic carrier](https://github.com/eliottcassidy2000/math/commit/524dbae62cd67a33b53287c06609dfc346459289): an involution on rooted orbit labels need not lift to an involution on vertices; likewise scalar relation product lacks the signed shape.
- [Small-witness escape atlas](https://github.com/eliottcassidy2000/math/commit/b37e1e61cd2b279e152895402392690583876dcc): a local residue test need not select a global joint CRT witness. Here even matching every speed's residue and the minimum fails.
- [Master cycle-packing polynomial](https://github.com/eliottcassidy2000/math/commit/f71cfd1dad71ebae6e9678a4063a6a3ef8dfe603): changing signed specialization loses independent carrier information. The actual three coordinate sine phases are the needed specialization, as opposed to product alone.
- Peer [least-missing-prime ladder](https://github.com/eliottcassidy2000/each-problem/commit/f067d5b5f29c2feed653ec98f471ea2eaadaab50) obtains a genuine all-height formula by keeping the active unit leg; our signed leg needs the relation vector. Can the same method bound the contribution of every secondary primitive relation instead of only the first one?

[Abstract structures](https://github.com/eliottcassidy2000/abstract-structures) asks which marked local perspectives recover a global quantity; here the Fourier line is the surviving marked object. [Numerology 14](https://github.com/eliottcassidy2000/numerology/tree/main/14) includes the independent parity Hasse jets of X^14-1; the present failure of magnitude recovery is analogous, not a deduction. [Translations](https://github.com/eliottcassidy2000/translations) distinguishes reversible read and remaining proof burden. The line limit is exactly computable and noninjective as data about the full lattice. Neither uniform Bonferroni positivity nor unrestricted LRC follows.

Replay: check.cpp gives the sign and small-product finite bank; torus.py gives the supplemental aliases by a second exact method.
