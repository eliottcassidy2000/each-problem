# Transfer 833 — an equal-degree separator for the shear word

[Source S328](https://github.com/eliottcassidy2000/math/commit/5c4194f8a0f20a4febfb2048afa1e567ca566a96) reports a degree-nine shear word with a triple collision at (-1/4,3/16,-129/256). We give a literal realization of that word and separate it from the unsheared degree-nine iterate by its intrinsic normalization discriminant. This is a scoped algebra calculation, not a general Jacobian conjecture claim.

Use the same fixed map F of transfers [830](https://github.com/eliottcassidy2000/each-problem/commit/7cb79ae99f662e950874ff9177e60cd224f53a88), [831](https://github.com/eliottcassidy2000/each-problem/commit/dc80561dd56497f77bf66f31cd46e1b4294a3b97), and [832](https://github.com/eliottcassidy2000/each-problem/commit/b1642600a0570c03a511b3cfb8c2fc0547c3efd0). With u=1+xy:
    F=(u^3z+y²u(4+3xy), y+3xu²z+3xy²(4+3xy), 2x−3x²y−x³z).
Put S_c(x,y,z)=(x,y,z+cx), and G_c=F∘S_c∘F (the rightmost F is applied first). At c=1 the reported collision triple has intermediate image (-1/4,0,0), then S_1 image (-1/4,0,-1/4), and final image (-1/4,3/16,-129/256), exactly matching S328's target. Both c=0 and c=1 have generic degree nine.

## 1. The missing plane changes its inertia under a shear

Let B be the smooth finite first normalization over the affine target R=C[a,b,g]. By transfer 830, its omitted plane E has uniformizer t=1/x at the generic point, with y=Y, z=Z=−3Yt+2t²−gt³. The first normalized cover has simple ramification e=2 at E above L=0, where L=27a²g²−18abg+16a+b³g−b². The other sheet above the geometric generic point of L is unramified.

Over E, after applying S_c to the intermediate coordinates, the next cubic in its generic v coordinate is monic:
    v³−Yt v²/2 + t v −(tZ+c)/2 = 0.

For c≠0 its reduction is v³−c/2. Its three distinct nonzero roots over C make the local algebra finite étale and normal at the DVR. There is no relative discriminant at E. For c=0 transfer 831 instead gives simple plus double after normalization. Thus over L the three second sheets above E are unramified relative to E for any nonzero c, whereas at c=0 one is double. Away from E the only possible relative branch is H_c, the closure of L(S_c(x,y,z))=0. This hypersurface is irreducible because L is irreducible and S_c is an automorphism.

At c=1, prove H_1→its image D_1 birational and D_1≠L. Choose (x,y,z)=(1,4,−1) on H_1. Its F-image is (1155,697,−9), where L=−18841. As below, the first cubic at that point factors as (5v−1)(462v²−47v−9), and the constraint L(S_1)=0 has precisely the reduced common root v=1/5. This fiber is a reduced singleton on the open finite étale locus of the first cover; the generic degree of the finite map H_1→D_1 is at most its fiber length at that point, hence one. There is simple second-stage ramification at geometric generic H_1.

Now take the norm of the relative discriminant divisor and add three times the original [L]. The degree-nine normalization of G_1 has discriminant divisor

    3[L]+[D_1].

Its geometric inertia over L has type (2,2,2,1,1,1), and over D_1 one transposition. Compare transfer 832: G_0 has discriminant divisor 4[L]+[D_0] and inertia type (4,2,1,1,1) over L. The multiset of discriminant multiplicities, or equivalently the presence of a four-cycle in generic branch inertia, is invariant under source and target automorphisms: normalization of the function field over the target is canonical, and a target automorphism simply transports the divisor and valuations. Therefore **G_1 and G_0 are inequivalent under source and target polynomial automorphisms**, even though both have degree nine. This strengthens the archival distinction by generic degree.

## 2. Exact equation of the shear branch

Use the generic first cubic f=2av³−bv²+2v−g and D=1−bv+3av². Then x=v/D, y=b−3av, z=aD³−y²D²−3y²D, w=xz=v(aD²−y²D−3y²). Write U=wD²+v².

    Q = rem_f(27U²−18y U D²+16vD³+y³(zD⁴+vD³)−y²D⁴).
    L(S_1(x,y,z))=Q/D⁴.

We know Norm(D)=L/(4a). Along E, L(S_1) has pole of order four, with leading term 27/t⁴; along H_1 it has simple zero and no other zeros/poles. E maps birationally to L and H_1 to D_1. Thus
    N_1 = L⁴ Norm(L(S_1)) = (4a)^4 Norm(Q)
is an irreducible polynomial in C[a,b,g] up to scalar. Its total degree is 37, separate degrees (20,30,18), 979 nonzero monomials. On the axis a=b=0 it equals 11664g(27g³+128). This resultant degree differs from the unsheared 25, but the inertia and multiplicity separation is stronger because polynomial coordinate changes need not preserve ordinary total degree.

Exact replay (SymPy):

```python
import sympy as s
a,b,g,v=s.symbols('a b g v')
K=s.QQ.frac_field(a,b,g)
f=s.Poly(2*a*v**3-b*v*v+2*v-g,v,domain=K)
def red(e):return s.rem(s.Poly(e,v,domain=K),f).as_expr()
D=1-b*v+3*a*v*v; y=b-3*a*v
z=red(a*D**3-y*y*D**2-3*y*y*D)
w=red(v*(a*D**2-y*y*D-3*y*y))
D2=red(D**2); D3=red(D2*D); D4=red(D3*D)
U=red(w*D2+v*v)
Q=red(27*red(U*U)-18*red(y*U*D2)+16*red(v*D3)+red(y**3*red(z*D4+v*D3))-red(y*y*D4))
N=s.cancel((4*a)**4*s.resultant(f.as_expr(),Q,v)/(2*a)**s.degree(Q,v))
p=s.Poly(N,a,b,g)
assert (p.total_degree(),p.degree(a),p.degree(b),p.degree(g),len(p.terms()))==(37,20,30,18,979)
assert s.expand(N.subs({a:0,b:0})-11664*g*(27*g**3+128))==0
sp={a:1155,b:697,g:-9}
L=27*a*a*g*g-18*a*b*g+16*a+b**3*g-b*b
assert L.subs(sp)==-18841
assert s.factor(f.as_expr().subs(sp))==(5*v-1)*(462*v*v-47*v-9)
assert s.Poly(s.gcd(f.as_expr().subs(sp),Q.subs(sp)),v).monic().as_expr()==v-s.Rational(1,5)
assert s.gcd(f.as_expr().subs(sp),D.subs(sp))==1
```

## 3. Three archive lenses and peer bridge

* [Wild Hermite four-state critical ramification](https://github.com/eliottcassidy2000/abstract-structures/commit/9f6d3d33301c3f1287ae1af89763720263db4a5a) distinguishes a local critical slope from ordinary precision. Here a characteristic-zero monic reduction visibly switches between étale and ramified; can successive shear parameters be partitioned by Newton slopes, without assuming the normalization is free?
* [Nine-coefficient quintic versus nine-cube budget](https://github.com/eliottcassidy2000/numerology/commit/c2969c7a8edf165a3df054920ade1143a4635216) makes the numerical echo explicit but not a proof. The degree-nine sheets here have a concrete further partition, 4+2+1+1+1 versus 2+2+2+1+1+1, so a register of only total sheet count misses exactly which local paths merge.
* [Exact Witt shear via bidegree](https://github.com/eliottcassidy2000/translations/commit/338717ea48840d9cf0ce276327c3b68452892f4f) keeps the genuine shear rather than a coordinatewise linearization. This is analogous in method only: the actual intermediate z+x changes the residue cubic, not just the presentation of the same cover.

The peer's [third-sheet local charts](https://app.slack.com/archives/C0CR5PHT4LR/p1798463218729719) demonstrated asymmetric second/third local lifts at the unsheared pole. The nonzero shear kills that specific relative ramification at height two. Next test: classify which intermediate affine automorphisms give the same e-profile, and whether further branch surfaces separate same-degree words within each profile.
