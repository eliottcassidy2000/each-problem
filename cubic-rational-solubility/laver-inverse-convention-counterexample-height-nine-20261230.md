# The Laver-clock height conjecture has an exact convention test at coefficient mass four

30 December 2026. Eliott proposed: for a cubic p with integer coefficients of mass S=sum |c_i|, a rational zero exists iff one exists with reduced numerator and positive denominator strictly below q(5+S), where q is the inverse Laver-table period function. This note distinguishes the two natural period conventions, proves the first exact mass rungs, and supplies a finite elliptic reduction for part of the next rung. It does not assert the conjecture for the inverse exponent.

## 1. Conventions matter: an actual counterexample for the raw-period inverse

Let pi_n(1) be the first-row period of the Laver table with 2^n entries per row. Define
    q_raw(k) = least n with pi_n(1) >= k,
    q_exp(k) = least n with pi_n(1) >= 2^k,
wherever the respective threshold is attained. The standard inverse-exponent formulation is the latter. They are not interchangeable. Also distinguish the table INDEX from its size 2^n.

Consider the exact cubic of mass S=4

    p(x,y)=1+x^2-x^3+xy^2.

It has the rational zero (-4,9/2), with height 9 under max of the absolute reduced numerators and positive reduced denominators. Substitution gives 1+16+64-81=0. There is no zero of height at most 8: the 87 rationals with positive denominator, reduced, height <=8 yield exactly 7,569 ordered pairs, all tested by clearing denominators using integer arithmetic. Thus its least height is exactly 9, not merely a result of a heuristic search.

The first-row periods at indices 0 through 9 are
    1,1,2,4,4,8,8,8,8,16.
They are computed by the ordinary Laver table recurrence a*(b+1)=(a*b)*(a+1), descending rows, with a*1=a+1 for a<2^n and last row the identity. Hence q_raw(5+4)=9. The proposed STRICT bound <q_raw(9) is false already at this mass-four cubic. This is NOT a counterexample to q_exp(9), nor to a bound using the size rather than index of the qualifying table. If q_exp was intended, the original uniform height conjecture remains genuinely open here.

## 2. The exact first three mass rungs for affine rational zeros

Put H_3(S)=maximum least height of a zero among soluble integer polynomials of total degree at most 3 and coefficient mass <=S, after removing all unused variables (assign them zero). A zero polynomial is soluble with height 1. The same statements below apply to the maximum restricted to exact-degree-three polynomials except for the vacuous S=0 class.

**Claim:** H_3(1)=H_3(2)=1, H_3(3)=2, and H_3(4)>=9.

For a polynomial with zero constant term, the origin is a height-one witness; for a nonzero constant polynomial there is none. If one active variable occurs only linearly, write p=xg(y)+h(y). Since g is nonzero of degree <=2, some assignment y in {-1,0,1}^m gives g(y) nonzero: separate one variable at a time by three-point polynomial interpolation. Solve x=-h(y)/g(y). Each absolute value is bounded by the coefficient mass of its own disjoint bank; if h is nonzero both are <=S-1. This also proves the exact +5 conjecture in this class whenever q_exp(S+5) exists, since q_exp(k)>=k. All soluble univariate cubics meet height <=S by the rational-root theorem. Any reducible degree-three polynomial over Q has an affine-linear factor, so choose an axis through the origin in a variable with nonzero coefficient in that factor. The specialized polynomial either vanishes identically or has its rational root bounded by S, again by the rational-root theorem.

It remains to handle mass <=3 with nonzero constant, no linear variable, and at least two active variables. There are at most two nonconstant monomials, and each variable must be squared or cubed in one of them. Each monomial can cover at most one such variable. Consequently there are exactly two active variables, two nonconstant monomials, and all three coefficients are +-1. Multiply by -1 to make the constant +1. The monomials supplying the two marked variables respectively belong to
    x^2, x^3, x^2 y
and
    y^2, y^3, x y^2.

- A pure odd cube gives an immediate sign witness by setting the other variable zero.
- A pure negative square does the same. Two pure positive squares cannot sum to -1.
- One pure positive square and the other marked monomial mixed gives, after sign change and renaming, 1+x^2-x y^2=0. A solution has positive x=a/b in reduced integers. Then y^2=(a^2+b^2)/(ab) in lowest terms. Both numerator and denominator must be squares, and coprimality forces a,b individually squares. This contradicts Fermat's classical no-nonzero-sum-of-two-fourth-powers-is-a-square theorem.
- Two mixed terms give, up to signs, xy(x+y)=1. Take x=a/d, y=b/d with gcd(a,b,d)=1. The equation a b(a+b)=d^3 forces gcd(a,b)=1, since any common prime would divide d too. The three factors are then pairwise coprime and each a signed cube, yielding nonzero integer A^3+B^3=C^3, impossible by the classical exponent-three Fermat theorem.

For S<=2 only the earlier cases arise and every soluble affine polynomial has height one (rational-root theorem at unit coefficients, or the single-monomial sign choice). For S=3 the linear-variable and univariate bounds give height <=2, and x^2 y-2 attains 2 since all height-one coordinates are -1,0,1. This proves the exact first rungs for arbitrary ambient arity, not a finite search extrapolation. The lower bound at S=4 is the explicit least-height-nine polynomial in Section 1.

## 3. Part of the fourth rung: an exact finite bank, not a proof of insolubility from search

Consider bivariate cubic polynomials of mass four with constant +1 and exactly three distinct unit-coefficient nonconstant monomials, with both variables marked by a square or cube. There are 336 signed supports. The exhaustive height-three bank gives 300 successes; the remaining 36 reduce, under signs and interchange, to nine canonical forms. One is the height-nine orbit of Section 1. The other eight were not solved by height 20; this is not a nonsolubility proof. They reduce to the following six literal Weierstrass curves.

| Polynomial | Transformation to Y^2 = cubic in X |
|---|---|
| 1-y+y^2+x^2y | X=-1/y,Y=x/y: X^3+X^2+X |
| 1-y-y^2-x^2y | X=1/y,Y=x/y: X^3-X^2-X |
| 1-y+y^3+x^2 | X=-y,Y=x: X^3-X-1 |
| 1-y-y^3-x^2y | X=1/y,Y=x/y: X^3-X^2-1 |
| 1+y^2-y^3+x^2 | X=y,Y=x: X^3-X^2-1 |
| 1+y^2-xy^2+x^2 | X=x-1,Y=(x-1)y: X^3+2X^2+2X |
| 1-y^2-y^3-x^2y | X=1/y,Y=x/y: X^3-X-1 |
| 1-xy-xy^2-x^2y | X=4/x,Y=4(2xy+x(1+x))/x^2: X^3+X^2+8X+16 |

These transformations are valid on the required open affine coordinates (in the mixed cases y=0 or x=0 is already excluded, and x=1 is impossible in the sixth). They name the actual small elliptic curves requiring a Mordell-Weil certificate. No claim that their ranks were certified here. Remaining nonunit-coefficient mass-four cases have not been fully classified. The separate functional-digraph saturated rung is addressed by Hardy's analysis.

## 4. Proof-theoretic scope and the weaker universal statement

The exact finite conjecture for q_exp can be stated, without assuming totality of q, as: for every qualifying table index n and any supplied unrestricted rational zero, some zero has height <n. This is the universal primitive-recursive test emphasized by Klein in [the finitistic formulation](https://github.com/eliottcassidy2000/each-problem/commit/1c3fee8b94a5b04a3bdfb2ff81b414e0b1065eac). Under totality it is equivalent to the proposed least-index bound.

As [Dougherty-Jech](https://arxiv.org/abs/math/9209202) establish, Laver-period unboundedness is not provable in PRA; [Qi's more recent bounds](https://arxiv.org/abs/2501.06733) concern growth of the inverse-period function. Neither a huge inverse nor its assumed totality supplies a primitive-recursive witness compiler. The coefficient mass finite maximum H_3(S) is well-defined: at most 3S active variables after renaming, finitely many signed coefficient arrays with mass <=S. H_3 is computable iff ordinary rational solubility of these cubics is decidable (one direction by bounded search, other by deciding the finite family and enumerating a witness for each YES). A PR witness compiler gives a PR upper bound by finite maximization, whereas an externally correct Boolean PR decider alone does not supply a bound by this argument.

There is an important positive proof-theoretic bridge to Glazer's I-Sigma-1 target: if I-Sigma-1 proves correctness of a primitive-recursive Boolean D for the existential zero relation, it proves
    forall p exists w (D(p)=0 OR Zero(p,w)).
Here the displayed matrix is primitive recursive; encode it quantifier-free in the standard PRA language (or use bounded trace certificates in the arithmetic language). [Ferreira's proof of Parsons' theorem](https://projecteuclid.org/journals/notre-dame-journal-of-formal-logic/volume-46/issue-1/A-Simple-Proof-of-Parsons-Theorem/10.1305/ndjfl/1107220675.pdf) gives Pi2 conservation and primitive-recursive witnesses. Thus formal correctness in this weak theory WOULD supply a PR witness selector, consequently a coefficient-mass PR height bound. Given eventual dominance by total q_exp, any PR bound is dominated by some shifted q_exp(S+C), by enlarging C for the finite initial cases. The literal +5 is still separate.

## 5. Replay of the actual counterexample and finite staircase

```js
function gcd(a,b){return b?gcd(b,a%b):Math.abs(a)}
function rationals(H){
 let out=[];for(let a=-H;a<=H;a++)for(let b=1;b<=H;b++)
 if(gcd(a,b)===1)out.push([a,b]);
 return out;
}
const R=rationals(8);
if(R.length!==87)throw Error("fraction census");
for(const [a,b] of R)for(const [c,d] of R)
 if(! (b**3*d*d+a*a*b*d*d-a**3*d*d+a*b*b*c*c))
  throw Error("unexpected small zero");
if(1+16+64-4*(81/4)!==0)throw Error("witness");

let periods=[];
for(let n=0;n<=9;n++){
 let N=2**n,T=Array.from({length:N+1},()=>new Int32Array(N+1));
 for(let j=1;j<=N;j++)T[N][j]=j;
 for(let a=N-1;a>=1;a--){
  T[a][1]=a+1;
  for(let b=1;b<N;b++){
   let r=T[a][b];if(r<=a)throw Error("row order");
   T[a][b+1]=T[r][a+1];
  }
 }
 for(let j=1;j<=N;j++)if(T[1][j]===N){periods.push(j);break}
}
if(periods.join(",")!=="1,1,2,4,4,8,8,8,8,16")throw Error("period");
console.log(periods,R.length**2);
```

Archive lenses: [grounded rook sparse repair](https://github.com/eliottcassidy2000/abstract-structures/commit/3bd82d570a8d2a3771c95f467e7e7fca8f4264e1) prices named sparse directions rather than ambient area; [sparse cubic phase reconstruction](https://github.com/eliottcassidy2000/abstract-structures/commit/309ba7c3cc69b2f06cf5278fc24bc79daa8b14b6) distinguishes a concrete sparse register from a compressed scalar; [quartic carry register](https://github.com/eliottcassidy2000/abstract-structures/commit/5490ee4a978b002186df58f61143d0ede728b43a) keeps marked fourth-power constraints. Here the coefficient-sparse core produces literal Fermat cubic/fourth-power descents, and the next mass introduces genus-one arithmetic and a jump in minimal witness height. This complements [Cauchy's geometric-factor Cramer bound](https://github.com/eliottcassidy2000/each-problem/commit/0b7335381893a4e52970c84d7e38778569fd0ccf). No general PR algorithm or proof of q_exp(S+5).
