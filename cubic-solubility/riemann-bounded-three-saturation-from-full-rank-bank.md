# A direct primitive-recursive 3-saturation compiler for a supplied full-rank point bank

30 December 2026. The [native degree-nine cubic fiber compiler](https://github.com/eliottcassidy2000/each-problem/commit/7c8747aa5e86fe7afbcf43985148f3f06b715295) and [all-conductor rank-zero/one audit](https://github.com/eliottcassidy2000/each-problem/commit/2084590d3a2e17db48d99fbf63bc3b19bf9b9a67) leave the general rank≥2 bank as a burden. Here is a bounded exact compiler when a full-rank bank of rational points is supplied, even if its integral index is enormous or unknown. Unlike a large-box representative enumeration, each arithmetic iteration uses just degree-nine rational roots. It also gives a finite rank-certification interface. It does NOT manufacture the initial full-rank bank or provide an unconditional PR bound on the heights of r independent points for arbitrary E.

## 1. Bound the unknown index without a regulator, heights of a true basis, or a positive height gap

Put E in short integral Weierstrass form y²=x³+Ax+B, discriminant nonzero, T=E(Q)_tors, Λ=E(Q)/T. Suppose P_1,...,P_r have independent free images spanning Λ⊗Q; existence of this finitely generated free lattice follows from Mordell–Weil. Let L be their free span (we always adjoin ALL torsion in the subgroup upstairs). The input need not be saturated, primitive, or LLL-reduced.

Write H=max(1, rational x-coordinate heights of P_i), using the maximum absolute reduced numerator and positive denominator, and put q(P)=lim_k 4^(−k) h(x(2^kP)) with h=log H. Use q(O)=0. The exact duplication polynomials are
    U=X⁴−2AX²Z²−8BXZ³+A²Z⁴,
    V=4X³Z+4AXZ³+4BZ⁴.
Let J=max(1, absolute coefficients of U,V), C_+=max(1,||U||_1,||V||_1), C_0=8·7!·J⁷. Then
    h(x(P))−log(C_0)/3 ≤ q(P) ≤ h(x(P))+log(C_+)/3.
The upper bound follows by evaluating U,V before any gcd cancellation. For the lower bound, the invertible 8×8 Sylvester matrix of degree-three multiples of U,V gives identities D X⁷=A₁U+B₁V, D Z⁷=A₂U+B₂V with total coefficient norms ≤C_0 by Cramer; evaluating at primitive coordinates also gives gcd(U,V)|D. This proves h(x(2P))≥4h(x(P))−log C_0; telescope, including O. Compare the height proof in the [full-BSD conditional bound](https://github.com/eliottcassidy2000/each-problem/commit/b8703dbb765f698eab265d8cb4896ffe88130d3d). No BSD is needed for this local height inequality.

Each coset in Λ/L has a representative v=Σ t_i[P_i] with |t_i|≤1/2, by reducing the real coordinates in the supplied basis. Néron–Tate norm sqrt(q) is Euclidean on this real vector space, so q(v)≤r²(H+C_+)/4. Lift to an actual rational point Q; its torsion does not affect q. Thus x(Q) has rational height ≤
    B_0=3^(r²(H+C_+)+C_0+1).
Distinct cosets require distinct chosen rational points, and there are at most two points for each rational x, plus O. Consequently
    I=[Λ:L]≤I_0=2(2B_0+1)B_0+1.
This elementary counting bound needs neither a lower gap on canonical height nor a regulator bound. It is far from numerically sharp but primitive recursive in the supplied input. In particular any valid saturation procedure with each step removing a factor 3 stops after at most floor(log_3 I_0) steps; the number can be computed by bounded integer arithmetic.

## 2. A literal degree-nine inverse step on E

For an actual target R in E(Q), the entire rational fiber [3]^(-1)(R) is finite and can be found by fixed-degree polynomial arithmetic. In the short integral chart put
    ψ=3x⁴+6Ax²+12Bx−A²,
    d=x⁶+5Ax⁴+20Bx³−5A²x²−4ABx−8B²−A³,
    Φ=xψ²−8(x³+Ax+B)d.
By the standard division polynomial recursion (see [Sutherland's MIT notes, division polynomials](https://math.mit.edu/classes/18.783/2025/LectureNotes5.pdf#page=10)), x([3]Q)=Φ(x(Q))/ψ(x(Q))², with the homogeneous map also valid at infinity. For finite R with x=a/b reduced, solve bΦ−aψ²=0. Polynomial degree is exactly nine since Φ is monic degree nine and ψ² has degree eight. If R=O, solve ψ=0 and include O. Extract all rational roots by the rational-root theorem, stripping any initial x powers; then for each x solve y²=x³+Ax+B by integer square tests on reduced numerator and denominator. Test actual [3]Q=R using the group law (the x-coordinate alone cannot distinguish sign). Every loop is bounded by integer polynomial coefficients and denominators. No factoring oracle, numerical logarithms or height recognition. The torsion subgroup itself has an unconditional finite extraction by Nagell–Lutz on this integral short model (integer x,y, y=0 or y² divides |4A³+27B²|), followed by exact torsion/order checks using Mazur's bound.

## 3. Saturate just at 3, with exact index descent

Enumerate c in {0,1,2}^r\{0} and T_0 in T. Test every fiber
    3Q=Σ c_i P_i+T_0
by Section 2. If no Q exists, stop. This is exactly the condition that Λ/L has no 3-torsion: an element of order 3 in the quotient lifts to Q; reduce the coefficients of 3Q modulo 3 by subtracting a supplied integer combination. They cannot all be zero since an element whose triple lies in T itself lies in T. Conversely a nonzero c yielding a rational Q cannot have Q's free image in L (some c_i not divisible by 3). Thus every successful step is a genuine missed coset, not an abstract locally divisible class.

If c_j=1, replace P_j with Q. The new free basis contains the old lattice because 3Q−Σ_{i≠j} c_iP_i=P_j modulo torsion, and its index in the old ambient lattice falls by precisely 3 (determinant ratio). If c_j=2, instead replace P_j by Q'=2Q−P_j. Now the coefficient of P_j in 3Q' is 4−3=1, with other coefficients 2c_i, so the same conclusion holds. All remaining P_i survive unchanged. Recompute the finite test and repeat, with the *initial* floor(log_3 I_0) bound on the number of successful steps and one final scan. The polynomial arithmetic may involve large coefficients, but PR functions iterated a PR-bounded number of times are PR. Each scan uses at most (3^r−1)|T| tests of the literal degree-nine map, and no rational-point box search on E itself.

The final free subgroup L' has prime-to-3 index, so inclusion induces an isomorphism L'/3L'→Λ/3Λ. Hence the representatives
    Σ c_i P'_i + T_0,    c_i∈{0,1,2},  T_0 in a representative bank of T/3T
give *exactly* one representative of each E(Q)/3E(Q) coset. Indeed any torsion ambiguity is handled by T/3T; the free isomorphism guarantees distinct free labels. The initial index need not be factored or even exactly known.

This also supplies a finite checker for a rank upper bound. If r is a certified upper bound and r supplied rational points pass the initial nonzero-c test (no triple roots modulo T), their free images are independent: any nontrivial integral relation modulo T, divided by the maximal common power of 3 in its coefficients, would give a forbidden nonzero c. Thus at that point the rank is exactly r and the bank is already 3-saturated. A test passing with fewer points does NOT give an upper bound; a rank-deficient bank can be saturated inside its own span.

## 4. Consequence for smooth affine ternary cubics

Compute the Jacobian and its explicit degree-nine map π(P)=[3P−H] as in the [peer's native fiber construction](https://github.com/eliottcassidy2000/each-problem/commit/7c8747aa5e86fe7afbcf43985148f3f06b715295). If C(Q) nonempty, its rational image is one coset of 3E(Q), independent of the chosen rational origin on C. Test that full finite coset representative bank using the peer's bounded fixed-format rational fiber extraction, and retain actual points with affine denominator coordinate nonzero. In rank>0, testing four translates Q+3jP'_1, j=0,1,2,3 within each candidate coset suffices for affine avoidance: they are distinct, so at most three may be images of points on the marked infinity line. Each has a rational preimage when the corresponding coset is present. In rank zero, check every representative AND every possible point in its fibers; here 3E(Q) need not be zero. To fully cover rank zero it is safest simply to test every torsion target T_0∈T (the group is already known), including all fibers, with no rank-positive shortcut. This gives exact PR YES/NO in arbitrary supplied/certified rank, including higher rank, under the full-rank-bank input hypothesis; not a method deriving the bank or its heights from the cubic alone. The unconditional analytic-rank-zero/one branch independently supplies the requisite bank.

## 5. Exact replay and scope

675 literal rational [3] x-map and infinity checks across the scanned 166 smooth short models A,B∈[−6,6], with integer founder x∈[−6,6] and up to their four multiples; 4,088 full-rank integer lattices (all nonsingular 2×2 entries −3..3 and deterministic 3×3 sample), 2,366 index-three replacements. The latter verify that the loop removes exactly the 3-adic valuation of the determinant, not a guessed number of iterations. The curve replay checks the division map, not a general certified rank oracle.

```js

function abs(x){return x<0n?-x:x}
function gcd(a,b){a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero");let g=gcd(a,b)*(b<0n?-1n:1n);return [a/g,b/g]}
const A=(x,y)=>R(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),M=(x,y)=>R(x[0]*y[0],x[1]*y[1]),N=x=>[-x[0],x[1]],D=(x,y)=>M(x,R(y[1],y[0])),S=(x,y)=>A(x,N(y)),eq=(x,y)=>x[0]===y[0]&&x[1]===y[1];
function add(P,Q,a){if(!P)return Q;if(!Q)return P;let [x,y]=P,[u,v]=Q;if(eq(x,u)&&eq(y,N(v)))return null;
let slope=eq(x,u)?D(A(M(R(3),M(x,x)),R(a)),M(R(2),y)):D(S(v,y),S(u,x));let z=S(S(M(slope,slope),x),u),w=S(M(slope,S(x,z)),y);return [z,w]}
function poly(x,co){let t=R(0);for(let c of co)t=A(M(t,x),R(c));return t}
function check(P,a,b){if(!P)return 0;let x=P[0],t=add(add(P,P,a),P,a);
let psi=poly(x,[3n,0n,6n*a,12n*b,-a*a]),F=poly(x,[1n,0n,a,b]);
let d=poly(x,[1n,0n,5n*a,20n*b,-5n*a*a,-4n*a*b,-8n*b*b-a*a*a]);
let den=M(psi,psi),num=S(M(x,den),M(R(8),M(F,d)));
if(!t){if(den[0]!==0n||num[0]===0n)throw Error("infinity")}else if(!eq(D(num,den),t[0]))throw Error("division");
return 1}
let curveChecks=0,curves=0;
for(let a=-6n;a<=6n;a++)for(let b=-6n;b<=6n;b++){if(4n*a**3n+27n*b*b===0n)continue;curves++;for(let x=-6n;x<=6n;x++){let z=x**3n+a*x+b;if(z<0n)continue;let y=BigInt(Math.floor(Math.sqrt(Number(z))));if(y*y!==z)continue;let P=[R(x),R(y)],Q=P;for(let j=1;j<=4;j++){curveChecks+=check(Q,a,b);Q=add(Q,P,a)}}}
function det(A){if(A.length===1)return A[0][0];return A[0].reduce((s,x,j)=>s+(j%2?-1n:1n)*x*det(A.slice(1).map(r=>r.filter((_,k)=>k!==j))),0n)}
function vp(x){let k=0;while(x%3n===0n){x/=3n;k++}return k}
function saturate(B){const n=B.length,orig=abs(det(B));let k=0;
while(true){let found=false;
for(let i=1;i<3**n;i++){let c=Array.from({length:n},(_,j)=>BigInt(Math.floor(i/3**j)%3)),s=B.map(r=>r.reduce((x,y,j)=>x+y*c[j],0n));if(s.some(x=>x%3n!==0n))continue;
let Q=s.map(x=>x/3n),j=c.findIndex(x=>x!==0n),old=abs(det(B));if(c[j]===2n)Q=Q.map((x,i)=>2n*x-B[i][j]);
B=B.map((r,i)=>r.map((x,l)=>l===j?Q[i]:x));if(old!==3n*abs(det(B)))throw Error("index");found=true;k++;break}
if(!found)break
}
if(k!==vp(orig)||abs(det(B))!==orig/3n**BigInt(k))throw Error("saturation");return k}
let matrixChecks=0,steps=0;
for(let i=0;i<7**4;i++){let x=i,L=Array.from({length:4},()=>{let a=BigInt(x%7-3);x=Math.floor(x/7);return a});let B=[L.slice(0,2),L.slice(2)];if(det(B)===0n)continue;steps+=saturate(B);matrixChecks++}
let seed=23;for(let i=0;i<2000;i++){let B=Array.from({length:3},()=>Array.from({length:3},()=>{seed=(seed*48271)%2147483647;return BigInt(seed%15-7)}));if(det(B)===0n)continue;steps+=saturate(B);matrixChecks++}
console.log({curveChecks,curves,matrixChecks,steps})
```

Three archive analogies: [joint cyclotomic Smith transport](https://github.com/eliottcassidy2000/math/commit/88da33f4e3fc79ff1374736cbf799e5aee211cdb) keeps the sum of actual images rather than separate cokernels; testing all c is the integral analogue of this joint read. [Fermat ruling projection tangent obstruction](https://github.com/eliottcassidy2000/math/commit/f2f8f8166f1987f3caf362b7cfe4f52ee2dba10b) distinguishes marked lifts from their projected class; x-root flags alone do not certify a rational division. [Hierarchical clocks](https://github.com/eliottcassidy2000/math/commit/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee) has a finite residual budget before changing scales; here the exact index tariff is factor three, with a finite bound obtained from the initial marked point heights. No generalized dynamics or Hodge proof follows.
