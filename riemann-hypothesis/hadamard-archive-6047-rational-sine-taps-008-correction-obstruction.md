# Rational sine taps and a larger certified frequency box: 0.008 correction fails

**Using ordinary RH as the input in the archived theorem**, the prime-area difference A(p)−(25/24)²A(24p/25) is strictly below −0.008 p^(3/2) at infinitely many primes. The former ten-phase lower obstruction was 0.006, while the sufficient 0.049 upper correction remains unchanged. No linear independence conjecture on ordinates is used.

Sources: [ten-phase sine-tap obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/rh_24_25_sine_tap_obstruction_20261209/README.md), [24/25 gap-debt calibration](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/rh_24_25_correction_and_prime_gap_debt_20261209/README.md), [S6043 complementary Jacobi ladder](https://github.com/eliottcassidy2000/each-problem/commit/41c5e517c2819d840fcc3b07b57819f8fe98c1a8). The new step is a rational-tap autocorrelation and a meet-in-middle certificate that enumerates only near collisions, while accounting for every frequency slot. Compare [Boxeph's named-conductor envelope](https://github.com/eliottcassidy2000/each-problem/commit/f856a7f2171c47c2c82279f3ac0da620df781cc5): the named mixed channels are charged individually, not by an aggregate worst-case budget.

## Data and certificate

Use the same g(t)=2(z−1)/3+2Re Σ a_γ e^(iγt), z=√(25/24), h=log(25/24), a_γ=(z−e^(iγh))/((1/2+iγ)(3/2+iγ)). The source's absolute convergence and prime-knot normalized o(1) error are inherited.

For the first ten ordinates choose lengths K=(10,7,6,5,4,4,4,3,3,2). The integer taps v in the replay approximate sine taps, but are treated as exact integers: factor W_i(θ)=|Σ_j v_je^(ijθ)|²/Σ v_j² has mean one and Fourier coefficients C_i(l)=Σ v_j v_(j+l)/Σ v_j². Choose its phase to anti-align the first harmonic. Product W≥0. Its support box of differences has 629,053,425 slots and maximum frequency 1066.856713595 according to the [Odlyzko ordinates](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/zeros1). Take the first 704 entries, including the first one beyond that height, 1067.418860121. At 3 billionths precision per ordinate, maximum error of any comparison is ≤3(38+1)=117 billionths. Enlarge to 200. There is no nonzero difference within 200 of zero, and exactly 59 higher/mixed difference vectors within 200 of a positive zero, in addition to the ten first harmonics. This is an interval exclusion, not a claim that those 59 are exact coincidences. Each is charged adversely.

Instead of enumerating the entire product, split coordinates into two groups with 29,925 and 21,021 vectors. For each positive target zero or zero itself, sort partial sums; scan the first list and maintain the lower endpoint in the second list for the moving interval [target−s−200,target−s+200]. Both lists use exact safe integer billionths. The pointer is monotone and all sums in range are visited. The apparent 629-million-sized frequency box is thus checked by a sorted two-list merge per target, retaining vectors and hence actual autocorrelations, as in the named seam principle.

For the first harmonics use
    2|a_γ| ≥ 4.04 sin(γh/2)/(γ²+5/4).
Here sqrt(z)>1.01 and the denominator bound is AM–GM. Replace γ by its mil-floor in the sine argument, γ by its mil-ceiling in the denominator, and h by .04082199450 (strict lower bound from the atanh series). Sine is increasing at these first ten arguments, which are below π/2. Use degree-seven alternating Taylor lower bound. For adverse mixed terms bound 2|a_γ|≤4.05/floor(γ)², multiplying the exact rational autocorrelations instead of the old sup-norm tap bound. All relevant target enclosures stay inside their indicated integer bins.

At fixed denominator 10^22 the sum of directed lower harmonic terms is 218449102912477683938; the adverse upper sum is 624681228394423986. Constant bias ≤0.013748. The negative mean margin is therefore >0.0080344421684083. Since W≥0 and its mean is 1, g must take values below −0.008034. Absolute convergence implies such values recur on fixed-width log intervals arbitrarily far out, with loss at most .00001. PNT puts actual p in those intervals for λX=p, and the inherited normalized error is eventually <.00002. This proves the stated .008 failure. All six explored supports use a similar certificate; only the best one is claimed.

## Replay

Run Node with the public ordinates file zeros1 (the linked source); do not replace certified intervals with phase fits.

```js
const fs=require("node:fs"),assert=require("node:assert/strict");
const Z=fs.readFileSync(process.argv[2],"utf8").trim().split(/\r?\n/).slice(0,704).map(s=>{let [a,b]=s.trim().split(".");return +a*1e9 + (+b.padEnd(9,"0"));});
assert.equal(Z.at(-1),1067418860121);
assert(Z.every((z,i)=>Number.isSafeInteger(z)&&(!i||Z[i-1]<z)));
const G=Z.slice(0,10),K=[10,7,6,5,4,4,4,3,3,2];
const H=K.reduce((a,b,i)=>a+(b-1)*G[i],0);
assert.equal(H,1066856713595);assert(3*(K.reduce((a,b)=>a+b-1,0)+1)<200);
let sets=[[],[]],size=[1,1];
for(let i=0;i<K.length;i++){let a=size[0]<=size[1]?0:1;sets[a].push(i);size[a]*=2*K[i]-1}
function list(s){let arr=[];function rec(j,sum,code){
 if(j===s.length){arr.push({sum,code});return}
 let i=s[j],r=K[i]-1;for(let v=-r;v<=r;v++)rec(j+1,sum+v*G[i],code*(2*r+1)+v+r);
 }rec(0,0,0);return arr.sort((a,b)=>a.sum-b.sum)}
function decode(s,c,v){for(let j=s.length-1;j>=0;j--){let i=s[j],r=K[i]-1;v[i]=c%(2*r+1)-r;c=Math.floor(c/(2*r+1));}}
let A=list(sets[0]),B=list(sets[1]),bad=[],axis=0,zero=0;
assert.equal(A.length*B.length,629053425);
for(let t of [0,...Z.filter(z=>z<=H+200)]){
 let lo=B.length;
 for(let x of A){
  while(lo>0&&B[lo-1].sum+x.sum>=t-200)lo--;
  for(let j=lo;j<B.length&&B[j].sum+x.sum<=t+200;j++){
   let v=Array(K.length);decode(sets[0],x.code,v);decode(sets[1],B[j].code,v);
   let l=v.reduce((a,b)=>a+Math.abs(b),0);
   if(l===0){assert(t===0);continue}if(t===0){zero++;continue}
   if(l===1){axis++;continue}bad.push({t,v});
  }
 }
}
assert.equal(zero,0);assert.equal(axis,10);assert.equal(bad.length,59);
const base={10:[281733,540641,755750,909632,989821,989821,909632,755750,540641,281733],
7:[382683,707107,923880,1000000,923880,707107,382683],
6:[433884,781831,974928,974928,781831,433884],
5:[500000,866025,1000000,866025,500000],
4:[587785,951057,951057,587785],3:[707107,1000000,707107],2:[866025,866025]};
let C=K.map(k=>{let a=base[k].map(BigInt);return a.map((_,l)=>[a.slice(0,a.length-l).reduce((s,x,j)=>s+x*a[j+l],0n),a.reduce((s,x)=>s+x*x,0n)])});
const D=10n**22n;let low=0n,up=0n;
for(let i=0;i<G.length;i++){
 assert(G[i]%1e6>3&&G[i]%1e6<1e6-3);
 let [P,Q]=C[i][1],lo=BigInt(Math.floor(G[i]/1e6)),hi=lo+1n;
 let X=lo*408219945n,Y=2000n*10000000000n;
 let s=5040n*X*Y**6n-840n*X**3n*Y**4n+42n*X**5n*Y**2n-X**7n;
 low+=D*101n*P*s*1000000n/(25n*Q*5040n*Y**7n*(hi*hi+1250000n));
}
for(let x of bad){assert(x.t%1e9>200);
 let n=405n,d=100n*BigInt(Math.floor(x.t/1e9))**2n;
 for(let i=0;i<C.length;i++){let [P,Q]=C[i][Math.abs(x.v[i])];n*=P;d*=Q;}
 up+=(D*n+d-1n)/d
}
let margin=low-up-D*13748n/1000000n;
assert.equal(low,218449102912477683938n);
assert.equal(up,624681228394423986n);
assert(margin>D*8034n/1000000n);
console.log({size,zero,axis,bad:bad.length,low:String(low),up:String(up),margin:String(margin)});
```

The support allocation and approximate tap choices were exploratory; only the replay's directed rational arithmetic and enclosure scan certify the inequality. This is not a proof of the raw positive sign (which is false on the inherited RH input), nor a construction of the optimal correction.
