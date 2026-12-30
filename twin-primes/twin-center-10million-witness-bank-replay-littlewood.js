const M=10000000,N=6*M+1,c=new Uint8Array((N>>1)+1);c[0]=1;
for(let p=3;p*p<=N;p+=2)if(!c[p>>1])for(let j=p*p;j<=N;j+=2*p)c[j>>1]=1;
let A=[],member=new Uint8Array(M+1);
for(let a=1;a<=M;a++)if(!c[(6*a-1)>>1]&&!c[(6*a+1)>>1]){A.push(a);member[a]=1}
let mark=new Uint8Array(M+1),K=512;
for(let i=0;i<K;i++){let a=A[i];for(let j=0;j<A.length;j++){let m=a+A[j];if(m>M)break;mark[m]=1}}
let holes=[],remaining=0,extra=0,tested=0,maxW=0,records=[];
for(let m=1;m<=M;m++)if(!mark[m]){remaining++;let found=false;
for(let i=K;i<A.length&&2*A[i]<=m;i++){tested++;if(member[m-A[i]]){found=true;extra++;if(i>maxW){maxW=i;records.push([m,i,A[i],m-A[i]])}break}}
if(!found)holes.push(m)}
const resc=holes.filter(x=>member[x]);
console.log({M,N,centers:A.length,remaining,extra,tested,maxW,holes,resc,records});
if(A.length!==280557||remaining!==3348||extra!==3336||tested!==261346||maxW!==1174||holes.join(",")!=="1,16,67,86,131,151,186,191,211,226,541,701"||resc.join(",")!=="1")throw Error("mismatch");