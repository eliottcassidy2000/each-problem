# S60: exact nonregular correction to regular triangle–pentagon cancellation

The [S60 archive receipt](https://github.com/eliottcassidy2000/math/commit/aef7d8714390088e3cdee60d4bee57832fe8e1e0) proves THM-155 for regular tournaments and explicitly asks for an algebraic proof and nonregular extension. Here is an all-order correction; no normal spectral decomposition or regularity needed.

Let T be any tournament of order n, A adjacency, S=A−A^T, s=S1 the named signed-score vector, v=Ss. Put a=||s||², b=||v||²; c_l counts directed simple l-cycles, o_i unordered distinct triangle pairs intersecting in i vertices, t_i number of triangles through site i, and L=(n²−1)/8, which is a real baseline even for even n.

**Theorem.**
c5+2o2 = n(n²−1)(n²−9)/160 + [b+(6−n²)a]/32.

Moreover t_i=L+(2v_i−s_i²)/8 and the archive's K=c5−2o1−2o2 satisfies
K=−3n(n²−1)(n²−9)/320 + [b+(2n²−9)a]/32 − Σ_i(t_i−L)².

Both equations hold at every n≥3, including even n. In particular at odd n≥5 the regular value of c5+2o2 is the exact maximum, attained ONLY by regular boards; the strict loss is at least (2n−7)a/32. This is a score-defect extremality result for this mixed observable, not Hamilton extremality.

Proof (algebraic trace): no closed walks of length four or five repeat a vertex, since that would split the walk into two closed walks of length≥3. For each directed edge i→j let λ=(A²)_(j,i), μ=(A²)_(i,j). Expanding A=(J−I+S)/2 gives μ−λ=(s_i−s_j)/2−1. Thus λ=μ+1 only in the equal-score case (the historical index's all-tournaments statement is false). But
tr(A⁴)=2Σ_(i→j) μλ=2Σ_(i→j) λ(λ−1)+Σ_(i→j) λ(s_i−s_j)=4o2.
The last score-weighted sum vanishes by telescoping over every oriented triangle. The first term counts precisely pairs sharing their unique common edge, twice via the binomial factor. Hence c5+2o2=(2 tr(A⁵)+5 tr(A⁴))/10 for all tournaments.

Set B=S−I, A=(B+J)/2, r_l=1^T B^l1. Odd skew moments vanish. Then
r0=n, r1=−n, r2=n−a, r3=−n+3a, r4=n−6a+b.
The trace of (B+J)^k containing j≥1 occurrences of J is exactly (k/j) times the sum over compositions l1+...+lj=k−j of ∏r_li (nonnegative lengths). Mark one of the j J letters and cyclically move it to the first slot; each based word is counted j times. For k=4,5 the contributions are respectively
T4=4r3+2(2r0r2+r1²)+4r1r0²+r0⁴;
T5=5r4+5(r0r3+r1r2)+5(r2r0²+r1²r0)+5r1r0³+r0⁵.
The purely B terms in tr(B⁵)+5tr(B⁴) cancel tr S⁴, and tr S²=−n(n−1) is fixed. Substituting the r's into T5+5T4 leaves the score-dependent part 5b+(30−5n²)a. The constant term (setting a=b=0 in the algebraic polynomial) is n(n²−1)(n²−9) in the unscaled combination, or n(n²−1)(n²−9)/16 for 2tr(A⁵)+5tr(A⁴). Since 2tr(A⁵)+5tr(A⁴)=[tr(B+J)^5+5tr(B+J)^4]/16, divide the score term by 160 for the theorem. The standard induced matrix norm bound ||S||₂≤n−1 follows from the absolute row/column sums, giving b≤(n−1)²a, hence the stated loss whenever n≥5.

For the local formula, if d_i=(n−1+s_i)/2, then t_i=Σ_(j∈O_i) d_j−binom(d_i,2) (out-neighbors' remaining arcs point into the in-shore). Substitute Σ_(j∈O_i)s_j=(−s_i+v_i)/2 to obtain t_i=L+(2v_i−s_i²)/8. Since Σ_i v_i=−a by antisymmetry, Σ_i(t_i−L)=−3a/8. The identity Σ_i binom(t_i,2)=o1+2o2 gives K=c5+2o2−Σ_i t_i(t_i−1). Insert the local formula, expand around L, and obtain the second stated correction.

## Independent exact replay
Exhaustively all labeled tournaments n=3..6, plus 10,000 reproducible pseudorandom boards at n=7,8; total 43,864 boards. Literally enumerate triangles, shared-edge incidence and directed 5-cycles rather than using the trace proof.
```js
function check(n,bits){
 let A=Array.from({length:n},()=>Array(n).fill(0)),p=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let h=(bits>>p++)&1;A[i][j]=h;A[j][i]=1-h}
 let S=A.map((row,i)=>row.map((x,j)=>x-A[j][i])),s=S.map(r=>r.reduce((a,b)=>a+b,0)),v=S.map(r=>r.reduce((a,b,j)=>a+b*s[j],0)),s2=s.reduce((a,b)=>a+b*b,0),s4=v.reduce((a,b)=>a+b*b,0);
 let tri=[],tv=Array(n).fill(0),e=new Int32Array(n*n);
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){if(A[i][j]*A[j][k]*A[k][i]+A[i][k]*A[k][j]*A[j][i]){tri.push((1<<i)|(1<<j)|(1<<k));tv[i]++;tv[j]++;tv[k]++;for(let [u,w] of [[i,j],[i,k],[j,k]])e[u*n+w]++}}
 let ov2=0;for(let k of e)ov2+=k*(k-1)/2;
 let ov1=tv.reduce((a,b)=>a+b*(b-1)/2,0)-2*ov2;
 let c5=0;function rec(root,last,mask,d){if(d===5){c5+=A[last][root];return}for(let j=root+1;j<n;j++)if(!(mask&(1<<j))&&A[last][j])rec(root,j,mask|(1<<j),d+1)}
 for(let root=0;root<n;root++)rec(root,root,1<<root,1);
 let L=(n*n-1)/8,C=n*(n*n-1)*(n*n-9)/160,cor=(s4+(6-n*n)*s2)/32;
 if(Math.abs(c5+2*ov2-C-cor)>1e-7)throw Error('c5');
 let K=c5-2*ov1-2*ov2,base=-3*n*(n*n-1)*(n*n-9)/320,corK=(s4+(2*n*n-9)*s2)/32-tv.reduce((a,b)=>a+(b-L)**2,0);
 if(Math.abs(K-base-corK)>1e-7)throw Error('K');
 for(let i=0;i<n;i++)if(tv[i]!==L+(2*v[i]-s[i]**2)/8)throw Error('local');
 if(n>=5&&s2>0&&!(cor<0))throw Error('max')
}
let N=0;for(let n=3;n<=6;n++){for(let b=0;b<2**(n*(n-1)/2);b++)check(n,b);N+=2**(n*(n-1)/2)}
let state=123456789;for(let i=0;i<10000;i++){state=(Math.imul(1664525,state)+1013904223)>>>0;check(i%2===0?7:8,state);N++}console.log(N);
```

The nonregular term involves one extra named score response Ss, not even the entire named score vector alone. Explicitly at n=5 encode arcs i→j (i<j) by ascending lexicographic pair bits, 1 meaning i→j. Boards with words 12 and 41 both have s=(0,−2,0,0,2), but v=(4,−2,−4,−4,−2) and (0,−2,−4,0,−2), respectively. Thus b=56 versus 24 and c5+2o2=9 versus 8. The two named score classes are literally the same. Compare [all-order mixed triangle–pentagon disjointness](https://github.com/eliottcassidy2000/each-problem/commit/b822eb059736ee84a09999ec7f8fc2be3d833107). No claim about all Hamilton count extremizers.
