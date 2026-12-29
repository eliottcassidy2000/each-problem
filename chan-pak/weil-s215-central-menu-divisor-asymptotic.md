# A Dirichlet-divisor asymptotic for the central tournament menu

Transfer 585, index 5232, S201. Extend the [central arithmetic compiler](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session201/central-arithmetic/PROOF.md) and [twelve physical templates](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session201/compact-central-arithmetic/PROOF.md). This is a direct link to the user's divisor-problem and pi themes. No claim about the classical Dirichlet divisor error, Hardy's circle conjecture, or exact tournament-spectrum coverage.

**Theorem.** For every fixed word W in the stated twelve-template menu, let R_W(X) count **ordered physical integer parameter pairs** u,v>=2 for which Psi_W(u,v)<=X. Then

    R_W(X)=C_W X log X+O_W(X),
    C_W=integral_[0,1]^2 dx dy / (a xy+b x+c y+d),

where (a,b,c,d) are the entries in rows (D,U) and columns (D,U) of A_W=Q M_W, in row-major order. Distinct parameter pairs, words and graphs are not interchangeable. In particular the one-J template has C=pi²/12, while the two-J template has C=(log 2)². The appearance of 12 is a genuine convergent alternating Basel sum, not an identification with zeta(-1) or a Hardy estimate.

## 1. An exact dyadic net

Use tau(u)=(g(u),u mod 2,u,1), B=2^k and u ranging over B+1,...,2B, exactly one complete k-letter retained-root block from the physical edge seed. For A=0,...,B-1, let R=rev_k(A). The [bit reversal strip chart](https://github.com/eliottcassidy2000/each-problem/commit/166c61bb928ed7ea9295ac278c3627e0f8e7109b) gives

    u=B(2−R/B),   g(u)/u=A/B+O((k+1)/B),

uniformly. The two normalized coordinates (2−R/B,A/B) form an *exact* dyadic net in [1,2]×[0,1], with appropriate half-open endpoint conventions. Divide the first coordinate into 2^floor(k/2) equal cells, the second into 2^ceil(k/2): one address in every rectangle, because the two specified sets of high bits specify disjoint sets of original A bits. A Lipschitz Riemann sum therefore has average error O(B^(-1/2)); a region bounded by a monotone graph encounters at most O(sqrt B) boundary rectangles, and its count differs from B times its area by that amount. The first-coordinate reversal and half-open endpoint choices do not alter these estimates.

## 2. One row with uniformly controlled weights

Fix u and write the row tau(u)^t A_W=(alpha,gamma,beta,delta). The archival certificate gives alpha,beta>0 for all actual u; the leading entries for each of the twelve templates are nonnegative with d>=1 (table and exact matrix replay below). Thus alpha/u, beta/u, |gamma|/u, |delta|/u are bounded by constants depending only on W, and beta/u is bounded below by a positive constant: it differs by O_W(1/u) from b g(u)/u+d>=1, while finitely many small indices have positive beta.

Let Y=X/u, P=alpha/u and Q0=beta/u. On a dyadic block of v with scale B the inequality Psi<=X becomes

    B z (P y+Q0) <= Y + O_W(k+1),

where z=v/B, y=A/B from section 1. The error follows from the uniform bit reversal discrepancy and bounded parity/constant terms. For either bounding threshold the boundary is monotone (P>=0), so the counting error is O_W(sqrt B) plus O_W(k+1) for the area of the thin threshold strip, since Q0 is uniformly positive. Only blocks B<=O_W(Y+1) can contribute. Summing gives total O_W(sqrt(Y+1)); the extra sum of k is O(log²(Y+2)) and absorbed in that estimate.

The sum of the continuous block areas, with weights B, is the ordinary integral of the condition v(P y+Q0)<=Y over v>=1 and 0<=y<=1. Allowing v>=0 changes it by at most one, so the number of allowable v satisfies exactly the asymptotic

    #{v>=2:Psi_W(u,v)<=X}
      =Y integral_0^1 dy/(P y+Q0) + O_W(sqrt(Y+1)).

This is uniform in the named first index u. Set x_u=g(u)/u and f(x,y)=a xy+b x+c y+d. Since (P,Q0)=(a x_u+c, b x_u+d) + O_W(1/u), we have

    #{v} = (X/u) I(x_u)+O_W(X/u²+sqrt(X/u+1)),
    I(x)=integral_0^1 dy/f(x,y).

Coordinate check: row coefficient of g(v) is alpha/u=a x_u+c+O(1/u); row coefficient of v is beta/u=b x_u+d+O(1/u). This is why the transpose-related templates must retain their index order.

## 3. Harmonic dyadic sampling proves the divisor main term

The archive proves Psi_W(u,v)>=uv/2 for these templates. With v>=2, no u>X contributes. Summing the uniform row error gives O_W(X), since sum_{u<=X}X/u²=O(X) and sum sqrt(X/u+1)=O(X). Thus

    R_W(X)=X sum_{2<=u<=X} I(x_u)/u + O_W(X).

The function I is Lipschitz on [0,1] because f>=d>=1 and all coefficients fixed. On each complete dyadic shell, the exact net and the O(k/B) approximation of g(u)/u imply

    sum_(B<u<=2B) I(x_u)/u
     = integral_1^2 dz/z integral_0^1 I(x) dx
          + O_W(B^(-1/2)+(k+1)/B)
     = C_W log 2 + summable error.

The single partial last shell costs O_W(1), enough for the stated error. Summing complete shells proves R_W(X)=C_W X log X+O_W(X). This is an all-order asymptotic with a controlled error, not a fitted curve.

Since every output is odd, the mean number of representations over odd n<=X is 2 C_W log X+O_W(1). For a finite menu the main constants add, with multiplicity. A logarithmically growing mean does not exclude empty fibers; it could concentrate on subsets. No occupancy theorem follows.

## 4. Constants and replay

For W=empty the leading f=1, hence C=1. For J, f=1+xy, so C=sum_{m>=0}(-1)^m/(m+1)^2=pi²/12. For JJ, f=(1+x)(1+y), C=(log2)². For JJZJ and JJZZJ the leading polynomial is respectively 3 and 5 times that factorization. JOZJ and JJJJ share identical leading polynomial but differ in lower-order coefficients, hence have the same C without having the same exact height histogram.

Ordered pair counts at X=100000 and approximate constants (only counts use exact integer arithmetic):

| W | (a,b,c,d) | count | C |
|---|---|---:|---:|
| empty |0,0,0,1|1051383|1|
| J |1,0,0,1|760649|0.822467|
| JJ |1,1,1,1|412261|0.480453|
| JJJ |1,2,2,2|199829|0.250181|
| JOZJ |3,3,3,4|100401|0.136716|
| JJZJ |3,3,3,3|120051|0.160151|
| JJJJ |3,3,3,4|100953|0.136716|
| JOOZJ |5,5,7,8|46126|0.069232|
| JJZZJ |5,5,5,5|66856|0.096091|
| JOZJJ |5,7,6,7|48653|0.072376|
| JJZJJ |5,5,6,6|57741|0.084028|
| JJJJJ |5,6,6,7|50543|0.074647|

Standalone replay (integer products at these bounds are safe under 2^53). The midpoint integral is an illustration only; it is not used in the proof. The archive's uv/2 bound completes the finite parameter scan.

```js
const O=[[1,0,0,0],[0,0,0,0],[0,0,2,0],[0,0,0,1]],Z=[[1,-1,1,0],[0,0,0,1],[0,0,2,-1],[0,0,0,1]],J=[[1,-1,1,0],[1,-1,0,0],[1,0,1,0],[1,0,0,0]],Q=[[0,0,0,1],[0,1,0,-1],[0,0,1,-1],[1,-1,-1,1]],I=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>+(i===j))),mul=(a,b)=>a.map(r=>b[0].map((_,j)=>r.reduce((s,v,k)=>s+v*b[k][j],0)));
const W=["","J","JJ","JJJ","JOZJ","JJZJ","JJJJ","JOOZJ","JJZZJ","JOZJJ","JJZJJ","JJJJJ"];
let X=100000,g=new Int32Array(X+1);g[1]=1;for(let u=2;u<=X;u++){let h=(u+1)>>1;g[u]=(u&1)?g[h]+h-(h&1):g[h]}
for(let w of W){let M=I;for(let c of w)M=mul({O,Z,J}[c],M);let A=mul(Q,M),[a,b,c,d]=[A[0][0],A[0][2],A[2][0],A[2][2]];if(Math.min(a,b,c)<0||d<1)throw Error("leading");
 let C=0;for(let i=0;i<10000;i++){let x=(i+.5)/10000,base=b*x+d,slope=a*x+c;C+=(slope?Math.log1p(slope/base)/slope:1/base)/10000}
 let count=0;for(let u=2;u<=X;u++){let row=[g[u],u&1,u,1].map((_,j)=>g[u]*A[0][j]+(u&1)*A[1][j]+u*A[2][j]+A[3][j]);for(let v=2;v<=Math.floor(2*X/u);v++)if(row[0]*g[v]+row[1]*(v&1)+row[2]*v+row[3]<=X)count++}
 console.log(w||"empty",count,C,count/(X*Math.log(X)));
}
```

## Archive lenses and next step

- [Fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354): separate the address and its normalized shape.
- [Basel moment versus packet coordinates](https://github.com/eliottcassidy2000/math/blob/f93477091486c02ba244ce88eb2148f7fa92d459/05-knowledge/hypotheses/HYP-2229-basel-pi-family-carrier.md): here the alternating Basel constant is a physical leading representation tariff.
- [Circle-method overlap correction](https://github.com/eliottcassidy2000/math/blob/004d06be589e2af64e883c990a9b532525ac2513/00-navigation/SESSION-LOG.md#L1-L25): count named pairs before inferring occupation.

The peer's [common-height square-root family](https://github.com/eliottcassidy2000/each-problem/commit/d2d4fe4b64d77c309803aac2a2fa09ec607382c4) likewise distinguishes a physical scalar witness count from full density. Here the first moment is logarithmic; the next question is whether a second moment or a uniform residue-sensitive lower bound can force a positive proportion of actual odd heights. The twelve-template all-target lemma remains open.
