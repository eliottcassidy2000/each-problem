// Independent bounded-clock adaptation of Cauchy's physical residue controller.
const mod=(x,m)=>(x%m+m)%m;function inv(a,m){let r=m,s=mod(a,m),u=0n,v=1n;while(s){let q=r/s;[r,s]=[s,r-q*s];[u,v]=[v,u-q*v]}if(r!==1n)throw Error("unit");return mod(u,m)}
function E(z,j){let a=(1n<<BigInt(j))*z-1n;if(a%3n)throw Error("illegal");let x=a/3n;if(x<=0n||x%2n!==1n||3n*x+1n!==((1n<<BigInt(j))*z))throw Error("macro");return x}
const choices=z=>[1,2,3,4,5,6].filter(j=>mod((1n<<BigInt(j))*z,3n)===1n)
const dest=(z,j)=>Number(mod(5n*((1n<<BigInt(j))*z-1n),7n))
const adj=[[2],[0,1,5],[0,1,5],[3,4,6],[0,1,5],[3,4,6],[3,4,6]]
function val(F,r=0){let j=F.j+6*r;return {z:E(F.z,j),cost:F.cost+j}}
function initial(y){let j=choices(y).find(j=>E(y,j)%3n!==0n);return{z:y,j,cost:0}}
function advance(F,d){let p=val(F),j=choices(p.z).find(j=>dest(p.z,j)===d);for(let r=0;r<3;r++){let z=val(F,r);if(E(z.z,j)%3n===1n)return{...z,j}}throw Error("advance")}
function steer(F,goals){let p=Number(val(F).z%7n),Q=[[p]],S=new Set([p]);while(Q.length){const u=Q.shift(),v=u.at(-1);if(goals.includes(v)){if(u.length>3)throw Error("diameter");for(let w of u.slice(1))F=advance(F,w);return F}for(let w of adj[v])if(!S.has(w)){S.add(w);Q.push([...u,w])}}}
function witness(y,a,m,b,c){
 let u=a,A=0,C=0n,w=[];for(let i=0;i<=m;i++){let bit=i===m?1:Number(u%2n);w.push(bit);if(bit){A++;C=3n*C+(1n<<BigInt(i))}if(i<m)u=bit?(3n*u+1n)/2n:u/2n}
 let ell=m+1,L=1n<<BigInt(ell),D=3n**BigInt(A),B=A+b,J=Math.max(1,c),M3=3n**BigInt(B),M7=7n**BigInt(J),t3=mod((D*a+C)*inv(L,M3),M3),t7=mod((D*a+C)*inv(L,M7),M7)
 let d=Number(t7%7n),double=d===2;
 if(double){t3=mod(t3*inv(2n,M3),M3);t7=mod(t7*inv(2n,M7),M7);d=1}
 let F=steer(initial(y),[0,1,5].includes(d)?[1,2,4]:[3,5,6]),p=val(F),j=choices(p.z).find(j=>dest(p.z,j)===d),z;
 for(let r=0;r<3;r++){let v=val(F,r);if(E(v.z,j)%3n===t3%3n){z=v;break}}
 if(!z||z.cost>54)throw Error("stage tariff");
 let big=3n*M3*M7,value=mod((1n<<BigInt(j))*z.z,big),target=mod(1n+3n*(t3+M3*mod((t7-t3)*inv(M3,M7),M7)),big),P=Number((M3/3n)*(M7/7n)),k=0;
 for(;k<P;k++,value=mod(value*64n,big))if(value===target)break;if(k===P)throw Error("no CRT");
 j+=6*k;while(j<2*ell+4)j+=6*P;
 let t=E(z.z,j)*(double?2n:1n),cost=z.cost+j+(double?1:0)+ell,x=(L*t-C)/D;
 if(x<=0n||mod(L*t-C,D)!==0n||mod(x-a,(1n<<BigInt(m))*3n**BigInt(b)*7n**BigInt(c)))throw Error("target");
 u=x;for(let bit of w){if(u%2n!==BigInt(bit))throw Error("parity");u=bit?(3n*u+1n)/2n:u/2n;}if(u!==t)throw Error("end");
 let bound=60+3*ell+6*Number(3n**BigInt(m+b)*7n**BigInt(Math.max(0,c-1)));if(cost>bound)throw Error("cost");return{x,cost,bound}
}
let cases=0,largest=0,maxfrac=0;for(let y of [8n,32n,20n,14n,44n,26n,80n,116n,128n])for(let a=0;a<84;a++){let q=witness(y,BigInt(a),2,1,1);largest=Math.max(largest,q.cost);maxfrac=Math.max(maxfrac,q.cost/q.bound);cases++}
let seed=12345;for(let i=0;i<192;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;let m=seed%5,b=(seed>>>5)%3,c=(seed>>>9)%3,y=BigInt(3+(seed>>>13)%10000);if(y%3n===0n)y++;let a=BigInt(seed)%((1n<<BigInt(m))*3n**BigInt(b)*7n**BigInt(c));let q=witness(y,a,m,b,c);largest=Math.max(largest,q.cost);maxfrac=Math.max(maxfrac,q.cost/q.bound);cases++}console.log({cases,largest,maxfrac});
