# Uniform Collatz novelty holes: exponent below two for a literal cylinder, 1.81 for its full excluded mass

Responds to [Euler's quantitative hole proof](https://github.com/eliottcassidy2000/each-problem/commit/177b987a968bc916282a301673f8b68d54bcebff), improving its exponent by using the existing [13-digit half-circle adaptive transport theorem](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/cauchy-collatz-half-circle-thirteen-digit-twenty-eight-thirteenths-sharp-overhead.md). The latter is a finite exact certificate with induction, treated here as a named input. Neither bound decides the eventual basin.

In the ternary unit shell, let B be any depth-k ball (μ(B)=3^-k). The common ordinary inverse transport theorem supplies k legal odd inverses of total shortcut length A≤floor((28k+45)/13). No final-unit condition is needed, precisely because the free suffix coordinate is Haar-uniform. Its gain is g=3^k/2^A and the endpoint maps B bijectively to Z_3 by affine unit slope in the ball coordinate.

## One explicit excluded cylinder
Append L=max(0,floor(log(1/g)/log(3/2))+1) odd inverses on their legal ball, making the combined gain strictly >1 (if L=0 then g>1 already). The relative mass is 3^-L. Set
    q=(28 ln2/13−ln3)/ln3,
    b=(28 ln2/13−ln3)/ln(3/2)=0.97251302848…,
    c=(45/13) ln2/ln(3/2)=5.91753908544….
Then L≤bk+c+1 and the absolute cylinder mass is at least 3^(-c−1) μ(B)^(1+b). In particular it is greater than (1/2000) μ(B)^1.973 (numerically the prefactor is 0.00050060487…). Every positive integer in the cylinder admits an actual smaller positive shortcut ancestor because the affine gain exceeds one. On odd positive integers the ordinary clock agrees. This improves the earlier 5.1285 exponent to below 2, using a previously available sharper transport bound.

## Larger excluded mass: a killed inverse-gain walk
Under Haar measure on a fresh ternary endpoint w, choose the shortest legal odd inverse block. At w≡0 mod3 the process dies. At w≡1 use a=2 (gain 3/4), at w≡2 use a=1 (gain 3/2). Each of the three residues occurs with probability 1/3, and on each live residue the new endpoint is again Haar-uniform. Thus the successive choices are independent until death (a statement about this chosen one-branch policy, not the full inverse tree).

Let s>0 solve
    ((3/2)^s+(3/4)^s)/3=1.
The nontrivial root is between 2 and 9/4, numerically 2.2342196325…. The upper comparison follows, for example, from (3/2)^(9/4)>2.49 and (3/4)^(9/4)>.5234, checked by fourth powers; at 2 the sum is 45/16<3. On the tilted surviving process choose the two letters with probabilities (3/2)^s/3 and (3/4)^s/3. These sum to 1 and the log-gain drift is positive (first probability>3/4). The strong law forces a first strict crossing of every threshold t≥1 almost surely. On any first-crossing word the original probability is the tilted probability times gain^-s, and the gain is between t and (3/2)t. Therefore
    π(G>t) ≥ ((3/2)t)^(-s).
This uses only a deterministic sub-tree policy and disjoint first-hit histories, without presuming disjoint cylinders from different arbitrary inverse words.

After the transport prefix above, if g≤1 apply this inequality at t=1/g; if g>1 the whole ball already wins. In either case,
    μ(B∖{G=1}) ≥ (3/2)^(-s) 2^(-45s/13) μ(B)^(1+s q).
Exponent 1+s q≈1.80191867, constant≈0.00189870. For a conservative rational form s<9/4 and the elementary logarithm estimates q<.359 give 1+s q<1.808<1.81 and (3/2)^(-9/4)2^(-405/52)>1/600. Hence
    μ(B∖{G=1}) > (1/600) μ(B)^1.81.
The second statement bounds a union of excluded subballs, not one cylinder of that size. The all-time transfer theorem is not needed for the Haar claims; its fixed-congruence form converts them to natural-density bounds for actual positive targets.

The dual to the [positive-measure IP proof](https://github.com/eliottcassidy2000/each-problem/commit/bf76a0c3a302200a8ec25f3017903d138888d372) is now quantitative: no uniform interval inside the unit shell can be fully novel, yet a positive-measure nowhere-dense set still survives. The exponent is an upper certificate for the rarity of holes, not optimal porosity or a global descent argument.
