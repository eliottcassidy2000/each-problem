// Exact arithmetic and directed Hamilton path replay; no dependencies.
function gcd(a,b){while(b)[a,b]=[b,a%b];return a;}
const xs=[24,100,1000,1e4,1e5,1e6,1e7,1e8,1e9,1e10,1e11,1e12],expected=[1,1,7,22,74,244,801,2569,8211,26167,83136,263776],counts=xs.map(()=>0),small=new Map();let checks=0;
for(let m=2;4*m*(m*m-1)<=xs.at(-1);m++)for(let n=1;n<m;n++){
 let d=4*m*n*(m*m-n*n);
 if(d>xs.at(-1)||(m+n)%2===0||gcd(m,n)!==1)continue;
 let u=m*m-n*n,v=2*m*n,a=Math.abs(u-v),b=m*m+n*n,c=u+v;
 if(b*b-a*a!==d||c*c-b*b!==d||gcd(gcd(a,b),c)!==1||d%24!==0)throw Error("hinge");
 for(let j=0;j<xs.length;j++)if(d<=xs[j])counts[j]++;
 if(d<=840){let l=small.get(d)??[];l.push([m,n,a,b,c]);small.set(d,l);}checks++;
}
if(counts.join()!==expected.join())throw Error("counts");
let repeated=[...small].filter(([d,l])=>l.length>1).sort((a,b)=>a[0]-b[0]);
if(repeated.length!==1||repeated[0][0]!==840||repeated[0][1].length!==2)throw Error("first tie");
let localChecks=0;
for(let p of [3,5,7,11,13])for(let k=1;k<=3;k++){let q=p**k,n=0,z=0;for(let a=0;a<q;a++)for(let b=0;b<q;b++){if(a%p===0&&b%p===0)continue;n++;if(((((a*b)%q)*((a-b+q)%q))%q)*((a+b)%q)%q===0)z++;}if(BigInt(z)*BigInt(p+1)*BigInt(p**(k-1))!==BigInt(4*n))throw Error("odd tail");localChecks+=n;}
for(let k=3;k<=9;k++){let q=2**(k-2),n=0,z=0;for(let a=0;a<q;a++)for(let b=0;b<q;b++){if((a+b)%2!==1)continue;n++;if(a*b%q===0)z++;}if(z*2**(k-3)!==n)throw Error("2 tail");localChecks+=n;}
function H(rows){let n=rows.length,N=1<<n,dp=new Int32Array(n*N);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let m=1;m<N;m++)for(let i=0;i<n;i++)if(m&(1<<i))for(let j=0;j<n;j++)if(!(m&(1<<j))&&(rows[i]&(1<<j)))dp[(m|1<<j)*n+j]+=dp[m*n+i];let h=0;for(let i=0;i<n;i++)h+=dp[(N-1)*n+i];return h;}
function valid(a){let n=a.length;for(let i=0;i<n;i++){if(a[i]&(1<<i))return false;for(let j=0;j<i;j++)if(((a[i]>>j&1)+(a[j]>>i&1))!==1)return false;}for(let i=0;i<n;i++){let z=1<<i;for(let k=0;k<n;k++)for(let j=0;j<n;j++)if(z&(1<<j))z|=a[j];if(z!==(1<<n)-1)return false;}return true;}
const cases=[
 [19,[10,56,51,244,1,81,23,119],[[3,6],[1,2]],[181,193,181,205]],
 [51,[276,85,160,359,12,275,309,379,22],[[2,3],[0,1]],[1301,1313,1315,1325]],
 [9,[118,64,2,87,38,14,52],[[0,4],[3,6]],[41,53,55,65]],
 [29,[230,248,114,21,65,88,136,60],[[0,7],[2,5]],[421,433,449,445]]
];
for(let [t,a,es,expect] of cases){if(new Set(es.flat()).size!==4)throw Error("not disjoint");for(let m=0;m<4;m++){let b=a.slice();for(let k=0;k<2;k++)if(m&(1<<k)){let [i,j]=es[k];b[i]^=1<<j;b[j]^=1<<i;}if(H(b)!==expect[m]||!valid(b))throw Error("corner");}if(expect[0]!== (t*t+1)/2||expect[1]!==expect[0]+12||expect[3]!==expect[0]+24)throw Error("rail");}
const legs={19:[22,52,32,23,4,25],51:[30,120,2,84,4,93,21],95:[72,117,89,50,97,5,40],133:[120,41,99,84,6,24,50],255:[180,49,114,231,72,16,163,54],357:[230,136,122,209,3,218,146,20]};
for(let [h,a] of Object.entries(legs))if(H(a)!==Number(h)||!valid(a))throw Error("leg");
console.log({counts,checks,localChecks,repeated,physicalChecks:22});
