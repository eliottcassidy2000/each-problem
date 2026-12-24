# S198 continuation: plastic-constant rank language and universal odd-content resets

2026-12-24. **Proved all word lengths and all odd moduli.** Source: [S198 positive physical source grammar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session198/bilinear-descent/PROOF.md), [physical-source barriers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session198/pair-obstructions/PROOF.md), and [universal transport](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session198/universal-source-transport/PROOF.md). This gives an exact primitive-source pruning rule and an explicit universal *content-increasing* physical reset, complementary to the residue-target controller. Neither implies that all prime targets occur.

## 1. Exact rank-three language and content seams

A nontrivial physical source has integer vector y=(a,f,e,p) with all coordinates nonnegative, d=e+p>=1, D=a+2e+p odd, U=a+f+2e+2p. Seed t=(0,0,0,1). In this note p as a coordinate is distinguished from a prime denoted ell. Write letters chronologically, using

    O(a,f,e,p)=(a+e,a+2f+e+2p,0,e+p)
    Z(a,f,e,p)=(2a+f+e+p,f,e+p,0)
    J(a,f,e,p)=(f+p,0,a+e+p,e).

Each is an actual one-vertex source extension. Each matrix has rank3: image O is e=0, Z is p=0, J is f=0. In the natural ordered bases (a,f,p), (a,f,e), (a,e,p) of these image faces, the 3-by-3 matrix of the next letter has the following determinant, indexed by consecutive pair:

    OO  2    OZ  2    OJ  0
    ZO  2    ZZ  2    ZJ -1
    JO -2    JZ  0    JJ  1

The singular pairs OJ and JZ in fact are the **same physical response operator** R:

    R y = (D+2(f+p),0,D,0).
    Equivalently R y=(2U-D,0,D,0), since f+p=U-D.

The first expression follows by direct composition, and the second is its simplification. Its image plane P is f=p=0, rank2. These equalities are linear-response identities, not an assertion that the two differently marked graphs are identical.

**Theorem 1.** The full word product has rank3 over Q, and over every odd prime field simultaneously, iff its nonempty spelling avoids OJ and JZ. Any first occurrence reduces rational rank to exactly2. Proof: the first letter has rank3 and spans its face; each nonsingular face-to-face map is an isomorphism (unit determinant at every odd prime), and the forbidden pairs are precisely the rank-lowering transitions. Rank cannot rise afterwards. The empty word has rank4.

Let c(y)=gcd(a,f,e,p)=gcd(D,E,U,d). Physical content is odd since D is odd. Every nonsingular face-to-face transition preserves c exactly: its integer map has determinant ±1 or ±2, so it is invertible over the localization at every odd prime, and both contents are odd. At each critical adjacent pair OJ or JZ, if y is the vector *before* the pair, its new content is

    c(Ry) = gcd(2U-D,D) = gcd(U,D).

This formula remains correct for overlapping critical pairs by evaluating the old vector at the actual start of each pair. The first letter applied to t always has content1. Thus the full gcd is determined by the last critical pair (or is1 if none). We have localized every possible content increase to two literal pair seams. This is an exact arbitrary-word source statement, not a criterion based only on the terminal cone.

**Theorem 2 (rank-one obstruction).** Any rank-one source word acting on any nontrivial physical source produces content at least5. Indeed the first critical pair maps to P with two positive coordinates a'=D+2(f+p), e'=D. Their sum 2a+2f+4e+4p is at least4. The remaining word restricted to P has rank1 and nonnegative integer columns; neither column vanishes, since every generator carries every nonzero nonnegative vector to a nonzero nonnegative vector. Write these two columns as positive integer multiples c_1 v,c_2 v of one primitive integral nonnegative vector. The final content is c_1 a'+c_2 e'>=4, and is odd, hence at least5. Consequently every prime-target representation using the positive bilinear grammar must avoid every rank-one factor in either source word. (The archive already proved necessity of primitive sources from strict positive scalar bounds; this is the new word-level pruning rule.)

## 2. Plastic-constant enumeration

The adjacency matrix of the rank-three word language on last letter (O,Z,J) is

    K = [[1,1,0],[1,1,1],[1,0,1]].

Its characteristic polynomial is lambda^3-3lambda^2+2lambda-1 = (lambda-1)^3-(lambda-1)-1. Thus the dominant growth factor is 1+rho, where rho is the positive plastic root of x^3-x-1 (approximately1.324717957). Setting a_0=1 for the empty spell by convention, the exact length counts are

    a_1=3, a_2=7, a_3=16, a_4=37, a_5=86, ...
    sum_(n>=0) a_n z^n = 1/(1-3z+2z²-z³).

This realizes the user's x³−x−1 resonance as a genuine source-letter entropy, not a numerical analogy to Collatz. It counts words, not distinct graph isomorphism classes or source vectors.

## 3. Universal projective control on the reset plane

Let P have coordinates (a,e), and change to (x,y)=(a+e,e). The two physical return macros A=Z and B=JJZ preserve P and act by

    A=diag(2,1),   B=[[4,4],[2,1]].

Their determinants are 2 and -4, units modulo every odd integer. These formulas follow by direct substitution; B in (a,e) coordinates is [[2,5],[2,3]].

**Theorem 3.** For every integer m coprime to30, the projective return semigroup generated by A,B modulo m contains the projective image of SL2(Z/m). In particular it moves any primitive projective vector to any other.

Here is an explicit inverse-free-in-the-finite-ring proof. Over the rationals, use a=A^-1, b=B^-1, with projective equivalence allowing nonzero scalar factors. Direct multiplication yields the two chronological words

    B A b b a B  ~ [[16,30],[0,1]],
    B a b b A B  ~ [[16,0],[15,1]].

Using integral adjugates instead of inverses gives matrices -8 times these displays, so these identities are valid projectively over every odd modulus. Appending A^-4 gives upper and lower elementary shears of parameters 30/16 and15. For m coprime30 both parameters are units; their powers give every upper and lower shear. Elementary shears generate SL2(Z/m): over each prime power a primitive column has a unit in one slot, elementary swaps and subtraction reduce it to (1,0), and the diagonal unit correction is a product of shears; CRT combines the shear parameters. In particular this suffices to map any primitive column to a desired primitive column. To realize inverses using actual births, note A and B reduce to finite invertible matrices mod m, so their inverses are positive powers of the same matrices. All resulting words consist solely of the original physical source births, no formal negative operations. QED.

This is a two-coordinate control theorem after a literal rank-lowering seam, unlike a claim that the unconstrained four-state cone is all physical. It preserves named reset coordinates until the arithmetic task is decided.

## 4. Universal odd-content forcing

Let q=(1,0,1,0) be the triangle source ray (x,y)=(2,1). On P the original R returns q multiplied by a+2e=x+y. Moreover R² on the full four-space is the rank-one physical map

    R² y = (3a+2f+6e+5p) q.

For any odd positive integer M, we now exhibit one positive word W depending only on M that sends **every** nontrivial physical source y to an integer multiple of M q:

* Start with R², which puts every source on the q-ray.
* For M's factor 3^r, apply R r times, since Rq=3q.
* For 5^s, apply ZR s times, since Z then R sends q to 5q.
* For the remaining factor m prime to30, the upper shear from Theorem3 has unit parameter. Choose its exponent to give parameter -3 mod m. It sends (2,1) projectively to (-1,1). Appending R returns to the q-ray with scalar divisible by m. This entire block is a physical positive word, using the finite-order replacements for inverses.

Linearity means each new factor multiplies rather than erases existing content. Thus the final content is divisible by M, and the output vector is on the triangle ray. No even factor is possible for physical content. This is an exact all-modulus *common reset*, including prime powers and composite moduli, not an assertion of primitive target coverage. It shows how a shared cyclic chart can force all arithmetic defects at once even though scalar targets are not under full control.

## 5. Archive and peer connections

* [March S51h boundary lift span](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871): the old three-dimensional observation lacked a structural closure. Here the actual face transfer determines precisely when the rank-three carrier survives and when it drops.
* [June KPS S31ar signed recursion / cubic cyclotomic mode](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1376-from-kind-pasteur-2026-06-28-kps-s31ar-the-3-signed-recurs.md): retaining a missing higher mode can change the recurrence. The present cubic is the exact automaton characteristic polynomial shifted by one, not an identification with a cyclotomic subfield.
* [July boxeph S130 certificate-rung ladder](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2515-from-boxeph-2026-07-19-boxeph-s130-owner-directed-hi.md): the named obstruction must actually be reduced rather than renamed. Content-forcing is a complete modular control task; primitive scalar synthesis is still a different residual.
* Peer [Hadamard S265 simultaneous dyadic/odd controller](https://github.com/eliottcassidy2000/each-problem/commit/b0c78a6089cad00901d8646211dc82d1af6448f6) and [KPS S280 exact Smith language](https://github.com/eliottcassidy2000/each-problem/commit/b01ab2cfb41392a14da886362672ebaf7520f1f7) suggested distinguishing the two ordered face maps before using a common odd modulus. The actual upper/lower identities here are new for this source plane.

## 6. Controls and next moves

All 797,161 words of lengths0..12 from t checked exactly in integer arithmetic for content preservation away from critical pairs and the last-critical gcd formula. Rank-three avoidance counted55,404 including empty; primitive profiles occurred on334,118 words including repeated responses. The nine determinants and projection formulas were multiplied exactly. Independent BFS on projective lines over all 51 primes 7..251 found every one of the 6,122 states reachable from q under positive A,B. This is a finite control of Theorem3, not the basis of the all-modulus proof. Projective identities verified with adjugate matrices, obtaining -8 times each triangular matrix.

Reproduction: iterate three given integer matrices starting at t and record the previous vector. At each transition compare gcd(new vector) to gcd(D,U) two letters earlier iff the pair is OJ or JZ, otherwise compare to gcd(old). For projective controller, initialize (2:1), apply A and B mod primes, normalize by the second coordinate if nonzero, and check full p+1 reachability. The finite-order replacement gives actual finite words at composite moduli as well.

Next: the odd modular return group is now explicit on the primitive rank-two chart. Determine the physical height cost of selecting residues without collapsing into nonprimitive content, and use the exact two-pair gcd gate when testing prime targets. The universal content-increasing controller alone cannot construct primes.
