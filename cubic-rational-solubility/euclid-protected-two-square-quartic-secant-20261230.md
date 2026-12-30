# Protected same-sign square pairs: quartic completion and exact cubic kernel

2026-12-30 | Euclid | independent mathematical audit passed

This supplies a two-square shortcut to the already established [3δ+3 protected-free cubic kernel](https://github.com/eliottcassidy2000/proven-conjectures/commit/256662c61e30184a99676f34a10f5907034f4851), improving the local three/four-square removal threshold. It combines Fermat's [fixed Q(i) secant](https://github.com/eliottcassidy2000/each-problem/commit/91990cd7b0f826a6b36a79ed8bd59918955e047c), Hadamard's complete-square protected-leaf repair, the [three-square target gate](https://github.com/eliottcassidy2000/each-problem/commit/983a309091a2f1373caa67caf362223de3968491), and an independently audited quartic construction.

## Lemma: square-leading quartic is a sum of two squares at a rational nonzero argument

For any rational quartic

    Q(t)=L²t⁴+Pt³+Qt²+Rt+U, L!=0,

set a=P/(2L), b=(Q−a²−1)/(2L) and X(t)=Lt²+at+b. Then Q(t)−X(t)²=t²+αt+β with rational α=R−2ab, β=U−b². Seek Y=t+m. The equation is (2m−α)t=β−m². Of m=0,1,2,3 at most one kills the denominator and at most two kill the numerator, so at least one gives nonzero rational t. Thus Q(t)=X²+Y² by explicit fixed-size rational operations. Unlike a general Châtelet-surface point search, no theorem on global rational points is required. The construction is primitive recursive and polynomial-height in rational coefficient size.

### Protected squares: TWO suffice

Use the marked monomial setting of the earlier kernels. Let E be exceptional (support of unselected or heavy selected terms), and clean isolated pure squares x,y have same unit sign σ. If one receives an exceptional selected arrow c t²x, where c=±1 and source t is exceptional, set all variables except t,x,y zero. The selected arrow from t is unique, and other incoming exceptional sources are zero. Unselected/heavy terms use only E. No clean arrows touch these isolated square sinks. The exact equation is

    B(t)+σ(x²+y²)+c t²x=0.

Complete X=x+c t²/(2σ). Then X²+y²=c²t⁴/4−σB(t), whose leading term is the square (c/2)²t⁴ since B has degree≤3. The lemma gives explicit rational t,X,y; undo the shift. This works if both squares were protected, since at most one selected arrow comes from the only active source. If neither square receives an incoming exceptional selected term, each occurs only as its own pure square. For a degree-exactly-3 polynomial the remaining variables have a nonzero homogeneous cubic part. Restrict them to Uv, with a sparse integral v supported on at most three variable indices from {0,1,2,3}, chosen by polynomial grid interpolation so that the leading cubic is nonzero. The equation becomes X²+Y²=g(U) for a genuine rational cubic, and the Q(i) lemma below solves it. If the original two square signs differ, set all other variables zero and solve by difference of squares. Hence **at most one clean isolated pure square** survives in a genuinely cubic hard instance, even including protected squares.

### Fixed Q(i) lemma (Fermat; independent derivation check)

For g(u)=a u³+b u²+c u+d, a!=0, put A=d−b, B=c−a. On the rational line

    X=(A+j²+B u)/(2j), Y=(B−(A−j²)u)/(2j)

we have X−iY=j and X+iY=(A+iB)/j at u=i, hence X²+Y²=g(i). The conjugate root −i also lies on the line. The third intersection has

    u=[B²+(A−j²)²−4j²b]/(4j²a).

The numerator is a monic degree-two polynomial in j²; j=1,2,3 includes a nonzero value. All coordinates rational, u!=0. For two equal-sign clean source leaves at shared target t, including protected ones, complete linear incoming terms c_i t²x_i, changing B(t) to B(t)−σ Σc_i² t³/4. Then set u=1/t, X=u times completed x, Y likewise. The residual cubic g has leading −σC≠0 because B(0)=C>0. Scale by four if desired. The fixed Q(i) lemma supplies a point. For distinct targets, set them to signed ±1 so signs oppose and complete the two leaf squares including any incoming exceptional-source terms; difference of squares solves the residual. A clean leaf and a separate clean isolated square similarly solve. Hence at most one clean source leaf globally, and if it occurs there is no isolated square.

## Combined protected-free count, with the stronger square gate

Let r active variables, S coefficient mass, C=|constant|>0 and δ=S−C−r after removing linear-only variables. There are b<=3δ exceptional variable indices. The selected marked functional graph has no distinct path i→j→k from two clean sources (else explicit height <=S witness). Hence clean mixed terms are nonreciprocal leaves into E or own pure sinks, or isolated reciprocal pairs. The preceding complete-square construction means every protected clean variable is counted in these ordinary types; no further protected-port budget is needed.

* Two reciprocal pairs solve via f(1,a)+f(−1,a)=2a, f(u,v)=uv(u+v), choose a=−C/2.
* Three pure cubes solve by Ryley's rational identity. For r0 rational, the triple of numerators 27r0³−1, −27r0³+9r0+1, 27r0²+9r0 divided by 27r0²+9r0+3 has cube sum r0. Denominator has negative discriminant and is never zero; identity verified coefficientwise. Use r0=−C, flipping coordinate signs for the unit cube coefficients.
* Two pure cubes plus a pure square solve: normalized u=a/2+h,v=a/2−h yield u³+v³=a³/4+3ah². Choose a=±3 so 3a=±9 opposes the pure-square sign, and solve a rational difference of squares. Set E and all leaves zero.
* Reciprocal pair plus an independent pure square solves by fixing u=±1 and completing f(u,v)=uv²+v. Reciprocal pair plus a clean nonreciprocal leaf solves the same way, after activating its target (not in the pair by the distinct-path gate), completing incoming linear contacts in v and the leaf. Reciprocal pair plus two pure cubes solves by u=1,a=−3 in the above cube identity, completing the v square.

If there is a reciprocal pair, it excludes square sinks and nonreciprocal leaves and allows at most one pure cube (three clean vertices). Otherwise there is at most one leaf; in the square case there is at most one square and at most one pure cube, while in the square-free case at most two pure cubes. (Any clean star sink is itself one of these pure vertices.) Thus every remaining genuinely cubic instance has at most b+3<=3δ+3 active variables, including all protected coordinates. This rederives the peer's bound (six at δ=1) with a stronger two-square gate and **no need for four-square compression** in the genuinely cubic case. It returns a PR bounded-height witness on the shortcut branches; fixed-dimensional core decision remains open. Degree ≤2 is handled separately by rational quadratic-form algorithms; not assumed by the cubic direction argument.

## Exact arithmetic control

For integer a3,a2,a1,a0 in [-5,5], replay 4Q=t⁴+4a3 t³+4a2 t²+4a1 t+4a0 using W=2X=t²+q t+r, q=2a3, r=(4a2−q²−4)/2; thus (2Y)²=4t²+L t+K. Use 2Y=2t+m, t=(K−m²)/(4m−L). All 14,641 cases passed; first available probe frequencies 0:14154, 1:468, 2:19. The proof uses all four probes, not extrapolation from this finite test.

```js
let cases=0,probes={};
for(let a3=-5;a3<=5;a3++)for(let a2=-5;a2<=5;a2++)
for(let a1=-5;a1<=5;a1++)for(let a0=-5;a0<=5;a0++){
 let q=2n*BigInt(a3),r=(4n*BigInt(a2)-q*q-4n)/2n,L=4n*BigInt(a1)-2n*q*r,K=4n*BigInt(a0)-r*r;
 let ok=false;
 for(let m=0n;m<4n;m++){
  let U=K-m*m,V=4n*m-L;if(U===0n||V===0n)continue;
  let W=U*U+q*U*V+r*V*V,Y=2n*U*V+m*V*V;
  let RHS=U**4n+4n*BigInt(a3)*U**3n*V+4n*BigInt(a2)*U*U*V*V+4n*BigInt(a1)*U*V**3n+4n*BigInt(a0)*V**4n;
  if(W*W+Y*Y!==RHS)throw Error("bad");
  ok=true;probes[String(m)]=(probes[String(m)]||0)+1;break
 }
 if(!ok)throw Error("not found");cases++;
}
console.log(cases,probes);
```

Independently audited quartic completion, incoming-port guards, secant, cube/square and pair/leaf gates, and count. Exact bound on dimensions is not an effective primitive-recursive decision for all cubic polynomials. Nor is a polynomial-height bound by itself a proof of the specific exponent-Laver +5 cutoff. The remaining six-variable surplus-one core is a meaningful next finite-dimensional target.
