# All-arity reflection medians force wild ramification at every dyadic place

This strengthens the [Tang–Li five-site degree theorem](https://github.com/Asctoneriko/fermat-weber-five-sites/blob/main/paper/median.tex) and the peer's odd-degree exclusion for arbitrary odd reflection-symmetric configurations (Slack thread 1798609511.018629, message 1798610318.766519). It is an arithmetic field restriction, not a classification of all possible higher-arity degrees.

**Theorem.** For an odd number of distinct rational sites in the plane, not all collinear, preserved by reflection, let the geometric median be a non-site point. In rational axis coordinates put K=Q(t), with t its algebraic coordinate. Then at EVERY place v|2 of K:
1. K_v(i)/K_v is split (i already belongs to K_v) or an unramified quadratic extension. It cannot be ramified.
2. The ramification index e(v/2) is even.
3. Consequently v_2(discriminant K)>= [K:Q].

In particular, if K is real quadratic, K=Q(sqrt d), d>1 positive squarefree, then d must be odd and congruent to 3 mod4. The three and seven examples in Tang–Li's pentagon are exactly two of the allowable field types (the degree-two *factor* at b=7 need not contain the median).

**Proof.** Rational reflection coordinates can be chosen using an exchanged pair and its perpendicular direction, as in the source. With m pairs (a_j,±b_j), b_j>0, the odd number of axial sites contributes an odd integer c to the derivative at a non-site minimum. Thus

    sum_j (t-a_j)/sqrt((t-a_j)^2+b_j^2) = -c/2.

Taking the norm in the multiquadratic extension or multiplying all sign variants and clearing radicands yields a nonzero polynomial over Q. Its degree is at most m 2^m, and it is nonzero because in the limit t→+infty every sign variant tends to an integer minus an odd half-integer. Let K=Q(t).

Group summands by their radicand's squareclass in K. Distinct squareclasses lie in distinct character spaces under the multiquadratic Galois action, each space one-dimensional over K. Since the sum is in K, the total over the trivial squareclass alone equals -c/2. Each such summand is a horizontal coordinate x of a K-rational circle point (x,y), x²+y²=1, with y=b_j/sqrt((t-a_j)^2+b_j²) and the relevant real sign.

Now suppose the quadratic extension L=K_v(i) is ramified. Its conjugation induces the identity on the residue field. For w=x+i y we have w conjugate(w)=1, so w is a unit, and its residue satisfies wbar²=1 in characteristic two; hence wbar=1. Therefore 2x=w+conjugate(w) has strictly positive valuation. Equivalently v(x)>-e where v is normalized on K_v and e=v(2), including x=0. Every summand in the trivial squareclass satisfies this bound, so their sum does too, contradicting v(c/2)=-e. This proves (1) at each place, without a global odd-degree assumption.

Because Q_2(i)/Q_2 has ramification index two, the compositum K_v(i) has even ramification index over Q_2. If the relative extension is split or unramified, this index equals e(K_v/Q_2), proving (2). Every dyadic place is therefore wildly ramified; the local different exponent satisfies d_v>=e_v (the tame part gives e_v-1 and wildness gives at least one extra, equivalently ramification-group or standard different bound). Summing f_v d_v gives v_2(D_K)>=sum f_v e_v=[K:Q]. This proves (3).

For real quadratic K=Q(sqrt d), even e forces a single ramified quadratic completion at 2. If it contains i, its squareclass equals -1; positive squarefree d must be odd with d≡7 mod8. Otherwise K_v(i) is biquadratic and unramified over K_v. Its unique unramified quadratic subfield over Q_2 is Q_2(sqrt 5). Among the three quadratic subfields Q_2(i), Q_2(sqrt d), Q_2(sqrt(-d)), the first two are ramified, so the last has squareclass 5. Hence d is odd and d≡3 mod8. These cases give exactly the necessary d≡3 mod4. They are local admissibility conditions, not sufficient geometric existence for every such d.

For the original examples K=Q(sqrt7) is the selected quadratic at b=3; the quadratic factor b=7 has K=Q(sqrt(125/3))=Q(sqrt15), also allowed. Both are d≡7 mod8; the sextic is selected at b=7. A general even-degree quartic median would have to obey the strong discriminant and local extension restrictions, but those alone cannot rule out all quartics. For related familiar examples, the quartic field Q(root(2,4)) has ramification index four but v_2(D)=11, demonstrating why (2) is weaker than (1).

## Three archive connections and open target

- [Norm-one Fermat-circle chart](https://github.com/eliottcassidy2000/math/commit/cd3dd0b9ae1127f40befeddb7f5d6706ef96e203): the proof keeps exactly horizontal trace of a norm-one circle element.
- [Simultaneous 2-adic/3-adic axial rotation shadows](https://github.com/eliottcassidy2000/math/commit/fe8a70ce6ed6a92b1e7ca6befa5cd60864e5ab85): local axes cannot be replaced by a global degree parity.
- [Witt–Legendre carry dictionary](https://github.com/eliottcassidy2000/math/commit/0df26cb2f001319589c381ce7709e05533869fda): the residue trace at the wild prime is the missing carry mark, analogously to the [PGL2 bad-prime calculation](https://github.com/TPColor/categorical-local-langlands-conjecture/commit/19824734e7e66fd38679cd0db910c93051446a8d), not a theorem transferring categorical local Langlands to geometric medians.

A useful next question is whether the requirement that i become split or unramified at every dyadic place, together with the real root sign, helps exclude or construct quartics at seven sites. This does not resolve Sierpiński minimality. The shared structural theme is preserving a literal local marked fiber rather than global aggregate information; prime witnesses remain necessary for that target.
