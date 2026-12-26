# Plasma half-arc checker: refined correction product and a 55-site separation threshold

Read the complete pinned [half_arc.py](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/checks/half_arc.py) and numerical proof in [conditional_starts.tex](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/conditional_starts.tex), especially conditional_high, conditional_integral and conditional_product_bound. Their analytic sparse-values lemma and parity bijection are inherited; the numerical checks and rounding changes below are independently established.

## Refined integer replay

The small-departure recursion at B=2^22 reproduces all 2,097,152 upper registers, maximum 5,382,204,534 first at odd start 993 and longest time 228. For the middle block B<=x<A=2^32, the same ten-step lifting method independently tested 124,744,620 unresolved integer starts; latest sampled success was 470 (214 wide-integer conversions). Every initial success covers its complete congruence class by the exact slope check. Thus in the source's proof of the middle reciprocal estimate, replace the looser 1020 by 470; the bound is 9*470/(3B), not an empirical average.

For the high part use a grid with 4096 subdivisions per octave and cap 7*2^19 instead of 256 and 7*2^20. The two updates are nondecreasing, rounding down, and preserve the base 7. The inequalities Z_(l+1)>=Z_l, even charge and odd charge in conditional_high remain unchanged; the only boundary cost is now (7*2^19+1)/(3A). In particular the upper bound produced by the word-count DP is valid with this new grid, not a sampling approximation.

Replace the logarithm upper bound with

    ln((1+t)/(1-t)) <= 2[t+t^3/3+t^5/5+t^7/(7(1-t^2))], 0<=t<1,

obtained by bounding the remaining positive series by a geometric series. All divided quantities in the replay are integers; the ceiling at each time is preserved. HORIZON=500 as in the source. The original 256/20/cubic checker independently reproduces 164,027,188,104 trillionths. The refined 4096/19/septic checker gives 161,019,681,122 trillionths.

Thus the high reciprocal sum is <0.161321 (original <0.165). Adding the refined middle bound yields s<0.161656579. Let R=5382204534/2^32. For P=14731/10000, the exact atanh lower bound with t=(P-R)/(P+R) gives log(P/R)>=2(t+t^3/3+t^5/5)>s, verified by integer cross multiplication below. Consequently the product of the distinct odd-departure factors >1 is less than **1.4731**, strengthening 40/27. The single departure from 1 still has factor 4/3. No improvement of the range verified to converge (2^32) is claimed; no inference about unrestricted Collatz.

## First-visit separation

In the source's first-visit count separation proof, all starts with different count pairs at dates in a block of a+b consecutive dates have larger/smaller ratio > (3/2)/P. For consecutive shortcut dates in particular this becomes >15000/14731=1+269/14731. But adjacent starts x,x+1 with x>=55 have (x+1)/x<=56/55<15000/14731. Thus such adjacent starts cannot first reach the same target on consecutive shortcut dates. The previous source threshold was x>80. This does not prevent a synchronous join at the same date or a later meeting.

Three archive parallels: [shifted potential 399/250](https://github.com/eliottcassidy2000/math/blob/0a3170ab63ce5de27a8acdd1ab2b6ef81de4e953/research/euler-collatz-shifted-potential-399-over-250.md) distinguishes optimizing an envelope from proving descent; [Gilbreath prime reciprocal tail](https://github.com/eliottcassidy2000/math/blob/0a3170ab63ce5de27a8acdd1ab2b6ef81de4e953/research/cauchy-gilbreath-hub-reciprocal-prime-exponential-depth-tail.md) retains the omitted tail charge; [September hedgehog excursion rank](https://github.com/eliottcassidy2000/math/blob/0a3170ab63ce5de27a8acdd1ab2b6ef81de4e953/05-knowledge/results/collatz_hedgehog_family_20260927.md) measures changes at actual excursion endpoints, not a generic topology.

## Replay (JavaScript)

```js
function small(N=2**22){let scale=2n**32n,up=new BigUint64Array(N/2);up[0]=scale;let max=scale,arg=1,longest=0;for(let x=3;x<N;x+=2){let v=x,steps=0,pow=1n;while(v>=x){let y=3*v+1;if(!Number.isSafeInteger(y))throw Error("unsafe");let k=0;while(y%2===0){y/=2;k++}v=y;steps+=k;pow*=3n;if(steps>4096)throw Error("steps")}longest=Math.max(longest,steps);let u=((up[(v-1)/2]*BigInt(v))<<BigInt(steps)),d=pow*BigInt(x),R=(u+d-1n)/d;up[(x-1)/2]=R;if(R>max){max=R;arg=x}}return{N,max:String(max),arg,longest,ratio:Number(max)/Number(scale)}}
function middle(){let B=2**22,A=2**32,stride=2**20,aa=[],bb=[];for(let r=0;r<1024;r++){let v=r,p=1;for(let i=0;i<10;i++){if(v%2){v=3*v+1;p*=3}v/=2}aa.push(p);bb.push(v)}let tested=0,longest=0,wide=0,maxY=0;for(let base=B+1;base<B+stride;base+=2){let v=base,p=1,success=false;for(let k=1;k<=20;k++){if(v%2){p*=3;v=3*v+1}v/=2;if(8*v<=7*base){if(8*p>7*2**k)throw Error("slope");success=true;break}}if(success)continue;for(let x=base;x<A;x+=stride){let y=v;let h=30;for(;h<=1020;h+=10){if(typeof y==="number"){let r=y%1024,z=aa[r]*Math.floor(y/1024)+bb[r];if(Number.isSafeInteger(z)){y=z;if(y>maxY)maxY=y;if(y<=7*x/8)break;}else{wide++;y=BigInt(aa[r])*(BigInt(y)>>10n)+BigInt(bb[r]);if(8n*y<=7n*BigInt(x))break}}else{let r=Number(y&1023n);y=BigInt(aa[r])*(y>>10n)+BigInt(bb[r]);if(8n*y<=7n*BigInt(x))break;if(y<=BigInt(Number.MAX_SAFE_INTEGER))y=Number(y)}}if(h>1020)throw Error(String(x));tested++;longest=Math.max(longest,h);v+=p;if(!Number.isSafeInteger(v))throw Error("initial lift")}}return{tested,longest,wide,maxY}}
function highsum(steps=256,horizon=500,cap=20){let L=2n**32n,numer=2n*L,denom=3n*L+1n,last=cap*steps,B=BigInt(steps),scale=10n**12n,grid=Array.from({length:last+1},(_,i)=>7n*BigInt(steps+i%steps)<<BigInt(Math.floor(i/steps)));let bis=(z)=>{let l=0,r=grid.length;while(l<r){let m=(l+r)>>1;if(grid[m]<=z)l=m+1;else r=m}return l-1};let odd=[],cost=[];for(let z of grid){let up=numer*z/denom-B;odd.push(bis(up>grid[0]?up:grid[0]));let v=8n*B*denom-numer*z;cost.push(v>0n?v:0n)}let counts=Array(last+1).fill(0n);counts[0]=1n;let sub=0n,ceil=(a,b)=>(a+b-1n)/b;for(let j=0;j<horizon;j++){let mass=0n;for(let i=0;i<=last;i++)mass+=counts[i]*cost[i];let a=2n**BigInt(j),b=L/2n+3n*a,lnN=2n*(105n*a*b**4n*(b*b-a*a)+35n*a**3n*b*b*(b*b-a*a)+21n*a**5n*(b*b-a*a)+15n*a**7n),lnD=105n*b**5n*(b*b-a*a);sub+=ceil(scale*mass*lnN,9n*B*denom*a*lnD);let next=Array(last+1).fill(0n);for(let i=0;i<=last;i++){next[Math.min(last,i+steps)]+=counts[i];next[odd[i]]+=counts[i]}counts=next;}return {steps,horizon,cap,sub:String(sub),high:Number(sub)/1e12+Number(7n*2n**BigInt(cap)+1n)/Number(3n*L)+80/(9*Number(L))+1600/(3*2**25)}}
let smallResult=small(),middleResult=middle(),hi=highsum(4096,500,19);
if(smallResult.max!=="5382204534"||smallResult.arg!==993||smallResult.longest!==228)throw Error("small");
if(middleResult.tested!==124744620||middleResult.longest!==470)throw Error("middle");
if(hi.sub!=="161019681122")throw Error("high");
let A=2n**32n,B=2n**22n,R=5382204534n,scale=2n**32n;
function add([a,b],[c,d]){return[a*d+b*c,b*d]}
let z=[0n,1n];
for(let p of [[7n*2n**19n+1n,3n*A],[80n,9n*A],[BigInt(hi.sub),10n**12n],[1600n,3n*2n**25n],[9n*470n,3n*B]])z=add(z,p);
let u=14731n*scale-10000n*R,v=14731n*scale+10000n*R;
let lowN=2n*(15n*u*v**4n+5n*u**3n*v**2n+3n*u**5n),lowD=15n*v**5n;
if(z[0]*lowD>=lowN*z[1])throw Error("log bound");
console.log({smallResult,middleResult,hi,certifiedProduct:"14731/10000"});
```
