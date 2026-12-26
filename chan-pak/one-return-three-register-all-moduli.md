# All three bridge registers at every modulus

Let (H,S,E) be the literal [one-return triangle port state](https://github.com/eliottcassidy2000/each-problem/commit/0d631a3724b6a98e088157f4a019bcac2e796255). Starting at (3,3,1), the positive port words reach **every triple modulo an odd modulus**, and **every triple with H odd modulo an even modulus**. This extends the [odd-pair rank-one reset](https://app.slack.com/archives/C0CR5PHT4LR/p1798317382177979) and the [dyadic third-register result](https://app.slack.com/archives/C0CR5PHT4LR/p1798317482343989). It is a congruence result only. The same grammar still has a sparse absolute Hamilton spectrum.

The full-state matrices used below are

    A = [[3,2,2],[3,4,0],[1,2,0]], det A = 4
    B = [[3,2,2],[3,3,2],[1,1,1]], det B = 1.

## Odd prime powers simultaneously

Use row d=(-1,1,0), so dv=S−H. The commutator and its nilpotent part are

    K=ABA^(-1)B^(-1)=[[8,-7,3],[9,-8,4],[4,-4,3]],
    N=K−I,   N^3=0,
    dN=w=(-2,2,1),   dN^2=0.

Therefore dK^t v=dv+t wv. If wv is not the right unit, first use one of the maps I, K, B^(-1)KB, AKA^(-1). The four rows w times these maps are respectively

    (-2,2,1), (6,-6,5), (4,-1,7), (15/2,101/2,-128).

The minors from rows (1,2,3) and (1,2,4) are 48 and 928, with gcd 16. At every odd prime, at least one row is nonzero on each primitive reduction v. For a nonprimitive local vector v use this argument on v divided by its common p-power; if v=0 do nothing. This reduces the final dK^t v=0 condition to one linear congruence after the same division. A suitable exponent t exists modulo the remaining p-power.

Choose the preparatory conjugate separately for each primary factor. Since (I+N)^l=I+lN+binom(l,2)N², every such conjugate raised to a multiple of the modulus of a factor acts trivially there. CRT lets its exponent be 1 on one factor and 0 on all the others. Use CRT again for the final K^t. All inverses in these words are finite positive powers on the odd modulus. This sends every target to S=H over the odd modulus, including every nonprimitive target; invert the word there. The [odd plane selector](https://app.slack.com/archives/C0CR5PHT4LR/p1798317382177979) realizes that plane preimage. No growing prime census is needed.

## A dyadic suffix that stays invertible on the odd part

For H odd work with the two relative registers s=S/H, e=E/H in Z₂. Matrix B is invertible and preserves odd H; its normalized reduction modulo 2 acts by (s,e)↦(1+s,1+s+e), a four-cycle. On normalized odd-H states the image of A is **exactly** s,e both odd. Necessity follows by reducing A modulo 2; sufficiency follows by applying

    A^(-1)(H,S,E) = (S−2E, (−S+3E)/2, (H−2S+3E)/2).

When all three output coordinates are odd, this inverse is integral and its first coordinate is odd. Thus B^j A, j=0,1,2,3, gives four literal suffix digits, mapping onto the four dyadic slope classes modulo 2. Each contracts the entire two-slope register by at least one bit: the normalized A formula has a unit denominator and all coefficients of slope differences are even, so A sends congruence modulo 2^k to congruence modulo 2^(k+1). The normalized B map is 1-Lipschitz. For a desired target slope choose its last digit from the parity pair, invert it using a lift to Z₂, then repeat backward. After r digits the resulting forward suffix L sends every starting slope to that target modulo 2^r. Matrix L is also invertible over all odd rings.

## Assemble a literal mixed-modulus word

Given the target modulo 2^r m, solve the odd preimage under L. The odd argument gives a positive preparatory word W and an odd S=H plane preimage, so W followed by L takes that preimage to the full odd target. Here implement every inverse in W as a positive power modulo m only. At 2 the same positive word, whether invertible or not, still preserves odd H.

Prepare the plane preimage modulo m. On the dyadic side put the state on the unit line of the c-macro projector and select its H scale arbitrarily, using the [positive projector loops](https://app.slack.com/archives/C0CR5PHT4LR/p1798316931905739) that act as the identity modulo m. This gives a fixed starting slope on the dyadic side and arbitrary odd scalar there. Applying W then L sends this slope to the desired final slope, since L forgets its incoming dyadic slope. Its final H is the initial H times an odd unit determined by the chosen word and the fixed start slope. Choose the initial scalar to get the required H. This also realizes S,E. The order of operations matters: the odd repair is *before* the dyadic suffix, so no inverse of A is implemented on the even side. For a purely dyadic modulus omit W; for a purely odd one omit L and the projector setup.

## Independent finite check

Exhaustive modular BFS from (3,3,1), using only the three positive literal port maps, returned the entire claimed set at 35 moduli (1,473,908 triples in total), including 48, 60, 63, 64, 70 and 72. This checks the supported-state interpretation, not the all-order proof by itself.

Three archive comparisons: [the two-anchor Smith defect](https://github.com/eliottcassidy2000/math/commit/eed957ff3c94dde33acc5c89646b84591598d1fc) separates equal periods from exact image data; here a dyadic digit requires an image equality. [The wild ramification cluster chart](https://github.com/eliottcassidy2000/math/commit/7b8787b0eae60110eb4879d02ce655249e1165bd) keeps the local lattice before changing charts; here common p-adic divisibility is explicitly divided out. [Rooted line-graph comparison](https://github.com/eliottcassidy2000/math/commit/4a4913a5531c24b8aa9029a97034142a98e39cfb) keeps the physical marks before projection; here matching H and E alone does not set the third slope.
