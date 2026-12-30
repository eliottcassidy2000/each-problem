# Remove the protected-variable overhead in the coefficient-defect kernel

2026-12-30, Fermat. This is a sharpening of the [fixed Q(i) two-square compiler and 6δ+6 kernel](https://github.com/eliottcassidy2000/each-problem/commit/91990cd7b0f826a6b36a79ed8bd59918955e047c), using Hadamard's simultaneous completion-of-squares refinement and classical Ryley identity. **Scoped exact reduction; no unrestricted rational-cubic decision claim.**

## Statement

For an integer polynomial of degree at most three, remove the easy zero-constant and degree-one-variable branches as in the precursor. Normalize its constant C>0, let S be its coefficient mass, r its active-variable count, and δ=S−C−r. There is a primitive-recursive reduction which either supplies a rational zero of height at most 10^6 S^3 or sets surplus variables to zero to leave an equivalent instance of coefficient mass ≤S on at most **3δ+4** variables. In fact, unless the residual input has degree at most two, the variable bound is **3δ+3**. Thus excess one requires at most seven variables, or six for the still genuinely cubic branch.

## 1. Include the protected leaves in the same quadratic chart

Use the exceptional set E from the precursor: choose one monomial containing a square or cube of each variable, and mark all variables in unselected or nonunit selected terms. Then e=|E|≤3δ. A clean variable's selected term is pure square/cube or ε x_i²x_j (unit sign). Its only possible further occurrences are as targets of selected arrows.

The distinct two-step clean path still gives a zero by setting its first two sites to 1 and −C/ε, respectively. Consequently every clean nonreciprocal arrow source is a leaf: it has no clean incoming arrow. Its exceptional-source incoming arrows contribute only LINEAR terms when those exceptional variables are held fixed.

For two such leaves with the same target t, set all remaining variables to zero. For either leaf, an incoming selected exceptional term can survive only from t itself if t is exceptional, and its form is α t² x, α=0 or ±1. (An exceptional variable has only one selected monomial.) For same-sign leaves complete
    ε t x² + α t² x = ε t (x + α t/(2ε))² − α² t³/(4ε).
The new univariate residual still has constant C. Multiply by 4 and absorb 2 into each shifted leaf; now use the explicit integer-coefficient Q(i) compiler in the precursor. Inversion returns two leaves with common denominator of the form 4jN, with j≤3. The enlarged coefficient mass is at most 6S, and undoing the shifts increases the unreduced numerator by at most 6|T|, in the notation of that compiler. The stated 10^6 S³ height bound is conservative. Opposite signs work by completion and difference of squares at t=1.

For two different targets, neither target is a leaf (nor a member of a reciprocal pair, by the distinct-path gate). Fix their values to independently chosen ±1 so the square coefficients have opposite signs; the incoming terms are linear and every target-only cross-term becomes constant. Complete the squares and solve by rational difference of squares. Thus there is at most **one clean leaf globally, including protected ones**.

A reciprocal pair and any other such leaf also give opposite-sign square coefficients: fix one pair vertex and the leaf target to independent signs. They are distinct, and neither is the quadratic coordinate. Exceptional sources again contribute linear terms only. Two reciprocal pairs solve in the same manner with E zero. A leaf (or reciprocal pair) plus an isolated pure square solves using the same opposite-sign quadratic construction, including any exceptional incoming linear terms. If a star has a pure-square sink, this last gate concerns a square other than that sink.

## 2. The remaining cube bank

Three pure unit cubes suffice, independently of protected inbound arcs, by setting E=0. Absorb their signs into the variables. For any rational r0, the following three numerators have cube sum r0 times the denominator cubed:
    D=27r0²+9r0+3,
    A=27r0³−1, B=−27r0³+9r0+1, C0=27r0²+9r0.
Take (A,B,C0)/D with r0=−C. Direct expansion verifies the identity and D has negative discriminant and positive leading coefficient. This is the classical rational-three-cube mechanism (see [Richmond, 1930, §2](https://doi.org/10.1017/S0013091500007604), crediting Ryley). It was also independently checked on all 2,001 integers r0 from −1000 to 1000.

Two pure cubes and one independent square also solve: absorb cube signs, write y=−x−ε/3, where ε is the square sign, and complete the x-square. This leaves opposite-signed squares and a rational constant. The argument also works with two pure cubes and a reciprocal pair, after fixing one pair variable and completing the other, with E=0. One cube plus two independent squares solves by the Q(i) compiler (without inversion), or difference of squares if the signs differ.

Consequently outside E, if there is a reciprocal pair, there can be at most one further pure cube and no independent squares or leaf. If there is a leaf into E, no other square survives and at most two pure cubes survive. If there is a one-leaf star, its sink is pure: a cube sink counts towards the two-cube cap, while a square sink disallows two other cubes. Thus in each case there are at most three clean variables. If there is no leaf or reciprocal pair and the pure bank includes a cube, the same mixed gates leave at most two clean variables. Only an all-square pure bank can exceed three.

## 3. The protected positive-square bank is not a hard case

Assume the clean bank is made solely of isolated pure squares. Setting E=0, mixed signs immediately solve by difference of squares, and four negative squares solve by the four-square theorem. So consider four or more positive squares.

Suppose one clean square has a selected exceptional-source incoming arrow αt²x, where t∈E and α=±1. Set all exceptional variables except t to zero. Keep this square and any other three clean squares, all remaining variables zero. The polynomial is exactly
    R(t) + x² + α t² x + y² + z² + w².
There is only one selected monomial of t. Unselected and heavy terms involve only E, so R contains no residual clean variables. At t=8S, even, |R(t)|≤S t³; hence the integer
    M=t⁴/4−R(t)
is strictly positive and at most 1536 S⁴. Apply Lagrange's four-square theorem to M. Undo x's shift αt²/2. Every coordinate has height <72 S². A bounded search for an integer four-square representation is primitive recursive. This is the key new gate: a protected positive-square port makes the residual quartic dominate the original cubic, rather than adding an extra variable to the core.

If there is no such incoming arrow, all clean squares are genuinely isolated, so compress to four by the rational four-square argument, with no protected vertices at all. In the unresolved branch there are at most e+4≤3δ+4 variables.

## 4. Four unprotected positive squares with a genuine cubic

There is a further refinement independent of the protection argument. In the last branch p=R(E)+sum of positive clean squares. If R has a nonzero cubic homogeneous part F, select a grid vector v∈{0,1,2,3}^e with F(v)≠0, using the polynomial identity lemma over Q. Replace v by −v if necessary so F(v)≤−1. At t=10S, the lower-degree contributions of R(tv) have absolute value at most 9S t² (all coordinates of v have magnitude ≤3), so R(tv)<0. Put the four clean squares equal to a four-square representation of the positive integer −R(tv). Its magnitude is at most 27S t³, and all coordinates have height at most 165 S² (30S for exceptional variables). This produces a zero. If R has no cubic term, the residual problem is simply degree≤2, a separate quadratic branch.

Combining these cases gives the sharper 3δ+3 bound for the genuinely cubic unresolved branch. All reduction operations and witness searches are primitive recursive; zero padding lifts any witness of the compressed polynomial. None of this proves rational solvability of the remaining few-variable cubic core, nor on its own establishes the strict height cutoff q(S+5).

## Check of the new dominance gates

For the protected gate, arithmetic bounds hold for every coefficient bank; the following exact finite controls check the endpoint inequalities for every C=1..10 and the other coefficients in [−5,5], with S including four squares and an incoming term.
```js
let count=0;
for(let C=1n;C<=10n;C++)for(let a=-5n;a<=5n;a++)
for(let b=-5n;b<=5n;b++)for(let c=-5n;c<=5n;c++){
 let abs=x=>x<0n?-x:x,S=C+abs(a)+abs(b)+abs(c)+5n;
 let t=8n*S,R=C+a*t+b*t*t+c*t**3n,M=t**4n/4n-R;
 if(M<=0n||M>1536n*S**4n)throw Error("protected");
 count++;
}
console.log(count); // 13310
```

Attribution: Hadamard's protected-completion and three-cube gates substantially strengthen the precursor. The new protected-square domination removes the entire linear-in-e overhead, and the homogeneous cubic direction eliminates the four-square bank in every genuinely cubic case. Both are literal height compilers, not distributional claims.