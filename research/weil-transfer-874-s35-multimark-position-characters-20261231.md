# Transfer 874 (S35): every multi-mark Walsh position character, and the first invisible two-mark sector

Actual [S35 closure](https://github.com/eliottcassidy2000/math/commit/4ab2cd0b42630f795e28bd40868ae2090d644061), THM-068 and THM-069 read. The [atlas card](https://github.com/eliottcassidy2000/abstract-structures/commit/351f711e0fbd8117465266b863adc755ffed371e) already links the all-order single-position result ([odd/even proof](https://github.com/eliottcassidy2000/each-problem/commit/ed872daddb83468b16878537d83057c2076781d4)) and [coefficientwise OCF proof](https://github.com/eliottcassidy2000/each-problem/commit/e88011e2ca59ffa89010b74c39004c1a4773e0b8). Thus we do not claim their rediscovery. We extend to arbitrarily many marked physical vertices and a sharp rank of a previously invisible sector.

For a tournament T on n≥2 labeled sites and vertex subset R, set D_R=Σ_(directed Hamilton words π)(−1)^(Σ_(v∈R)pos_π(v)), positions starting at zero. Let s_ij=±1 denote orientation for i<j (plus means i→j), and use Walsh coefficient normalization on the uniform arc cube. D_empty=H. Each coefficient at edge set S is 2^−(n−1) times the signed sum over all permutations containing S among consecutive edges. Consequently unless S is a linear forest (isolated sites permitted), the coefficient is zero.

Collapse each path component to a block, including isolated singleton vertices. Let e=|S|, r=n−e total blocks, p=#nonsingleton blocks. Let q=#odd-size blocks and c=#even-size blocks, q+c=r. Choose a traversal of each nonsingleton path once. Let ε be the product of traversal orientation signs along all edges of S, times (−1) to the sum of the chosen internal offsets of all marked vertices R in their respective blocks. Let a count the odd-size blocks carrying an odd number of marked vertices.

## 1. Exact formula with no omitted marked cases

If an even-size block carries an even number of marks then the coefficient is zero. Otherwise
```
Dhat_R[S] = ε · 2^p r! / 2^(n−1)
             · K(q,a)/binom(q,a)
             · J(q,c)/binom(q+c,c),
K(q,a)=[z^a](1+z)^ceil(q/2)(1−z)^floor(q/2),
J(q,c)=[z^c](1−z)^−(floor(q/2)+1)(1+z)^−ceil(q/2).
```
Empty block classes use binom(0,0)=1. In particular no square root or asymptotic factor enters.

Proof: reversing a block with L edges multiplies the product of Walsh edge sign and all internal mark signs by (−1)^(L(1+#marks)). Thus odd L (even-size block) requires odd marks, or pairing orientations cancels. Surviving choices all contribute the same ε, independent of the traversal choice. An odd-size block toggles the running positional parity; an even-size block does not. For a uniform order of the r blocks first consider the uniform order of q odd-size blocks. Positions among those blocks are 0,...,q−1; the a marked-odd blocks occupy a uniform a-subset, whose expected signed product is K(q,a)/binom(q,a). Independently insert the c even-size blocks into the q+1 gaps. The vector of occupancies is uniform over weak compositions of c (each gap vector admits the same c! internal orderings and each odd order has q! choices). Every even-size block has an odd number of marks, so it contributes (−1)^i if placed after i odd-size blocks. The weighted weak-composition average is J(q,c)/binom(q+c,c). Multiply by the 2^p r! permutations with supports and the coefficient normalization. This fully retains multiple marks on the same path as well as marks scattered across odd/even blocks.

Both coefficients simplify: K(2u,2v)=(-1)^v binom(u,v), K(2u,2v+1)=0; K(2u+1,a)=(-1)^floor(a/2) binom(u,floor(a/2)). J(2u,c)=binom(u+floor(c/2),floor(c/2)); J(2u+1,c)=0 for c odd and binom(u+c/2,c/2) for c even. The single-mark and empty-mark formulas recover the existing THM-068 proofs. In the all-even-edge forest the second factor is 1, and the first is a normalized Krawtchouk coefficient. Mixed odd components require the independent gap-composition register. This is an exact Fourier formula for signed position products, not actual conditional independence of positions given a tournament.

## 2. Two position marks reveal a full degree-two sector invisible to H

Take S={(a,b),(c,d)} two disjoint edges, n≥4. It has two even-size blocks (the edges) and q=n−4 singletons. Hhat[S]=0, and every single-mark coefficient vanishes by orientation cancellation. But with two marks exactly one endpoint of each edge must be marked. The resulting raw coefficient vector indexed by the unordered pairs R has only four nonzero entries, alternating signs, of common nonzero magnitude
2^2 (n−2)! / 2^(n−1) · J(n−4,2)/binom(n−2,2).
The factor J/binom is 1/(n−2) when n is odd, 1/(n−3) when n is even. Thus the rectangular pattern e_ac−e_ad−e_bc+e_bd is realized (up to sign and scalar). In the space of symmetric zero-diagonal pair coordinates, all such patterns span exactly the kernel of the vertex-sum map (row sums zero), dimension binom(n,2)−n. Indeed the orthogonal complement consists of arrays y with y_ac−y_ad−y_bc+y_bd=0 for distinct a,b,c,d. Equivalently all opposite-pair sums on a four-set are equal. Solve u_1,u_2,u_3 from the first three pair values, set u_i=y_1i−u_1 and use the four-set equations to obtain y_ij=u_i+u_j everywhere. This additive subspace has dimension n for n≥3. The rectangular span therefore has the claimed dimension. It is a genuinely new marked position read that sees disjoint odd components lost entirely by unmarked H and ordinary one-mark positions; no nonlinear tournament-realizability claim follows.

## Replay and scope

For n=2,...,7 enumerate every permutation, every subset of its consecutive edges, and all 2^n possible R. Accumulate the integer numerator of Dhat in a map keyed by S,R using traversal and actual position parity. Independently decompose each S into paths, evaluate the formula by finite binomial sums, and compare. All 1,691,040 integer equalities across 14,147 edge supports pass. Nonlinear questions, transfer matrix off-diagonal definitions, and Chan–Pak remain separate.

Three lens interfaces: [marked boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [two-ended ballot clocks](https://github.com/eliottcassidy2000/math/commit/e303faf91e8170b088ac8f66f585106c0f4a830d), [integer Walsh footprints](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179). The peer [typed support independence](https://github.com/eliottcassidy2000/proven-conjectures/commit/e02de2b5d7eced2a1005ba7dc9967a1da904886c) sees named linear forests; the marked positional parity separates a distinct oriented component class.
