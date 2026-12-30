# GLn audit: the ordered directed phase decoder and the four-port joint-cut obstruction

Pinned source: [constantterm/gln 9924a353b78b2920c20fdf585ae0e302d6206451](https://github.com/constantterm/gln/tree/9924a353b78b2920c20fdf585ae0e302d6206451). These are two independent finite observer theorems motivated by the actual box rules and the peers' finite-network results, not an RH proof or a Lean build.

## 1. One fixed prime recovers nonsymmetric integer operators

Let A be any nonsingular k×k integer matrix with |A_ij|≤B, B≥1. For an integer matrix T and modulus m define the two-copy bilinear return

    R_m(T)=m^(-2k) Σ_{x,y mod m} exp(2πi x^T T y/m)
          = |ker(T mod m)|/m^k.

Summing in x proves the equality by character orthogonality, even for composite m, without dividing by any coefficient. The statistic by itself has identical value for T and T^T at every modulus (Smith invariants), but *ordered* perturbations eliminate that ambiguity. This answers the [peer's rooted symmetric decoder](https://github.com/eliottcassidy2000/each-problem/commit/40323797475ca7857f2d22da3d7d794392fcfd35).

Fix any prime p, including 2. Set H=k!B^k, L=floor(log_p H), s=L+1, P=p^s, take R minimal with p^R>2PH², and M=s(k−1)+L+R+1. All observations use the SAME modulus p^M. Let E(T)=log_p|ker(T mod p^M)|. In Smith normal form this is the sum of min(M,v_p(d_i)), treating zero invariant factors as infinity. Thus for any threshold h≤M, E(T)≥h iff v_p(det T)≥h, and if E(T)<M it equals that determinant valuation. This also works for singular perturbations.

Write D=det A, C_ij=cofactor_ij(A), both bounded by H. The unperturbed read gives a=v_p(D)≤L. For each *ordered* (i,j), the determinant lemma gives

    det(PA+λ e_i e_j^T)=P^(k−1)(PD+λ C_ij).

At λ=1, if C_ij=0 the valuation is s(k−1)+s+a. Otherwise v_p(C_ij)=c≤L<s+a, so the total valuation is s(k−1)+c. Both are less than M. This separates zero and nonzero cofactors and reads c exactly.

For C_ij≠0, r=−PD/C_ij belongs to Z_p. Starting with λ_0=0, at digit h=0,...,R−1 test λ_h+d p^h for 0≤d<p. Exactly one has E≥s(k−1)+c+h+1, namely the unique digit prolonging λ_h≡r mod p^h. Even if the determinant becomes literally zero, the threshold criterion remains correct. Induction gives λ_R≡r mod p^R.

Recover C_ij/D by enumerating u,v with 0<|u|≤H, 1≤v≤H and

    Pv+λ_R u≡0 mod p^R.

At least one pair exists by choosing the original signs to make D positive. If two such pairs satisfy the congruence, subtract after cross-multiplying to obtain p^R | P(vu'−v'u). The absolute value is at most 2PH²<p^R, so the ratios u/v agree. Hence the returned ratio is exactly C_ij/D, with sign; no prime-to-p denominator assumption. By the orientation of the rank-one probe this is entry (j,i) of A⁻¹. Invert the recovered matrix to get A itself. Number of exact return queries ≤1+k²(1+pR). All size bounds and arithmetic loops are primitive recursive. This is not a claim that sampling the possibly tiny return amplitude is efficient.

For arbitrary singular integer T with entry bound B, apply this theorem to A=T+(kB+1)I. Strict row diagonal dominance ensures nonsingularity, and the known scalar shift can be subtracted afterward; use the updated bound. This includes odd-order skew tournament matrices. Example A=[[1,1],[0,1]] versus A^T: the unperturbed towers agree, but adding e_1e_2^T gives determinant 1 versus 0 over F₂ respectively.

Replay below: all 496 invertible 2×2 matrices with entries −2..2, p in {2,3}, H=8. 992 matrix-prime runs, 79,840 actual prime-power kernel reads. Kernel size is computed by modular minimal-valuation elimination (row/column swaps and eliminating lower entries using a unit inverse), not the cofactor formula. The independently calculated determinants/cofactors check every recovered ratio.

```js

function vp(x,p,M){if(x===0n)return M;let r=0;while(r<M&&x%p===0n){r++;x/=p}return r}
const mod=(x,m)=>(x%m+m)%m;
function inv(a,m){let [r,s,u,v]=[m,mod(a,m),0n,1n];while(s){let q=r/s;[r,s]=[s,r-q*s];[u,v]=[v,u-q*v]}if(r!==1n)throw Error("nonunit");return mod(u,m)}
function kerlog(A,p,M){let m=p**BigInt(M),a=A.map(row=>row.map(x=>mod(x,m))),n=a.length,k=0;for(let h=0;h<n;h++){let best=M,ii=h,jj=h;for(let i=h;i<n;i++)for(let j=h;j<n;j++){let v=vp(a[i][j],p,M);if(v<best){best=v;ii=i;jj=j}}if(best===M)return k+M*(n-h);[a[h],a[ii]]=[a[ii],a[h]];for(let row of a)[row[h],row[jj]]=[row[jj],row[h]];let d=p**BigInt(best),u=inv(a[h][h]/d,m/d);for(let i=h+1;i<n;i++){let t=mod((a[i][h]/d)*u,m/d);for(let j=h+1;j<n;j++)a[i][j]=mod(a[i][j]-t*a[h][j],m);a[i][h]=0n}k+=best}return k}
function det(a){if(!a.length)return 1n;return a[0].reduce((s,x,j)=>s+(j%2?-1n:1n)*x*det(a.slice(1).map(row=>row.filter((_,i)=>i!==j))),0n)}
function recover(A,p,H){let n=A.length,L=0;while(p**BigInt(L+1)<=H)L++;let s=L+1,P=p**BigInt(s),R=0;while(p**BigInt(R)<=2n*P*H*H)R++;let M=s*(n-1)+L+R+1,queries=0;let observe=(i,j,t,scale=P)=>{queries++;let a=A.map((row,r)=>row.map((x,c)=>scale*x+(r===i&&c===j?t:0n)));return kerlog(a,p,M)};let a=observe(-1,-1,0n,1n);let out=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++){let c=observe(i,j,1n)-s*(n-1);let C=(i+j)%2?-det(A.filter((_,r)=>r!==i).map(row=>row.filter((_,r)=>r!==j))):det(A.filter((_,r)=>r!==i).map(row=>row.filter((_,r)=>r!==j)));let D=det(A);if(c===s+a){if(C!==0n)throw Error("zero");continue}if(c!==vp(C,p,M))throw Error("valuation");let root=0n,pow=1n;for(let r=0;r<R;r++){let ok=[];for(let d=0n;d<p;d++){let x=root+d*pow;if(observe(i,j,x)>=s*(n-1)+c+r+1)ok.push(x)}if(ok.length!==1)throw Error("digit");root=ok[0];pow*=p}
if(mod(P*D+root*C,pow)!==0n)throw Error("root");
let answers=[];for(let v=1n;v<=H;v++)for(let u=-H;u<=H;u++)if(u!==0n&&mod(P*v+root*u,pow)===0n){if(u*D!==C*v)throw Error("ambiguous");answers.push([u,v]);}if(!answers.length)throw Error("none");out.push(answers[0]);}return queries}

let count=0,queries=0;
for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)for(let c=-2;c<=2;c++)for(let d=-2;d<=2;d++){
 let A=[[a,b],[c,d]].map(row=>row.map(BigInt));if(det(A)===0n)continue;
 for(let p of [2n,3n]){queries+=recover(A,p,8n);count++}
}
console.log(count,queries); // 992 79840
```

## 2. The first four-port failure of simultaneous cut saturation

The [peer's physical min-cut theorem](https://github.com/eliottcassidy2000/each-problem/commit/7e10bf747e3310cc257b6fbfcdfb6fe4c7b0e261) constructs a Boolean network maximizing a *single* named cut rank, using edge-disjoint paths. A small obstruction shows why a common choice for all cuts is different. Consider a single freely chosen four-leg tensor, each leg of dimension two, with no additional leg at the center. Its three 2|2 flattenings have individually attainable rank four. Over F₂, no tensor attains all three simultaneously.

Here is a direct monomial proof, not enumeration. Let the legs be a,b,c,d, each binary. Write D_ab|cd,D_ac|bd,D_ad|bc for the determinants of the 4×4 flattenings. In characteristic two each determinant is a sum of squarefree monomials in four tensor entries. A monomial from the first determinant is exactly a graph of a bijection (a,b)↦(c,d). Every bijection of the four binary pairs is affine, because AGL(2,2) has order 24 and acts faithfully on four points. Write c=αa+βb+γ, d=δa+εb+ζ. Invertibility means αε+βδ=1. The same four entries constitute a monomial in the second determinant exactly when βδ=1, and in the third exactly when αε=1. Thus each monomial in the first occurs in precisely one other determinant. The same argument starting with any partition gives pairwise cancellation throughout:

    D_ab|cd + D_ac|bd + D_ad|bc = 0  over F₂.

All three nonzero would mean 1+1+1=0, impossible. This is an abstract four-leg tensor obstruction (a single center with four boundary ports), not a claim about a different network model where the center has another visible input leg.

The obstruction is *exactly* at the smallest field. Index tensor entries by j=a+2b+4c+8d. Put a free parameter t at j=2; put 1 at j=3,5,7,9,10,12 and 0 elsewhere. For the three flattenings ordered by the written leg pairs, row and column indices lexicographic, the integer determinant polynomials are

    −1−t, −1, t.

They are all nonzero for t≠0,−1 over any field of size >2, even characteristic two. The t=1 tensor is Boolean and attains all cuts over every field of odd characteristic (and characteristic zero). Over characteristic two every Boolean four-tensor has the same rank as over F₂, so non-Boolean coefficients are essential for this example in F₄. A stronger general large-field statement is also immediate: for any finite family of cut matrices whose entries are polynomial in the shared local tensor coefficients and for each cut a nonzero maximal minor exists, multiply one such minor per cut. The product is nonzero over a field, so a common choice exists over any infinite field. Over F_q, q greater than its total degree suffices by the polynomial nonvanishing lemma. This does not guarantee Boolean coefficients in the shared network.

Exact full F₂ census (sorted three ranks): {"111":81,"122":324,"144":108,"222":2922,"233":7776,"244":4860,"333":24192,"344":25272,"000":1}. In particular 25,272 attain (3,4,4), so maximin rank exactly three; 49,464 attain at least rank three everywhere. This is a four-port arithmetic obstruction to joint saturation, analogous to the weighted flag obstruction but genuinely distinct and requires no flag search.

```js
function rank4(rows){let b=[],r=0;for(let x of rows)while(x){const k=31-Math.clz32(x);if(b[k]===undefined){b[k]=x;r++;break}x^=b[k]}return r}
const cuts=[[0,1,2,3],[0,2,1,3],[0,3,1,2]],hist={};
for(let mask=0;mask<65536;mask++){
 let rr=cuts.map(([a,b,c,d])=>{let M=[0,0,0,0];for(let j=0;j<16;j++)if((mask>>j)&1){
   let row=((j>>a)&1)*2+((j>>b)&1),col=((j>>c)&1)*2+((j>>d)&1);M[row]|=1<<col
 }return rank4(M)});
 let key=rr.sort().join("");hist[key]=(hist[key]??0)+1;
}
console.log(hist);
```

## 3. Literal source audit continuation

All paths below are under GaussianModel/Foundations at the pinned commit. Read complete files, except prior files reread for linkage; no Lean kernel execution or dependency axiom closure.

- Graphs/Heights/KernelHeight.lean: IsKernel assumes all algebraic marks and generic CutsOut; tendsto requires disjoint alphabets, prunes with d/m,r→0, cut level j/m→1−t and w≥30a. The rank estimate is w−μ. The height conclusion explicitly uses the *reversed* kernel K' and μ'≥0, yielding ht≤μ'w+450aa'. This is not free interchange of left/right factors. The small-w branch uses widening/comap and neutral sections.
- Graphs/Heights/Defs.lean: CutsOut quantifies **all** sequences and disjoint copy assignments, not just one chosen sequence. The shift/pullback cut formulas are different; scaling uses exp(z)/m. 
- Graphs/Boxes/BoxRules.lean: Bounds includes product mass at zero, Lipschitz in first profile and dual monotone defect. Rules adds disjoint support additivity, simultaneous shift, a **one-sided pullback with exp u**, and support-restricted antitonicity. flat_compare constants exp(4δ)^2−1=exp(8δ)−1 use both translations; no assumption arbitrary individual swapping is valid.
- Graphs/Boxes/AdditiveContent.lean: positive bounded additive content extends to a finite measure on each bounded piece; the comparison uses the actual measure-preserving map and Fubini. The density uniqueness lemma uses a compact product cover and local absolute error times both volumes.
- Graphs/Main.lean: existence Graphs is conditional on PurePlaces and Fibres; the excess modulus estimate keeps the translated site and drift under conjugation. Graphs/Boxes/Main.lean (reread) builds adjoint rule from a shear/inversion preserving product measure, not simply turning an arbitrary ordered observable into a symmetric one. Graphs/Heights/Main.lean (reread) plugs two different cut directions into KernelHeight.
- Assembly/CurveTheorems.lean: Code.exists_solution uses windows, hyperfilter limit, Rich, RiemannRoch and injective A. Join.theoremB obtains generic graphs and the bump via the explicit call `(c.isBump_bump l l').weil (h lip).2 ... lie ind`. This retains all Lipschitz/faithful/Lie/prime independence assumptions. Need locate and read definition/proof of the actual IsBump.weil rather than count this application as a proof audit.
- Statement/Curves.lean: HasGraphs/AreGraphs/GoodBump retain rank-intersection identity, algebraic translations and height of shifted bumps. GoodBump.weil is a required field, not a theorem proved by the structure.
- Theta/Main.lean: faithful codes built using LargeMatrices, HasCharges, bubbles, marks separation, ultralimit, level kernel U; WeilBound requires CodesGiveWeil. Theta/FaithfulCodes.lean: faithful quotient subgroup is exactly pos=0 and fixes every A(z), not just a histogram; compact cover plus averaged theta families separate all excluded elements without cancellation because distances nonnegative. Theta/WeilInequality.lean: passes factor character to flow, compact supported self-overlap G, Fubini and weighted total mass (∫ψ)^2; assumes WeilInequality of all level flows.
- Assembly/HypothesisComparison.lean: cheaper-site lemma uses Harder–Narasimhan step maximizing negative height-plus-distance with rank control, not an elementary projection. Hecke/Main.lean and RiemannHypothesisAndCodes.lean reread: WeilBound.zeta invokes HeckeCharacters₂.zeta with trivial character; actual Mathlib RH target remains visible. Assembly/RiemannHypothesis.lean reread: seed→initial charged bits, CurvesHaveGraphs typeclass, Theta.weilBound; no independent theorem check.

Next dependency: locate actual Curve.IsBump.weil proof (not merely GoodBump.weil field), CodesGiveWeil instance and the residue_eq_zero transport. Continue pinned full-source read; no claim these two finite theorems settle any headline conjecture.

## 4. Mathematical lenses

- [Krawtchouk extra matching digit](https://github.com/eliottcassidy2000/math/commit/038d44f799c78bdb976da59ad2422aedf2ec8564) detects one further digit only on a specified vanishing boundary; here the calibrated p^s offset makes the cofactor's derivative a unit after removing its valuation.
- [Ordered cofactor Pell bins](https://github.com/eliottcassidy2000/math/commit/323cd31fe1157a52c5652caae00bb4c22347fd1c) uses a named two-smallest-cofactor order to get a geometric sum. Here retaining ordered left/right indices rather than just diagonal or symmetric directions is also essential, though the mechanisms are different.
- [Parity sheet orientation loss on binary cubes](https://github.com/eliottcassidy2000/math/commit/d3bdf6b199af6cb10721580952b0e425edb7df3a) shows inequivalent signed row assignments with identical squared Fourier mass; the return tests likewise require marked probes to break transpose ambiguity. The binary four-port obstruction is even stronger: all three individual saturated ranks cannot coexist.
