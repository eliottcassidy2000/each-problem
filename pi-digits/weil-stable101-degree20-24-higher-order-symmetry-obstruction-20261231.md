# Transfer 764: degree 20–24 stable 101 phases cannot have higher-order affine equivariance

Frozen source: [stable phase degree16 prime-square filtration](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_stable_phase_degree16_prime_square/README.md). The source excludes the 101 channel through degree16. Littlewood's [degree17–19 histogram and full affine-asymmetry theorem](https://github.com/eliottcassidy2000/each-problem/commit/4bce6c20e6d421da6f2bc8aefff6a9f02bc15787) already gives the four possible histograms there and excludes all nontrivial affine equivariance. Here we extend the histogram and higher-order symmetry obstruction through degree24.

Let A={0,1,9,10,11,90,91,92,100} in F_101. Let F be a nonconstant polynomial mapping the whole field into A, F(0)=0 and degree 20≤d≤24. Every fiber count n_a≤d, n_0≥1, total 101. Moments k=0..4 vanish mod101 (degree 4d≤96<100). The nullspace of the rank-5 Vandermonde matrix is exactly
    n_a = w_a(U+V a+W a²+Z a³) mod101
where w=(25,96,24,96,24,24,96,24,96) in displayed A order; each vector comes from Lagrange interpolation's vanishing leading coefficient, and dimension is four.

### Exact frequency census
Allow entries ≤24, n_0≥1, total 101. There are exactly 620 possible vectors; counts by their largest entry 16,17,18,19,20,21,22,23,24 are 4,18,8,42,57,91,150,118,132, respectively. Thus cumulative counts for d20..24 are 129,220,370,488,620. This is a necessary moment constraint, not a polynomial-existence census. Of the 620 vectors, 608 have trivial affine output-symmetry group, 10 have precisely ±identity, and 2 have group {1,10,−10,−1} (all centered at zero). The last two are
    (1,20,5,20,5,5,20,5,20),
    (21,16,4,16,4,4,16,4,16).
These are verified by mapping two fixed distinct values of positive fiber to every ordered pair of distinct occupied values and comparing the whole histogram.

### No nontrivial higher-order affine symmetry at degree ≤24

Suppose F(gx)=h(Fx) for affine permutations g,h of the field. The output h preserves the full histogram, so it is one of the scalar maps above. Nonidentity translations g have order101; then h=identity and transitivity forces F constant. Any remaining g is dilation about a center, order dividing100. If its order is greater than 2, some power has order 4 or 5, still with a scalar h on output.

For order 5 the output action must be identity. All fibers except the center value are divisible by5. Of the 620 histograms only the first order-four-symmetric histogram above meets that residue requirement, and the center value must be zero. Similarly, for input order4/output identity there is exactly one profile with all counts divisible by4 except one congruent1 (the second displayed histogram); again the center output is zero. Nonidentity output action fixes only zero, so the center is zero in these cases too.

Translate the input center to zero. For an order-k dilation the polynomial is x^r G(x^k) with (k,r)=(5,5) or (4,1),(4,2),(4,3),(4,4), where r=k represents invariance with zero constant term, and other r represent the possible output eigenvalues. This follows by comparing coefficients, since degree≤24<101 and equality on all 101 inputs is polynomial equality. Each G has degree at most floor((24−r)/k). Use primitive root 2 of F101; representatives x_i=2^i for i=0..100/k−1 have pairwise distinct x_i^k. Values on the first t=floor((24−r)/k)+1 representatives, each in A, uniquely determine G. For each of the 9^t words interpolate and test remaining representatives; scalar h preserves A, so this checks the full domain. Only the zero polynomial survives in **each of the five classes**, from 2,132,325 candidate words and 2,340,580 actual interpolation-row checks. Thus any hypothetical degree20..24 phase has at most an order-two input equivariance (reflection), unlike the simple order-four constructor at degree25, which already supplies examples. Reflections and genuinely asymmetric phases are not excluded by this result.

## Replay
```js
const p=101,A=[0,1,9,10,11,90,91,92,100],w=[25,96,24,96,24,24,96,24,96],mod=x=>(x%p+p)%p;
function pow(a,k){let s=1;while(k){if(k&1)s=mod(s*a);a=mod(a*a);k>>=1}return s}
const inv=x=>pow(mod(x),99);
let prof=[],P=A.map((a,i)=>[w[i],mod(w[i]*a),mod(w[i]*a*a),mod(w[i]*a*a*a)]);
for(let n0=1;n0<=24;n0++){let u=mod(inv(w[0])*n0);for(let v=0;v<p;v++)for(let z=0;z<p;z++)for(let t=0;t<p;t++){let sum=n0,n=[n0];for(let i=1;i<9;i++){let c=P[i],x=mod(c[0]*u+c[1]*v+c[2]*z+c[3]*t);if(x>24||sum+x>101){sum=-1;break}sum+=x;n.push(x)}if(sum===101)prof.push(n)}}
let H={},sym={};for(let n of prof){let mx=Math.max(...n);H[mx]=(H[mx]||0)+1;let a=A.filter((_,i)=>n[i]),x=a[0],y=a[1],f=Array(p).fill(0);A.forEach((v,i)=>f[v]=n[i]);let sy=[];for(let u of a)for(let v of a)if(u!==v){let c=mod((v-u)*inv(y-x)),d=mod(u-c*x);if(f.every((z,k)=>z===f[mod(c*k+d)]))sy.push([c,d])}let key=JSON.stringify(sy.sort((a,b)=>a[0]-b[0]||a[1]-b[1]));sym[key]=(sym[key]||0)+1}
console.log(H,sym);
for(let k of [4,5])console.log(k,prof.filter(n=>n.filter(x=>x%k!==0).length===1&&n.some(x=>x%k===1)));
if(new Set(Array.from({length:100},(_,i)=>pow(2,i))).size!==100)throw Error("primitive");
for(let [k,r] of [[4,4],[5,5],[4,1],[4,2],[4,3]]){
 let t=Math.floor((24-r)/k)+1,N=100/k,x=Array.from({length:N},(_,i)=>pow(2,i)),w=x.map(z=>pow(z,k));
 let L=x.slice(t).map((z,j)=>{let u=w[j+t];return Array.from({length:t},(_,i)=>{let a=pow(z,r),b=pow(x[i],r);for(let l=0;l<t;l++)if(l!==i){a=mod(a*(u-w[l]));b=mod(b*(w[i]-w[l]))}return mod(a*inv(b))})});
 let count=0,checks=0;
 for(let n=0;n<9**t;n++){let v=n,ys=[];for(let i=0;i<t;i++){ys.push(A[v%9]);v=Math.floor(v/9)}let ok=true;for(let l of L){checks++;let z=mod(l.reduce((a,c,i)=>a+c*ys[i],0));if(!A.includes(z)){ok=false;break}}if(ok){count++;if(ys.some(Boolean))throw Error("nonzero")}}
 console.log(k,r,t,count,checks);
}
```

Archive roots: [primitive-mode Vandermonde certificate](https://github.com/eliottcassidy2000/math/commit/3e7730fca6ef7d6a5b9d77d49a1f05ca3adb22dc), [tilted Vandermonde pair trade](https://github.com/eliottcassidy2000/math/commit/5ebcba80a4725667ea5baea6be05b944e9b77138), [nine shortest marked wheel clocks](https://github.com/eliottcassidy2000/math/commit/1bbcca34180c3620962edc529e6b2a40e267afa5). The [peer exact Hasse ghost tariff](https://github.com/eliottcassidy2000/each-problem/commit/21a8799a894a797dcf55d32121db1acb8b7c5a29) similarly clarifies what moment constraints forget. Here the coefficient reconstruction succeeds only under the specified symmetry. No complete exclusion of the pointwise 101 channel beyond degree16, and no pi-specific approximation supply, is claimed.
