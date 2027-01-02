# Exact cubic Cassini recurrence and uniform third carry positivity

AI-assisted mathematical deduction in the high-height Proth chart; not a primality witness. Inputs: [Weil's global square gate](https://github.com/eliottcassidy2000/each-problem/commit/1d3c5105ed01ac08f62d49bd181e60be2135c721), [Heraclitus's positive quotient](https://app.slack.com/archives/C0CR5PHT4LR/p1798870181255899), and [Hadamard's correction](https://app.slack.com/archives/C0CR5PHT4LR/p1798872268477119).

Let k be fixed odd, U=2^d, t=2^r, d>=r>=3, and c,z positive odd, with q>0, c²=Uq+z³ and tcz²=k²U+2kc+q. Keep the original chart's budget cz²<4k²U/t. Put S=tz²−2k. Then q=Sc−k²U. Define integers u_0=U, u_1=c, u_(j+1)=S u_j−k²u_(j−1). In particular u_2=q, u_3=v from the second-quotient computation.

**Exact determinant and recurrence.** For every j>=1,
u_j²−u_(j−1)u_(j+1)=k^(2j−2) z³.
Indeed the determinant at j=1 is z³, and substitution into the next determinant multiplies by k². This corrects the proposed chain with ratio k²/z: the actual cubic norm has ratio k², and z³ persists at every stage. In particular q²−cv=k²z³, v²−q u_4=k⁴z³. All denominators disappear, without gcd gates. The slope parameter is the literal integer S, not a rational divided by z.

**All-ratio positive third carry.** Reprove the positive quotient gate. b=(kc+q)/z is an odd positive integer by the square gate, b²=k²z+t c q. Let A=k³+tqb. Then Az=kb²+tq² and
A(t²q²z−ktqb+k⁴)=k⁷+t³q⁴.
Write W=t²q²z−ktqb+k⁴>0. W≡k⁴ mod tq. For tq>k⁴, W=k⁴ would imply t²q³=k⁴b, impossible by parity. Hence W>=tq+k⁴. Since A>tqb this yields b<<_k t q², c<<_k t q³, U<<_k t²q⁵, q>>_k (U/t²)^(1/5). The joint budget and c>=sqrt(Uq) imply z⁵<<_k U/t². Also cS=k²U+q, S<tz², so c>k²U/(tz²)>>_k t z³. For sufficiently large t depending only on k, c>k²z³. If v<0, q²=cv+k²z³<0, contradiction. v is odd, hence v>=1. It follows that q²>=c, c²>=Uq, thus q³>=U. The joint budget improves globally to
z²<<_k U^(1/3)/t, equivalently z⁶<<_k U/t³.
This bound does NOT presuppose a Padé schedule or any upper bound on d/r. It is the previous first degree-two gate obtained directly from a positive integral carry. The next sign is not automatic: u_4 may fail to be positive because v²−k⁴z³ can have either sign.

**Exact dyadic marks.** Let L_0=0,L_1=1,L_(j+1)=S L_j−k² L_(j−1), and V_j=λ_+^j+λ_-^j with λ± roots of X²−S X+k². Both sequences integral. S≡2 mod4, k odd, so recurrence gives L_odd odd and V_j≡2 mod4 for all j>=0. L_(2m)=L_m V_m, hence v2(L_j)=v2(j) for every j>=1. Since u_j=cL_j−k² U L_(j−1), v2(u_j)=v2(j) whenever v2(j)<d. In particular every fixed-index carry is nonzero once d is large. The exact same recurrence mod z² gives u_j ≡(-k)^j U+j(-k)^(j−1)xz mod z², where xz=c+kU is the original first-factor identity. This retains the odd marked z register independently of the dyadic one.

**Sign boundary.** For large t the joint budget puts c/U below λ_+, and the strictly positive norm c²−SUc+k²U²=z³ then puts it below λ_-. Thus u_j=A_0 λ_-^j−B_0 λ_+^j with A_0=U+B_0, B_0>0 and A_0 B_0(λ_+−λ_-)²=z³. The first nonpositive index is the least integer j >= log(A_0/B_0)/log(λ_+/λ_-); all earlier terms positive, all later negative, and zero excluded by the dyadic mark except possibly at multiples of 2^d. This is an exact finite sign compiler, not a proof of a larger proportional fence. The corrected recurrence makes the missing sign issue explicit; it does not validate the proposed 21/83 or 31/123 schedules. The five unresolved Sierpiński witnesses remain.