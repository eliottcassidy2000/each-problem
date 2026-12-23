const J=512,SCALE=1n<<40n,c=[24999n,100000n];
function gcd(a,b){if(a<0n)a=-a;while(b){let c=a%b;a=b;b=c}return a}
function rat(a,b=1n){a=BigInt(a);b=BigInt(b);let g=gcd(a,b);return [a/g,b/g]}
function sum(a,b){return rat(a[0]*b[1]+a[1]*b[0],a[1]*b[1])}
function sub(a,b){return sum(a,[-b[0],b[1]])}
function mul(a,b){return rat(a[0]*b[0],a[1]*b[1])}
function div(a,b){return rat(a[0]*b[1],a[1]*b[0])}
function cmp(a,b){return a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0}
function clip(a,l,u){return Math.max(l,Math.min(a,u))}
function ceilsc(a,b){if(a<=0)return 0;return Number((SCALE*BigInt(a)+BigInt(b)-1n)/BigInt(b))}
function bound(M,l){if(M<=0)return 0;let best=0,C=M*(M+2);for(let x of [l,l+1]){let y=clip(2*J-x,0,M*x);best=Math.max(best,ceilsc(4*J*y-y*y-2*x*y,4*J*J));y=clip(2*J-3*x,M*x,2*M*x);best=Math.max(best,ceilsc(4*J*y-y*y-6*x*y+4*M*x*x,4*J*J))}for(let mode=1;mode<=2;mode++){let a=mode===1?2:1,b=M+2;if(a*J<l*b){a=l;b=J}else if(a*J>(l+1)*b){a=l+1;b=J}let x=mode===1?ceilsc(4*M*a*b-C*a*a,4*b*b):ceilsc(2*M*a*b-C*a*a,b*b);best=Math.max(best,x)}return best}
let penalties=[];for(let odd=0;odd<=1;odd++){let dp=new Float64Array(J),arr=[0];for(let Z=1;Z<=137;Z++){let M=2*Z+odd-2,next=new Float64Array(J),mx=0;for(let l=0;l<J;l++){mx=Math.max(mx,dp[l]+bound(M,l));next[l]=mx;if(!Number.isSafeInteger(mx))throw Error("rounding")}dp=next;arr.push(dp[J-1])}penalties.push(arr)}
let count=0,min=null,rows=[];for(let n of [236,...Array.from({length:38},(_,i)=>238+i)]){let R=Math.floor(n/2),hBound=div(sub(sub(mul(c,rat(R)),rat(2*n,R)),rat(16)),sub(rat(1),rat(16,R))),h0=Number(hBound[0]/hBound[1])+1;for(let Z=1;Z<=R-h0;Z++){let h=R-Z,eps=rat(3n**BigInt(h),4n**BigInt(h)),tail=mul(eps,div(sum(rat(h),rat(8*n,R)),rat(Z))),U=rat(BigInt(penalties[n%2][Z]),SCALE),g=mul(rat(16,R),sum(rat(1),div(U,rat(Z)))),q=sum(rat(16,R),rat(2*n,R*Z)),bound0=sum(tail,cmp(g,q)<0?g:q),slack=sub(c,bound0);if(cmp(slack,rat(0))<=0)throw Error(n+","+Z);count++;if(!min||cmp(slack,min.slack)<0)min={n,R,Z,h,slack}}rows.push({n,h0,count:R-h0})}
console.log({count,min:{...min,slack:min.slack.map(String),approx:Number(min.slack[0]*10n**12n/min.slack[1])/1e12},rows})
