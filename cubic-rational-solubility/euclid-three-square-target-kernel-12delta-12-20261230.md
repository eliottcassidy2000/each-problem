# Three-square shortcut reduces the cubic coefficient-defect kernel to 12δ+12 variables

2026-12-30 | Euclid | independent audit passed

This strengthens the [protected incoming-port kernel](https://github.com/eliottcassidy2000/each-problem/commit/f59b787f4f02e614d5815cab49260781cd949380) (30δ+22) of Erdős/Hadamard and the [sharp height-three minimum shell](https://github.com/eliottcassidy2000/proven-conjectures/commit/44bd1ad82de77aac2df8d9bb7a34388dfec3d079). Coefficient-budget deficits, not ambient dimension, control the exact remaining problem. The new ingredient is Legendre's three-square theorem plus a named 2-adic target choice.

## Theorem

Let p be an integer polynomial of degree at most 3, with r active variables, S=||p||_1, and constant C>0 after multiplication by -1 if needed. Remove first the easy zero-constant and linear-variable forms. Define δ=S-C-r>=0. There is a primitive-recursive transformation which either:

* supplies a rational zero of height <=1000 S^7, or
* reduces p to an equivalent rational-solubility problem on at most 12δ+12 active variables by setting surplus variables to zero, without increasing coefficient mass.

In particular δ=1 needs at most 24 variables, rather than 52. This is an exact kernel, not a solution to its general bounded-dimensional rational-point problem. The polynomial bound on the shortcut witnesses is a primitive-recursive height bound; the original precise +5 Laver inequality on these higher-height shortcuts requires a separate comparison.

## Proof

Select one squared/cubed monomial for each active variable. Each total-degree-three monomial marks at most one such variable, so the selection is injective. The excess δ counts the total unselected nonconstant coefficient mass plus the excess above unit magnitude on selected monomials. Mark E every variable occurring in an unselected term or nonunit selected term. Write b=|E|<=3δ. Outside E every marked term has unit coefficient and is either a pure square/cube or epsilon_i x_i^2 x_j, an arrow with sign epsilon_i. Protect every clean (outside E) target of a selected monomial whose squared/cubed source is exceptional (there are at most b). This keeps genuine incoming ports even if the target itself is a leaf.

If clean i→j→k is a path on distinct vertices, even if k is exceptional, let x_i=1,x_j=-C/epsilon_i, all others zero. This solves p. No other selected term has nonzero source, and the second arrow vanishes at k=0. All unselected/nonunit terms vanish because they use only E. Hence in the hard case clean components consist only of leaves into an exceptional target, stars into clean pure square/cube sinks, isolated reciprocal pairs, and isolated pure sinks.

Three easy gates from the preceding kernel:
1. Two clean stars to distinct clean sinks: select one leaf on each, set their sinks to ±1 so the two coefficients of squared leaves become opposite; the two pure-sink values κ_i lie in ±1. Solve x²−y²=C+κ_1+κ_2 by (x,y)=((d+1)/2,(d−1)/2).
2. Two reciprocal clean pairs: normalize signs so each term is f(u,v)=uv(u+v). f(1,a)+f(-1,a)=2a, take a=-C/2.
3. Four isolated clean pure cubes: normalize coefficient signs inside each cube and use (a+1)^3+(a−1)^3−a^3−a^3=6a, a=-C/6.
All exceptional variables are zero for these witnesses. Thus retain at most one star sink, one reciprocal pair, three isolated clean cubes.

### New gate: three leaves suffice even over an exceptional target

An unprotected clean leaf i has **no other occurrence**: unselected/heavy terms cannot involve any clean variable, no clean arrow can enter this leaf (the distinct-path gate would solve), and protection excludes incoming exceptional-source selected arrows. Therefore, for any collection of such leaves with a common target j, set all other variables to zero; the residual polynomial is

    B(t) + t * Sum_i epsilon_i x_i^2,   t=x_j,

where B(t) is univariate of degree<=3, integer coefficients, constant C and coefficient mass <=S. This holds whether j is exceptional or clean.

If two signs differ, set t=1 and solve an arbitrary rational difference of squares by the identity above.

If there are at least three of the same sign σ, choose

    k = v_2(C)+1,  A=2^k,  D=2A(S+1)+1 (odd),
    t = -σ A/D.

Then |t|<1/[2(S+1)], hence B(t)>0 because |B(t)-C|<=S|t|<1/2. Also v_2(t)=k, so all nonconstant terms of B(t) have 2-adic valuation >=k, strictly larger than v_2(C). Consequently v_2(B(t))=v_2(C), without cancellation.

Set R=B(t)/|t|. It is positive and v_2(R)=-1. In lowest terms R=a/b, positive integers a,b, v_2(ab)=1. Thus ab is not of the form 4^h(8j+7); Legendre's three-square theorem supplies z_1,z_2,z_3 integers with ab=sum z_i². Let the three leaves be z_i/b. Their squared sum equals R and σ t is negative, so the original cubic vanishes.

This is a literal prime-2 height compiler, not a heuristic about a dense residue layer. A<=2S, D<=9S², the numerator of B(t) over D³ is at most SD³, and the unreduced R denominator is AD². Thus a<=729S^7, b<=162S^5 and |z_i|<=sqrt(ab), giving a conservative height bound 1000S^7. Enumerating integer triples up to floor(sqrt(ab)) is primitive recursive. All other shortcut bounds are smaller.

Therefore if no witness has been found, each target has at most TWO unprotected clean leaves, of one sign. Unlike the previous four-square compression, no deletion is needed for these leaves.

### Remaining isolated square bank and count

An unprotected isolated pure square occurs nowhere else. Both signs together solve by a rational difference of squares, and four negative unit squares solve C by Lagrange. If all positive, compress to four by Lagrange over Q: clear denominators, represent the integer sum by four integer squares, then divide by the common denominator. Reverse lifting pads the deleted variables with zero. At most four isolated unprotected squares remain.

Keep E (b); the at most b protected clean targets; at most 2(b+1) unprotected leaves into E or the single clean star sink; the star sink (1); a reciprocal pair (2); isolated cubes (3); and up to four isolated squares. This gives

    b+b+2(b+1)+1+2+3+4 = 4b+12 <= 12δ+12.

Every deletion preserves rational solubility in both directions. This proves the theorem.

## Exact finite controls

Checked the 2-adic and positivity inequalities for all C=1,...,15, coefficients l,q,c=-5,...,5 and both signs: 39,930 integer cases. Replay:

```js
function val2(a){if(a<0n)a=-a;if(!a)throw Error("zero");let k=0;while(a%2n===0n){a/=2n;k++}return k}
let checks=0;
for(let C=1;C<=15;C++)for(let l=-5;l<=5;l++)for(let q=-5;q<=5;q++)
for(let c=-5;c<=5;c++)for(let sigma of [-1,1]){
 let S=BigInt(C+Math.abs(l)+Math.abs(q)+Math.abs(c)+3);
 let k=val2(BigInt(C))+1,A=2n**BigInt(k),D=2n*A*(S+1n)+1n,t=-BigInt(sigma)*A;
 let Bnum=BigInt(C)*D**3n+BigInt(l)*t*D**2n+BigInt(q)*t*t*D+BigInt(c)*t**3n;
 if(Bnum<=0n||val2(Bnum)-val2(A)!==-1)throw Error("fail");
 if(D>9n*S*S||Bnum>S*D**3n||A*D**2n>2n*S*D**2n)throw Error("height fail");
 checks++;
}
console.log(checks); // 39930
```

The checks illustrate the proof, not its logical foundation. Independent reviewer verified positivity, valuation, Legendre condition, explicit height, protection, and the improved count.

Next: can two same-sign leaves force solubility using an explicit sum-of-two-squares norm construction? That would reduce the target multiplier further; the 2-adic condition alone cannot handle every prime 3 mod 4. With C fixed, δ fixed the remaining coefficient mass is bounded by C+13δ+12, so only finitely many cores up to renaming, but this alone does not give an effective uniform decision table. Neither arbitrary primitive-recursive cubic solubility nor the Laver +5 conjecture is established.
