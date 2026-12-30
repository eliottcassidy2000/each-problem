function gcd(a,b){return b?gcd(b,a%b):a}
let T=new Map;for(let q of [14,28,56,70,98])for(let p=0;p<=q/2;p++){let g=gcd(p,q);T.set(p/g+"/"+q/g,[p/g,q/g])}
const res=[];for(let hole=1;hole<=14;hole++){let V=Array.from({length:14},(_,i)=>i+1).filter(v=>v!==hole);let good=[...T.values()].filter(([p,q])=>V.every(v=>{let r=p*v%q;return Math.min(r,q-r)*14>=q}));res.push([hole,good.length]);}
console.log(T.size,res);
for(let m=2;m<=40;m++){let n=2*m,V=Array.from({length:n},(_,i)=>i+1).filter(v=>v!==m),first;
for(let s=1;s<=m+1&&!first;s++)for(let j=1;j<=n*s/2;j++){let q=n*s;if(V.every(v=>{let r=v*j%q;return Math.min(r,q-r)>=s})){first=[s,j];break}}
if(first[0]!==m+1||first[1]!==2*m+1)throw Error(JSON.stringify({m,first}));
}console.log("m=2..40 sharp")