const J=1024,SCALE=1n<<40n,GS=1000000n,ES=10n**24n;
function gcd(a,b){if(a<0n)a=-a;while(b){let c=a%b;a=b;b=c}return a}
function rat(a,b=1n){a=BigInt(a);b=BigInt(b);let g=gcd(a,b);return [a/g,b/g]}
function sum(a,b){return rat(a[0]*b[1]+a[1]*b[0],a[1]*b[1])}
function neg(a){return [-a[0],a[1]]}
function sub(a,b){return sum(a,neg(b))}
function mul(a,b){return rat(a[0]*b[0],a[1]*b[1])}
function div(a,b){return rat(a[0]*b[1],a[1]*b[0])}
function cmp(a,b){return a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0}
function max(a,b){return cmp(a,b)>0?a:b}
function pow(a,n){return rat(a[0]**BigInt(n),a[1]**BigInt(n))}
function floorGrid(a){return rat(a[0]*GS/a[1],GS)}
function ceil(a,b){return (a+b-1n)/b}
function expNeg(x){if(cmp(x,rat(49))>0||cmp(x,rat(0))<0)throw Error("exp range");let l=ES,u=ES,L=l,U=u;for(let j=1;j<=96;j++){let den=x[1]*BigInt(j);l=l*x[0]/den;u=ceil(u*x[0],den);L+=l;U+=u}U+=2n*ceil(u*x[0],x[1]*97n);return [rat(ES,U),rat(ES,L)]}
function reserve(n,R,k,c){let V=div(c,k),M=max(rat(0),sub(V,mul(rat(n,8),k)));if(cmp(M,rat(R,4))>0)return rat(2);let p=pow(sub(rat(1),div(M,rat(R))),R),extra=div(sub(expNeg(mul(rat(4),M))[0],expNeg(mul(rat(4),V))[1]),rat(4));return sum(sub(sub(rat(1),p),pow(rat(1,4),R)),extra)}
function clip(a,l,u){return Math.max(l,Math.min(a,u))}
function ceilsc(a,b){if(a<=0)return 0;return Number(ceil(SCALE*BigInt(a),BigInt(b)))}
function bound(M,l,add){if(M<=0)return ceilsc(add*(l+1),J);let best=0,C=M*(M+2),K=4*J,zn=M===1?5:8,zd=4;
for(let xn of [l,l+1]){let x=4*xn,zx=zn*xn;best=Math.max(best,ceilsc(add*x*K+zx*(K-x),K*K));if(M>=2){let y=clip(2*K-x,2*x,M*x);best=Math.max(best,ceilsc(4*add*x*K+4*K*y-y*y-2*x*y,4*K*K))}
let y=clip(2*K-3*x,Math.max(M*x,zx),2*M*x);best=Math.max(best,ceilsc(4*add*x*K+4*K*y-y*y-6*x*y+4*M*x*x,4*K*K))}
function point(a,b){if(a*J<l*b)return [l,J];if(a*J>(l+1)*b)return [l+1,J];return [a,b]}
let [a,b]=point(zn+add*zd,2*zn);best=Math.max(best,ceilsc((zn+add*zd)*a*b-zn*a*a,zd*b*b));if(M>=2){[a,b]=point(2*(M+add),C);best=Math.max(best,ceilsc(4*(M+add)*a*b-C*a*a,4*b*b))}[a,b]=point(2*M+add,2*C);return Math.max(best,ceilsc((2*M+add)*a*b-C*a*a,b*b))}
let bank=[];for(let add=0;add<=1;add++){let penalties=[];for(let odd=0;odd<=1;odd++){let dp=new Float64Array(J),arr=[0];for(let Z=1;Z<=24;Z++){let M=2*Z+odd-2,next=new Float64Array(J),mx=0;for(let l=0;l<J;l++){mx=Math.max(mx,dp[l]+bound(M,l,add));next[l]=mx;if(!Number.isSafeInteger(mx))throw Error("rounding")}dp=next;arr.push(dp[J-1])}penalties.push(arr)}bank.push(penalties)}
let rows=[],total=0;for(let n of [36,...Array.from({length:10},(_,i)=>38+i)]){let R=Math.floor(n/2),k=mul(rat(4,R),sub(sub(rat(1),pow(rat(3,4),R)),n%2?rat(0):pow(rat(1,4),R))),t=rat(4,R),c=rat(49,200);if(cmp(k,c)>=0||cmp(div(sub(rat(1),expNeg(rat(4))[1]),rat(4)),c)<=0)throw Error("start");for(let it=0;it<200;it++){let z=floorGrid(reserve(n,R,k,c));if(cmp(z,c)<=0)break;c=z}
let hBound=div(sub(sub(mul(rat(4),div(c,k)),mul(rat(n,2),k)),rat(16)),sub(rat(1),rat(16,R))),h0=Math.max(1,Number(hBound[0]/hBound[1])+1),cnt=0,localSteps=0;for(let Z=1;Z<=R-h0;Z++){let h=R-Z,P=rat(BigInt(bank[1][n%2][Z]),SCALE),F=rat(BigInt(bank[0][n%2][Z]),SCALE),y=c,success=false;for(let it=0;it<=200;it++){let M=sub(div(y,k),mul(t,P)),fullM=max(rat(0),max(sub(div(y,k),mul(t,F)),sub(div(y,k),mul(rat(n,8),k))));if(cmp(M,rat(h,4))>=0||cmp(fullM,rat(R,4))>=0){success=true;break}let tail=mul(pow(rat(3,4),h),div(sum(rat(h),mul(rat(2*n),k)),rat(Z))),g=div(mul(rat(16,R),P),rat(Z)),q=sum(rat(16,R),rat(2*n,R*Z)),upper=sum(tail,cmp(g,q)<0?g:q);if(cmp(upper,y)<=0){success=true;break}
let yy=floorGrid(max(cmp(M,rat(0))>0?sub(rat(1),pow(sub(rat(1),div(M,rat(h))),h)):rat(0),sub(sub(rat(1),pow(sub(rat(1),div(fullM,rat(R))),R)),pow(rat(1,4),R))));if(cmp(yy,y)<=0)break;y=yy;localSteps++}if(!success)throw Error("survivor "+n+","+Z+" c="+String(y));cnt++;total++}rows.push({n,c:c.map(String),h0,cnt,localSteps})}
console.log({total,rows})
