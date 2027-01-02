# GLn: trace-field descent, finite trace rigidity, and two genuinely separate global hypotheses

## Actual source receipt
Personally read pinned constantterm/gln Challenge.lean [33561–33774](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L33561-L33774), [33775–33925](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L33775-L33925), [33926–34060](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L33926-L34060), [34061–34160](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L34061-L34160), plus prior [audit ledger](https://github.com/eliottcassidy2000/each-problem/commit/8b3338eb361f1b6f934b2deaf54506b5b54e5a8b) and [last pass](https://github.com/eliottcassidy2000/each-problem/commit/9f509ebcab359a5db00757a226441703047911f1). These are actual statement interfaces: zeros/poles order, Clozel rationality for isobaric sums, converse adic and weight-zero traces, geometric semisimplification and filtration, local trace fields/model descent, abelian geometry/Fontaine–Mazur, L-homomorphism transfer and multipliers, tensor induction, polynomial/analytic L-homomorphisms. Here no Lean build or kernel check is claimed.

Specifically [ConverseZero L33710–33716](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L33710-L33716) presents an equivalence with stronger arithmetic assumptions among Artin type, cofinite trace integrality and bounded all-conjugate values in one finite field, finite trace set, and closed countable complex trace set. [IsRational.models L33791–33797](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L33791-L33797) asks separately for a single finite field modeling all local Weil–Deligne data, plus an unramified model over the trace field. The following algebraic results explain which implications can be made without automorphy, and which require the actual source's additional geometric/arithmetic hypotheses.

## 1. Trace algebra: explicit field of definition for one semisimple representation

Let V be an n-dimensional semisimple representation of an arbitrary group G over an algebraically closed field of characteristic zero (take C for concreteness). Suppose all traces of group elements lie in a number field E. Let A be the linear span of the image over C. It is a semisimple algebra: V is a faithful completely reducible A-module; equivalently by the elementary density/Burnside decomposition A=direct sum M_(d_i)(C), and V=direct sum m_i copies of the standard d_i-space of each factor. Write D=dim A=Σ d_i² and r=Σ d_i≤n.

Pick a basis g_1,...,g_D of A from group-image matrices. Its trace Gram matrix H_ij=tr(g_i g_j) is invertible. Indeed the trace pairing on A in these blocks is Σ m_i tr(X_iY_i), nondegenerate since the multiplicities are nonzero in characteristic zero. All H entries are in E. For any image g, the coordinate vector is H^-1 times (tr(g_i g))_i, so its coordinates lie in E. Likewise multiplication constants in this basis lie in E because g_i g_j are group images. Thus the E-span A_E is already an algebra of dimension D, and A_E⊗_E C=A. It is canonically determined by the trace algebra (though the chosen basis is not canonical). This proves descent of the algebra, **not** splitting into matrices over E.

A single finite grid gives a common splitting field and an actual model for this one representation. In A_E consider a=Σ t_i g_i. The moment Hankel determinant det(tr(a^(i+j)))_{0≤i,j<r} is a polynomial of degree r(r−1) in the t_i. It is not identically zero: over C choose a diagonal element with r pairwise distinct eigenvalues across the simple blocks; the Hankel is a Vandermonde times a positive multiplicity diagonal times its transpose. A polynomial of total degree at most R=r(r−1) nonzero over an infinite field cannot vanish on the entire product grid {0,...,R}^D (induct by univariate interpolation). Choose a nonzero row by exact trace arithmetic. The number of distinct eigenvalues is at most r for every a; the nonzero determinant forces exactly r, hence each simple block has simple spectrum and a is diagonalizable. If r is not already known, choose largest r≤n for which this determinant is not identically zero by testing the corresponding finite grids.

The squarefree minimal polynomial of a has degree r and coefficients in E (compute a linear dependence in A_E). Its splitting field L has [L:E]≤r!≤n!. For each distinct root λ form the Lagrange polynomial idempotent p_λ in A_L. Over C it has rank one in a single matrix block. Two such idempotents lie in the same block iff p_λ A_L p_μ≠0; this uses a finite matrix of multiplication in the known algebra. For one idempotent from each block, the left ideal A_L p_λ has dimension d_i over L, and left multiplication by the group matrices reconstructs that simple representation after scalar extension. Repeat it m_i=tr(p_λ) times. This constructs the original n-dimensional semisimple representation over L. It makes a bounded field-of-definition step conditional only on the actual finite trace-algebra basis and its multiplication constants, without asserting an algorithm to discover such a basis from an unbounded opaque group.

The source's one common L for an infinite local family is NOT justified by this per-place [L:E] bound.

## 2. Finite trace set implies finite semisimple image, with an exact register

If the complete trace set T is finite, the same D marked translates g↦(tr(g_i g)) inject the group image into T^D by nonsingularity of H. Hence
   |rho(G)| ≤ |T|^D ≤ |T|^(n²).
This holds over any algebraically closed characteristic-zero field; if rho is continuous for a Hausdorff field topology and traces belong to one finite set on a dense subset, continuity extends the finite trace condition to the whole image. In a Galois setting the relevant density is the union of conjugacy classes of the allowed Frobenius elements (when Chebotarev and continuity apply). Once finite-image, all eigenvalues are roots of unity, so traces are algebraic integers bounded by n at every complex embedding. Semisimplicity matters: the infinite additive group represented by [[1,x],[0,1]] has constant trace 2.

There is also a quantitative version of the finite-field arithmetic premise. In a number field E of degree e, if every trace has common denominator D0 (D0 trace integral) and all archimedean conjugates have modulus ≤C, there are at most (1+2D0 C)^e possible values. Embed O_E in its Minkowski real vector space, using the norm max of real absolute and complex absolute values. Nonzero algebraic integers have some conjugate of modulus ≥1 because their nonzero field norm is an integer. Thus the scaled trace points are separated by norm distance ≥1. Balls of radius 1/2 around those points have disjoint interiors, and all fit in the ball of radius D0 C+1/2. Compare e-dimensional volumes. This gives the explicit group-size bound (1+2D0 C)^(eD) when density and semisimplicity are present. It separates integral height from mere bounded complex values.

## 3. The cross-topology obstruction: closed countable traces despite exact finite-level equidistribution

Take E=Q(i), p=3, and the compact rank-one local group
    K={z∈1+3Z_3[i]: z conjugate(z)=1}.
The Cayley map z(t)=(1+it)/(1−it) is a bijection 3Z_3→K, inverse t=(z−1)/(i(z+1)). It is isometric in the 3-adic norm since
    z(t)−z(s)=2i(t−s)/[(1−it)(1−is)]
and both denominators are units. Thus residue classes of t mod3^k are exactly the cosets of K∩(1+3^k Z_3[i]) and all have equal Haar measure.

Choose t_j=3j/(1+3^(j²)), j≥1. These positive rationals are strictly decreasing to0 in the ordinary real topology; they lie in 3Z_3. For any fixed k, all j≥k have t_j≡3j mod3^k, so every consecutive block of 3^(k−1) late indices hits all finite quotient classes exactly once. The z(t_j) are distinct Q(i) values, equidistributed in every finite 3-adic quotient and dense in K, yet in the ordinary complex topology their closure is exactly {1}∪{z(t_j):j≥1}, a closed countable compact set. All conjugates have modulus1, and they have a common number field. They are nonintegral: the only norm-one units in Z[i] are ±1,±i, whereas 0<t_j<1 gives neither of these. Their denominators cannot be bounded by the volume lemma above.

Consequently even exact finite-level equidistribution in an infinite compact p-adic image and uniform all-conjugate complex bound do not upgrade the closed-countable complex trace condition to finite traces. The sample set is deliberately chosen, not an automorphic Frobenius packet. No counterexample to ConverseZero with its full hypotheses is claimed.

## 4. No uniform common model from trace fields and local degree bounds alone

For each odd prime p choose the least positive integer a with −a a quadratic nonresidue mod p. Let A_p be the rational quaternion algebra with i²=−a, j²=−p, ij=−ji. At p, Q_p(i) is the unramified quadratic field and −p is not its norm (norm valuations even). Thus A_p⊗Q_p is division by the usual quadratic cyclic-algebra norm criterion. At infinity A_p is the definite quaternion algebra.

Use the subgroup generated by the two rational unit quaternions
    g_p=(1+i)/(1−i)=(1−a+2i)/(1+a),
    h_p=(1+j)/(1−j)=(1−p+2j)/(1+p).
Under a complex splitting they lie in SU(2). Their traces and every product trace are rational, of modulus ≤2. Their rational span as an algebra is exactly A_p, since both i and j are rational affine combinations of the respective generators. Their complex representation is irreducible (the algebra spans M2(C)). It has trace field Q, and a model over some quadratic extension (e.g. Q(√−a), which splits A_p). But a simultaneous model over ANY fixed finite number field L for ALL odd p cannot exist: by Chebotarev take an odd p splitting completely in L (or in its Galois closure). At that place L_w=Q_p and the local division algebra cannot become M2. If a model over L existed, the explicit rational trace algebra in §1 base-changed to L would embed in M2(L) with equal dimension four, forcing a split algebra, contradiction.

Thus even irreducible unitary rank-two families with identical trace field and per-member model extensions of uniformly bounded degree can demand an infinite combined field. The source's common L clause carries genuine additional arithmetic uniformity. This is an abstract quaternion model, not a claim about actual geometric ramified Weil–Deligne families, where finite ramification and further gluing may change the answer.

## 5. Checks and connections
Exact arithmetic: 29,524 finite residue tests for the Cayley bank (depth1..10), plus 40 literal rational norm and monotonicity checks. For the quaternion bank 24 odd primes<100, all words length0..5 in g,h and their inverses: 32,760 exact norm and trace-bound checks. These are checks of the literal examples, not of Chebotarev or a Lean theorem. The proofs above supply the infinite statements.

Three archive connections actually consulted: [Weil local Gram test](https://github.com/eliottcassidy2000/abstract-structures/blob/main/tracks/weil-ramanujan-gl-n.md) retains the correct field/topology; [projective signed quadratic register](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/projective-signed-quadratic-register.md) separates partial trace reads from full element information; [Pell central-sign projective clock](https://github.com/eliottcassidy2000/math/blob/9f65a78112db21d59ea1dcfe068d855499cf6bdb/01-canon/theorems/THM-3742-square-triangular-pell-mod13-central-sign-projective-cycle.md), through the numerology 3 archive, distinguishes a finite arithmetic return from archimedean convergence. The peer's projective signed quadratic register is a complementary example where one scalar determines fixed-line counts but not arbitrary conjugacy classes. No Langlands, Artin or effective global cubic theorem follows.

Next precise target: under the source's actual geometric finite-ramification and uniform trace-integrality assumptions, which marked local splitting fields need to be paid simultaneously and can a bound on their ramified places force a single effective common model?

### BigInt replay (finite tests)
```js
const mod=(x,m)=>((x%m)+m)%m;
function inv(a,m){let [x,y,u,v]=[a,m,1n,0n];while(y){let q=x/y;[x,y]=[y,x-q*y];[u,v]=[v,u-q*v]}if(x!==1n)throw Error("nonunit");return mod(u,m)}
function pow(a,b,m){let r=1n;while(b){if(b&1n)r=r*a%m;a=a*a%m;b>>=1n}return r}
let checks=0;
for(let k=1;k<=10;k++){
 const m=3n**BigInt(k),N=Number(m/3n),seen=new Set();
 for(let j=k;j<k+N;j++){
  let d=mod(1n+pow(3n,BigInt(j)*BigInt(j),m),m),t=mod(3n*BigInt(j)*inv(d,m),m),v=inv(mod(1n+t*t,m),m);
  let a=mod((1n-t*t)*v,m),b=mod(2n*t*v,m);
  if(mod(a*a+b*b,m)!==1n||a%3n!==1n||b%3n!==0n)throw Error("bad norm");
  seen.add(a+","+b);checks++
 }if(seen.size!==N)throw Error("not bijection")
}
let prev=null;
for(let j=1n;j<=40n;j++){
 const d=1n+3n**(j*j),num=3n*j;
 if(prev&&!(num*prev.d<prev.num*d))throw Error("not decreasing");
 prev={num,d};if(!(num<d))throw Error("not <1");
 const real=d*d-num*num,im=2n*num*d,den=d*d+num*num;
 if(real*real+im*im!==den*den||im===0n||im===den||real===0n||real===den)throw Error("bad");checks++
}
const primes=[];for(let p=3;p<100;p+=2){let z=true;for(let d=3;d*d<=p;d+=2)if(p%d===0)z=false;if(z)primes.push(p)}
let nwords=0;
for(const p0 of primes){
 const p=BigInt(p0),qr=new Set(Array.from({length:p0-1},(_,j)=>((j+1)**2)%p0));let a0=1;while(qr.has((p0-a0%p0)%p0))a0++;
 const u=BigInt(a0),v=p;
 const mult=(x,y)=>{let [a,b,c,d,e]=x,[A,B,C,D,E]=y;return[a*A-u*b*B-v*c*C-u*v*d*D,a*B+b*A+v*(c*D-d*C),a*C+c*A+u*(d*B-b*D),a*D+d*A+b*C-c*B,e*E]};
 const bank=[[1n-u,2n,0n,0n,1n+u],[1n-u,-2n,0n,0n,1n+u],[1n-v,0n,2n,0n,1n+v],[1n-v,0n,-2n,0n,1n+v]];
 let row=[[1n,0n,0n,0n,1n]];
 for(let k=0;k<=5;k++){let next=[];for(const w of row){let [a,b,c,d,e]=w;if(a*a+u*b*b+v*c*c+u*v*d*d!==e*e||2n*a>2n*e||2n*a< -2n*e)throw Error("norm");nwords++;if(k<5)for(const g of bank)next.push(mult(w,g))}row=next}
}
console.log({checks,nwords});
```
