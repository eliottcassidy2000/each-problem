# GLn source audit: rank-one p-curvature, named pole detector and exact density (2027-01-01)

Pinned [Challenge.lean L35551–36150](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L35551-L36150), all 600 lines read, following [L34951–35550](https://github.com/eliottcassidy2000/each-problem/commit/3bc090fe71c944e68047147758687d51bdf5bf34). Sequential cursor L36150; next L36151. This is an independent restricted-case theorem and source reading, **not Lean kernel replay or the general Grothendieck–Katz conjecture**.

* L35551–35607: Hodge–Tate at marked prime, curve criteria, weights, smooth/nodal and finite-orbit alternatives. The one-place criterion explicitly requires Hodge–Tate. Complements and existence of layers are part of a separate proposition.
* L35629–35706: actual field of moduli as fixed intersection, stability/equivariance, EachOnce (including marking, number-field, translation uniqueness, endomorphism and indecomposability clauses), multiplicity-one proposition; geometric base change, added rational cusps and parameter propositions. These are not simple trace identities.
* L35722–35791: exact polynomial higher/ZeroCurvature recurrence; Grothendieck, field, reduction and scalar formulations. The all-sufficiently-large-prime premise is explicit.
* L35814–35891: integrable connection, finitely generated integral model, curvature relative to congruent iterated derivations, bundle connection; zero curvature on nonempty affine open and finite étale trivialization conjecture.
* L35894–35965: tensor/dual/sum constructions, actual group action and Lie action, stabilizer of every named horizontal subspace, generic Galois group and minimal Lie algebra proposition. A scalar trace is not a substitute for these subspace data.
* L35988–36058: ZeroModP in finitely generated integral models; coordinate and function-field connection forms; same higherMatrix recurrence.
* L36080–36150: actual pro-p surface universal property, curve-along identification and inertia-as-inner conditions, geometric-place criterion, surface relator and pro-p completion as closure in product of finite p-power quotients. No global geometric realization or theorem proof inferred.

## 1. Exact local formula, including nonsplit poles

Let f=A/q in Q(x), q nonzero, A,q coprime, and consider y'=fy. Clear denominators and work at any good prime p (preserves degrees and distinct geometric poles, nonzero leading principal coefficients, and integral coefficients). Write, over the algebraic closure of F_p, its partial fraction expansion. The source H_0=1, H_(n+1)=q H_n'−n q' H_n+A H_n gives H_n=q^n (D+f)^n(1), so
    H_p/q^p = f^p + D^(p−1)f
by the Bell partition formula: every term indexed by a partition of p other than the one block and all singletons has coefficient divisible by p. This agrees with Fermat's [commuting connection result](https://github.com/eliottcassidy2000/each-problem/commit/9e3350313678c780c10c5cb6a1935908f203e7e8), but now we retain the *geometric* poles and their Frobenius action, not just rational pole locations.

A nonzero polynomial part of f cannot give zero curvature: its pth power has strictly greater polynomial degree than its (p−1)st derivative (including a nonzero constant). A highest-order pole of order e>1 contributes nonzero pole order ep through f^p, greater than e+p−1 from differentiation. Thus irregular scalar terms rule out vanishing at every good prime, regardless of any cancellations at other poles.

In the remaining case, f is proper with squarefree denominator. For q monic write
    f = Σ_alpha r_alpha/(x−alpha),   r_alpha=A(alpha)/q'(alpha).
Wilson gives
    H_p/q^p = Σ_alpha (r_alpha^p−r_alpha)/(x−alpha)^p.
Distinct geometric poles cannot cancel. Therefore the curvature is zero iff every reduced residue r_alpha lies in F_p; the **poles themselves need not be rational over F_p**. Moreover H_p is a pth power in F_p[x], with unique root U of degree <deg q:
    U = Σ_alpha (r_alpha−r_alpha^(1/p)) q/(x−alpha).
The exact marked detector gcd(q,U) consists precisely of the poles with residue in F_p, since evaluation at alpha selects one term with factor q'(alpha)≠0. This remains meaningful when only some of the poles pass. In particular a named failure is available without factoring the full p-degree polynomial or selecting coordinates in an extension field.

## 2. Density and rational algebraic solution compiler

In characteristic zero let L=Q(r_alpha : q(alpha)=0). This is a finite Galois field because the residue multiset is Galois-stable; it is the splitting field of the squarefree part of Res_x(q(x),q'(x)T−A(x)). The larger pole splitting field is not necessary. Exclude its bad primes, denominators, and finitely many primes at which distinct algebraic residues become equal. For each remaining prime, all reduced residues are in F_p iff the Frobenius fixes every residue (reduction is injective on the finite residue set), equivalently iff the prime splits completely in L. By the classical [Chebotarev density theorem, MIT lecture 25](https://math.mit.edu/classes/18.785/2015fa/LectureNotes25.pdf), the Dirichlet density of zero-curvature primes is exactly 1/[L:Q].

Consequences:
* Zero curvature on a set of prime density greater than 1/2 already forces rational residues (and no irregular term). This is stronger than needing every sufficiently large prime for rank one, not a corresponding claim in higher rank.
* The source's rank-one conclusion over Q follows: for rational residues each rational irreducible denominator factor q_i has a common residue r_i. Set d=lcm denominators(r_i). Then y^d=prod_i q_i^(d r_i) gives a nonzero algebraic solution, whose exact minimal degree over Q(x) is d. Indeed any algebraic solution z of degree m over Q(x) has rational norm N(z) with logarithmic derivative m f, forcing each m r_i integral by orders at q_i. This proves d|m, while the displayed solution has degree at most d. At an ordinary point all formal solutions differ by a constant; the same log-derivative argument and constant scaling work over an extension field of characteristic zero. At a singular expansion point the identity holds in its fraction field or a finite algebraic extension (for nonzero formal solution). Thus there is no unbounded prime search necessary in this rank-one case: properness, squarefreeness and rational roots of the residue resultant are a bounded rational polynomial calculation, and rational residues give the explicit algebraic equation.
* In a direct sum of such scalar connections the common vanishing prime set is, outside finitely many bad primes, the split set of the compositum of their residue fields. Its density is reciprocal of that degree, not generally the product of densities. Example f_d=1/(x²−d) for d=2,3,6. Each has zero-curvature density 1/2, all pairwise densities 1/4, but the triple density is also 1/4 because sqrt6=sqrt2 sqrt3. Replacing 6 with 11 gives independent quadratic squareclasses and density 1/8. This is a literal arithmetic counterpart of the P5 weak-independence distinction, not a new tournament classification. The connection q=x²−d, A=q'/2 instead has residue 1/2 at both poles and density 1 even if the pole field is quadratic. For f=1/(x³−2), r_alpha=alpha/6, so density 1/6 and the marked gcd is gcd(q,x^p−x) at good primes.

## 3. Exact finite replay

29 good primes below 151, every nonempty choice among d=2,3,6,11 in the function Σ 1/(x²−d), plus cubic, rational-residue, double-pole and constant tests: 667 source-recurrence cases, 68,483 exact modular comparisons. All passed. Checks of p-power coefficients, actual marked polynomial gcd, zero status and quadratic relation. No floating-point arithmetic. Reproducible JS below.

```js

let checks=0,primeRows=0,modCases=0;
const primes=Array.from({length:151},(_,i)=>i).filter(p=>p>=2&&Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).every(d=>p%d));
for(const p of primes){if([2,3,5,7,11,13].includes(p))continue;
 const m=x=>((x%p)+p)%p, tr=a=>{a=a.map(m);while(a.length&&a.at(-1)===0)a.pop();return a},add=(a,b)=>tr(Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]??0)+(b[i]??0))),sc=(a,k)=>tr(a.map(x=>x*k)),mul=(a,b)=>{if(!a.length||!b.length)return [];let c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=m(c[i+j]+a[i]*b[j]);return tr(c)},der=a=>tr(a.slice(1).map((v,i)=>v*(i+1))),inv=a=>{for(let i=1;i<p;i++)if(m(a*i)===1)return i;throw Error("zero")},rem=(a,b)=>{a=tr(a.slice());while(a.length>=b.length){let k=m(a.at(-1)*inv(b.at(-1))),s=a.length-b.length;for(let j=0;j<b.length;j++)a[s+j]=m(a[s+j]-k*b[j]);a=tr(a)}return a},gcd=(a,b)=>{while(b.length){let r=rem(a,b);a=b;b=r}return a.length?sc(a,inv(a.at(-1))):[]},eq=(a,b)=>JSON.stringify(tr(a))===JSON.stringify(tr(b)),prod=xs=>xs.reduce(mul,[1]),curv=(q,A)=>{let h=[1];for(let n=0;n<p;n++)h=add(add(mul(q,der(h)),sc(mul(der(q),h),-n)),mul(h,A));return h};
 const factors=[2,3,6,11].map(d=>tr([-d,0,1])),split=d=>Array.from({length:p},(_,i)=>i).some(i=>m(i*i-d)===0);
 let bits=[2,3,6,11].map(split);if(bits[2]!== (bits[0]===bits[1]))throw Error("quadratic relation");checks++;
 for(let mask=1;mask<16;mask++){let fs=factors.filter((_,i)=>mask>>i&1),ds=[2,3,6,11].filter((_,i)=>mask>>i&1),q=prod(fs),A=fs.reduce((s,_,i)=>add(s,prod(fs.filter((_,j)=>j!==i))),[]),h=curv(q,A);
  for(let j=0;j<h.length;j++)if(j%p){if(h[j])throw Error("p-power");checks++}
  let root=tr(h.filter((_,i)=>i%p===0)),expected=prod(fs.filter((_,i)=>split(ds[i])));
  if(!eq(gcd(q,root),expected))throw Error("mark");checks++;if((h.length===0)!==ds.every(split))throw Error("zero");checks++;modCases++;
 }
 let q=tr([-2,0,0,1]),h=curv(q,[1]),root=tr(h.filter((_,i)=>i%p===0)),xp=Array(p+1).fill(0);xp[p]=1;xp[1]=p-1; if(!eq(gcd(q,root),gcd(q,xp)))throw Error("cubic marks");checks++;modCases++;
 for(let d of [2,3,11]){let q=tr([-d,0,1]);let h=curv(q,sc(der(q),inv(2)));if(h.length)throw Error("rational residue");checks++;modCases++;
 if(!curv(mul(q,q),[1]).length)throw Error("double pole");checks++;modCases++;}
 if(!curv([1],[1]).length)throw Error("constant");checks++;modCases++; primeRows++;
}
return {primeRows,modCases,checks}

```

## 4. Three prior archive lenses

* [Sharp rank-dependent universal Frobenius spectrum read](https://github.com/eliottcassidy2000/math/commit/7bcca1ce0c258df922601012f382a291e4a96545): asks what a reduction family actually recovers; here the residue splitting field, not the entire pole field.
* [Prescribed finite Frobenius-chart residue degree](https://github.com/eliottcassidy2000/math/commit/e0ba4db0b795d31645ee4c07643c45811913efb4): the curvature gcd is the local marked chart, separating which geometric residues fix from whether the full system fixes.
* [Quadratic-reciprocity strengthening of Fermat premium](https://github.com/eliottcassidy2000/math/commit/9026746cb68b28c8ffe2e135f55daa10f0abc29e): squareclass relations make the exact triple splitting density tie two-prime information, while independent 2,3,11 have a genuine three-axis register.

Next question: extend this from scalar direct sums to commuting matrices with nonsplit residue eigenvalues; then distinguish the actual simultaneous eigenspace/Jordan obstruction from the residue field splitting density. A noncommuting connection is outside the Bell argument; generic Galois-group recovery is not established.
