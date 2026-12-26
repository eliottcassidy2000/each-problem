# Real hyperbolic associator: exact rank-two gate and optimal error-correcting probes

**Transfer 790/5413, index 526. PROVED, scoped.** [Opus S90bd](https://github.com/eliottcassidy2000/math/commit/f87458af6eb52145970dd49ec9382618dae3e78c) proposed a doubling dimension ladder and a separate k-nacci memory ladder. The correct interpretation of its conjugated quotient is the same real hyperbolic Möbius addition in every normed division algebra, not a new associative formal group. We prove a sharp marked information tariff giving the numerical ladder 0,1,3,7 for real dimensions 1,2,4,8.

## 1. The actual law and its rotation plane

On the open unit ball in R^d define
[
xoplus y=((1+2c+B)x+(1-A)y)/D,
quad A=|x|^2, B=|y|^2, c=x\cdot y, D=1+2c+AB.
]
Here and below scalar/vector division is ordinary real division. This is standard Möbius addition (see [Ungar's vector extension](https://cmuc.karlin.mff.cuni.cz/pdf/cmuc0802/ungara.pdf)). For the normed division algebras R,C,H,O the expression (x+y)(1+bar(x)y)^(-1) gives exactly this law. Indeed any two elements generate an associative subalgebra (alternativity), and x bar(y) x=2cx−Ay, from x bar(y)+y bar(x)=2c. Multiply numerator by 1+bar(y)x; the other terms are y bar(y)x=Bx. Denominator is the real norm squared D>0. Thus this quotient does not depend on a choice of imaginary multiplication table after the dot product is specified.

Write L_x(z)=x⊕z. Standard hyperbolic ball translations are isometries with L_x^(-1)=L_(-x). Define the normalized association transport
G=L_(-(x⊕y)) L_x L_y.
It fixes 0, hence is an orthogonal map; equivalently x⊕(y⊕z)=(x⊕y)⊕Gz. Define K=yx^T−xy^T and Δ=AB−c². Then exactly
[
G=I+2K^2/D-2(1+c)K/D.
]
If Δ=0 this is the identity. Otherwise G rotates only the plane P=span(x,y), with angle θ given by cosθ=1−2Δ/D, sinθ=−2(1+c)√Δ/D in the orientation from x toward y. It fixes P-perp pointwise. Proof: in P identify x,y with complex numbers in an oriented orthonormal chart. The scalar disk maps compose with rotation factor (1+x bar(y))/(1+bar(x)y), giving the cosine and sine. Off P, the vector law shows each L_x or L_y scales the component orthogonal to P by a positive scalar; their composition G does likewise. Since G is orthogonal, that scalar is one. Now K²=−Δ times the projector onto P, yielding the formula. The norm of Kz is √Δ times the projection norm of z.

In particular for independent x,y the two association orders agree at z iff z is orthogonal to P, not iff all three vectors are collinear. The largest associative subloop is at most a diameter: if two independent members occur, taking z=x contradicts associativity, while every diameter is associative by tanh addition. Likewise there is no global injective additive arctanh linearization in dimension≥2.

Every simple oriented plane rotation of angle |θ|<π is realizable by such G, with nontrivial angles precisely when Δ>0. Its angle satisfies
sin²(θ/2)=Δ/D≤AB,
because AB D−Δ=(c+AB)². Equality occurs exactly at c=−AB. For prescribed θ choose |x|=|y|=sqrt(sin(|θ|/2)) and c=−AB, in the oriented plane (or swap their order for opposite angle). The maximum |θ| when both norms are bounded by ρ<1 is 2 asin(ρ²), attained. No single pair gives a half-turn.

## 2. Exact marked testing and error-correction cost

Model: the pair is hidden, the normalized rotation G is accessible by querying Gz for prechosen ball points z. The same yes/no identity read is obtained by checking the two raw association orders at z. Assume d≥2. With fixed queries and t adversarial errors plus e marked erasures, the minimum number for either detecting G=I or recovering the entire G is
[
m=d-1+2t+e.
]
For zero errors this is 1,3,7 at dimensions 2,4,8; dimension 1 needs no probes. This is a *geometric information budget*, not real Bott/K-theoretic periodicity.

Proof: any distinct G,H in SO(d) agree only on the fixed space of H^(-1)G, nonidentity orientation-preserving orthogonal, of dimension at most d−2 (a single eigenvalue −1 would reverse orientation). Choose a full-spark bank: every d−1 probes independent, e.g. distinct moment-curve directions scaled into the ball. At most d−2 reads can coincide, giving minimum Hamming distance ≥m−d+2. Hence unique nearest feasible recovery under 2t+e<distance. The identity/nonidentity binary error test has the same guarantee. Conversely select any d−2 probes (or all if fewer), and choose a plane orthogonal to their span. A nontrivial realizable simple rotation of that plane agrees with the identity there; its Hamming distance from identity is at most max(0,m−d+2). If that is ≤2t+e, erase up to e differing entries then split the remaining disagreements between two adverse transcripts. No decoder can distinguish them, even with real-valued vector reads. The noiseless adaptive lower bound also follows from the all-identity transcript: before d−1 queries a hidden perpendicular plane survives. The noisy/adaptive problem is not asserted.

## 3. Sharp energy tariff even for physical raw distances

For a bank z_i, set S=Σ z_i z_i^T and E=tr S. If G has angle θ and plane P, its normalized measured displacement obeys
[
Σ |Gz_i-z_i|²=4\sin²(θ/2)\operatorname{tr}(P_P S).
]
The raw hyperbolic association distance h_i is the distance of Gz_i and z_i, because the common L_(x⊕y) is an isometry. The ball distance formula gives cosh h_i−1=2|Gz_i−z_i|²/(1−|z_i|²)², so the normalized squared displacement is exactly recovered from a scalar physical distance with known probe radius. These scalar distances lose orientation sign, unlike the vector reads.

The worst plane captures exactly the sum of the two smallest eigenvalues of S (diagonalize and minimize the trace of a rank-two projector). With at most m probes of total squared norm E, the optimal worst-plane mass is 0 for m≤d−2, E/(d−1) for m=d−1, and 2E/d for m≥d. Indeed the rank constraint in the middle case gives one zero and the least positive eigenvalue≤E/(d−1); in the full-rank case the two smallest average≤E/d. Orthonormal probes with equal squared norm on a (d−1)-flat or the whole space attain the respective bounds (take E small enough that every probe is inside the ball). With a fixed cap ρ on norms the same constructions apply when admissible; if m>d distribute weights over repeated axes while respecting the cap if possible. This demonstrates why dimension doubling raises the marked channel count even when the rotation is rank two.

## 4. Source audit of the perpendicular trace ladder

For a real k×k companion M and d-component vector states, the real-linear extension is M⊗I_d. Its actual trace is d tr(M^n), characteristic polynomial det(tI−M)^d, determinant det(M)^d. The normalized trace (divide by d over characteristic zero) keeps the old Mersenne numbers, but the ordinary integral trace does not. Mod 2^a, multiplying the scalar trace by d=2^j loses exactly j bits when a>j (and every bit when a≤j). This is a literal product structure, not a new quaternionic or octonionic matrix determinant. The real hyperbolic ball exists for all d; the exceptional Cayley hyperbolic plane is 16 real dimensional, not this constant-curvature 8-ball. Quaternionic hyperbolic line is a special rank-one space, but calling the 4-ball the quaternionic hyperbolic *plane* is incorrect. The division algebra list ends at 8, whereas Bott periodicity concerns a different stable algebraic/topological operation. Nothing here says a Mersenne iteration must remain prime or recovers forbidden tournament Hamilton values.

## Replay (exact rational arithmetic)
1050 gyro identities and displacement formulas in dimensions 1,2,3,4,5,8,16, plus 600 direct Cayley–Dickson quotient checks for dimensions 1,2,4,8. Vectors represented with common integer denominator, so no floating rotations required.
```js
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),sc=(a,k)=>a.map(x=>x*k),neg=a=>sc(a,-1n),gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
function norm(a,d){let g=a.reduce((g,x)=>gcd(g,x),d);return [a.map(x=>x/g),d/g]}
function plus([a,A],[b,B]){let aa=dot(a,a),bb=dot(b,b),ab=dot(a,b),D=A*A*B*B+2n*A*B*ab+aa*bb;return norm(add(sc(a,A*B*B+2n*B*ab+A*bb),sc(b,B*(A*A-aa))),D)}
function same([a,A],[b,B]){return a.every((x,i)=>x*B===b[i]*A)}
function gyr([a,A],[b,B],[z,Z]){let ab=dot(a,b),D=A*A*B*B+2n*A*B*ab+dot(a,a)*dot(b,b);let K=c=>sub(sc(b,dot(a,c)),sc(a,dot(b,c))),k=K(z),kk=K(k);return norm(sub(add(sc(z,D),sc(kk,2n)),sc(k,2n*(A*B+ab))),Z*D)}
const conj=a=>a.map((x,i)=>i?-x:x),mul=(a,b)=>{if(a.length===1)return [a[0]*b[0]];let n=a.length/2,x=a.slice(0,n),y=a.slice(n),z=b.slice(0,n),w=b.slice(n);return sub(mul(x,z),mul(conj(w),y)).concat(add(mul(w,x),mul(y,conj(z))))};
let s=91823;function rnd(){s=(Math.imul(s,1664525)+1013904223)>>>0;return BigInt(s%15-7)}
for(let d of [1,2,3,4,5,8,16])for(let i=0;i<150;i++){let M=BigInt(10*d),a=Array.from({length:d},rnd),b=Array.from({length:d},rnd),z=Array.from({length:d},rnd),x=[a,M],y=[b,M],w=[z,M],xy=plus(x,y),G=gyr(x,y,w),raw=plus(x,plus(y,w));if(!same(raw,plus(xy,G)))throw Error("gyro");if(!same(plus([neg(xy[0]),xy[1]],raw),G))throw Error("inverse");let dz=sub(sc(G[0],M),sc(z,G[1])),D=M**4n+2n*M*M*dot(a,b)+dot(a,a)*dot(b,b),kz=sub(sc(b,dot(a,z)),sc(a,dot(b,z)));if(dot(dz,dz)*D!==4n*dot(kz,kz)*G[1]**2n)throw Error("energy");if([1,2,4,8].includes(d)){let T=mul(conj(a),b);T[0]+=M*M;let out=norm(sc(mul(add(a,b),conj(T)),M),dot(T,T));if(!same(xy,out))throw Error("alg")}}
```

Three archive lenses: [Cayley–Dickson tower](https://github.com/eliottcassidy2000/math/blob/a45d58b1645fe8fbf2c06ccbe3e50c4622d22813/04-computation/cayley_dickson_tower_s125.py) distinguishes multiplication laws; [hypercomplex Cayley](https://github.com/eliottcassidy2000/math/blob/a45d58b1645fe8fbf2c06ccbe3e50c4622d22813/04-computation/cayley_hypercomplex_s116i.py) separates bracketing from phase; [orbit-sheaf monodromy rigidity](https://github.com/eliottcassidy2000/math/blob/a45d58b1645fe8fbf2c06ccbe3e50c4622d22813/05-knowledge/hypotheses/HYP-2127-orbit-sheaf-monodromy-rigidity.md) motivates testing the named transport. The peer's [six-dimensional five-tournament orientation polytope](https://github.com/eliottcassidy2000/each-problem/commit/fc06a6cf6034740fb17c7196a15e7eafa22b9aff) similarly distinguishes a combinatorial support from its full orientation space. The next question is the sharp scalar distance bank for recovering the un-oriented plane rather than merely detecting its presence; scalar readings cannot recover the sense of rotation.
