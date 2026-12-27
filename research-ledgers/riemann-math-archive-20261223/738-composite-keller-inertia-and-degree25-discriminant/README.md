# Transfer 738 — the first composite discriminant loses the old odd branch: (4,2,1,1,1) inertia and degree-25 norm divisor

Source [Klein S325 Smith selection and realization program](https://github.com/eliottcassidy2000/math/commit/353f9dc59aec40ff901ad754137ce41f2168358f). The first composite group was subsequently verified computationally in [THM-2473](https://github.com/eliottcassidy2000/math/commit/d70e3478a09fb7899c7192b8f3b8f2e93ae9f901) and actually proved through depth seven in [Transfer 551](https://github.com/eliottcassidy2000/each-problem/commit/ebd8f50cefa5b2b8f64b480adc623e5093ddb669). Thus we do not claim the characteristic-zero full-wreath result as new. Instead, identify the exact two distinct generic inertia types at depth two, compute the new divisor of degree 25, and prove the full depth-two geometric wreath in every odd characteristic. This also tests the later [discriminant tower prediction](https://github.com/eliottcassidy2000/math/commit/45d8382c20e01af6a45c1def226c98c6400ea279) that both Jelonek factors would occur to odd multiplicity in the discriminant square class: it is false for the original map.

Write F for the original output order, not reordered iteration; w=1+xy,
    F(x,y,z)=(w³z+y²w(4+3xy), y+3xw²z+3xy²(4+3xy), 2x-3x²y-x³z).
Write
    D(a,b,c)=27a²c²-18abc+16a+b³c-b².
By [737](https://github.com/eliottcassidy2000/each-problem/commit/40605b4c12c49b900e507de71e420f7a33965d1c), its actual inverse is the simple-root locus of H=cU³-2U²V+bUV²-2aV³, a finite rank-three projective incidence. D is -1/4 of the binary cubic discriminant. Work geometrically over an algebraically closed field of odd characteristic (including zero). The repeated-root chart is a=r²-cr³,b=4r-3cr²; the multiple-root locus is A², maps onto D=0, and has an ordinary double root generically. Thus D is irreducible and reduced; e.g. D_a=16 at (0,0,c). The generic root field extension is degree three and geometrically irreducible since the whole incidence is irreducible. The simple double root gives a transposition, so geometric group S3.

## 1. Uniform isolated child branch, including characteristic 3

Let D' be the reduced closure of F(D=0). On the axis family p=(0,0,-u²) with u !=0,
    F(p)=(-u²,0,0).
The target is off D, since its D-value is -16u². Its three preimages are p and
    p_±=(∓1/(2u), ±3u, 26u²).
The latter two have
    D(p_+)=2(351u⁶+2628u³-4)/u,
    D(p_-)=-2(351u⁶-2628u³-4)/u.
Both are nonzero for generic u in every odd characteristic because their displayed constant terms are -4. On p the inner binary cubic is -u² T³-2T², with a double root at 0 and distinct simple root. Thus at F(p) exactly one outer sheet meets the original branch divisor, with ordinary tame transposition. The other two inner sheets are unramified. Because F on the outer open is finite étale, this shows that D' differs from D, and F restricted to D has generic degree one onto D': choose the axis point above avoiding the other constraints; étale locally each sheet is a separate isomorphism, and only one sheet meets D, transversely to a local direction. Hence D' is reduced and irreducible and the generic local inertia at D' is a single transposition on nine leaves, cycle type (2,1^7).

This proves the full geometric S3 wr S3 in every odd characteristic: the group lies in the wreath and surjects to the outer S3. The stabilizer of one outer block acts transitively on its three leaves since the full degree-nine extension is a tower of dominant generically separable degree-three maps, hence irreducible; use the transitivity of the full leaf action. Conjugating the supported transposition by the block stabilizer yields all inner transpositions on that block. Conjugating by the transitive outer group yields independent S3 on each of three blocks, and the surjective projection then gives the full wreath. This does not rely on rational roots splitting over a selected prime. The arithmetic group over finite base fields is contained in the same wreath and contains the geometric group, so equals it. No statement of full monodromy beyond the prior depth-seven characteristic-zero certificates is made.

## 2. The old branch has an extra half-step at infinity, not just a block swap

At a generic point of D (away from D'), the outer cubic has a simple sheet and two sheets in a ramified quadratic extension. The latter are the repeated marked root on the projective completion. Let T=U/V on that chart and
    lambda=(3c T²-4T+b)/2.
The divisor R of repeated roots is reduced, and lambda is its local uniformizer. In the *actual affine inverse* the coordinates of the escaping outer point are
    x=1/lambda, y=T-lambda, z=lambda(-3T+5lambda-c lambda²).
Therefore, even though the outer sheet has escaped from A³, its inner branch discriminant still has a definite valuation:
    lambda D(x,y,z) =16 + O(lambda).
Every term of D besides 16x becomes regular before multiplication by lambda. The inner discriminant thus has valuation -1, not even.

To rule out a wild cubic inertia explanation in characteristic 3 as well, use the reciprocal inner cubic
    z-2s+y s²-2x s³=0.
Here v(z)=m>=1 generically (m=1 unless characteristic 3, where m=2); set s=lambda^m eta and divide by lambda^m. The reduction is a nonzero constant minus 2eta, hence gives a unique simple root by Hensel in the strict henselian local field. The other two roots are quadratic, whose discriminant square class is that of the full inner cubic. Its odd valuation forces the ramified quadratic. Thus over the ramified outer sheet the inner inertia is exactly a transposition in all odd characteristics.

The single survivor outer sheet is generically off D: at c=0 choose a=b²/16; that point has x=0,y=b,z=-63b²/16 and D=b²(-63b³/16-1), not identically zero in any odd characteristic. Its three children are unramified.

Now a generator of tame local inertia over the original target swaps two outer blocks. Its square acts on either of those blocks as the inner transposition just proved. Hence the six moved-block leaves split into one 4-cycle and one 2-cycle; the other three leaves are fixed. Inertia on the nine leaves is
    (4,2,1,1,1),
not three disjoint transpositions. The order is four, the permutation is EVEN. The generic inertia at D' is ODD. In the finite normal degree-nine completion the codimension-one discriminant exponents are therefore **4 at D and 1 at D'** (tame different equals e-1 on each orbit). Outside these two divisors the genuine iterated inverse is finite étale; there are no other codimension-one discriminant terms. This concerns the divisorial discriminant, not a claim that the composite normalization is globally a free algebra.

## 3. Literal norm of the inner discriminant, exact degree 25

Let K=k(a,b,c), K(T) be the outer cubic field, and N its degree-three norm. Then
    N(lambda)=D/(2c)
because the product of derivatives of the cubic is -disc(H)/c=4D/c. Put
    g=lambda D(1/lambda,T-lambda,lambda(-3T+5lambda-c lambda²)).
This is polynomial in T,lambda,c and has constant term 16 in lambda. Substitute lambda=(3cT²-4T+b)/2, then reduce g modulo f=cT³-2T²+bT-2a. Define
    P=2c Res_T(f, rem_f(g))/c^deg(rem_f(g)).
Thus **N(D_inner)=P/D** exactly, not an approximation. Geometrically the divisor of the norm has a simple pole at D (the one ramified prime has residue degree one over an algebraically closed generic strict-henselian field and valuation -1), a simple zero at D' (one simple marked sheet), and no other prime supports. Thus P is a polynomial irreducible up to nonzero scalar over the algebraic closure, cutting out D'. This also proves cancellation of all apparent c denominators: at c=0 off D, the full projective root chart gives regular inverse coordinates, including infinity.

The symbolic resultant over Q gives P with 361 monomials, denominators dividing 64, total degree exactly 25, and entire highest homogeneous part
    c^4(27a²c+b³)^7 / 64.
The coefficient of b^21 c^4 is 1/64, hence the top degree 25 persists under reduction at **every odd prime**, although other coefficients disappear (17 monomials remain mod3). The norm construction and divisor argument are valid there too, so the reduced irreducible degree-25 divisor exists in every odd characteristic. This does not depend on a generic high-prime assumption.

The tower trace-discriminant square-class formula gives
    disc(F²) ~ (-4D)^3 N(-4D_inner)
              = (-4)^6 D² P ~ P
over Q(a,b,c), where ~ denotes equality modulo squares. The old quartic disappears from the quadratic sign subfield, notwithstanding its nontrivial ramification order four. The actual codimension-one integral discriminant divisor is D^4 P up to units. This refutes the earlier prediction that both old and new factors have odd exponent; the branch tower still has two distinct irreducible divisors.

Note the numerical echo: degree 25=5², exponent 7 in the highest form, and the cycle (4,2,1,1,1) of total degree9 arise from the actual marked ramification, not an inference about Fermat primes or Moore graphs.

## 4. Exact reproducible symbolic certificate

The compact resultant representation avoids printing 361 monomials. The following uses only rational polynomial arithmetic.
```python
import sympy as s
a,b,c,u,L=s.symbols('a b c u L')
d=lambda a,b,c:27*a*a*c*c-18*a*b*c+16*a+b**3*c-b*b
f=c*u**3-2*u*u+b*u-2*a
lam=(3*c*u*u-4*u+b)/2
x=1/L;y=u-L;z=L*(-3*u+5*L-c*L*L)
g=s.cancel(L*d(x,y,z))
print('lambdaD',s.Poly(g,L).nth(0),flush=True)
r=s.Poly(s.rem(g.subs(L,lam),f,u),u)
print('rem degrees',r.degree(),[s.count_ops(co) for co in r.all_coeffs()],flush=True)
res=s.resultant(f,r.as_expr(),u)
norm=s.factor(res/c**r.degree())
print('norm factored',str(norm)[:40000],flush=True)
num=s.factor(norm*2*c)
print('Dprime degree',s.Poly(num,a,b,c).total_degree(),flush=True)
print('Dprime',num,flush=True)
# n=norm*2*c, polynomial from the above calculation
P=s.Poly(num,a,b,c)
assert len(P.terms())==361
top=sum(co*a**i*b**j*c**k for (i,j,k),co in P.terms() if i+j+k==25)
assert s.expand(top-c**4*(27*a*a*c+b**3)**7/64)==0
assert all(co.q in [1,2,4,8,16,32,64] for co in P.coeffs())
# Uniform isolated branch formula
w=s.symbols('w')
for E in [1,-1]:
 p=(-E/(2*w),3*E*w,26*w*w)
 X,Y,Z=p;U=1+X*Y
 ff=(U**3*Z+Y**2*U*(4+3*X*Y),Y+3*X*U**2*Z+3*X*Y**2*(4+3*X*Y),2*X-3*X**2*Y-X**3*Z)
 assert [s.cancel(i-j) for i,j in zip(ff,(-w*w,0,0))]==[0,0,0]
 assert s.cancel(d(*p)-E*2*(351*w**6+E*2628*w**3-4)/w)==0
```

Cross-connections:
* [Mixed-cubic translates](https://github.com/eliottcassidy2000/math/commit/3f4ef69d31fecfbeacaed6f9fbfd200f613b2ceb): separated finite branch values force independent Galois factors; the isolated child transposition plays that role for dependent cubic towers.
* [Constrained wreath fixed-sheet threshold](https://github.com/eliottcassidy2000/abstract-structures/commit/41905777c0d9f1b1410bdc464409b380a7139b49): block geometry alone does not force independent inner group; here an actual local transposition and conjugation supply that missing independence.
* [Prime-cycle mark translation](https://github.com/eliottcassidy2000/translations/commit/0939dd57b52df64f6ec8038090eaa6796c2f69ff): cyclic versus contracted perspective has monodromy debt, exactly the issue when an outer block swap carries a hidden inner transposition.
* [Ternary-wreath numerology](https://github.com/eliottcassidy2000/numerology/commit/0a7bed5b10046877ba77415a24b87fef16384aec): the 1296 group and 40/81 nonempty fixed-fiber proportion were previously established, but the marked inertia type here adds geometric data beyond those counts.
* Hadamard's [marked integral trace-zero lattice](https://app.slack.com/archives/C0CR5PHT4LR/p1798404518102529) for the projective cubic retains the marked nilradical line even at characteristic 3. The new two-branch different calculation shows why the degree-nine comparison must retain more than its sign line: the old branch is even but has a nontrivial order-four transport.

The source's general Smith selection rule must distinguish actual deck automorphisms of affine space from rational transformations of the generic field, and the source's surjectivity claim is already contradicted by the missing curve. No unrestricted group-realization classification is asserted.
