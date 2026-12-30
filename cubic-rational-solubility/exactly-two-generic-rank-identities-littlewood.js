
const m0=[0,0,0,0].join(","), c=n=>new Map(n?[[m0,BigInt(n)]]:[]),v=i=>new Map([[Array.from({length:4},(_,j)=>+(i==j)).join(","),1n]]);
function pa(a,b,k=1n){let z=new Map(a);for(let [m,x] of b){let y=(z.get(m)||0n)+k*x;if(y)z.set(m,y);else z.delete(m)}return z}
function pm(a,b){let z=new Map;for(let [m,x] of a)for(let [n,y] of b){let k=m.split(",").map((v,i)=>+v+(+n.split(",")[i])).join(","),t=(z.get(k)||0n)+x*y;if(t)z.set(k,t);else z.delete(k)}return z}
const R=x=>[x,c(1)],N=a=>[pa(c(0),a[0],-1n),a[1]],M=(a,b)=>[pm(a[0],b[0]),pm(a[1],b[1])],A=(a,b)=>[pa(pm(a[0],b[1]),pm(b[0],a[1])),pm(a[1],b[1])],S=(a,b)=>A(a,N(b)),D=(a,b)=>[pm(a[0],b[1]),pm(a[1],b[0])],one=R(c(1)),[B,C,a2,c2]=[0,1,2,3].map(i=>R(v(i)));
let b2=D(M(S(C,B),A(D(S(B,one),B),a2)),S(B,one)),d2=D(M(S(C,one),A(S(one,B),c2)),S(one,B)),K=D(B,A(M(C,S(one,B)),M(S(C,B),c2))),U=A(a2,b2),V=A(c2,d2),Rr=M(K,S(M(U,V),M(b2,d2))),t=S(D(B,C),one);
let r1=S(A(Rr,U),M(S(one,Rr),A(V,D(one,K)))),r3=A(M(U,A(U,Rr)),M(M(A(one,U),t),S(A(U,Rr),M(M(K,a2),d2))));
console.log({r1terms:r1[0].size,r3terms:r3[0].size});

let L=A(S(one,B),c2);
let r2=S(A(D(S(one,M(M(K,a2),d2)),B),D(M(M(M(K,a2),c2),d2),M(C,L))),A(D(M(M(K,a2),L),B),D(S(A(one,b2),M(M(K,a2),c2)),C)));
let rfirst=S(D(A(one,M(K,c2)),C),D(M(K,L),B)); // re-derived first uses ratio d'/c'=cd/L
console.log({r2terms:r2[0].size,rfirstterms:rfirst[0].size});
