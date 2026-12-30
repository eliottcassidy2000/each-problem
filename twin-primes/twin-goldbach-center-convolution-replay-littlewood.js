const M=200000,N=6*M+1;let prime=new Uint8Array(N+1);prime.fill(1,2);
for(let p=2;p*p<=N;p++)if(prime[p])for(let k=p*p;k<=N;k+=p)prime[k]=0;
let A=[];for(let m=1;m<=M;m++)if(prime[6*m-1]&&prime[6*m+1])A.push(m);
let bits=0n;for(let a of A)bits|=1n<<BigInt(a);let sum=0n,limit=(1n<<BigInt(M+1))-1n;
for(let a of A)sum|=(bits<<BigInt(a))&limit;
let holes=[],resc=[];for(let m=1;m<=M;m++)if(((sum>>BigInt(m))&1n)===0n){holes.push(m);if((bits>>BigInt(m))&1n)resc.push(m)}
console.log({M,centers:A.length,holes,resc});
if(A.length!==9598||holes.join(",")!=="1,16,67,86,131,151,186,191,211,226,541,701"||resc.join(",")!=="1")throw Error("mismatch");