# S201 — central-word arithmetic has a hyperbolic address census

2026-12-23 | Littlewood chronological archive pass66

Sources: [S201 central arithmetic compiler](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session201/central-arithmetic/PROOF.md) and [compact twelve templates](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session201/compact-central-arithmetic/PROOF.md). Its S201 rank/height inverse reduces the all-target question to physically realized two integer indices. This pass identifies the actual presentation density of each fixed central word and the distribution of its two index heights. It does not prove occupancy of all odd targets.

## 1. Exact leading kernel

For u≥2 let tau(u)=(g(u),u mod2,u,1)^t and for fixed actual central word W use A=Q M_W (chronological order as in the source). The physical C1 count is

    Psi_W(u,v)=tau(u)^t A tau(v).

Write z_u for the complemented radix-reversal of u−1 (binary digits to a fixed height, or equivalently infinite zero extension whose complements form a convergent series). The S198/S199 extension recurrence gives g(u)=u z_u+O(log(u+1)). Infinite zero extension changes finite reversal by O(1/u), harmless at this accuracy. For a fixed W the leading positive kernel is

    phi_W(z,w)=A_00 zw + A_02 z + A_20 w + A_22.

For the twelve source templates the four coefficients (A00,A02,A20,A22), computed from the literal 4x4 matrices, are

    empty (0,0,0,1)
    J (1,0,0,1)
    JJ (1,1,1,1)
    JJJ (1,2,2,2)
    JOZJ (3,3,3,4)
    JJZJ (3,3,3,3)
    JJJJ (3,3,3,4)
    JOOZJ (5,5,7,8)
    JJZZJ (5,5,5,5)
    JOZJJ (5,7,6,7)
    JJZJJ (5,5,6,6)
    JJJJJ (5,6,6,7).

All corners are strictly positive. More generally for any one of the finite matrix bank satisfying S201's verified product bound and positive row coefficients, the continuous phi is bounded below by a positive constant on the unit square. One can see it directly by realizing every limiting (z,w) through low-order binary bits of growing u,v and applying the product bound. This controls the denominator in the following integrals.

## 2. Address census

Let A_W(X) count ordered pairs (u,v)≥2 with actual count Psi_W(u,v)≤X, regardless of collisions. Define

    C_W=∫_0^1 ∫_0^1 dz dw / phi_W(z,w).

**Theorem.** For fixed W in the verified finite bank,

    A_W(X)=C_W X log X+O_W(X).

This is a named integer address count, not distinct target support. For parity-conditioned pairs (u mod2,v mod2) the same statement holds with the integral restricted to the appropriate half-square: odd indices give z∈[1/2,1], even indices z∈[0,1/2]. No extra factor four: parity halves the sample density in each variable while the conditional reversal density doubles it.

Proof. Fix u and write the exact row tau(u)^t A=(alpha,gamma,beta,delta). The source proves alpha,beta>0 for the bank. Let ell_u(w)=(alpha/u)w+beta/u. The leading kernel estimate gives ell_u(w)=phi_W(z_u,w)+O_W(log(u+1)/u), uniformly. The minimum beta/u has a positive lower bound uniform in integer u (large u by kernel positivity, finite small u by verified strict beta). All normalized coefficients remain bounded. With Y=X/u the row condition is

    Psi_W(u,v)/u = v ell_u(z_v)+O_W(log(v+1)+1) ≤ Y.

The inherited bound Psi≥(b_W/4)uv bounds v by O_W(Y). The high/low bit rectangle argument of S198 therefore gives row count

    R_u(X)=Y∫_0^1 dw/ell_u(w)+O_W(√Y+1)
           =Y I(z_u)+O_W(Y log(u+1)/u + √Y+1),

where I(z)=∫ dw/phi_W(z,w). Its proof is the same independent truncated binary grids, with no assumption of monotonicity in v: choose the dyadic enclosing interval so Y/2^s≤min ell_u and all addresses lie inside it; integrate the linear cutoff in the high digit coordinate, then sum over the low reversal coordinate. The additive row error shifts the scaled threshold by O(log(Y+1)/Y), smaller than the grid discrepancy O(Y^-1/2). Parity-restricted rows give the restricted integral by the fixed lowest address bit.

For every Lipschitz function I on [0,1], its reversal samples obey

    sum_(2≤u≤Y) I(z_u)=Y∫_0^1 I(z) dz + O_I(log(Y+1)),
    sum_(2≤u≤Y) I(z_u)/u = (∫ I) log Y+O_I(1).

Indeed on an aligned dyadic block of addresses u−1, low bits give every dyadic reversal grid point once, with error ≤mesh for the rest of v. This costs O(1) sum discrepancy per block; split the initial interval into at most logarithmically many such blocks. Partial summation yields the harmonic identity. The conditioned versions use only the appropriate parity subgrid.

By the product lower bound every counted pair has u≤C√X or v≤C√X, with a fixed C chosen from b_W. Sum the row formula over u≤C√X: the error is O_W(X), since sum log u/u² converges and sum sqrt(X/u)=O(X^(3/4)). The main term is (C_W/2)X log X. The symmetric column sum gives the other half, with no need to assume A symmetric. Their overlap has O(X) pairs. The announced asymptotic follows. The exact same reasoning with restricted parity yields its half-square version.

For the simple empty word C=1; J gives ∫∫1/(1+zw)=sum_(j≥1)(−1)^(j−1)/j²=pi²/12; JJ kernel (1+z)(1+w) gives C=(ln2)². Summing numerical quadratures for all twelve templates gives C_total≈3.383055, so the explicitly named menu has order X log X presentations. If its open occupancy lemma were true, the average multiplicity among represented odd targets would grow as 2C_total log X. The same lower bound on maximal multiplicity follows without occupancy since at most X/2+O(1) odd target values exist. This does not predict the full multiplicity distribution.

## 3. The logarithmic source imbalance is asymptotically uniform

For every fixed 0<t<1, restrict to pairs with u≤X^t. Summing the exact same row formula over that range gives

    #{Psi_W≤X, u≤X^t} = t C_W X log X+O_W(X+X^((1+t)/2)).

Therefore a uniformly selected physical address pair under the actual height cutoff has

    (log u/log X, log v/log X) ⇒ (Z,1−Z), Z uniform on [0,1].

Indeed the first coordinate CDF is the preceding formula divided by A_W. The second follows because log(Psi_W)/log X→1 in probability (apply A_W(X^(1−eps))/A_W(X)→0) and the positive height is within fixed multiplicative bounds of uv. The Euclidean count ratio Psi_W/X meanwhile has a uniform [0,1] limit, jointly independent of the logarithmic split: apply the same restricted row estimate at cutoff cX with u≤X^t for fixed 0<c≤1. The limiting joint CDF is c t. The parity-conditioned variants hold for each nonempty half-square.

In particular a bounded smaller index captures only O(X) physical pairs, a vanishing fraction of the X log X menu; balanced indices with log u≈log v capture only the corresponding short interval of logarithmic split. The source's separate re-root/small-cover inverse is not contradicted: it can choose a different presentation of the same scalar. A statement about physical address mass is not a statement that bounded indices miss almost all distinct H.

## 4. Replay and connections

The code expands all twelve actual word matrices and independently checks finite literal arithmetic counts at X=100000, with a numerical quadrature for C. The slow but transparent loop uses the safe lower size bound Psi≥uv/2. This finite data is separate from the asymptotic proof. S198 linear-height one-index count, S199 logarithmic signed fibre and S200 injective positive repair illustrate three different growth orders. Peer S6009's X log X twin address census and KPS S20's injective log^6 cone motivate distinguishing the physical address sum from the unproved twelve-form occupancy. Peer S175's prime library resource bound concerns realizability rather than this joint measure. None of the constants proves the central occupancy lemma.

```js
const Q=[[0,0,0,1],[0,1,0,-1],[0,0,1,-1],[1,-1,-1,1]],M={O:[[1,0,0,0],[0,0,0,0],[0,0,2,0],[0,0,0,1]],Z:[[1,-1,1,0],[0,0,0,1],[0,0,2,-1],[0,0,0,1]],J:[[1,-1,1,0],[1,-1,0,0],[1,0,1,0],[1,0,0,0]]};const I=Q.map((r,i)=>r.map((_,j)=>+(i===j))),mul=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,x,k)=>s+x*B[k][j],0))),words=["","J","JJ","JJJ","JOZJ","JJZJ","JJJJ","JOOZJ","JJZZJ","JOZJJ","JJZJJ","JJJJJ"];function mat(w){let A=I;for(let c of w)A=mul(M[c],A);return mul(Q,A)}function g(n){if(n===1)return 1;if(n%2===0)return g(n/2);let h=(n+1)/2;return g(h)+h-h%2}
function val(u,v,A){let x=[g(u),u%2,u,1],y=[g(v),v%2,v,1];return x.reduce((s,a,i)=>s+a*A[i].reduce((t,b,j)=>t+b*y[j],0),0)}
for(let w of words){let A=mat(w),B=[A[0][0],A[0][2],A[2][0],A[2][2]],phi=(x,y)=>B[0]*x*y+B[1]*x+B[2]*y+B[3],m=Math.min(...[0,1].flatMap(x=>[0,1].map(y=>phi(x,y))));if(m<=0)throw Error("positive");let z=0,N=256;for(let i=0;i<N;i++)for(let j=0;j<N;j++)z+=1/phi((i+.5)/N,(j+.5)/N)/N**2;let X=100000,ct=0;for(let u=2;u<=X;u++){let a=0;for(let v=2;v<=2*X/u;v++)if(val(u,v,A)<=X)ct++;}console.log({w,B,m,C:z,count:ct,scaled:ct/(X*Math.log(X))})}
```
