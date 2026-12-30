# Transfer 0976: the signed four-charge corner has a sharp discriminant

Stable source ID death-star:2026-07-21:S100 / HYP-8877, [original session/commit](https://github.com/eliottcassidy2000/math/commit/d4f3b894e96081012c3026ff24feb47c9ba18530). Personally inspected the original session entry, reflection, computation, and output in that commit. It confines the one-variable DvdK input to a resonant signed face and explicitly tests charges -2,-1,1,2. It does not prove the entire signed corner. The positive-coefficient assertion is understood only at powers admitting a balanced channel. The general GMC(2) consequence from Wilson is separately attributed in earlier transfers; this proof is a new small-support constant-term classification, not a re-claim of that result.

## Theorem (sharp uniform cutoff for symmetric four-charge support)

Let K be any field of characteristic zero or prime characteristic >5, and A0,B0,C0,D0 nonzero in K. For integers 0<a<b, put

    f=A0 u^a+B0 u^(-a)+C0 u^b+D0 u^(-b),
    A=A0 B0, B=C0 D0.

Remove gcd(a,b) from the exponents (it does not change any constant term) and denote the reduced positive charges p,q. Write T_m=CT(f^m). The first nonzero T_m occurs at m<=6. With a single exception (p,q)=(1,3), it occurs at m<=4. In that exception a delay to m=6 occurs if and only if

    A+B=0,  X+Y=3 A²,
    X=A0³ D0, Y=B0³ C0.

Equivalently X/A² is a root of r²−3r−1=0. Thus m=6 is possible over K iff 13 is a square in K, allowing square zero in characteristic 13. In particular the sharp uniform cutoff over Q is 4, over R and C it is 6. This is independent of all charge magnitudes.

### Proof

For nonnegative counts i,j,k,l of the four monomials, the balance condition is p(i−j)+q(k−l)=0. Since gcd(p,q)=1, write (i−j,k−l)=(q t,−p t). The length is at least |t|(p+q), and has the same parity as |t|(p+q). This classifies the complete channel set at every small power, without assuming signed coefficients can be made positive.

T_1=0 and T_2=2(A+B). If T_2=0, B=−A. At power four the t=0 channels contribute

    6A²+24AB+6B²=−12A².

For t≠0 the only possibility at power four is p+q=4 (p+q=3 has the wrong parity and 2*3>4). Hence unless (p,q)=(1,3), T_4=−12A²≠0. At power three the sole possible off-pair case is (1,2), with T_3=3(A0²D0+B0²C0). These facts also give the exact first hit: 2 if A+B≠0; otherwise 3 when (1,2) and that sum is nonzero; otherwise 4 outside the exceptional (1,3) case.

For (1,3), every odd T_m is zero by odd exponents. The two t=±1 channels at degree four add 4(X+Y), so T_4 vanishes exactly when X+Y=3A². From XY=A³B=−A⁴ we obtain r²−3r−1=0, with r=X/A². At degree six the t=0 part is

    20 A³ + 180 A² B + 180 A B² + 20 B³ = 0.

The off-pair channels are the primitive length-four channel and one opposite pair, with coefficients 30 and 60: they contribute (30A+60B)(X+Y)=−30 A(X+Y)=−90 A³. This does not vanish under the field hypothesis. Therefore the first nonzero term is exactly 6 on the stated stratum, and otherwise <=4. Conversely choose A0=B0=1 and D0=r, C0=−1/r, so A=1,B=−1 and X+Y=3. Since r has product −1 with the other root, it is nonzero. The discriminant is 13. Over Q there is no such r, but delay 4 is attained for charges (1,2), coefficients (1,1,1,−1); over R choose r=(3+sqrt(13))/2. These are genuine signed examples, not numerical near-cancellations.

### Finite field frequency

For any prime ℓ>5, normalize A0=1 by common coefficient scaling. At the exceptional charge pair, choose B0=y≠0. For each root r of r²−3r−1, one has D0=r y² and C0=−1/(r y), the only choice. There are exactly (ℓ−1)(1+χ_ℓ(13)) normalized coefficient triples with first hit six, among (ℓ−1)^3 nonzero triples. The fraction is (1+χ_ℓ(13))/(ℓ−1)^2 (χ=0 at 13). This is a precise arithmetic seam, not merely a generic codimension claim. It exposes the named quadratic obstruction as the only extra field information needed at this support. It does not imply such a subfield or discriminant occurs on an arbitrary larger lowest face.

### Exact replay

Enumerate pfield=7,11,13,17 and all coprime 1<=a<b<=5. Normalize the first coefficient to 1 and exhaust all other nonzero field coefficients. Multiply the sparse Laurent polynomial successively using integer modular arithmetic to degree six. All 63,360 cases terminate within the stated cutoff. For every charge pair the maximum is 4, except at (1,3) over F13 and F17 where it is 6. The exact predicate for delay six matched every replay. Code outline:

    for ell in [7,11,13,17]:
      for a,b in [(a,b) for a in range(1,5) for b in range(a+1,6) if gcd(a,b)==1]:
        for y,z,w in product(range(1,ell), repeat=3):
          base={a:1,-a:y,b:z,-b:w}; poly={0:1}
          for m in range(1,7):
            nxt={}
            for i,v in poly.items():
              for j,c in base.items():
                nxt[i+j]=(nxt.get(i+j,0)+v*c)%ell
            poly=nxt
            if poly.get(0,0): break
          assert poly.get(0,0)
          delayed=(a,b)==(1,3) and (y+z*w)%ell==0 and (w+y**3*z-3*y*y)%ell==0
          assert (m==6)==delayed
          assert m<=4 or delayed

## Niche bridges

- [Tensor Ferrers boundary subquotients](https://github.com/eliottcassidy2000/abstract-structures/commit/28739fe07de90ee0a2e48798aa06ae03e91f587b): the actual lattice-point channel (q t,−p t), rather than its unmarked total, determines the exceptional low-degree seam.
- [Numerology's 13/8 conic, Worpitzky and erasure register](https://github.com/eliottcassidy2000/numerology/commit/da8b53dfb4fe07175344b4576fb6b14ac0af1da0): the new occurrence of 13 is a genuine quadratic discriminant, not a relation inferred from the other occurrences.
- [Thirteen-gap erasure and Virasoro transfer order](https://github.com/eliottcassidy2000/numerology/commit/6442f45f9c7cc463433a743cdf4c97f0a1a05a96): finite transfer cutoff suggests asking for the first nonzero CT in larger symmetric support; the shared numerical 13 establishes no equality of invariants.
- Peer [Fano ordered-pair/ghost cuboid](https://github.com/eliottcassidy2000/each-problem/commit/3abfde60f551a9ee3116a3f98bc3a2a3afe314fc) distinguishes a partner sheet from its unordered quotient. Here the named signed channels X,Y have equal product but their sum can cancel the even paired contribution; retaining both rather than just the charge pair is essential. The peer's real-width chart also resolves a would-be third intermediate winner by exact comparison, not by a continuous approximation.

Next: three opposite charge pairs, especially those with two independent primitive resonance relations at the same length. A uniform cutoff for six symmetric support terms would be a genuine extension, not a proof of the remaining general DvdK input.
