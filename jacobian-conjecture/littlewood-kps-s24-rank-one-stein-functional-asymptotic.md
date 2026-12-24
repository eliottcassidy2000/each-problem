# KPS Nov11 S24: exact rank-one Stein functional and a Newton-face Mathieu test

Archive [THM-5138](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5138-stein-modules-of-keller-pairs-dimension-count-and-finite-chaos-criterion.md), [S24 broadcast](https://github.com/eliottcassidy2000/math/commit/3ceb4dd7a973846c5575613cdac216848c823461). Chronological pass 152, actual index5301. The archive leaves Mathieu-Zhao for the rank-one potential W=x+x²y open. We derive its entire functional, and prove the desired Mathieu implication for specified support families. This potential is not claimed to be a product of a Keller pair. The source session had not yet decided the unrestricted Mathieu property; the subsequent archived refutation is credited below. JC(2) remains open.

**Provenance and status correction, recovered on the immediately following chronological pass:** [KPS Nov11 S25 / THM-5147](https://github.com/eliottcassidy2000/math/commit/920a6b615b312a08adbeb24588f2334bc577be9d) already refutes the general Mathieu property of this potential (indeed the larger family x^(l+1)y+r(x)) and gives its coefficient functional in a general form. The normalized functional below independently recovers its l=1,r=x specialization. Our Newton-face nonvanishing and specified support subclasses remain valid. The existing counterexample f=W=x+x²y has a **tied** highest height a−b=1, so is outside the unique-face theorem; λ(W^m)=0 and λ(xW^m)=−m! for all m>=1. Thus the general Mathieu property is refuted, not open. JC(2) remains open. The next pass gives a tied-height Laurent-coefficient classification in additional classes.

## Exact functional (no truncation)

Let M=(∂_x−1−2xy) C[x,y]+(∂_y−x²) C[x,y]. Throughout, brackets mean vector-space quotient classes, not an ideal. Define reciprocal factorial of a negative integer to be zero. Then

    λ(x^a y^b)=(-1)^a b!/(2b−a+1)!     (a,b>=0).

This defines a nonzero linear functional with λ(1)=1. It annihilates M: for ∂_y−x² the two monomial terms both have coefficient (-1)^a b!/(2b−a−1)! and cancel. For ∂_x−1−2xy, divide out (-1)^a b!; the bracket is

    (2b+2−a)/(2b−a+2)! − 1/(2b−a+1)! =0,

including the negative-factorial boundary, where the numerator times reciprocal factorial does not introduce a spurious term. Thus M⊆ker λ.

Conversely every monomial reduces to a multiple of [1]. The y-operator gives [x^(a+2)y^b]=b[x^a y^(b−1)], zero when b=0. Therefore only classes [y^b],[xy^b] need treatment. The x-operator at y^b gives [y^b]+2[xy^(b+1)]=0; at xy^b, reduce [x²y^(b+1)]=(b+1)[y^b], obtaining [xy^b]=−(2b+1)[y^b]. It follows that [y^(b+1)]=[y^b]/(2(2b+3)), and λ(1)=1 guarantees [1]≠0. Hence M=ker λ exactly, and the displayed formula gives the complete codimension-one obstruction, not just the output of a finite row-reduction filter.

## Positive-charge radical and a Newton-face nonvanishing theorem

Write charge c(a,b)=a−2b, height h(a,b)=a−b. The functional kills all monomials of charge >1. If every support monomial of a polynomial f has positive charge, then λ(g f^m)=0 for every fixed polynomial g and all sufficiently large m: the minimum charge of f^m grows at least m and cannot be offset by finite support of g. Thus such f are in the strong Mathieu radical, not merely in the zero-power set.

Here is a complementary nonvanishing result for a wide class of complex-coefficient polynomials. Suppose f≠0 has a **unique** support monomial c0 x^a0 y^b0 maximizing height a−b, and suppose b0>0 and d0=2b0−a0>0 (strictly negative charge). Then λ(f^m) is nonzero for every sufficiently large m. In fact

    λ(f^m) / [ c0^m (-1)^(ma0) (m b0)!/(m d0+1)! ]
       -> exp( Σ_(j: Δ_j=1) (c_j/c0)(-1)^(a_j−a0)
                      b0^(b_j−b0) d0^(-(d_j−d0)) ),

where the other monomials have coefficients c_j, d_j=2b_j−a_j, Δ_j=(a0−b0)−(a_j−b_j)>=1.

**Proof.** In the multinomial expansion let r_j be the number of occurrences of each nonleading monomial, R=Σr_j, m−R occurrences of the leading one, and put δ_b=Σr_j(b_j−b0), δ_d=Σr_j(d_j−d0). We have δ_b−δ_d=−Σr_j Δ_j. Normalize each term by the leading functional value above. If total denominator index is negative the term is zero. For fixed r_j all factorial arguments eventually positive, and the factorial ratios are asymptotic to (m b0)^δ_b (m d0)^(-δ_d). The falling multinomial factor contributes m^R/∏r_j!. Thus the fixed tuple tends to zero unless every used monomial has Δ_j=1, in which case the limit is the product of the displayed constants raised to r_j and divided by r_j!.

To justify summing those limits, choose η>0 so small that when R<=ηm both factorial arguments and all intermediate factors stay in fixed positive multiples of m. For either positive or negative integer increments |δ_b|+|δ_d|<=C R, elementary product bounds give a ratio at most C_1^R m^(δ_b−δ_d). Together with the multinomial and coefficient ratios this is bounded by ∏C_2^r_j/r_j!, a summable exponential majorant, since every Δ_j>=1.

For R>ηm, use uniform log(k!)=k log m+O(m) for every 0<=k<=C_3 m. This follows from elementary Stirling bounds and bounded x log x for x∈[0,C_3]; it covers zero arguments as well. Therefore the normalized factorial ratio in any nonzero term is <=exp(C_4 m) m^(-Σr_j Δ_j). Summing all multinomial/coefficient magnitudes multiplies by at most exp(C_5 m). Since Σr_j Δ_j>=ηm, this tail tends to zero. Dominated convergence on the small-R range gives the product of exponential series, proving the formula. Its limit cannot vanish.

This proves that any such f fails the all-large-powers premise. In particular the still-open obstruction cannot come from a single strictly negative-charge, uniquely highest-height face.

## Complete one-charge and phase-aligned subclasses

If all support charges equal c<=0, write f=x^c P(x²y) formally, with the Laurent prefactor canceling against each nonzero monomial of P to produce a polynomial. Then

    λ(f^m)=(-1)^(mc)/(1−mc)! * ℒ(P^m),
    ℒ(t^b)=b!.

For arbitrary nonzero complex polynomial P, the one-variable functional has ℒ(P^m)≠0 eventually: if deg P=D>0 and leading coefficient p_D, exactly the same product-tail argument for numerator factorial alone gives

    ℒ(P^m) / [p_D^m (Dm)!] -> exp(p_(D−1)/(D p_D)).

Here the other degrees lose at least one factor m per replacement; the only Δ=1 term is the next degree. No denominator asymptotics are needed, and D=0 is immediate. Thus the Mathieu implication holds for all f supported at one charge: positive charges are radical; nonpositive charges have nonvanishing powers. This also handles the highest-height leading monomial on the boundary charge zero in this homogeneous subfamily.

For arbitrary support, if the coefficients of f(−x,y) are all nonnegative real after multiplication by a single nonzero complex scalar, there is no cancellation in λ(f^m). A monomial of nonpositive charge then contributes positively to every power, so all-large-powers vanishing holds iff all support charges are positive. Again the full Mathieu implication follows for this phase-aligned class. Arbitrary complex, multi-charge, tied-height supports or boundary-dominant faces are not decided.

## Exact operator recurrence controls

```js
const fact=[1n];for(let n=1;n<=100;n++)fact.push(fact.at(-1)*BigInt(n));
const abs=a=>a<0n?-a:a,gcd=(a,b)=>b?gcd(b,a%b):abs(a);
const norm=(a,b)=>{if(!a)return[0n,1n];let g=gcd(a,b);return[a/g,b/g]};
const add=(u,v)=>norm(u[0]*v[1]+v[0]*u[1],u[1]*v[1]);
const L=(a,b)=>a<0||b<0||2*b-a+1<0?[0n,1n]:
 norm((a%2?-1n:1n)*fact[b],fact[2*b-a+1]);
const scale=(u,a)=>[u[0]*BigInt(a),u[1]];
let count=0;
for(let a=0;a<=40;a++)for(let b=0;b<=40;b++){
 const u=add(add(scale(L(a-1,b),a),scale(L(a,b),-1)),scale(L(a+1,b+1),-2));
 const v=add(scale(L(a,b-1),b),scale(L(a+2,b),-1));
 if(u[0]||v[0])throw Error("operator");count+=2;
}
console.log(count); //3362
```

The proof is exact for arbitrary degree, not relative to this rational control grid.

## Cross-structure roots

THM-5138's distinct Stein centre/rank coordinates motivated retaining the actual functional rather than only its codimension; S249's positive connected-diagram compiler and signed replica distinction explain why positivity on a phase-aligned orthant does not prove the complex case; S250's fixed-context moment truncation failure shows why asymptotic nonvanishing needs honest control rather than finitely many powers. S246's hidden rank-one reset shows that rank one alone is not a sufficient semantic description: here the factorial charge and signed Newton heights carry the decisive obstruction. No actual Keller pair is excluded by this non-Keller rank-one example; classifying all individual strong-radical supports requires further work.
