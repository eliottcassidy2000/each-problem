# S264: close the full moving-mark controller over every odd modulus

Pass170/5413, 2026-12-24. Source [S264 modular control and hidden affine clock](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session264_constructive_20261111/control/PROOF.md). It proves full-state controllability at every odd prime except possibly761 (p5 by finite BFS), expressly leaves prime powers and mixed moduli open. We close ALL THREE remaining gaps: 761 by a short explicit affine word, p5 by a translation word rather than using its orbit census, prime powers by a top-digit lifting lemma, and every odd composite by an orbit-cardinality CRT argument. No assumption of independent parity words across moduli; actual positive words and exact unit offset are retained. Ordinary integer height control and Chan–Pak remain open.

## 1. Recap of the physical state and affine matrices

The inherited THM-5130 supplies actual growth letters F3,F5 on unit-offset selected tournaments. Each flips the exact offset r=±1 while adding three or four vertices. In the source coordinates x=(M,q,E), put y=r x. Then the affine action on y is

    y -> C_a y+c,
    C_a = [−a²−1,−a,1; −2a+2,0,0; −a,1,0],
    c=(0,0,−2), a in {3,5}.

For all odd moduli each linear matrix is invertible since determinant is a signed power of2. Homogenize as 4×4 G_a=[C_a,c;0,0,0,1], acting on (y,1). A chronological word w=a1...aL has product G_w=G_(aL)...G_(a1). For any finite odd modulus ng, every modular inverse word, including the exact sign bit, is implementable by repeated positive physical letters: a permutation of a finite set has finite order. This does not give an integer inverse or remove any vertex.

For p odd different from5,761, S264 already proved that w=5 repeated p²−1 times acts as an even-sign pure translation by v/10 in y, v=(1,−8,−13). Its conjugates span by the source's minor gcd8. The issue was the defective quadratic root at761 and the 1-eigenspace collision at5.

## 2. Explicit exceptional-prime translation certificates

For p=5, the chronological word w=3335 gives the homogeneous matrix modulo5

    [2 1 2 1]
    [2 1 3 1]
    [4 1 0 1]
    [0 0 0 1].

Its 24th power is exactly [I,(2,4,2);0,1]. Let t=(2,4,2). Then

    C3 t=(0,2,3), C5 t=(0,4,4) mod5.

The determinant of the 3×3 matrix with columns t,C3t,C5t is2 mod5, so their span is full. This is a pure translation certificate, stronger than merely knowing its residue-state orbit is transitive.

For p=761 the chronological eight-letter word w=33533555 gives modulo761

    [290 440 282 192]
    [458 246 132 185]
    [ 15 694 429 706]
    [  0   0   0   1].

Its (761²−1)=579120-th power is exactly [I,(700,109,165);0,1]. The two conjugate vectors are

    C3 t=(448,244,292), C5 t=(445,488,414) mod761.

Their determinant with t is522 mod761, nonzero. This can be independently checked by repeated squaring of the four displayed matrices. Both source words have even length and preserve exact offset sign, as do the translation powers and their affine conjugates (one sign flip and its inverse cancel).

These words were located by enumerating short chronological words of even length until their p²−1 powers gave a nonzero pure translation and two independent conjugates. The discovery search is not a mathematical premise; the displayed exact matrices and exponent equalities are finite certificates. Consequently every odd prime now has a single pure translation lift and finitely many conjugates spanning its entire 3-coordinate residue space.

## 3. Prime-power lifting without assuming local multipliers stay pure

**Lemma.** Let p be odd and let an integral affine map T=(A,b) satisfy A=I modp and b=v modp. Then for all j>=0,

    T^(p^j)(y) = y+p^j v mod p^(j+1)

identically for all y.

Proof by induction. For j=0 it is the assumption. Write T^(p^j)=(I+p^(j+1)L, p^j(v+p c)) over integers. Raising its linear part to p gives I mod p^(j+2) by the binomial expansion of I plus a multiple of p. The translation part is sum_{i=0}^{p−1}(I+p^(j+1)L)^i p^j(v+p c). The zero-order term is p^(j+1)v mod p^(j+2). The first correction contains p^(2j+1) times sum i=p(p−1)/2, divisible by p^(j+2) for every j>=0 because p is odd. Higher terms have at least that valuation. This proves the induction. The statement is true for any lift A,b; the exceptional small-prime certificate need not be a pure translation over Z.

Fix p^k. Choose one of the actual even-sign base words from Sections1–2 giving T≡I+translation v modp, and choose its three spanning conjugates (source choices for ordinary p, explicit ones above for5,761). Take their p^j-th powers for j=0,...,k−1. Modulo p^(j+1) each is a pure top-digit translation p^j times its spanning vector. All are identity on lower digits. Their powers with exponents0,...,p−1 correct arbitrary residual digits while preserving already installed lower digits. Conjugate inverses are implemented positively modulo the FULL p^k and sign, not just p. An initial F3 if necessary fixes the desired exact sign. Induction over j gives full transitivity of the actual F3,F5 positive words at both signs over EVERY odd prime power.

This is a modular lifting theorem only: intermediate positive counts are not bounded by the numerical residue.

## 4. Mixed odd moduli: coprime orbit-cardinality CRT

**Lemma (synchronized group action).** If a finite group acts on a product of finite sets and is transitive on each single factor, and the factor cardinalities are pairwise coprime, then its diagonal action is transitive on the full product. For any one product orbit O, equivariance and transitivity of projections imply that every fiber of O→X_i has the same size; hence |X_i| divides |O|. Their coprime product divides |O|, while O is a subset of a product of exactly that size. Equality follows. The same proof works with a shared two-state sign bit: projections onto (sign,X_i) have sizes 2|X_i|, whose lcm equals the total size 2 product |X_i| when |X_i| are odd and pairwise coprime.

Apply this to n=product p_i^(e_i), n odd. The signed controller action on (r,y) modulo n is an invertible finite permutation action generated by the same two physical letters. CRT identifies its state space with the product of the three-coordinate p_i^(e_i) registers sharing the ONE exact offset sign bit. Projection of a given global orbit onto every sign/local-register state set is surjective by Section3, because each local positive word is also a valid global physical word (its other coordinates may change). The local signed cardinalities (2p_i^{3e_i}) have lcm exactly (2n^3). Each divides the size of the global orbit by the lemma. Its size is at most1 times the entire state space size 2n^3, so it is the whole state space.

**Main theorem.** Starting at ANY literal unit-offset selected tournament, for EVERY positive odd modulus n, EVERY desired exact offset sign r*, and EVERY target triple (M*,q*,E*) modulo n, a physical positive F3/F5 word realizes all requirements simultaneously. No separate factor words, incompatible branch choices, independence assumption or modular inverse operation on the actual graph is needed.

A finite BFS over states (r,y) modulo n with directed positive generator edges returns a word of length <=2n^3−1; at most 8n^3−4 added vertices. For n=1 a single sign flip if necessary suffices. Closing the resulting selected source gives the previously known odd scalar residue coverage, but our state theorem is stronger because it retains the other two endpoint coordinates and exact offset. It still does not bound ordinary H by a target.

The orbit-cardinality argument is the precise synchronization repair to S255's warning against multiplying independent one-step CRT choices. Here local transitivity of the full finite GROUP actions is what justifies a common word, not marginal information products. It also explains when the method fails: even moduli have noninvertible letters and local orbit sizes need not divide a global orbit size.

## 5. Exact replay controls and scope

Homogeneous matrices were exponentiated using exact BigInt modular powers. For p=3,5,7,11,13,17,19,43,761 and j=0..5, all54 checks of the top-digit identity held for the specified base words; at the exceptional primes the displayed matrices, vectors and determinant residues were directly verified. An independent positive-edge BFS starting from signed TT2 verified full simultaneous orbits for n=9,15,25,27,35,45,63,75,105: sizes 1458,6750,31250,39366,85750,182250,500094,843750,2315250, totaling 4,005,918 exact states. The theorem's all-n scope comes from the proved local lifting and orbit lemma, not from finite orbit sizes.

Three recovered mechanisms: THM-5130 physical sign-flip transfer; S264's exact affine resonance z; S255 synchronized CRT and three-lift conductor clock. Gauss's S92 mixed-modulus read and Hadamard's named CRT register both emphasize the difference between local read access and simultaneous physical state. Our common-word orbit argument is a finite-group counterpart. The proof closes the archived p761 exception and every odd prime power/product full-state problem, but gives no proof of a bounded-height inverse-cover controller. The unit-offset initial-source graph and its positive extension semantics are exactly those of the inherited physical transfer.

### Subsequent archival attribution (S265)
The [next historical packet, S265 O1–O3](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session265_converse_dyadic_20261111/collatz/PROOF.md) also proves the odd-prime top-digit lemma, lifting for primes other than5,761, and the specific mixed3^a7^b tower (with an exact mod21 orbit base). Retain that historical credit. The new results here are the missing pure translations at5 and761, and the synchronized orbit-cardinality lemma that extends local transitivity to EVERY odd mixed modulus without separate-factor clock construction. Our exact local lift proof is an alternative derivation of that already archived lemma.
