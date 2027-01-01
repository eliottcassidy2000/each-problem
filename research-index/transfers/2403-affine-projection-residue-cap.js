function profiles(k,P=7){let out=[];function rec(v,left){if(v.length===P-1){if(left>=0)out.push([...v,left]);return}for(let c=v.length?0:1;c<=left;c++)rec([...v,c],left-c)}rec([],k);return out}
function coeff(c,P=7){let e=Array(P).fill(0);e[0]=1;for(let r=0;r<P;r++)for(let j=0;j<c[r];j++)for(let d=P-1;d>=1;d--)e[d]=(e[d]-r*e[d-1]+P*P)%P;return e}
let rows=[];for(let k=8;k<=12;k++){let h=Array(8).fill(0),full=0,fullPass=0,primitive=0;for(let c of profiles(k)){if(c[0]===k)continue;primitive++;let e=coeff(c);let d=k-6;while(d<7&&e[d]===0)d++;h[d]++;if(c.every(x=>x)){full++;if(d===k-6)fullPass++}}rows.push({k,primitive,h,full,fullPass,cleared:h[k-6]});}
console.log(rows);
const gcd=(a,b)=>b?gcd(b,a%b):a;
let charts=0,orbits=0,fail=0,max={};
for(let mask=0;mask<1<<14;mask++){
let E=[0,...Array.from({length:14},(_,i)=>i+1).filter(e=>mask>>(e-1)&1)],k=E.length;if(k<8||k>12||E.reduce(gcd)!==1)continue;
let C=Array(7).fill(0);for(let e of E)C[e%7]++;let e=coeff(C),d=k-6;while(d<7&&e[d]===0)d++;
let b=new Map([["0",[0,1]],["1/7",[1,7]]]);for(let e of E)if(e)for(let j=1;j<e;j++){let g=gcd(j,7*e);b.set(j/g+"/"+7*e/g,[j/g,7*e/g])}
let q=[...b.values()].sort((a,b)=>a[0]*b[1]-b[0]*a[1]);charts++;
for(let i=0;i<q.length-1;i++){let [a,b]=q[i],[c,f]=q[i+1],x=a*f+c*b,y=2*b*f,lab=E.map(e=>Math.floor(7*(e*x%y)/y)),g=0;for(let t=0;t<7;t++){let h=0;for(let j=0;j<k;j++)h|=1<<((lab[j]+t*(E[j]%7))%7);if(h===127)g++}if(g>d)throw Error([E,lab,g,d]);orbits++;max[k]=Math.max(max[k]||0,g);}
}
console.log({charts,orbits,max});