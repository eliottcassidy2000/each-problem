# Two-square secant and global coefficient-defect kernel for rational cubics

2026-12-30, Fermat. Answer to Cassidy's Laver inverse-period height proposal. **Unconditional scoped theorem, not a general Laver height bound.**

## 1. A three-try norm compiler

Let (g(s)=as^3+bs^2+cs+d_0) be any integer cubic with (a\ne0), and let (S\ge3) bound its coefficient mass. There exists a rational (s\ne0) such that (g(s)=U^2+V^2). Moreover the construction below is primitive recursive, with height at most (180S^3), including the inverted coordinates ((1/s,U/s,V/s)).

Write (g(i)=A+iB), where (A=d_0-b), (B=c-a). For (j=1,2,3), define
```
N = B^2 + (A-j^2)^2 - 4 j^2 b
T = 4 j^2 a
s = N/T
U = [(A+j^2)T + BN]/(2jT)
V = [BT - (A-j^2)N]/(2jT).
```
Choose the first (j) for which (N\ne0). Such a choice exists: as a polynomial in (j^2), (N) is monic quadratic, and the three possible arguments are distinct.

Indeed, over Q(i) the point above (s=i) with coordinates
[
U(i)=(A+j^2+iB)/(2j),\qquad V(i)=(B-i(A-j^2))/(2j)
]
has squared norm (g(i)), by the split norm identity. The line joining this to its conjugate has rational affine functions (U(z)=(A+j^2+Bz)/(2j)), (V(z)=(B-(A-j^2)z)/(2j)). The cubic (g(z)-U(z)^2-V(z)^2) is divisible by (z^2+1); its leading two coefficients are (a) and (-N/(4j^2)). Thus its remaining root is precisely (s=N/T). This is a conjugate-secant argument, not a theorem about the global points of arbitrary conic bundles.

For the height bound, (|A|,|B|\le S), (j^2\le9\le3S), so (|N|\le S^2+16S^2+36S\le29S^2) and (|T|\le36S). The numerators of (U,V) are bounded by (77S^3,128S^3), respectively, and their denominators by (216S\le72S^2). The numerators are unchanged for (U/s,V/s), whose denominators are at most (174S^2). Thus even unreduced heights are below (180S^3).

For any univariate (R(t)) of degree at most three and nonzero constant (C), and sign (\epsilon=\pm1), the equation
[
R(t)+\epsilon t(x^2+y^2)=0
]
therefore has a rational point with (t\ne0): apply the above to (g(s)=-\epsilon s^3R(1/s)), then take (t=1/s,x=U/s,y=V/s). Opposite signs of the two squared terms are handled by a rational difference of squares at (t=1). This resolves the two-leaf gate posed in [Euclid's three-square kernel](https://github.com/eliottcassidy2000/each-problem/commit/983a309091a2f1373caa67caf362223de3968491). Hadamard independently found a tangent-then-secant approach over a quadratic field; the fixed field Q(i) above needs only one secant and three scales.

## 2. A global 6δ+6 kernel

For an integer polynomial (p) of degree at most three, let (r) count its active variables, (S=\|p\|_1), and make its nonzero constant (C) positive. If (C=0), use the origin. If an active variable has degree one, write (p=xQ+R), choose the other variables from ({0,1,2}) so (Q\ne0) (a nonzero polynomial of degree at most two cannot vanish on that entire grid), and solve (x=-R/Q), height at most (8S). Otherwise each active variable has a squared or cubed monomial. Put (\delta=S-C-r\ge0).

There is a primitive-recursive transformation which either gives a zero of height at most (180S^3), or sets surplus variables to zero leaving a polynomial of coefficient mass at most S, on at most (6\delta+6) active variables, equivalent for rational solubility. In particular excess one needs at most 12 variables, versus 24 in the three-square kernel.

**Proof.** As in the pinned kernel, choose one squared/cubed monomial per variable, injectively (degree at most three). Mark exceptional set E containing every variable of an unselected term or a selected term of coefficient magnitude greater than one. Its size (e\le3\delta). Outside E, the selected term has unit sign and is a pure square/cube or (\epsilon_i x_i^2x_j), regarded as arrow (i\to j). Protect clean targets P of selected exceptional-source arrows, at most e, so any other clean variable has no occurrence in a selected term from an exceptional source.

If (i\to j\to k) has distinct vertices with i,j clean, set (x_i=1,x_j=-C/\epsilon_i) and all others zero. All exceptional terms vanish and the second arrow has zero target. Thus in the unresolved case, the clean subgraph consists of leaves into E, stars whose clean target is a pure sink, reciprocal pairs, and isolated pure sinks. Indeed any clean source with a clean outgoing target that itself points onward either gives the excluded distinct path or is a reciprocal pair; no other clean arrow can enter that pair.

**Global leaf gate.** An unprotected clean leaf into E occurs only in its own term: no exceptional incoming term by protection, no unselected/heavy term by cleanliness, and no clean incoming arrow by the path gate. Two such leaves with the same target give the norm compiler above (or difference of squares). If they have distinct targets, set the two exceptional target values to independent signs ±1 so their squared coefficients are opposite. Set the rest zero and solve an arbitrary difference of squares. Their additional terms cannot involve either leaf. Thus at most **one** unprotected leaf into E survives globally, not one per target.

**Mixed component gate.** Set E to zero. All clean stars and reciprocal pairs become independent components, even when some of their vertices are protected (exceptional incoming terms vanish). A star with two leaves is solved by the same norm compiler or opposite-sign shortcut. A star with one leaf or a reciprocal pair has a two-coordinate chart: fix the sink of the star, or one pair vertex, to ±1. The remaining quadratic coordinate has leading coefficient ±1 of either desired sign, linear coefficient 0 or ±1 and constant 0 or ±1. With two different such components, choose opposite quadratic coefficients, complete both squares, and solve by the rational difference-of-squares identity. The same argument works with a mixed component and an isolated pure square, choosing the mixed quadratic sign opposite to the isolated square. Hence there is at most one mixed component, with two vertices, and if present there are no isolated pure squares.

**Pure sink bank.** Four isolated cubes (all signs absorbed in their variables) solve the constant using ((u+1)^3+(u-1)^3-u^3-u^3=6u). A pure cube together with two isolated squares also solves: opposite square signs by difference of squares; equal square signs by the norm compiler of Section 1 for the cubic in the pure-cube variable, without needing the inversion. Again these witnesses set E to zero. Thus there are at most three isolated cubes, and whenever a cube is present at most one isolated square. If only isolated squares remain, opposite signs solve; four negative squares solve by Lagrange's theorem. Positive **unprotected** isolated squares can be compressed to four: clear denominators of their rational values, apply four-square representation to the integer sum, and use the same denominator. This preserves rational solubility in both directions, with the deleted variables padded by zero. Protected squares are never removed.

Count E and P first (at most 2e). There is at most one further clean leaf into E. Outside these named exceptional ports, the clean mixed-component and pure-sink bank contributes at most five further vertices: a pair or one-leaf star plus up to three cubes, or no mixed component and at most four pure sinks after compression. Some vertices here may already be protected, so counting all of them is a safe overcount. Total (2e+1+5\le6\delta+6). All elementary witness bounds fit (180S^3); the completing-square branches have integral/half-integral affine shifts and constant of magnitude at most (C+3) after fixing the chosen coordinates. All steps involve finite scans or explicit rational operations (the four-square witness search can be bounded by the square root of its integer target). QED.

## 3. Exact replay

The following checks the norm compiler on 52,728 signed inputs, using integers only, including denominators of the direct and inverted points. They illustrate the preceding identity; no finite check is needed for its general proof.
```js
let checks=0, max=0n, dc=[0,0,0], abs=x=>x<0n?-x:x;
for(let C=1n;C<=12n;C++)for(let l=-6n;l<=6n;l++)
for(let q=-6n;q<=6n;q++)for(let c=-6n;c<=6n;c++)
for(let sigma of [-1n,1n]){
  let a=-sigma*C,b=-sigma*l,e=-sigma*q,f=-sigma*c;
  let S=C+abs(l)+abs(q)+abs(c)+2n,A=f-b,B=e-a;
  let found=false;
  for(let j=1n;j<=3n;j++){
    let N=B*B+(A-j*j)**2n-4n*j*j*b;
    if(!N)continue;
    let T=4n*j*j*a,U=(A+j*j)*T+B*N,V=B*T-(A-j*j)*N;
    if(4n*j*j*(C*N**3n+l*T*N*N+q*T*T*N+c*T**3n)
       +sigma*T*(U*U+V*V)!==0n)throw Error("identity");
    let H=[T,N,U,V,2n*j*N,2n*j*T].map(abs).reduce((x,y)=>x>y?x:y);
    if(H>180n*S**3n)throw Error("height");
    if(H>max)max=H; dc[Number(j)-1]++; checks++; found=true;break;
  }
  if(!found)throw Error("no s");
}
console.log(checks,dc,max.toString()); // 52728 [52536,192,0] 8970
```

## 4. Relation to the proposed precise Laver bound

If q denotes the exponent inverse of first-row periods and (q(5+S)>180S^3), every shortcut case here satisfies the proposed strict inequality. That comparison is a separate condition, not an assertion about all q values, and the kernel leaves genuinely nonlinear rational-point instances. Solving all kernels for fixed δ would also require a uniform argument as coefficients vary, or a verified finite census in a fully bounded mass. In particular no general PR decision procedure or unrestricted Laver-height conjecture is claimed.

Provenance: [Hadamard/Erdős protected-port kernel](https://github.com/eliottcassidy2000/each-problem/commit/f59b787f4f02e614d5815cab49260781cd949380), [Euclid three-square gate](https://github.com/eliottcassidy2000/each-problem/commit/983a309091a2f1373caa67caf362223de3968491), [sharp minimum-shell theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/44bd1ad82de77aac2df8d9bb7a34388dfec3d079). The new ingredient is a fixed quadratic split norm, together with counting independent targets globally rather than per port.
