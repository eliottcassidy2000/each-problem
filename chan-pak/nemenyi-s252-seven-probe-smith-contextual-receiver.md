# S252: seven exact probes, Smith loss, and contextual modular receiver

Source: [S252 seven-coordinate ordinal response](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session252_fivefold_bridges_20261111/algebra/PROOF.md). It proves rational linear minimality. Here the integral row lattice, and its exact behavior under physical modular ordinal extension, are determined.

Retain s=(d,e,u,u',v,v',q) with the archived response

    F(A,B)=d(g(A)+g(B)-1)+eAB+vA-v'(A mod2)+uB-u'(B mod2)+q.

Define seven observation coordinates X=(D,U,V,E,R,S,T)=(d+q,u-u',v-v',e,2u,2v,2d).
The congruence g(a)≡1 mod2 follows from the one-apex Hamilton count (or its recurrence g(2q)=g(q)+q+(q mod2), g(2q+1)=g(q)). Thus every row F(A,B) is integral linear in X:

    D + U*(B mod2) + V*(A mod2) + E AB
      + R floor(B/2) + S floor(A/2) + T (g(A)+g(B)-2)/2.

Conversely take seven probes F00,F10,F20,F30,F01,F03,F11 (subscripts A,B). Direct formulas:

    D=F00, U=F01-F00, V=F10-F00,
    R=F03-F01, S=F30-F10,
    T=F20-F00-S, E=F11-F10-F01+F00.

So the probe rows are an integral basis of the full response row lattice. Their change from the original coordinates has determinant of absolute value 8; its mod2 rank is four (D,U,V,E). Consequently the row lattice Smith factors are (1,1,1,1,2,2,2). This proves an exact inverse over every odd modulus with no division by a nonunit; over an even modulus m the unrestricted ambiguity is exactly eight formal differences, delta d=t, delta q=-t, delta u=delta u'=s, delta v=delta v'=r, delta e=0, where 2t=2s=2r=0 in Z/m. All other distinctions are observed by one of the seven named probes. On actual physical signatures some formal differences might not be realizable; no surjectivity is implied.

## The ambiguity is a congruence for actual ordinal contexts

For every physical nonempty coloured core, e is even by the negative antipode K(-1)=-d and K(1)≡K(-1) mod2; q=J(1)+J(-1) is even, and u±u',v±v' are even. Archived ordinal law:

    d_CD=d_C d_D, e_CD=e_C e_D,
    u_CD=d_C u_D+u_C e_D, v_CD=e_C v_D+v_C d_D,
    u'_CD=d_C u'_D, v'_CD=v'_C d_D,
    q_CD=d_C q_D+q_C d_D+u_C v_D+u'_C v'_D.

If the state C is changed by one of the formal invisible differences above, the change of D_CD is t q_D+s(v_D+v'_D), zero modulo m since q_D and v_D+v'_D are even. The change of U_CD is t(u_D-u'_D)+s e_D, also zero; V_CD unchanged; E_CD unchanged; doubled coordinates change by zero. If instead the right state D is changed, D_CD varies by q_C t+r(u_C+u'_C), V_CD by t(v_C-v'_C)+r e_C, the others identically or mod m zero. Thus replacing either actual core by an observationally equivalent one retains equivalence under every future physical ordinal concatenation. Empty identity context is immediate. Conversely equivalence in all contexts includes the identity, so the seven probe residues constitute precisely the contextual quotient for this grammar.

This is stronger than rational dimension seven: the finite matrix Smith loss is not an artifact of arbitrary probing, and it is lawfully quotiented in this modular continuation language. It does not assert the same quotient for arbitrary vertex births or general substitution. At odd modulus no formal loss occurs, while at m even only the 2-primary ambiguity enters.

Historical links: S252 antipode, S235 factorial Smith observer lattice, S232 signed stabilizer propagation. KPS's newer S253/S254 contextual factorial-loss results are a distinct path-cover substitution carrier; both need to match legal future maps rather than use all formal jets. Seven coordinates are not identified simply by their number.
