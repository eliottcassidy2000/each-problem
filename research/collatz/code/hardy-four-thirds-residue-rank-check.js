const P=1009;function inv(a){let t=1;for(let i=0;i<P-2;i++)t=t*a%P;return t}
function rank(k,macro){let m=3**k,M=m*3,S=Array.from({length:m},(_,i)=>i).filter(x=>x%3),idx=new Map(S.map((r,i)=>[r,i])),base=new Map,rows=0;const md=x=>(x%P+P)%P,ind=x=>idx.get((x%m+m)%m);
for(let y=1;y<M;y++)if(y%3){rows++;let r=new Int32Array(S.length);const add=(x,v)=>r[ind(x)]=md(r[ind(x)]+v);if(macro){add(y,-(4**6));add(64*y,3**6);for(let j=1;j<=6;j++){let t=2**j*y-1;if(t%3===0&&(t/3)%3!==0)add(t/3,3**j*4**(6-j))}}else{add(y,-4);add(2*y,3);if(y%9===2||y%9===8)add((2*y-1)/3,3)}
for(let i=0;i<r.length;i++)if(r[i]){if(base.has(i)){let v=r[i],b=base.get(i);for(let j=i;j<r.length;j++)r[j]=md(r[j]-v*b[j])}else {let v=inv(r[i]);for(let j=i;j<r.length;j++)r[j]=r[j]*v%P;base.set(i,r);break}}
}return{depth:k,macro,rows,columns:S.length,rank:base.size}}
let out=[];for(let k=1;k<=5;k++)for(let macro of [false,true])out.push(rank(k,macro));console.log(out);
