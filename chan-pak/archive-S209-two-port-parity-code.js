function fastMat(n,beats,b,c){let N=1<<n,mat=Array.from({length:9},()=>Array(9).fill(0));function single(b,c){let out=Array.from({length:9},()=>new Uint8Array(N));for(let s=0;s<3;s++)out[3*s+s][0]=1;for(let s=0;s<2;s++){let dp=new Uint8Array(N*n);for(let i=0;i<n;i++)if(s===1||!(b>>i&1))dp[(1<<i)*n+i]=1;for(let mask=1;mask<N;mask++){let sum=0,end=0;for(let i=0;i<n;i++)if(dp[mask*n+i]){sum^=1;if(c>>i&1)end^=1;for(let j=0;j<n;j++)if(!(mask>>j&1)&&beats(i,j))dp[(mask|1<<j)*n+j]^=1}out[3*s+1][mask]=sum;out[3*s+2][mask]=end}}return out}
let P=single(b,c),Q=single(c,b);let p=new Uint8Array(N);for(let i=1;i<N;i++)p[i]=p[i>>1]^(i&1);
for(let a=0;a<N;a++){let pi=[];for(let i=0;i<9;i++)if(P[i][a])pi.push(i);if(!pi.length)continue;let free=N-1-a;for(let d=free;;d=(d-1)&free){let w=1<<(p[a]^p[d]);for(let j=0;j<9;j++)if(Q[j][d])for(let i of pi){let s=3*(i/3|0)+(j/3|0),e=3*(i%3)+(j%3);mat[s][e]^=w}if(!d)break}}return mat}
function run(){
const mat=(n,flip)=>fastMat(n,(i,j)=>{let d=(j-i+n)%n;return flip?d>(n-1)/2:d>0&&d<=(n-1)/2},1,2);
const Z1=fastMat(1,()=>false,0,0),Z=fastMat(2,(i,j)=>i<j,0,0);
const letters=[];const types=[];for(let n of [3,5,7,9,11,13]){let M=mat(n,false),R=mat(n,true);letters.push([M,M,0],[R,M,1]);types.push(JSON.stringify([M,R]))}letters.push([Z,Z,0],[Z1,Z1,0]);
const mul=(a,b)=>((a&1?b:0)^(a&2?((b&1)<<1)|((b&2)>>1):0));
const act=(a,B)=>B[0].map((_,j)=>a.reduce((x,v,i)=>x^mul(v,B[i][j]),0));
function encode(a,b,e,c){let x=0n;for(let i=0;i<9;i++){x|=BigInt(a[i])<<BigInt(2*i);x|=BigInt(b[i])<<BigInt(18+2*i)}return x|(BigInt(e)<<36n)|(BigInt(c)<<37n)}
function decode(x){return [Array.from({length:9},(_,i)=>Number((x>>BigInt(2*i))&3n)),Array.from({length:9},(_,i)=>Number((x>>BigInt(18+2*i))&3n)),Number(x>>36n&1n),Number(x>>37n&1n)]}
function move(x,[A,B,f]){let [a,b,e,c]=decode(x);return encode(act(a,A),act(b,B),e^(c*f),c)}
const start=[1,0,0,0,0,0,1,0,0],basis=Array(38).fill(0n),queue=[];
function add(x){for(let j=37;j>=0;j--)if(x>>BigInt(j)&1n){if(basis[j])x^=basis[j];else{basis[j]=x;queue.push(x);return}}}
add(encode(start,start,0,1));for(let i=0;i<queue.length;i++){let [a,b,e]=decode(queue[i]);if(((a[8]^b[8])>>1)!==e)throw Error("unsafe observation");for(let l of letters)add(move(queue[i],l))}
if(queue.length!==15)throw Error("dimension");
const seen=new Set([JSON.stringify([start,start,0])]),states=[[start,start,0]];
for(let i=0;i<states.length;i++){let [a,b,e]=states[i];if(((a[8]^b[8])>>1)!==e)throw Error("unsafe state");for(let [X,Y,f] of letters){let q=[act(a,X),act(b,Y),e^f],k=JSON.stringify(q);if(!seen.has(k)){seen.add(k);states.push(q)}}}
if(states.length!==704)throw Error("reachable count");
return {linearDimension:queue.length,distinctCarouselTypes:new Set(types).size,reachableStates:states.length,basis:queue.map(x=>x.toString(16))}
}
console.log(JSON.stringify(run()));