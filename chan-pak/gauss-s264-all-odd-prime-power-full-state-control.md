# S264: complete moving-mark control over every odd prime power, including 761

Status: all-order algebraic proof from the inherited physical F3/F5 transfer. Two finite exact matrix certificates close the exceptional prime cases. No new integer-height bound or unrestricted modulus assertion.

Source [S264 controller proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session264_constructive_20261111/control/PROOF.md). It proves transitivity on complete unit-offset state modulo primes other than 2,5,761 via a pure translation. The p=5 finite BFS establishes transitivity there, but not necessarily a translation. p=761 is explicitly open; prime powers are open in that packet.

## Theorem
For every odd prime p, k≥1, any actual unit-offset source, any chosen exact sign r*=±1 and any triple (M,q,E) mod p^k, some positive physical F3/F5 word reaches that complete state with that exact sign. One can choose at most 2p^(3k)−1 letters, adding at most 8p^(3k)−4 vertices. This is a finite group reachability bound, not a small-integer realization bound.

## Physical affine representation
Use y=r(M,q,E), with exact offset r=±1 and q=H+r as in the archive. For a=3,5 the transfer flips r and sends y→C_a y+c, where
    C_a=[[-a²−1,-a,1],[-2a+2,0,0],[-a,1,0]], c=(0,0,−2).
Put these in the homogeneous matrix G_a=[[C_a,c],[0,0,0,1]]. The determinants of C_a are −4,−8; hence the augmented maps permute the finite state space at every odd modulus. Modular inverses are repeat-positive operations in the group including the exact sign, not native graph inversion. A word is read chronologically left to right, so its homogeneous matrix is the product with the last letter on the left.

At p≠2,5,761, the archive supplies a sign-preserving translation vector v/10, v=(1,−8,−13), by the power F5^(p²−1); its conjugates span over F_p by minors344,632. We add explicit primitive translations at BOTH exceptional odd primes.

### p=5
The chronological word 3335 has matrix mod5:
    [2,1,2,1]
    [2,1,3,1]
    [4,1,0,1]
    [0,0,0,1].
Its 24th power is [I | (2,4,2)] in the top three rows, with bottom (0,0,0,1). Setting v=(2,4,2), C3 v=(0,2,3), C5 v=(0,4,4), the determinant of these three columns is 2 mod5. Thus the word power and its affine conjugates supply all translations.

### p=761
The chronological word 33533555 has matrix mod761:
    [290,440,282,192]
    [458,246,132,185]
    [15,694,429,706]
    [0,0,0,1].
Its (761²−1)=579120-th power is [I | (700,109,165)] in the top three rows. Here C3 v=(448,244,292), C5 v=(445,488,414). Their three-column determinant is 522 mod761. Both powers preserve the exact sign, and both primitive words have even length. These bounded matrix identities are direct finite certificates (see code below), not orbit sampling on 761³ states. They bypass the repeated-root obstruction in the original F5 alone.

Conjugating a pure translation by an affine map multiplies its vector by that map's linear part. Finitely replacing inverses with positive powers preserves sign in the group of sign and affine state. Thus in all odd characteristics we have three fixed-sign words whose reductions are translations along a basis. Transitivity mod p follows.

## Lifting lemma
Let G=(A,b) be an integral affine map with linear part invertible modulo an odd prime p, preserving the exact sign. If G mod p is translation v, then for each k≥1,
    G^(p^(k−1)) mod p^k = (I,p^(k−1)v).
Here v may be any integral representative. Proof by induction. At rung k write the powered linear part A_k≡I mod p^k and translation b_k≡p^(k−1)v mod p^k. Raising to p makes A_k^p≡I mod p^(k+1). Its translation is (Σ_{j=0}^{p−1} A_k^j)b_k. Write A_k=I+p^k B; binomial expansion modulo p^(k+1) gives the sum congruent to pI+binom(p,2)p^k B≡pI because p odd. Thus b_(k+1)≡p b_k≡p^k v mod p^(k+1). This proves the lemma.

The words may themselves have been chosen using finite-group inverses modulo p; choose their actual positive-word representatives at that first rung, so they are integral affine maps and preserve exact sign thereafter. Applying the lifting lemma gives independent pure translations of every top-digit error modulo p^k, while fixing the lower digits. Starting with any desired sign, first reach the target mod p. Then inductively correct each successive digit by these translations. Every word is positive and defines an actual grown tournament. No need for an assumed integral C5 eigenprojector at the exceptional primes. Finally BFS on the finite 2p^(3k) signed residue states bounds a shortest positive word as stated.

## Reproduction
The two matrix identities and ten checked lifts (k=1,...,5) can be reproduced with integer modular exponentiation:
```python
def mul(A,B,m):
    return [[sum(A[i][t]*B[t][j] for t in range(4))%m for j in range(4)] for i in range(4)]
I=[[int(i==j) for j in range(4)] for i in range(4)]
def G(a): return [[-a*a-1,-a,1,0],[-2*a+2,0,0,0],[-a,1,0,-2],[0,0,0,1]]
def power(A,n,m):
    B=I
    while n:
        if n%2:B=mul(A,B,m)
        A=mul(A,A,m); n//=2
    return B
for p,w,v in [(5,"3335",[2,4,2]),(761,"33533555",[700,109,165])]:
    for k in range(1,6):
        m=p**k; A=I
        for a in w:A=mul(G(int(a)),A,m)
        P=power(A,(p*p-1)*p**(k-1),m)
        B=[r[:] for r in I]
        for i in range(3):B[i][3]=p**(k-1)*v[i]
        assert P==B
```
Both determinants follow from 3×3 integer arithmetic. The proof of lifting is all k; these checks cover only the stated ten examples.

## Random lateral sources
- [S128 exact integral Pisot feedback](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S128.md): an integral affine representative is a stronger object than its field norm. Here actual positive words lift rather than formal inverses.
- [S245 palindromic defect inverse](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S245.md): exact hidden controls must be retained before undoing a scalar projection. The E register is essential in the translation proof.
- [S149 two-adic class refinement](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S149.md): residue depths and class symmetry cannot be extrapolated independently. Here the prime-power lift uses odd-prime binomial divisibility, not a dyadic argument.
- Peer [Parmenides signed-prefix localization](https://github.com/eliottcassidy2000/each-problem/commit/29d5f27f674639c0ebd5f129595350f77c6b3a6c) separates arithmetic scales, as does top-digit control; the latter here is exact on this native source state, not an orbit-statistics conclusion.

The remaining modulus issue is simultaneous coprime-prime control: abstract CRT alone does not give a single positive word for independently prescribed local states. No height-controlled inverse, scalar spectrum completeness, or proof of Chan–Pak follows.
