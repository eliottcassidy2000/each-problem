# Independent audit and explicit arithmetic rate: S584 hidden common sum

30 December 2026. Reviewed [hidden common-sum theorem](https://github.com/eliottcassidy2000/each-problem/commit/3394ccbca95746102001e975d46a2b56c9d1e525). **Pass.** Prior theorem priority remains with its author. The following gives a new explicit base-A digit coupling error bound, strengthening the qualitative Weyl convergence for the actual primitive speed family. This is a volume theorem, not a maximum-clearance theorem.

## 1. Torus volume and exact loss

Let b=2θ with 0<b<1/2. The unsafe interval centered at zero has length b; its circular self-convolution is (b−||s||)_+, because the sum support does not wrap around the antipode. Writing the safe indicator f as one minus that unsafe indicator, the pair conditional safety is exactly
```
F(s)=(f*f)(s)=1−2b+(b−||s||)_+.
```
Conditional on Haar s, the x_i are independent, so the r pairs contribute F(s)^r, not a product of independently averaged pair probabilities. The torus visible volume I_r integrates F^r with density2 on d=||s||∈[0,1/2]; the augmented volume J_r omits d<b/2. On 0≤d≤b, F=1−b−d; on b≤d≤1/2, F=1−2b. Integrating gives exactly
```
I_r=(1−2b)^(r+1)+2[(1−b)^(r+1)−(1−2b)^(r+1)]/(r+1),
J_r=(1−2b)^(r+1)+2[(1−3b/2)^(r+1)−(1−2b)^(r+1)]/(r+1).
```
In particular I_2−(1−b)^4=b³(2/3−b)>0 in the full stated domain. And
```
I_2−J_2=2∫_0^(b/2)(1−b−d)^2 dd
       =b−(5/2)b²+(19/12)b³.
```
All signs and coefficients match. The higher-r ratio tends asymptotically to [(1−3b/2)/(1−b)]^(r+1), because the lower base (1−2b)^(r+1) terms divided by either leading base are exponentially smaller even after multiplication by r+1. Conditional hidden-runner unsafe probability therefore tends to one. This is not a claim about unmarked additive energy.

## 2. Exact primitive arithmetic realization

The bank a_i=A^i, b_i=A^(r+1)−A^i consists of positive distinct speeds for A≥3: the a_i are distinct and ≤A^r, the b_i are distinct and ≥A^(r+1)−A^r>A^r. All are divisible by A and a_1=A gives gcd exactly A. Divide all runners, including S=A^(r+1) if present, by A. The primitive bank is
```
S=A^r, x-speeds A^0,...,A^(r−1), partners S−A^i.
```
Dilation preserves uniform time volume by t→At modulo1. The source's Weyl argument is valid: any fixed nonzero integer character on the r+1 registers produces a nonzero polynomial in A of degree≤r after division, so its integral is zero for all sufficiently large A. Trigonometric approximation gives weak convergence, and visible/hidden safety boundaries form finitely many Haar-null hyperplanes. Nothing requires uniformity as r grows.

## 3. New explicit base-A coupling, uniform in theta

For uniform t∈[0,1), outside the null set of ambiguous digit expansions, write
```
t=0.d_0 d_1 d_2 ... (base A).
```
The digits d_0,...,d_r are independent uniform on {0,...,A−1}, since each prescribed digit cylinder has Lebesgue measure A^(-(r+1)). The actual ordered registers Z_i={A^i t}, i=0,...,r, each have first digit d_i. Independently draw V_i uniform on [0,1), and set
```
U_i=(d_i+V_i)/A.
```
Then U_0,...,U_r are independent Haar coordinates, and |Z_i−U_i|<1/A. This is an explicit coupling of the physical arithmetic registers and independent Haar, even at finite A; it does not assert the full actual real coordinates are independent.

For a circle safe indicator f(x)=1[||x||≥θ], its value at two points of circle distance≤ε can differ only when one point is within ε of one of the two boundary points ±θ. If that point is Haar, the probability is at most 4ε by the union bound on arc lengths. Every U_i and every U_r−U_i is Haar marginally. Direct registers differ by <1/A and pair-difference registers differ by <2/A in circle distance. Thus the visible joint indicators can differ only on an event of probability at most 4r/A+8r/A=12r/A. Including hidden sum U_r adds at most4/A. Therefore
```
|I_r^arith(A)−I_r| ≤ min(1,12r/A),
|J_r^arith(A)−J_r| ≤ min(1,(12r+4)/A).
```
The bound is uniform in θ and explicit in A,r, without a trigonometric approximation constant or unquantified convergence.

For conditional pressure, if A≥24r/I_r then I_r^arith(A)≥I_r/2>0. Since 0≤J_r≤I_r,
```
|J_r^arith(A)/I_r^arith(A) − J_r/I_r|
 ≤ 2(24r+4)/(A I_r).
```
Choosing A≥max(3,24r/I_r,2(24r+4)/(ε I_r)) therefore realizes the desired torus conditional ratio to additive ε on a literal primitive integer-speed bank. In particular an explicit diagonal sequence realizes vanishing or specified exponentially small conditional hidden-safe probability as r grows; A may need to grow exponentially, and no fixed height uniformity is asserted. At θ=1/n the bounds and exact volumes are rational and this choice of A is obtained by integer/rational comparison.

## 4. Independent finite arithmetic interval checks

For each actual speed s and θ=a/d, direct safe intervals are [((jd+a)/(ds)),(((j+1)d−a)/(ds))], j=0,...,s−1. Use the least common denominator of all ds, intersect sorted interval lists in exact BigInt arithmetic, and sum lengths. The following verifies the explicit coupling inequalities for 42 arithmetic banks with r=2,3,4, varying A and θ∈{1/6,1/14,2/11}, against the exact torus rational formulas. No floating arithmetic enters the asserted inequalities. Decimal ratios printed only for illustration.

```js
console.log((()=>{function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}
function rat(a,b){let g=gcd(a,b);return [a/g,b/g]}
function volume(speeds,a,d){let D=BigInt(d);for(let s of speeds){let v=BigInt(s)*BigInt(d);D=D/gcd(D,v)*v}let I=[[0n,D]];
for(let s of speeds){let m=D/(BigInt(d)*BigInt(s)),J=[];for(let j=0;j<s;j++){J.push([BigInt(j*d+a)*m,BigInt((j+1)*d-a)*m])}let out=[],i=0,k=0;while(i<I.length&&k<J.length){let l=I[i][0]>J[k][0]?I[i][0]:J[k][0],r=I[i][1]<J[k][1]?I[i][1]:J[k][1];if(l<r)out.push([l,r]);if(I[i][1]<J[k][1])i++;else k++}I=out}return rat(I.reduce((s,[l,r])=>s+r-l,0n),D)}
function torus(r,a,d){let k=BigInt(r+1),D=BigInt(d),A=BigInt(a),c=D-4n*A,den=k*D**k;return [rat(k*c**k+2n*((D-2n*A)**k-c**k),den),rat(k*c**k+2n*((D-3n*A)**k-c**k),den)]}
let rows=[],count=0,maxI=0,maxJ=0;for(let [r,As] of [[2,[3,8,16,32,64,128]],[3,[3,8,16,32]],[4,[3,5,7,11]]])for(let A of As)for(let [a,d]of [[1,6],[1,14],[2,11]]){let S=A**r,vis=[];for(let i=0;i<r;i++)vis.push(A**i,S-A**i);let I=volume(vis,a,d),J=volume([...vis,S],a,d),[i,j]=torus(r,a,d);let abs=n=>n<0n?-n:n,errI=rat(abs(I[0]*i[1]-i[0]*I[1]),I[1]*i[1]),errJ=rat(abs(J[0]*j[1]-j[0]*J[1]),J[1]*j[1]);if(errI[0]*BigInt(A)>errI[1]*BigInt(12*r)||errJ[0]*BigInt(A)>errJ[1]*BigInt(12*r+4))throw Error("rate");let f=x=>Number(x[0])/Number(x[1]);maxI=Math.max(maxI,A*f(errI));maxJ=Math.max(maxJ,A*f(errJ));count++;if(a===1&&d===14&&A===As[As.length-1])rows.push({r,A,I:f(I),J:f(J),i:f(i),j:f(j),errorI:f(errI),errorJ:f(errJ)})}
return {count,maxI,maxJ,rows};})());
```

All 42 pass. For θ=1/14, r=2,A=128 the exact arithmetic volume is approximately 0.542483 versus torus 0.541302, augmented 0.446260 versus 0.444849. For r=3,A=32 errors are about 0.002945 and 0.003260. These are sanity checks, not the justification for the rigorous rate.

**Scope:** exact marked common-sum torus volume and uniformly explicit approximation by a family of genuine distinct primitive integer speeds. A small augmented safe volume or conditional probability does not bound the maximum clearance of visible-only or augmented runners: a set can have arbitrarily small positive measure while still achieving a required clearance. No unrestricted Lonely Runner claim.
