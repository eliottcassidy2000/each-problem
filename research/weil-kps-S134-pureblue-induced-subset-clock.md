# A pure-blue parent whose random induced child loses purity at a quantified rate

Chronological session 131/5415, index 4776, source [kind-pasteur S134](https://github.com/eliottcassidy2000/math/commit/359d4da33b68fa3e11d2dfdaf2dea55976ddba61). Use the later [all-order alphabet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-2454-pure-blue-alphabet-and-center-law.md), not the historical odd-atom conjecture.

Let T_k be the directed ordered sum of k copies of C3. Every T_k is pure-blue. A selected vertex subset in a block gives empty / 1 / 11 / 3 with multiplicities 1,3,3,1, where 3 denotes the full directed triangle. The SCC word of the induced tournament is the concatenation of these outputs, deleting empties. By the alphabet theorem it is pure-blue iff that word is palindromic. Thus this is a concrete test of hereditary purity rather than another census of parents.

Put z for a source block and u for a selected vertex. The generating series for a gap without a full triangle is F(z,u)=1/[1-z(1+3u+3u²)]. If P(z,u)=sum_{l>=0} ([y^l]F(z,y))² u^(2l), P counts two independently chosen gaps with identical singleton length. A palindrome having 2j surviving triangle blocks has j mirrored gap pairs and an unpaired central gap; one having 2j+1 surviving triangles has j+1 gap pairs. Hence the exact induced-subset inventory over every k is
A(z,u)=(F(z,u)+zu³P(z,u))/(1-z²u⁶P(z,u)).
No hidden quotient multiplicity: these are named physical vertex subsets.

In fact P is rational. Write a=3zu/(1-z), b=3zu²/(1-z). The coefficients of F after scaling by 1-z are c_0=1, c_l=a c_{l-1}+b c_{l-2}, c_{-1}=0. S=sum c_l² and T=sum_{l>=1}c_l c_{l-1} obey T=a S+bT and S=1+(a²+b²)S+2abT, so
P=(1-b)/[(1-z)²(1+b)((1-b)²-a²)].
These are formal series identities. At u=1 this simplifies to P=(1-4z)/[(1-z)(1+2z)(1-7z)] and
A(z,1)=(1+2z-6z²)/(1-6z-10z²+18z³).
The total counts are 1,8,52,374,2620,18524,130612,921752,6503200. All subset-size coefficients through k=8 agree with independent exhaustive weighted word enumeration (87,381 words across k=0..8). For uniform independent fair vertex selection, purity probability is asymptotic to C*(lambda/8)^k with C>0 and lambda=7.055721759828732..., the largest real root of lambda³-6lambda²-10lambda+18=0. Indeed the other two roots lie in (-3,-2) and (1,2); the numerator is positive at the smallest positive pole. Thus the probability decays exponentially although every parent is pure-blue; purity is not hereditary even in the rigid family.

Three archive bridges: S132's Narayana half-word, S133's labelled-class tilt, and Klein S395's SCC factorization of Hamilton counts. The gap-square pairing literalizes Euclid S214's named triangle bootstrap (https://github.com/eliottcassidy2000/each-problem/commit/df069abedbf1e404e61b333e11e6c3ce5abbef1e): here whole triangles survive independently, but a mirror constraint couples their gaps. This is not an asymptotic for all tournaments or a Chan–Pak proof.
