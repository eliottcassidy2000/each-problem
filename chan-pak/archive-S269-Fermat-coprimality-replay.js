const gcd=(a,b)=>{while(b){let t=a%b;a=b;b=t}return a};
function factors(M){let a=[];for(let p=3;p*p<=M;p+=2)if(M%p===0){a.push(p);while(M%p===0)M/=p}if(M>1)a.push(M);return a}
function ord(p){let x=2%p,d=1;while(x!==1){x=x*2%p;d++}return d}
function lcm(a,b){return a*b/Number(gcd(BigInt(a),BigInt(b)))}
function pow(a,b,m){let v=1n;a%=m;while(b){if(b&1n)v=v*a%m;a=a*a%m;b>>=1n}return v}
let mods=[1,3,5,7,11,15,17,21,35,45,51,63,85,105,143,255,65535,4294967295],coverage=0,tests=0,rows=[];
for(let M of mods){
 let ps=factors(M),D=ps.reduce((s,p)=>lcm(s,ord(p)),1),t=0;while(gcd(BigInt(M),(1n<<BigInt(2**t))+1n)!==1n)t++;let A=2**t;
 for(let k=1;k<=14;k++){let n=2**k,letters=[];for(let e=1;e<k;e++){let x=1+2**e;if(gcd(BigInt(M),BigInt(x))===1n)letters.push(x)}let seen=new Uint8Array(n),Q=[1];seen[1]=1;for(let i=0;i<Q.length;i++)for(let x of letters){let v=Q[i]*x%n;if(!seen[v]){seen[v]=1;Q.push(v)}coverage++}for(let v=1;v<n;v+=2){let good=t===0?(M%5!==0||v%8===1||v%8===3||k<3):v%(2**Math.min(A,k))===1;if(!!seen[v]!==good)throw Error("closure "+M+" "+k+" "+v);tests++}}
 let J=Math.max(3,2*D);for(let j=J;j<J+25;j++){
  let a=j-j%D,h=j-a,P=1n<<BigInt(h),s=(1n-P)%BigInt(D);if(s<=0n)s+=BigInt(D);let ell=j+2;while(ell%D!==1%D)ell++;
  let N=P*BigInt(a+1)+s*BigInt(ell),m=1n<<BigInt(j+1),Mbig=BigInt(M);
  let aa=(1n+pow(2n,N-1n,m))%m,bb=pow(1n+pow(2n,BigInt(a),m),P,m)*pow(1n+pow(2n,BigInt(ell-1),m),s,m)%m;
  if((bb-aa+m)%m!==(1n<<BigInt(j)))throw Error("bit");
  for(let e of [N-1n,BigInt(a),BigInt(ell-1)])if(gcd(Mbig,1n+pow(2n,e,Mbig))!==1n)throw Error("unit");tests++;
 }rows.push({M,D,A,J})
}
console.log({rows,coverage,tests});if(coverage!==1302150||tests!==295344)throw Error("receipt");
