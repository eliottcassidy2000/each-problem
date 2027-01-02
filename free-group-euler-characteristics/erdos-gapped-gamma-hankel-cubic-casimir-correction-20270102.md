# The full cubic inverse-shift correction of a named gamma-Hankel bank

Following [the Akita preliminary manuscript](https://hexagonmath.org/2701.00706v1) and the [paired all-rank phase](https://github.com/eliottcassidy2000/each-problem/commit/3afbc159830fd4596336c49620809c45d907b134), work here **only in the exact gamma reference**, not the conjectural Landau tilt. The fixed-bank quadratic term follows from the Schur-integral/Casimir calculation. The next term is also closed, including the variance caused by shifting the Schur weights.

For any fixed increasing nonnegative degree bank I=(d_1,...,d_k), let M_ab=Gamma(n+d_a+d_b), C_ab=(n+d_a+d_b)M_ab. Write R=det C/(det M product(n+2d_i)), S_h=sum d_i^h, B_h=sum_(j=0)^(k-1) j^h, T=S_1-B_1, c=S_2-B_2-(k-1)T. For k>=2, as n->infinity,
    log R = -B_1/n +(S_2 + B_2/2 - T²/k)/n² + D_3/n³ + O_I(n^-4),
where the exact cubic coefficient is
    D_3 = -2 S_3 - B_3/3 + (1-1/k)T² + 2 T c/k - (c-T²/k)²/(k²-1).
For k=1 R=1 identically. This is a named-degree formula requiring only the first three power sums (k,T,c are explicitly determined by the first two). The final negative term is a **variance tariff**, absent if the varying gamma weights are replaced by their limiting dimension weights too early.

Example I=(0,4,5) and J=(1,2,6) agree in k=3, S_1=9, S_2=41. Both have the same second correction 63/2. Their cubic coefficients are respectively -279 and -351. Thus the first two power sums do not determine the third-order paired loss.

## Schur reduction and the dynamic weight

Let lambda_i=d_(k+1-i)-(k-i) be the associated partition. By Andreief, the determinant M is a Laguerre integral of Delta(y)^2 s_lambda(y)^2 against product y^(n-1)exp(-y). Write s_lambda²=sum_mu c_mu s_mu by the tensor-product decomposition of polynomial GL_k representations. Put b_i=k-i+mu_i. The two alternants in the Schur integral give determinant Gamma(n+b_i+j) with j=0,...,k-1. Extracting the gamma factors from the rows leaves a monic rising-factorial Vandermonde, proportional to s_mu(1^k). Therefore
    R = E_n [product_i (n+b_i) / product_i (n+2d_i)],
where E_n has weights proportional to c_mu s_mu(1^k) product Gamma(n+b_i).
Every mu has |mu|=2T, so sum b_i = B_1+2T is fixed. The unperturbed probability E_0 is the dimension-weighted tensor-product distribution c_mu dim(V_mu)/dim(V_lambda)^2. Because the integer b_i are fixed, Gamma(n+b)/Gamma(n)=n^b[1+b(b-1)/(2n)+O_I(n^-2)]. Thus, with X=sum b_i² and Y=sum b_i³,
    E_n X = E_0 X + Var_0 X/(2n)+O_I(n^-2),
    E_n Y = E_0 Y + O_I(n^-1).
Taylor expansion of the logarithms, with the common linear term factored first, yields the cubic coefficient
    D_3 = (E_0 Y - 8 S_3)/3 - Var_0 X/4.
The variance enters here, not at order n^-2. The quadratic coefficient is (4S_2-E_0 X)/2.

## Exact quadratic and cubic Casimir accounting

On the highest-weight GL_k module V_lambda let E_ij denote the matrix-unit generators and use central elements
    C2=sum_ij E_ij E_ji, C3=sum_ijl E_ij E_jl E_li.
Centrality follows by the matrix-unit commutators: each term with a variation at one joint cancels the next variation. On a highest vector E_ij v=0 for i<j, E_ii v=lambda_i v. Evaluating C2 gives scalar
    c=sum_i lambda_i(lambda_i+k+1-2i)=S_2-B_2-(k-1)T.
The normalized trace of E_ij is delta_ij T/k, since the highest weight fixes the central scalar and off-diagonal matrices are commutators.

For completeness the eigenvalue c3 of C3 is
    c3 = S_3-B_3 + (3/2-k)(S_2-B_2) - T²/2 - (k-1)T.
Indeed the all-equal-index words contribute sum lambda_i³. For each pair i<j, the three surviving two-equal-index placements contribute (2lambda_i+lambda_j+1)(lambda_i-lambda_j). For three distinct indices i<j<l, the two surviving words contribute 2(lambda_i-lambda_j): commute a raising matrix past the adjacent lowering matrix and use [E_ij,E_ji]=E_ii-E_jj. All other words kill the highest vector. Summing the pair term plus 2 sum_(i<j)(k-j)(lambda_i-lambda_j), and expanding S_h=sum_i(lambda_i+k-i)^h gives the displayed scalar.

On V_lambda tensor V_lambda, replace every E by E tensor 1+1 tensor E. Dimension-weighted traces give
    E_0 C2(mu)=2c+2T²/k,
    E_0 C3(mu)=2c3+6Tc/k.
For C3, each of the six mixed words has two generators on one factor and one on the other; the single trace contributes delta_ij T/k and the remaining product traces to c. It follows directly from the scalar formulas and |mu|=2T that
    E_0 X=2S_2-B_2+2T²/k,
    E_0 Y=2S_3-B_3+3(1-1/k)T²+6Tc/k.

To compute Var_0 X, define Omega=sum E_ij tensor E_ji, the cross term of C2. The traceless generators have invariant normalized trace pairing B(A,B)=tr_V(rho(A)rho(B))/dim V, proportional to matrix trace on sl_k because sl_k is simple. If U_l, U^l are trace-dual bases of sl_k, the proportionality is (c-T²/k)/(k²-1): summing B(U_l,U^l) reads the traceless quadratic Casimir c-T²/k. The central generator contributes constant T²/k to Omega, and all traceless generators have trace zero. Therefore
    Var_0 Omega = (c-T²/k)²/(k²-1).
Since C2(mu)=2c+2Omega and X differs from C2(mu) by a common constant, Var_0 X=4(c-T²/k)²/(k²-1). Substituting the three exact moments proves both coefficients. No asymptotic independence or replacement of finite gamma weights by limiting weights is used in the cubic variance correction.

## Exact symbolic controls

All 218 nonempty banks of <=5 degrees from {0,...,7} were checked for the first and second coefficients, and 210 banks of sizes 2..5 for the third, using determinants over ZZ[n] (no floating numerical interpolation). Divide each matrix entry by Gamma(n) and replace Gamma(n+s)/Gamma(n) by the polynomial rising factorial (n)_s. Compute determinants by the signed permutation expansion, compare the leading four coefficients, and form the formal log series of their ratio. The cubic formula held in every case. The bank (0,1,2) gives D_3=-21, agreeing with the contiguous product formula; (0,1,7) gives -5819/9.

```js
const add=(a,b,s=1n)=>{let out=Array(Math.max(a.length,b.length)).fill(0n);for(let i=0;i<a.length;i++)out[i]+=a[i];for(let i=0;i<b.length;i++)out[i]+=s*b[i];while(out.length>1&&!out.at(-1))out.pop();return out};
const mul=(a,b)=>{let out=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)out[i+j]+=a[i]*b[j];return out};
let rises=[[1n]];for(let i=0;i<16;i++)rises.push(mul(rises.at(-1),[BigInt(i),1n]));
function det(A){let n=A.length,ans=[0n];function walk(i,used,sign,p){if(i===n){ans=add(ans,p,sign);return}for(let j=0;j<n;j++)if(!(used&(1<<j))){let parity=0;for(let l=j+1;l<n;l++)if(used&(1<<l))parity^=1;walk(i+1,used|(1<<j),parity?-sign:sign,mul(p,A[i][j]))}}walk(0,0,1n,[1n]);return ans}
let checks=0;
for(let mask=1;mask<256;mask++){
 let I=Array.from({length:8},(_,i)=>i).filter(i=>mask>>i&1),k=BigInt(I.length);
 if(k>5n||k<2n)continue;
 let M=I.map(i=>I.map(j=>rises[i+j])),C=I.map(i=>I.map(j=>mul(rises[i+j],[BigInt(i+j),1n]))),D=I.reduce((p,i)=>mul(p,[BigInt(2*i),1n]),det(M)),N=det(C),q=D.at(-1),a=(N.at(-2)-D.at(-2))/q;
 let bn=(N.at(-3)??0n)-(D.at(-3)??0n)-a*(D.at(-2)??0n);
 let cn=((N.at(-4)??0n)-(D.at(-4)??0n)-a*(D.at(-3)??0n))*q-bn*(D.at(-2)??0n);
 let cnum=3n*cn-3n*a*bn*q+a**3n*q*q,cden=3n*q*q;
 let S2=BigInt(I.reduce((s,i)=>s+i*i,0)),S3=BigInt(I.reduce((s,i)=>s+i*i*i,0)),B2=k*(k-1n)*(2n*k-1n)/6n,B3=(k*(k-1n)/2n)**2n,T=BigInt(I.reduce((s,i)=>s+i,0))-k*(k-1n)/2n,C2=S2-B2-(k-1n)*T;
 let p=(k*(2n*S3-B3)+3n*(k-1n)*T*T+6n*T*C2-8n*k*S3)*k*(k*k-1n)-3n*(k*C2-T*T)**2n,d=3n*k*k*(k*k-1n);
 if(cnum*d!==p*cden)throw Error(JSON.stringify(I));checks++
}
if(checks!==210)throw Error("count");
```

Three related archived mechanisms: [fixed-second-moment saturated third-moment frontier](https://github.com/eliottcassidy2000/math/commit/c61d0a36a75ecc17699e328370bf62bc3fb06205) (the lower read leaves a genuine third-order degree of freedom), [Fano-free cofactor third-moment gain](https://github.com/eliottcassidy2000/math/commit/b4b8decb6ed2c762feecad0042ae88f782bd8132) (named higher spectral information changes the determinant error), [affine-direction moment ladder](https://github.com/eliottcassidy2000/math/commit/72d5d1cbbcf32fa5907a958fc25e886d66af8420) (joint contraction identities, rather than arbitrary independent moments). The new cubic formula is fixed-bank pure gamma; it neither claims a uniform cubic asymptotic for k~sqrt(n) nor transfers the third term through the actual Landau tilt.