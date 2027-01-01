function gcd(a,b){return b?gcd(b,a%b):a}
const R=(n,d)=>{let g=gcd(n,d);return [n/g,d/g]};
const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
const sub=(a,b)=>R(a[0]*b[1]-b[0]*a[1],a[1]*b[1]);
const str=a=>a.join("/");
const max=(a,b)=>cmp(a,b)>=0?a:b,min=(a,b)=>cmp(a,b)<=0?a:b;
function safe(p){let out=[];for(let j=0;2*(14*j+1)<=14*p;j++){let a=R(14*j+1,14*p),b=min(R(14*j+13,14*p),[1,2]);if(cmp(a,b)<=0)out.push([a,b])}return out}
function meet(A,B){let i=0,j=0,out=[];while(i<A.length&&j<B.length){let a=max(A[i][0],B[j][0]),b=min(A[i][1],B[j][1]);if(cmp(a,b)<=0)out.push([a,b]);let c=cmp(A[i][1],B[j][1]);if(c<=0)i++;if(c>=0)j++}return out}
function good(S){let I=[[[0,1],[1,2]]];for(let p of S){I=meet(I,safe(p));if(!I.length)break}return I}
function longest(I){let best=[0,1],which=null;for(let [a,b]of I){let L=sub(b,a);if(cmp(L,best)>0){best=L;which=[a,b]}}return {L:best,I:which}}
const tuple=(mask)=>Array.from({length:13},(_,i)=>i+1).filter((_,j)=>mask&(1<<j));
function gcdB(a,b){return b?gcdB(b,a%b):a}
function lcmB(a,b){return a/gcdB(a,b)*b}
let witnessChecks=0;
function checkPoint(S,t){let n=BigInt(t[0]),D=BigInt(t[1]);for(let v of S){let r=BigInt(v)*n%D;if(14n*(r<D-r?r:D-r)<D)throw Error("bad exact witness "+JSON.stringify({S,t,v}));witnessChecks++}}
function tailCut(I,r,D,lo){
 let h=0n, hBest=0n, start=0, si=0, ei=0,prev=0n;
 // H = 7 times live length minus r times hull width
 let asNum=D<=(1n<<48n);
 if(asNum){let d=Number(D),hn=0,best=0,prevN=0;
 for(let j=0;j<I.length;j++){let [a,b]=I[j],A=(d/a[1])*a[0],B=(d/b[1])*b[0];let g=j===0?0:A-prevN;
   if(hn-r*g<=0){hn=0;start=j}else hn-=r*g;
   hn+=(7-r)*(B-A);if(hn>best){best=hn;si=start;ei=j}prevN=B;}
 hBest=BigInt(best)
 }else{let R=BigInt(r);for(let j=0;j<I.length;j++){let [a,b]=I[j],A=(D/BigInt(a[1]))*BigInt(a[0]),B=(D/BigInt(b[1]))*BigInt(b[0]);let g=j===0?0n:A-prev;
   if(h-R*g<=0n){h=0n;start=j}else h-=R*g;
   h+=(7n-R)*(B-A);if(h>hBest){hBest=h;si=start;ei=j}prev=B;}}
 if(hBest<=0n)throw Error("nonpositive H");
 let cut=Number(6n*BigInt(r)*D/(7n*hBest))+1;
 // exact harmonic test, with distinct future speeds.
 function goodCut(a){let A=BigInt(a),rr=BigInt(r),den=1n,num=0n;for(let j=0n;j<rr;j++){num=num*(A+j)+den;den*=A+j}return 6n*D*num<7n*hBest*den}
 if(cut>=lo&& !goodCut(cut))throw Error("bad bound");
 while(cut>lo&&goodCut(cut-1))cut--;
 if(r===1){let {L}=longest(I);cut=Math.min(cut,Math.floor(L[1]/(7*L[0]))+1)}
 return {cut:Math.max(lo,cut),hBest,si,ei}
}
function scan(k){let out={k,P:0,maxCut:Array(k+1).fill(0),nodes:Array(k+1).fill(0),tails:Array(k+1).fill(0),strict:0,eq:[],wideWindows:Array(k+1).fill(0),minWidth:Array(k+1).fill(null),witnessCut:Array(k+1).fill(null),finiteLeaves:0,startChecks:witnessChecks};
let safecache=new Map();function cached(a){let J=safecache.get(a);if(!J){J=safe(a);safecache.set(a,J)}return J}
function search(P,V,I,last,r,D){
out.nodes[r]++;if(!I.length)throw Error("BAD "+JSON.stringify({P,V,r}));
if(r===0){let {L,I:iv}=longest(I);out.finiteLeaves++;if(L[0]){out.strict++;let [a,b]=iv;let t=R(a[0]*b[1]+b[0]*a[1],2*a[1]*b[1]);checkPoint(P.concat(V),t)}else{out.eq.push({P,V,t:I.map(v=>v[0])});for(let [t]of I)checkPoint(P.concat(V),t)}return}
let {L}=longest(I);if(!L[0])throw Error("ZERO intermediate "+JSON.stringify({P,V,r}));
if(!out.minWidth[r]||cmp(L,out.minWidth[r])<0)out.minWidth[r]=L;
let {cut,si,ei,hBest}=tailCut(I,r,D,last+1);
if(ei>si)out.wideWindows[r]++;
if(cut>out.maxCut[r]){out.maxCut[r]=cut;out.witnessCut[r]={P,V,L,si,ei,H:hBest.toString(),D:D.toString()}}
out.tails[r]++;
for(let a=last+1;a<cut;a++)search(P,[...V,a],meet(I,cached(a)),a,r-1,lcmB(D,14n*BigInt(a)));
}
for(let mask=0;mask<8192;mask++){let P=tuple(mask);if(P.length!==13-k)continue;out.P++;search(P,[],good(P),13,k,P.reduce((D,p)=>lcmB(D,14n*BigInt(p)),2n))}
out.witnessChecks=witnessChecks-out.startChecks;return out}
let res=[];for(let k=1;k<=5;k++){let z=scan(k);res.push(z);console.log(JSON.stringify(z))}if(res.map(x=>x.finiteLeaves).join(",")!=="88,498,1774,4814,9104")throw Error("leaf counts");