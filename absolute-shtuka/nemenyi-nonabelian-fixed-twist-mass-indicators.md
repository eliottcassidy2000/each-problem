# Nonabelian fixed-family twist mass: the power map retains higher character indicators

S63 [twist mass theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session63_integral_observers_root_arrangements_20261025/twists/RESULT.md) proves the fixed-extension mean equals the G^m quotient count for a constant finite *abelian* deck group. The nonabelian case has a different exact observer; the extension power map cannot be replaced by its generated image subgroup.

## 1. Fresh mass and fixed-family arithmetic

Let a finite constant group G act on a quasi-projective finite-field variety W, with Frobenius F commuting with G. For g in G use descent gF to define the twist W_g. Fresh twists are indexed by conjugacy classes, and the groupoid weight is 1/|C_G(g)|. Thus

    sum_[g] #Fix(gF)/|C_G(g)| = (1/|G|) sum_g #Fix(gF).

For any F-stable geometric orbit O, for each x in O precisely |Stab(x)| elements g satisfy gF(x)=x. The orbit contributes |O||Stab(x)|=|G| to the numerator. Hence the fresh mass equals #(W/G)(F_q), even for nonabelian G.

In a FIXED family over F_q, over extension degree m the count instead averages #Fix(g^m F^m), since G is constant. Let O be an F^m-stable geometric orbit, choose x in O, let H=Stab(x), and choose h satisfying F^m(x)=h x. The contribution of O to the extension mass is

    M_m(O)= |{g in G : g^m in H h^(-1)}| / |H|.

Proof: g^m F^m x=x iff g^m h lies in H. If x is replaced by kx, the target coset conjugates by k, and the power-map fibers have the same size under conjugation. Therefore all |G|/|H| geometric points contribute the same root count, and division by |G| gives the formula. The choice of h modulo right H gives the same right coset H h^(-1); because F commutes with G, h normalizes H. Nonstable orbits make no contribution. This proves the exact extension mass as a sum over the quotient points.

For abelian G the power map is a homomorphism with uniform fibers, immediately recovering the archive's G^m quotient theorem. For general G the fibers vary, and even replacing the power images by the subgroup they generate loses their multiplicities.

## 2. Character observer and explicit negative mode

For a finite-dimensional complex G representation rho, define the averaged operator

    A_m = (1/|G|) sum_g rho(g^m).

The group algebra element is central, by conjugation invariance of the power map. On each irreducible representation of character chi, Schur's lemma gives scalar

    a_m(chi) = nu_m(chi)/chi(1),
    nu_m(chi) = (1/|G|) sum_g chi(g^m).

This is the classical higher Frobenius-Schur indicator normalization (here the elementary trace identity proves all that is used). In a finite point representation with commuting Frobenius, the mass is the trace of A_m F^m, with analogous alternating trace on an equivariant cohomological realization where a trace formula is available. These scalars need not be 0 or 1, so the operator need not be a Reynolds projection.

Take G=Q8, the quaternion group of order eight. The identity and central element -1 square to 1; the other six square to -1. The two-dimensional irreducible complex representation has character 2 at 1, -2 at -1, 0 elsewhere (e.g. from the usual unit-quaternion matrices). Thus nu_2=(2*2+6*(-2))/8=-1, and A_2 acts as -1/2 on this irreducible mode. Its negative eigenvalue cannot occur in an ordinary quotient projector.

A point-count hostile requires no cohomology: let W be the eight-point split zero-dimensional scheme, with regular left action of Q8 and F=id on points. Over the quadratic extension the fixed-family mean is 2 (exactly two group elements square to 1; each contributes eight points and division is by eight). But the subgroup of squares is {1,-1}, and W/{1,-1} has four points. The fresh quotient mass is one. Thus all three masses differ: 1,2,4. This is a strict counterexample to the naive nonabelian extension, on an entirely finite carrier.

## 3. Connection to previous work and limits

The S63 projective sign deck is elementary abelian, so its parity-sensitive extension theorem remains completely intact. The new formula applies to other constant group actions and distinguishes a coset power-root count from ordinary orbit size. It merges the archived integral signed-orbit specialization, the S62 even-order clone action and the two-sheet named partner clock: signs can survive averaging as negative irreducible response rather than as a simple deleted phase. The Q8 hostile specifically requires the power map, not a renamed dimension-count.

For a nonconstant deck group the iterate of gF uses the ordered twisted norm g F(g) ... F^(m-1)(g) rather than g^m, and the same argument does not identify the distribution without further assumptions. Neither the constant-group formula nor its character expression asserts an arithmetic shtuka descent, a root-cover isomorphism, an RH implication, or a general geometric realization of the negative mode.
