// node fermat-s7046-hinge-replay.js
const assert=require('node:assert/strict');
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function balance(N){let F=0,U=0,S=0;for(let d=2;d<N;d++)if(N%d===0){F++;let prime=true,sqfree=true;for(let p=2;p*p<=d;p++){if(d%p===0)prime=false;if(d%(p*p)===0)sqfree=false;}U+=+prime;S+=+sqfree;}return F===U+S}
let all=0,even=0,hits=[];
for(let m=2;m<=27;m++)for(let n=1;n<m;n++)if(gcd(m,n)===1&&(m+n)%2===1){
 all++;const N=m*n*(m*m-n*n)/6;assert.equal(N%1,0);
 if(N%2)continue;even++;if(balance(N))hits.push([m,n,N])
}
assert.equal(all,152);assert.equal(even,71);
assert.deepEqual(hits,[[8,1,84],[8,3,220],[8,5,260],[8,7,140],[9,8,204],[11,8,836],[13,12,650],[24,23,4324]]);
for(let r=2;r<=100;r++){let g=r%2?2:1,A=(r*r-2*r-1)/g,B=(r*r+1)/g,C=(-r*r-2*r+1)/g;
 assert.equal(B*B-A*A,C*C-B*B);assert.equal(gcd(gcd(Math.abs(A),B),Math.abs(C)),1);
 assert.equal((B*B-A*A)/24,r*(r*r-1)/(r%2?24:6))}
console.log({all,even,hits});