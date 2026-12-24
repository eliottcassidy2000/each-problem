function gcd(a,b){while(b){let t=a%b;a=b;b=t}return a}
function parts(n,b=n){if(!n)return [[]];let a=[];for(let j=Math.min(n,b);j>=1;j--)if(j%2)for(let r of parts(n-j,j))a.push([j,...r]);return a}
let fac=[1n];for(let i=1;i<=64;i++)fac.push(fac.at(-1)*BigInt(i));
const inv=(x,m)=>{for(let y=1;y<m;y++)if(x*y%m===1)return y;throw Error("inv")};
function R(n,b){let m=2**b,z=0;for(let a=1;a*2<n;a+=2)if(gcd(a,n)===1)z=(z+inv((a%m)*((n-a)%m)%m,m))%m;return z}
function phi(n){let f=n;for(let p=2;p*p<=n;p++)if(n%p===0){f-=f/p;while(n%p===0)n/=p}if(n>1)f-=f/n;return f}
function P4(n){let c=0;for(let a=1;4*a+12<=n;a+=2)for(let b=a+2;a+3*b+6<=n;b+=2)if(gcd(a,b)===1)for(let d=b+2;a+b+2*d+2<=n;d+=2){let e=n-a-b-d;if(e<=d)break;if(gcd(a,d)===1&&gcd(b,d)===1&&gcd(a,e)===1&&gcd(b,e)===1&&gcd(d,e)===1)c++}return c}
function facts(x){let ps=[];for(let p=2;p*p<=x;p++)if(x%p===0){ps.push(p);while(x%p===0)x/=p}if(x>1)ps.push(x);return ps}
function P4sieve(n){let total=0;for(let a=1;4*a+12<=n;a+=2)for(let b=a+2;a+3*b+6<=n;b+=2)if(gcd(a,b)===1){
 let s=n-a-b,lo=b+1,hi=Math.floor((s-1)/2),P=new Map();if(lo>hi)continue;
 for(let p of facts(s))if(p!==2)P.set(p,[0]);for(let p of [...facts(a),...facts(b)])if(p!==2)P.set(p,[...new Set([0,s%p])]);
 let pp=[...P.entries()];function rec(i,m,r,sgn){if(i===pp.length){total+=sgn*(Math.floor((hi-r)/m)-Math.floor((lo-1-r)/m));return}let [p,forb]=pp[i];rec(i+1,m,r,sgn);let mi=inv(m%p,p);for(let z of forb){let t=((z-r)%p+p)%p*mi%p;rec(i+1,m*p,r+m*t,-sgn)}}
 rec(0,2,1,1)
}return total}
let terms=0;for(let n=4;n<=64;n+=2){
 let a=0n;for(let p of parts(n)){let e=(n-p.length)/2,z=1n,counts={};for(let i=0;i<p.length;i++){z*=BigInt(p[i]);counts[p[i]]=(counts[p[i]]||0)+1;for(let j=i+1;j<p.length;j++)e+=gcd(p[i],p[j])}for(let x of Object.values(counts))z*=fac[x];a+=(1n<<BigInt(e))*(fac[n]/z);terms++}if(a%fac[n])throw Error("integral");let U=a/fac[n]/(1n<<BigInt(n/2)),power32=Number(U%32n);
 let f16=(R(n,4)+(n%3===0&&n>=12?4*R(n/3,2):0)+6*+(n===4)+2*+(n===6)+8*+(n===10)+(n>=6?4*phi(n-2):0))%16;
 let f32=(R(n,5)+(n%3===0&&n>=12?4*R(n/3,3):0)+(n%5===0&&n>=20?16*R(n/5,1):0)+22*+(n===4)+18*+(n===6)+8*+(n===10)+(n>=6?4*(n+1)*phi(n-2)+16:0)+16*+(n===8)+16*P4(n))%32;
 if(f16!==power32%16||f32!==power32)throw Error("mismatch "+n);
}
for(let n=4;n<=400;n+=2)if(P4(n)!==P4sieve(n))throw Error("sieve "+n);
for(let n=4;n<=10000;n+=2){let c=0,A=0,B=0,x=0;for(let a=1;a*2<n;a+=2)if(gcd(a,n)===1){c++;A=(A+a)%16;B=(B+a*a)%16;x=(x+inv((a%16)*((n-a)%16)%16,16))%16}let q=((-B-n*A+4*c*+(n%4===2))%16+16)%16;if(q!==x)throw Error("reciprocal "+n)}
console.log({terms,quadrupleChecks:199,reciprocalChecks:4999,witness:[P4(74),P4(202)],large:P4sieve(1000)});
