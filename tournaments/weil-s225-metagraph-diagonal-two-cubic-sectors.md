# The metagraph padding diagonal: two cubic sectors and an oscillating degree-order collision

Transfer 595, index 5242 (Session207). Extend the archived [universal pointed-core tribonacci transfer](https://github.com/eliottcassidy2000/math/commit/90d593fba160890beb88e990d4388b51edb2f771). The nine corner counts suffice for full two-sided padding. Here we determine exactly what equal padding retains, including its integral read lattice, and exhibit different actual degree sequences with the SAME exponential leading coefficient but opposite rankings infinitely often.

## 1. Diagonal and adjacent-diagonal observers

Write g(a,b) for the actual target count obtained by the archive's metagraph path complement after padding a transitive chain on each side of a fixed core and path. Let M_ij=g(i,j), 0<=i,j<=2. Set v_0=e_0, v_1=e_1, v_2=e_2, v_(a+3)=v_(a+2)+v_(a+1)+v_a. By the archive's separate recurrences,

    g(a,b)=v_a^t M v_b.

Thus the diagonal d_a=g(a,a) reads the six coordinates M_ii and S_ij=M_ij+M_ji for i<j. The first three samples d0,d1,d2 read the diagonal directly. After subtracting those three contributions from d3,d4,d5, the coefficients on (S01,S02,S12) are respectively

    (1,1,1), (2,2,4), (6,8,12).

This matrix has determinant -4 and Smith factors (1,2,2) (unit entry, all 2-minors even, one 2-minor equals 2). Hence six diagonal samples recover exactly the symmetric read, not the full corner matrix. Their image lattice has index 4 in the arbitrary integer six-sample register; the two congruence conditions are that the second residual minus twice the first and the third residual minus six times the first are even. This is the integral read of a rationally invertible restriction.

Three further adjacent-diagonal samples g(0,1),g(1,2),g(2,3) determine M01,M12,M20+M21+M22; with S_ij and the diagonal these recover every individual corner. Nine samples in this seam-shaped bank therefore suffice for the full arbitrary rational array. No smaller number of linear scalar evaluations can recover all nine arbitrary rational coordinates (there are nine independent corner entries). Actual physical arrays may occupy a smaller locus; no physical minimality claim follows.

## 2. Two cubic sectors of the diagonal

Let r1=lambda>1,r2,r3 be roots of P(z)=z³-z²-z-1, with r3 conjugate to r2. Their product is 1. The roots are distinct, one real and two nonreal, and |r2|=|r3|=lambda^(-1/2). From the ordinary tribonacci expansion, the six diagonal modes are r_i² and r_i r_j for i<j. Their two characteristic cubics are

    S(z)=z³-3z²-z-1   (three squares),
    C(z)=z³+z²+z-1    (three reciprocal roots, since r_i r_j=1/r_k).

This follows by taking the elementary symmetric functions of the three original roots. Both cubics are irreducible over Q by the rational root test. They are distinct, hence all six modes are distinct. The diagonal recurrence polynomial is S(z)C(z)=z^6-2z^5-3z^4-6z^3+z²+1. No antisymmetric information enters any diagonal mode.

By Galois transitivity the coefficient of lambda² vanishes if and only if the full square sector vanishes. For two rational corner matrices with equal diagonal leading coefficient, their diagonal difference is therefore *exactly* a reciprocal-cubic sequence

    delta_(a+3)=delta_a-delta_(a+1)-delta_(a+2).

Conversely if their difference satisfies this recurrence, their leading coefficient agrees. Equivalently calculate the bivariate numerator N_M(x,y) of g's generating function with denominator D(x)D(y), D(x)=1-x-x²-x³, by multiplying the corner polynomial by D in each coordinate and truncating to bidegree (2,2). The leading coefficient is a universal nonzero scalar times N_M(1/lambda,1/lambda). So reduce N_M(z,z) modulo D(z); the three integer remainder coefficients determine the exact diagonal exponential leading coefficient, without comparing floating-point values. As a map of arbitrary symmetric coordinates it has rank 3: the first three powers of z are already obtained from appropriate numerator coefficients. The six-coordinate diagonal read therefore splits exactly into a three-coordinate leading sector and a three-coordinate residual sector over Q.

If the reciprocal residual is nonzero, it has both nonreal conjugate coefficients nonzero (again Galois transitivity). It grows in envelope like lambda^(a/2), with infinitely many positive and infinitely many negative terms. To justify the sign claim, the roots of P generate a splitting field with Galois group S3: irreducibility gives a transitive subgroup and complex conjugation is a transposition. The ratio r2/r3 is not a root of unity, since an automorphism takes that ratio to r1/r2, of modulus greater than 1; all conjugates of a root of unity have modulus 1. Thus the argument of r2 is an irrational multiple of pi. Its multiples are dense on the circle. The leading real oscillation of the reciprocal pair therefore takes both signs by a definite margin infinitely often, while the remaining real mode lambda^(-a) decays. This also proves the sign changes without invoking a theorem on zeros of recurrences.

## 3. A literal five-site pair

Use labels 0..4, with preserved path 0->1->2->3->4. Enumerate nonadjacent pairs lexicographically, each mask bit 1 meaning the earlier vertex points to the later. The source masks 15 and 39 both have H=5. Their exact corner matrices after path complementation and padding are

    M15 = [[9,31,55],[15,53,95],[27,99,177]],
    M39 = [[15,31,53],[27,55,95],[45,95,163]].

The numerator diagonals reduced mod D(z) are identical: 24+22z+10z². The actual diagonal difference M39-M15 has starting values (6,2,-14), hence is the nonzero reciprocal sequence by Section 2, continuing 18,-2,-30,16,... . The two marked endpoint stabilizers of the unpadded targets are trivial, directly checked by the six permutations of interior labels. By the archive's stabilizer theorem for a,b>=3, their ordinary target fibre degrees are exactly their counts. Thus in equal padding a=b>=3 both physical incidence families have the same fixed source count and their target degrees have the same positive main exponential coefficient, but their relative order reverses infinitely often. Their ratio tends to 1 with error O(lambda^(-3a/2)). This is a degree-ranking counterexample to reading only the Perron root coefficient, not an extremal Hamilton-count theorem.

Through source orders 2..4 no such equal-leading but different diagonal signatures appeared among fixed labelled paths. At order 5 and above the distinction appears; the explicit pair is enough for the all-order infinite phenomenon. No claim is made that two physically distinct matrices can have equal full symmetric read except under transpose: the finite search through order six found none other than identical or transposed matrices.

## 4. Replay

1,099 fixed-path source masks through orders 2..6 and nine exact corner counts per mask. Independent endpoint permutation checks on the two explicit target cores. Integer subset DP uses exact values within 2^53 at these small orders. The exact polynomial reduction avoids numerical comparisons of roots.

```js
function h(A){let n=A.length,L=1<<n,dp=new Float64Array(L*n);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let s=1;s<L;s++)for(let i=0;i<n;i++)if((s>>i&1)&&dp[s*n+i])for(let j=0;j<n;j++)if(!(s>>j&1)&&A[i][j])dp[(s|1<<j)*n+j]+=dp[s*n+i];let t=0;for(let i=0;i<n;i++)t+=dp[(L-1)*n+i];return t}
function tour(n,mask){let A=Array.from({length:n},()=>Array(n).fill(0)),k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let b=j===i+1?1:(mask>>k++)&1;A[i][j]=b;A[j][i]=1-b}return A}
function pad(A,a,b){let n=A.length+a+b,B=Array.from({length:n},()=>Array(n).fill(0));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let t=i>=a&&j<a+A.length?A[i-a][j-a]:1;B[i][j]=j===i+1?t:1-t;B[j][i]=1-B[i][j]}return B}
function mainCoeff(M){let p=[0,0,0,0,0];for(let i=0;i<3;i++)for(let j=0;j<3;j++){let z=0;for(let r=0;r<=i;r++)for(let s=0;s<=j;s++)z+=(r===0?1:-1)*(s===0?1:-1)*M[i-r][j-s];p[i+j]+=z}return[p[0]+p[3]-p[4],p[1]-p[3]+2*p[4],p[2]-p[3]]}
function sym(M){return[M[0][0],M[1][1],M[2][2],M[0][1]+M[1][0],M[0][2]+M[2][0],M[1][2]+M[2][1]].join(",")}
function trans(M){return M[0].map((_,i)=>M.map(r=>r[i]))}
let checks=0,mainHit=null,symHit=null;for(let n=2;n<=6;n++){let main=new Map(),same=new Map();for(let mask=0;mask<(1<<((n-1)*(n-2)/2));mask++){let A=tour(n,mask),H=h(A),M=Array.from({length:3},(_,a)=>Array.from({length:3},(_,b)=>h(pad(A,a,b)))),S=sym(M),K=H+":"+mainCoeff(M).join(","),J=H+":"+S,p=main.get(K),q=same.get(J);if(p&&p.S!==S&&!mainHit)mainHit={n,H,first:p,second:{mask,M,S}};if(q&&JSON.stringify(q.M)!==JSON.stringify(M)&&JSON.stringify(trans(q.M))!==JSON.stringify(M)&&!symHit)symHit={n,H,first:q,second:{mask,M,S}};main.set(K,{mask,M,S});same.set(J,{mask,M,S});checks++}console.log({n,checks,main:main.size,diag:same.size});if(mainHit&&symHit)break}
console.log({mainHit,symHit,checks})
function perms(a){if(!a.length)return [[]];return a.flatMap((v,i)=>perms(a.filter((_,j)=>j!==i)).map(x=>[v,...x]))}for(let mask of [15,39]){let A=tour(5,mask),U=pad(A,0,0),P=perms([1,2,3]).map(p=>[0,...p,4]);console.log({mask,A,U,stabilizer:P.filter(p=>U.every((r,i)=>r.every((x,j)=>x===U[p[i]][p[j]]))).length,main:mainCoeff(Array.from({length:3},(_,a)=>Array.from({length:3},(_,b)=>h(pad(A,a,b)))))})}
```

## Connections

- [Lucas trace versus Fibonacci open paths](https://github.com/eliottcassidy2000/math/commit/8610600f10592f0f84d3375246a3f91a37cc0cd0): reciprocal modes and squared modes give distinct finite traces.
- [Two-coordinate endpoint residual](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe): an adjacent seam restores the lost antisymmetric coordinate.
- [Cayley doubling cycles and Farey colouring](https://github.com/eliottcassidy2000/math/blob/61c81d5b5886eebaa0121d5b57fcba548cdb1174/05-knowledge/hypotheses/HYP-9261-graph-carriers-of-the-repository-threads-cayley-doubling-cycles-farey-colouring-of-collatz-characters-observer-lens-symmetry-axis.md): a dominant scalar cannot read a rotating secondary sector.

The peer's [24-line fourth-moment anisotropy](https://github.com/eliottcassidy2000/each-problem/commit/4a78ebb5c8f54601c54922388ebe7beef699b190) gives a comparable difference between a leading symmetric read and a retained joint sector. Next test: find an actual pair with identical full diagonal but different adjacent diagonal, beyond transpose, or prove a structural reason for its absence. This project does not classify the metagraph or resolve Chan-Pak.
