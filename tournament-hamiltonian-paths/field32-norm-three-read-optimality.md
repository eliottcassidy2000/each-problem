# Five-tournament 32 × 32 universe: three norm reads are necessary and sufficient even adaptively for H

Continuation of the authenticated mathematical forward's 32-by-32/aliquot/Zsigmondy theme, using peer Hadamard's public Slack finite field construction (the private correspondence itself is not reproduced). No Chan-Pak solution asserted.

## Field and labels
Split K5 into the pentagon i->i+1 and pentagram i->i+2, i mod5, and take 10 orientation bits (a 1 means the indicated orientation). Use F32=F2[t]/(t^5+t^2+1), with normal basis beta=1+t and its five Frobenius conjugates, encoded [3,5,17,12,26]. They are a basis (all 32 sums distinct). The quadratic extension F1024=F32[omega], omega^2+omega+1=0 is a field because 3 does not divide 31. Write z=x+omega*y using the two five-bit normal-basis coordinates. Norm N(z)=x²+xy+y², conjugate bar(z)=z^32=x+y+omega*y. Nonzero multiplicative norm fibers have exactly 33 points (group order1023=31*33), and N(0)=0.

Define a norm read about any fixed center a by N(z+a). (All additions are characteristic two.) Three reads at centers 0,1,omega already recover the entire labeled tournament:

    y=N(z+1)+N(z)+1,
    x=N(z+omega)+N(z)+1.

This is the polar bilinear form, not a numerical collision. The complement of both bit rings translates by 1+omega=omega². Its joint norm read with center0 gives x+y, so that particular pair recovers the unordered field pair {x,y}, equivalently z up to swapping the two coordinates. The swap need not be a tournament isomorphism.

## The complete ambiguity class of any two norm reads
For distinct centers a,b set d=a+b!=0, w=(z+a)/d. The two norm reads give N(w) and Tr(w), since N(w+1)=N(w)+Tr(w)+1. Therefore ambiguity is EXACTLY w vs bar(w), or z vs

    rho(z)=a+alpha*overline(z+a),  alpha=d/bar(d), N(alpha)=1.

Equivalently rho(z)=alpha*bar(z)+c with c+alpha*bar(c)=0. There are 33 alpha and 32 c per alpha. These 1056 reflections are exactly all two-center norm ambiguities: the map d->d/bar(d) has kernel F32^*, so surjects onto the norm-one group, and each allowed c is in the image of a->a+alpha*bar(a). Each has 32 fixed points and 496 unordered doublets. On every nonzero first-center norm fiber (33 points) there is one fixed point and sixteen doublets.

## Exact Hamilton census and optimality
The 1024 labeled H histogram is {1:120,3:120,5:240,9:240,11:120,13:120,15:64}, computed by subset path DP using the actual ten orientation bits. All 1056 reflections were tested, on all 496 doublets each. There is NO H-preserving reflection. The best possible fixed pair of distinct reads fails on 399 doublets, the worst on 434. The natural complement pair (centers 0 and omega², swap x,y) fails on 420 doublets. There are 20 minimizing reflections.

Stronger: allow an ADAPTIVE choice of the second center based on the first norm result. For every first center a (1024 of them) and every *nonzero* first norm result r (31), compute the minimum number of unequal-H doublets among the 33 possible reflection directions. Across all 31,744 such fibers none has a minimum of zero. Thus even knowing the initial norm outcome, no second norm center determines H on any nonsingleton first norm fiber. The smallest worst-fiber collision count over first centers is eleven. The zero first norm fiber is just the known center, a trivial exception.

Consequently three such queries are optimal for guaranteed H recovery, even adaptively, and happen to recover the entire marked tournament. This is an exact finite proof by complete verification of the mathematical ambiguity family, not a claim about arbitrary field representations, more vertices, or all Hamilton values.

[Executable replay](https://github.com/eliottcassidy2000/each-problem/blob/09e8e3628e3519c0e12121af9f0cea60e13507f1/tournament-hamiltonian-paths/field32-norm-three-read-replay.js). Field arithmetic, canonical normal basis, period orders and Hamilton counts can be independently audited; no floating optimization or random samples.

## Arithmetic connections and scope
The factorization 1024->1023=31*33=3*11*31 is the first aliquot step of the binary power; 31 is primitive for 2^5-1 and 11 for 2^10-1. Here 31 is the norm image's multiplicative order and 33 the norm-one direction order; the latter counts the actual ambiguity directions in the read experiment. The two five-bit rings are a literal pentagon/pentagram carrier, not merely matching numbers. The heptagon work has the analogous caution that one 3-adic/phase read cannot reconstruct the original marked physical seed. These statements do not imply a selector for Chan-Pak or convergence.

Archive lenses: [two 64-cubes / Paley 27](https://github.com/eliottcassidy2000/math/blob/4806a6f12a490f8575dbd50cd0ef4d3645ea91bb/research/two-64-cubes-paley-27-cubic-discriminant.md), [marked table / Moore cycle recovery](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/riemann_collatz_27_pythagorean_elliptic_moore_dictionary_20261212.md), [four-operation resolution and opposite-edge matchings](https://github.com/eliottcassidy2000/math/commit/9ff2b90aa25721226ce314eb7008d005c62bb3ec). Next test whether other physically motivated lower-card read families have a similarly sharp adaptive obstruction, rather than confusing the field norm with the tournament law.
