# S104 — Complete primitive K4 lift parametrization and the unavoidable 2,3 budget

Gauss chronological rotation pass 16. Pinned source [S104 exterior/abc boundary](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session104_descent_exterior_20261029/exterior/K4_EXTERIOR_BOUNDARY.md) proves every primitive positive A+B=C has a four-potential lift after common gcd reduction. The following classifies ALL its primitive lifts, preserving the four nearest-neighbor face cores rather than one coarse gcd. It gives the exact universal local obstruction, not an abc inequality.

Fix coprime positive A,B, C=A+B. Write four increasing potentials (0,x,x+y,x+y+z) with x,y,z>0 and gcd(x,y,z)=1. Require xz=gA, y(x+y+z)=gB, (x+y)(y+z)=gC for positive integer g. A,B are ordered here.

## Theorem 1: complete cross-ratio coordinate

For every coprime positive pair a,b with d=Ba−Ab>0, put
    α=gcd(a,A), β=gcd(b,B), γ=gcd(a+b,C), h=αβγ.
Then the unique primitive lift at x/y=a/b is
    (x,y,z)=(ad, bd, Ab(a+b))/h,
    g=ab(a+b)d/h².
Every primitive lift occurs in this way, uniquely.

Proof: solving xz/(y(x+y+z))=A/B for z/y gives A(a+b)/d. Clearing denominators yields the displayed raw triple. Its gcd is gcd(d,Ab(a+b)) since gcd(a,b)=1. This equals h: gcd(d,A)=α, gcd(d,b)=β, gcd(d,a+b)=γ by the Euclidean algorithm. The three gcd factors have disjoint prime support because A,B,C are pairwise coprime. Furthermore at a prime dividing d, at most one of A,b,a+b can be divisible by that prime: b and a+b are coprime, and if p|A and p|b or p|a+b then a and B are units, contradicting p|d. Hence the gcd with the product is exactly the product of the three gcds. Divide by h to obtain the primitive lift, and xz/A yields g. The inverse is the reduced ratio x/y, proving uniqueness.

## Theorem 2: four face cores are the exact integral tariff

The face gcds of the four triangular faces 012,123,013,023 are
    δ_012=gcd(x,y)=d/h,
    δ_123=gcd(y,z)=b/β,
    δ_013=gcd(x,y+z)=a/α,
    δ_023=gcd(x+y,z)=(a+b)/γ.
They are pairwise coprime and their product is exactly g.

For the formulas, factor the rational expressions and apply the same gcd calculation (in particular y+z=Cab/h). Alternatively, for any primitive four-potential lift a prime dividing two face gcds would force all four potentials equal modulo p, contradicting primitivity. A prime divides the common matching gcd if and only if at least three potentials coincide mod p: the zero edges of two different perfect matchings intersect in a vertex, forcing a triple. In a triple face congruence class the remaining vertex differs from all three, so each product has one unit factor and one internal edge factor. Taking the minimum valuation across the three products gives precisely the face gcd valuation. This proves equality at every prime and prime-power level. In particular the global gcd g is not an arbitrary nuisance factor; each of its prime powers belongs to one and only one face, with explicit address.

## Theorem 3: mandatory common budget

Take the gcd of g over ALL primitive lifts of the fixed positive primitive triple. It is exactly

    G(A,B) = 2^[v_2(ABC)=1] 3^[3 does not divide ABC].

Neither a larger prime nor a larger exponent can divide every lift. Moreover for any finite set of primes the minimum local valuations can be attained simultaneously by one primitive lift (other primes may enter its g).

Necessity at 2: if g is odd, the four potential residues modulo 2 must have no triple collision, hence split 2+2. The unique even matching product then contains two even factors, so the even term of the primitive triple is divisible by 4. Thus v2(ABC)=1 forces 2|g. Necessity at 3 when all A,B,C are units: h is a 3-unit and the four distinct forbidden projective slopes a=0,b=0,a+b=0,d=0 exhaust P^1(F3). At least one form vanishes, forcing 3|g.

Sharpness:
* For p>=5 choose a,b units mod p and avoid a+b=0,d=0. At most four projective slopes are excluded. The same works at p=3 if p divides ABC, since d then duplicates one of the other three zero loci, leaving an admissible slope. All four forms and h are units, so v_p(g)=0.
* At p=3 with all A,B,C units choose a=3 mod9, b=1 mod9. Only a is divisible by 3, exactly once, giving v3(g)=1.
* At p=2 exactly one of A,B,C is even. Select the corresponding form f=a,b,a+b to have v2(f)=1 with the other two odd. Write k=v2(ABC). If k>=2, d has valuation 1 (express d as Ba−Ab, or Ca−A(a+b) when f=a+b), h has valuation1, and v2(g)=0. If k=1 choose the same parity pattern but additionally v2(d)=2, possible by selecting the odd remaining variable modulo 4 with f=2 mod8 (for f=a+b use a odd and b=f−a odd). In each case d/2 is a difference of odd products, and the free odd variable can make it 2 mod4. Then v2(h)=1 and v2(g)=1.
* These local prescriptions specify a,b modulo suitable prime powers and never both zero mod p. Merge any finite list by CRT. Choose a positive b in its residue class, then choose a in its prescribed progression also avoiding every prime divisor of b outside the original list (a further elementary CRT). Increase a until Ba>Ab. This gives coprime positive parameters and the exact joint finite valuations.

This proves the gcd statement, not attainment of the global minimum g=G. In particular for A=1, the stronger condition g=1 requires x=z=1, so C=(y+1)^2. Conversely square C yields such a lift. The finite local minima can fail to imply a global g=1 realization: (A,B,C)=(1,8,9) works; (1,24,25) works; (1,12,13) has G=1 but C is not square and no g=1 lift. Here 13 occurs in a precisely defined global obstruction, not an arbitrary numerical association.

## Reproducibility, broader connections

137,497 coprime (A,B,a,b) controls with A,B<=35 and a,b<=24 and d>0: integer primitive coordinates, correct reduced triple, all four face formulas, and product g exact. A separate gcd-of-lifts search for 1,255 coprime ordered A,B<=45 attained the predicted gcd in every case using a<=85,b<=35. Bounds of scans are not universal assumptions.

Three recovered source bridges:
* [p²qr divisor balance family](https://github.com/eliottcassidy2000/math/commit/99181f1707aff5f8323e21f1cfa86527a3413af1) separates an actual sign crossing from mere zero contact; here prime valuation one versus zero is the exact distinguished event.
* [Aliquot pairwise versus simultaneous fans](https://github.com/eliottcassidy2000/math/commit/79f22f0cceb0b9941b650242918dde5d79d622cf): the joint residue menu can be locally admissible without supplying one global prime realization. Our finite CRT minimum versus g=1 example is an exact parallel.
* [998001 aligned cube reciprocal clock](https://github.com/eliottcassidy2000/math/commit/e0729b944cf024f3fb0b22319fc24bd0dbab4770): a missing residue-class phase becomes retrievable by retaining its alignment; here retaining the face mark makes every removed prime-power contribution recoverable.

Peer Hardy's S210 nested gate integral Smith factors and Hadamard's mixed-cycle leg ambiguity motivate the distinction between a scalar gcd and named local faces. The ABC target remains a global height/radical bound. The face budget provides the exact gluing datum, but no universal size saving for A+B.
