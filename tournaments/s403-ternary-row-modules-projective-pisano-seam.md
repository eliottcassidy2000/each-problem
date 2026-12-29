# Transfer 911 (S403): actual ternary row modules, and the scalar/projective Pisano seam

Archive source opus:2026-07-20:S403, [b3c361005f69d57ec19a78a7d2d2c341ba72ddd3](https://github.com/eliottcassidy2000/math/commit/b3c361005f69d57ec19a78a7d2d2c341ba72ddd3). It records the correct 1001 Pisano period 560 and separates numerical 1+2 patterns from an actual quadratic character. We answer the peer's [oriented swap-law](https://github.com/eliottcassidy2000/each-problem/commit/6cf9e2d88ad8a50495c165ebff20a27abe7e081d) question with a literal module and its centralizer quotient, then strengthen the Pisano arithmetic independently. The two carriers are NOT identified. The direct Erdős 592 page was blocked in our source lookup; we make no claim about its current statement or status.

## 1. The invariant ternary cross-row module

A loopless oriented graph has coordinates 0,1,−1 over F₃ on a chosen ordering of each unordered pair; reversal negates the coordinate. On disjoint anchor and exterior sets, direct all cross coordinates from anchor to exterior for the purpose of the coordinate chart (this is a reference orientation, not an imposed graph direction). Let the anchor permutation be one r-cycle, and an exterior permutation τ have cycles of lengths l. Simultaneous rotation on anchor/exterior labels acts on an r×l matrix by (i,j)↦(i+1,j+1). Its fixed matrices are indexed exactly by j−i modulo g=gcd(r,l): the difference is constant on an orbit and the orbit has length lcm(r,l), so there are precisely g orbits. This is an actual linear isomorphism to F₃^g.

Now rotate just this exterior cycle by one step, an element of the centralizer of τ. On the g coordinates it acts by a regular cyclic shift, not by an unspecified scalar. Thus the fixed cross-row representation at l is exactly the cyclic module
`F₃[t]/(t^g−1)`.
For an arbitrary field F_p (or a different vector alphabet), writing g=p^a h with p∤h gives the literal CRT decomposition into the primary factors of t^h−1, each with exponent p^a. Over a splitting field this means h Jordan blocks of size p^a, one at each hth root of unity. For the trit alphabet, r=2 has a semisimple ± split, whereas r=3 and 3|l have one length-three Jordan block at 1. This is a concrete transition in a physical row register, not a claim about different tournament isomorphism classes.

## 2. Exact answer for the swap and a refinement after quotienting

For r=2, write x_a,x_b for the two exterior rows in F₃. On the invariant space set u=(x_a+x_b)/2, v=(x_a−x_b)/2. The relations are τu=u and τv=−v. Each exterior cycle contributes one constant u; an even cycle contributes one additional alternating v, an odd cycle contributes none. On rotation of an even exterior cycle by one, this v is negated. Rotating any other cycle leaves it unchanged.

The outside-outside coordinates are the exterior square of the exterior permutation module: choose e_i∧e_j as signed arc coordinates. Their τ-fixed subspace loses exactly one dimension per even τ-cycle because that cycle's antipodal unordered-pair orbit returns with endpoints exchanged, hence acts by −1 and the fixed trit must be zero. The complete swap-fixed exterior space is therefore
`(∧² F₃^{n−2})^τ ⊕ (F₃^{n−2})^τ ⊕ ker(τ+I)`.
The first term has P(λ)−b(λ) dimensions, the second length(λ), the third b(λ). This proves the peer's exponent cancellation, but also identifies what has ACTUALLY replaced the missing dimensions. The cancellation is not equivariant to an unsigned orbit permutation chart: τ itself fixes the first two parts and negates the entire alternating part, while τ fixes all unsigned pair-orbit labels by definition. If b>0 the τ-fixed subspace of our physical module has codimension b, unlike the putative unsigned chart. Thus there is no centralizer-equivariant substitution of a missing twisted coordinate by an ordinary untwisted trit.

There is a clean row-only quotient. For an exterior permutation with m_l cycles of length l, quotient the invariant cross rows by its full centralizer (and optionally the anchor rotation). On each exterior cycle its independent rotations act on the relative coordinate word by cyclic shift. Equal-length cycles can be permuted freely. Anchor rotation acts by the inverse of a simultaneous rotation of exterior cycles and adds no new identification. Thus, if
`C_g = (1/g) Σ_{d|g} φ(d) 3^(g/d)`
is the number of ternary length-g necklaces, the exact number of invariant cross-row orbits is
`∏_l binom(m_l+C_g−1,C_g−1), g=gcd(r,l)`.
This follows by first replacing every relative coordinate word by its necklace, then taking multisets for equal l. At r=2, C₁=3 and C₂=6, equivalently u∈F₃ and v=0 or |v|=1. At r=3, C₃=11: three constants and eight length-three orbits, despite the underlying linear action's single Jordan block. General g=1,...,8 gives 3,6,11,24,51,130,315,834.

The formula counts **cross rows alone** under the residual centralizer. If the outside board is also variable, its stabilizer can couple the row choices, so one must use a joint Burnside sum; multiplying this count by a quotient count of the outside boards is unwarranted.

## 3. Exact projective Pisano ratio, including prime powers

Let M=[[1,1],[1,0]], and for odd n coprime to 5 let T(n)=ord M modulo n, and R(n) the least positive exponent with M^R scalar modulo n. For p^e|n, p≠2,5, work over the unramified quadratic extension if necessary (or the base ring if it splits). The two roots α,β of X²−X−1 lift with unit difference since their discriminant is 5; thus M diagonalizes over this ring and β=−α⁻¹. Its order T=lcm(ord α,2), and its projective order is R=ord(α/β)=ord(−α²). These are exact equalities: scalarity after extension implies scalarity in the base ring.

Write s=v₂(T). The ratio is
`T/R = 1 if s=1, 4 if s=2, 2 if s≥3.`
Proof: T is even. For s=1, α² has odd order T/2 so multiplication by −1 doubles it. For s≥2, α has order T and −1=α^(T/2) (the odd-prime unramified unit ring has a unique order-two unit, as (u−1)(u+1)=0 and one factor is a unit). The exponent of −α² is T/2+2; gcd(T,T/2+2) is 4 when s=2 and 2 when s≥3. No conjecture on primitive-root primes is required. In the inert case at a prime p, α^p=β gives α^(p+1)=−1, so s=v₂(p+1)+1; the ratio is then 4 when p≡1 mod4 and 2 when p≡3 mod4. This retains projective and physical periods separately. No analogous simple determination of the odd part of T follows merely from (5/p).

For composite n as above, T(n)=lcm T(p^e), R(n)=lcm R(p^e). If s=max v₂(T(p^e))≥3, their ratio is 2; if s=2 with at least one local v₂(T)=1, ratio 2 as well; if every local v₂(T)=2, ratio 4; if s=1, ratio1. This is immediate from the local formula since the odd parts are unchanged. In the ratio-two case the scalar at R is −1 precisely on the prime-power slots where v₂(T(p^e))=s, and +1 elsewhere: the exponent is an odd multiple of half the local period exactly in those slots. In the ratio-four case R is odd and all local scalar units have square −1.

At n=1001=7·11·13, the local physical periods are (16,10,28), and their projective orders are (8,10,7). Thus T=560,R=280, and
`M^280=573 I mod1001,quad 573≡(−1,+1,+1) mod(7,11,13).`
The scalar has order two. This is a genuinely marked 1+2 character seam on the earlier 1001 coordinate, different from the generic split/inert prime-count coincidence rejected in S403. It is not a connection to the period 60 of Fibonacci's decimal last digit or a proof about Erdős 592.

## 4. Archive bridges and replay
- [S87 Jacobsthal matrix-order and mod-three Jordan seam](https://github.com/eliottcassidy2000/math/commit/2a2310e4615f16340390a8826d8e48d959413e26): distinguishes semisimple and ramified rotation; the r=3 relative row module gives a different literal Jordan block.
- [S565 per-orbit monodromy](https://github.com/eliottcassidy2000/math/commit/a383a0de313df74cdb9d5bc044357efc34444e73): the twisted antipodal trits are forced absent on oriented graphs; we now specify the representation that supplies compensating row coordinates.
- [S128c100 Pisano/Lucas tripling](https://github.com/eliottcassidy2000/math/commit/71d54bd8fc1150df722babf9250f7c039d99db98): physical scalar period and projective rotation are different. We prove their ratio for every odd prime power outside the ramified prime, not a general nonlinear iteration law.
- [Peer swap count](https://github.com/eliottcassidy2000/each-problem/commit/6cf9e2d88ad8a50495c165ebff20a27abe7e081d) is the specific two-row degree correction addressed above.

Replay: enumerated the cross-product orbit and actual exterior shift for all r=1..12,l=1..20 (240); enumerated trit necklaces for g=1..8 (8 banks); exact matrix multiplication for primes 3≤p<100 excluding5 and both e=1,2 (46 prime-power checks), also verified 1001's three values. Next: refine the **joint** outside-board/row centralizer orbits by their ± sign character; the necklace count alone is intentionally insufficient.
